import { startOnnxCpuWorker } from './onnx-cpu-worker.mjs';

const revision = 'f1f361831f4be8eab78ecec72991d92081752640';
const pyodideRoot = '/runtimes/pyodide/0.26.4/';
const pypinyinWheel = 'pypinyin-0.55.0-py2.py3-none-any.whl';

startOnnxCpuWorker({
  id: 'tiny-voca-zh-xiaoliukuailiu', revision, voice: 'ZH_F1', sampleRate: 24000, cacheWasmRuntime: true,
  settings: { language: 'zh-Hans', voiceId: 0, speed: 1, pitchShift: 0, pitchRange: 1, frontend: 'pypinyin@0.55.0' },
  async open({ asset, ort }) {
    await import(pyodideRoot + 'pyodide.js');
    const py = await globalThis.loadPyodide({ indexURL: new URL(pyodideRoot, self.location.href).href });
    const [source, wheel, metadata] = await Promise.all([asset('zh_text.py'), asset(pypinyinWheel), asset('model.json')]);
    const config = JSON.parse(new TextDecoder().decode(metadata));
    py.FS.mkdirTree('/mandarin');
    py.FS.writeFile('/mandarin/zh_text.py', new Uint8Array(source));
    py.unpackArchive(new Uint8Array(wheel), 'zip', { extractDir: '/mandarin' });
    py.runPython(`
import json, sys
sys.path.insert(0, "/mandarin")
import zh_text

def benchmark_phones(text):
    try:
        phones = zh_text.phonemize(text)
    except zh_text.NothingToPronounce:
        return 'null'
    return json.dumps([list(phones.ids), list(phones.stress)])
`);
    if (config.sample_rate !== 24000 || config.voices[0] !== 'ZH_F1' ||
        py.runPython('zh_text.frontend_fingerprint()') !== config.frontend_fingerprint) {
      throw new Error('Mandarin checkpoint and frontend differ');
    }
    const phonemize = py.globals.get('benchmark_phones');
    const session = await ort.InferenceSession.create(await asset('model.onnx'), { executionProviders: ['wasm'] });
    const integer = (values, dims) => new ort.Tensor('int64', BigInt64Array.from(values, BigInt), dims);
    const scalar = value => new ort.Tensor('float32', Float32Array.of(value), [1]);
    function fit(sentence) {
      const phones = JSON.parse(phonemize(sentence));
      if (!phones) return [];
      if (phones[0].length <= config.max_tokens - 12) return [phones];
      const clauses = sentence.split(/(?<=[，,；;：:、—])/).filter(piece => piece.trim());
      if (clauses.length > 1) return clauses.flatMap(fit);
      const characters = Array.from(sentence);
      if (characters.length < 8) throw new Error('Mandarin utterance exceeds the token budget');
      const half = Math.floor(characters.length / 2);
      return [...fit(characters.slice(0, half).join('')), ...fit(characters.slice(half).join(''))];
    }
    return {
      prepare(text) {
        const trimmed = text.replace(/\s+/g, ' ').trim();
        const marked = '.!?…,;:。，；：、'.includes(trimmed.slice(-1)) ? trimmed : trimmed + '。';
        return marked.split(/(?<=[。！？…!?])/).map(piece => piece.trim())
          .filter(piece => /[\p{L}\p{N}]/u.test(piece)).flatMap(fit);
      },
      async *synthesize([ids, stress]) {
        const feeds = {
          tokens: integer(ids, [1, ids.length]), stress: integer(stress, [1, ids.length]),
          voice: integer([0], [1]), speed: scalar(1), pitch_shift: scalar(0), pitch_range: scalar(1),
        };
        let outputs;
        let pcm;
        try {
          outputs = await session.run(feeds);
          pcm = Float32Array.from(outputs.audio.data);
          let peak = 0.99;
          for (const sample of pcm) peak = Math.max(peak, Math.abs(sample));
          if (peak > 0.99) for (let i = 0; i < pcm.length; i++) pcm[i] *= 0.99 / peak;
        } finally {
          for (const tensor of Object.values(feeds)) tensor.dispose();
          for (const tensor of Object.values(outputs ?? {})) tensor.dispose();
        }
        yield pcm;
      },
      async close() { phonemize.destroy(); await session.release(); },
    };
  },
});
