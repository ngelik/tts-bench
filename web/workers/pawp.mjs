import { fromPythonArray, openBrowserPython, toPythonFloat } from './browser-python.mjs';
import { startOnnxCpuWorker } from './onnx-cpu-worker.mjs';
import { sentences } from '../tiny-voca/frontend.mjs';

const sources = [
  'application/frontend_service.py', 'domain/entities/models.py', 'domain/phonology/codemix.py',
  'domain/phonology/inventory.py', 'domain/ports/interfaces.py', 'infrastructure/frontend/english_adapter.py',
  'infrastructure/frontend/data/en_fast_lexicon.json', 'infrastructure/inference/streaming.py',
].map(path => 'source/pawp_tts/' + path);
const setup = `
import ast, json, sys
from typing import cast
import numpy as np
sys.path.insert(0, '/model/source')
from pawp_tts.application.frontend_service import PhonemizeUtteranceUseCase
from pawp_tts.domain.phonology.inventory import symbol_to_id
from pawp_tts.infrastructure.frontend.english_adapter import EnglishEspeakG2PAdapter, _InProcessEspeakNg

python_frontend = EnglishEspeakG2PAdapter()
frontend = PhonemizeUtteranceUseCase(python_frontend, None)
fallback = {}
missing = set()

def espeak_lookup(word, voice='en-us'):
    if word not in fallback:
        missing.add(word)
    return fallback.get(word, 'ə')

_InProcessEspeakNg.text_to_ipa = espeak_lookup

def unknown_words(text):
    missing.clear()
    frontend.execute(text)
    python_frontend._cache.clear()
    return json.dumps(sorted(missing))

def inputs(text, resolved):
    fallback.update(json.loads(resolved))
    tokens = frontend.execute(text).tokens
    if any(t.token_id == symbol_to_id('<unk>') for t in tokens):
        raise ValueError('PAWP emitted an unknown phoneme')
    if any(t.language not in ('shared', 'en') for t in tokens):
        raise ValueError('Expected English PAWP phonemes')
    return json.dumps([
        [t.token_id for t in tokens], [int(t.language == 'en') for t in tokens],
        [min(t.stress, 3) for t in tokens],
        [[int(t.is_word_start), int(t.is_word_end), int(t.is_syllable_start), int(t.is_phrase_break)] for t in tokens],
    ])

source = ast.parse(open('/model/source/pawp_tts/infrastructure/inference/streaming.py').read())
names = {'hann_istft_numpy', '_expand_frames_numpy'}
selected = [node for node in source.body if isinstance(node, ast.FunctionDef) and node.name in names]
# NumPy repeat on wasm32 uses int32 indices. Native intp preserves the duration
# arithmetic and works on both architectures.
for node in ast.walk(next(fn for fn in selected if fn.name == '_expand_frames_numpy')):
    if isinstance(node, ast.Attribute) and isinstance(node.value, ast.Name) and node.value.id == 'np' and node.attr == 'int64':
        node.attr = 'intp'
exec(compile(ast.Module(body=selected, type_ignores=[]), 'streaming.py', 'exec'))
with np.load('/model/onnx/pawp_en_progress.npz') as progress:
    weight = progress['weight'].astype(np.float32)
    bias = progress['bias'].astype(np.float32)
window = np.hanning(1025)[:-1].astype(np.float32)

def expand(hidden, duration):
    h = np.frombuffer(bytes(hidden), dtype='<f4').reshape(1, -1, 128)
    d = np.frombuffer(bytes(duration), dtype='<f4').reshape(1, -1)
    return _expand_frames_numpy(h, d, weight, bias).reshape(-1)

def wave(real, imag, frames, lo, hi, trim, wanted):
    r = np.frombuffer(bytes(real), dtype='<f4').reshape(513, frames)[:, lo:hi]
    i = np.frombuffer(bytes(imag), dtype='<f4').reshape(513, frames)[:, lo:hi]
    return hann_istft_numpy(r, i, window=window)[trim:trim + wanted].copy()
`;

async function open({ asset, ort }) {
  const py = await openBrowserPython(asset, [...sources, 'onnx/pawp_en_progress.npz'], setup);
  const [unknownWords, inputs, expand, wave] = ['unknown_words', 'inputs', 'expand', 'wave'].map(k => py.globals.get(k));
  const { phonemize } = await import('/runtimes/phonemizer/1.2.1/phonemizer.js');
  const opts = { executionProviders: ['wasm'] };
  const encoder = await ort.InferenceSession.create(await asset('onnx/pawp_en_encoder_dur.onnx'), opts);
  const decoder = await ort.InferenceSession.create(await asset('onnx/pawp_en_frame_decoder.onnx'), opts);

  function callWithFloats(fn, a, b, ...args) {
    const p = toPythonFloat(py, a);
    const q = toPythonFloat(py, b);
    try { return fromPythonArray(fn, p, q, ...args); }
    finally { p.destroy?.(); q.destroy?.(); }
  }

  return {
    async prepare(text) {
      const parts = [];
      for (const sentence of sentences(text)) {
        const resolved = {};
        for (const word of JSON.parse(unknownWords(sentence))) {
          const result = await phonemize(word, 'en-us');
          if (!result.join(' ').trim()) throw new Error('eSpeak returned no phones for ' + word);
          resolved[word] = result.join(' ');
        }
        parts.push(JSON.parse(inputs(sentence, JSON.stringify(resolved))));
      }
      return parts;
    },
    async *synthesize([phones, language, stress, flags]) {
      const n = phones.length;
      const ids = values => new ort.Tensor('int64', BigInt64Array.from(values, BigInt), [1, n]);
      const feeds = { phoneme_ids: ids(phones), lang_ids: ids(language), stress_ids: ids(stress),
        boundary_flags: new ort.Tensor('float32', Float32Array.from(flags.flat()), [1, n, 4]) };
      let encoded, hidden;
      try {
        encoded = await encoder.run(feeds);
        hidden = callWithFloats(expand, encoded.enc_h.data, encoded.durations.data);
      } finally {
        for (const tensor of Object.values(feeds)) tensor.dispose();
        for (const tensor of Object.values(encoded ?? {})) tensor.dispose();
      }
      const total = hidden.length / 128;
      if (!Number.isInteger(total) || total < 2) throw new Error('PAWP predicted invalid frame count');
      for (let cursor = 0; cursor < total;) {
        const end = Math.min(total, cursor + (cursor === 0 ? 3 : 16));
        const startWindow = Math.max(0, cursor - 24);
        const endWindow = Math.min(total, end + 11);
        const leftPad = Math.min(2, cursor - startWindow);
        const rightPad = Math.min(2, endWindow - end);
        const count = endWindow - startWindow;
        const wanted = (end - cursor - Number(end === total)) * 240;
        if (wanted > 0) {
          const frames = new ort.Tensor('float32', hidden.subarray(startWindow * 128, endWindow * 128), [1, count, 128]);
          let decoded, pcm;
          try {
            decoded = await decoder.run({ frame_h: frames });
            pcm = callWithFloats(wave, decoded.real_spec.data, decoded.imag_spec.data, count,
              cursor - startWindow - leftPad, end - startWindow + rightPad, leftPad * 240, wanted);
          } finally {
            frames.dispose();
            for (const tensor of Object.values(decoded ?? {})) tensor.dispose();
          }
          if (pcm.length !== wanted) throw new Error('PAWP frame window produced incomplete PCM');
          yield pcm;
        }
        cursor = end;
      }
    },
    async close() {
      for (const proxy of [unknownWords, inputs, expand, wave]) proxy.destroy();
      await encoder.release();
      await decoder.release();
    },
  };
}

startOnnxCpuWorker({
  id: 'pawp-tts-1p5m', revision: 'dfe0fd6f3034e498025844035fe92c68dbc1efea',
  voice: 'PAWP target voice', sampleRate: 24000, open,
  settings: { sampleRate: 24000, pacingFactor: 1, firstChunkFrames: 3, chunkFrames: 16,
    leftHaloFrames: 24, rightHaloFrames: 11, nFft: 1024, hop: 240,
    frontend: 'PAWP English normalization, lexicon and IPA mappings in Pyodide; eSpeak NG WASM fallback',
    waveform: 'Released streaming overlap-add in browser NumPy' },
});
