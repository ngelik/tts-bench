import { fromPythonArray, openBrowserPython } from './browser-python.mjs';
import { sentences } from '../tiny-voca/frontend.mjs';

const sources = [
  'nano_frontend.py', 'config.json', 'voices.safetensors', 'onnx_tts.py',
  ...['tagger.json', 'tagger.safetensors', 'g2p.safetensors', 'tokenizer.json',
    'espeak-us.tsv.gz', 'lexicon-us.tsv.gz'].map(n => 'frontend/' + n),
];
const pythonSetup = `
import ast, json, sys, types
import numpy as np

# Safetensors is a data format. The release uses F32 tensors; no native package is required.
def load_safe_f32(path):
    raw = open(path, 'rb').read()
    header = int.from_bytes(raw[:8], 'little')
    fields = json.loads(raw[8:8 + header])
    tensors = {}
    for name, spec in fields.items():
        if name == '__metadata__':
            continue
        if spec['dtype'] != 'F32':
            raise ValueError('Unexpected Safetensors dtype')
        start, stop = spec['data_offsets']
        tensors[name] = np.frombuffer(raw[8 + header + start:8 + header + stop], dtype='<f4').reshape(spec['shape'])
    return tensors

safe = types.ModuleType('safetensors')
safe.numpy = types.ModuleType('safetensors.numpy')
safe.numpy.load_file = load_safe_f32
sys.modules['safetensors'] = safe
sys.modules['safetensors.numpy'] = safe.numpy
sys.path.insert(0, '/model')
from nano_frontend import Frontend, model_input

# Use the release's exact jitter function independently of its native ONNX session wrapper.
source = ast.parse(open('/model/onnx_tts.py').read())
SR = 24000
exec(compile(ast.Module(body=[node for node in source.body if isinstance(node, ast.FunctionDef) and node.name == 'creak_jitter'], type_ignores=[]), 'onnx_tts.py', 'exec'))
cfg = json.load(open('/model/config.json'))
vocab, tagset = cfg['vocab'], cfg['tags']
frontend = Frontend('a', '/model/frontend')
voice = load_safe_f32('/model/voices.safetensors')['af_heart']
if voice.shape != (510, 256):
    raise ValueError('Unexpected af_heart style shape')

def prepare(text):
    chunks = list(frontend(text))
    if not chunks or any(not chunk.phonemes for chunk in chunks):
        raise ValueError('English frontend returned an empty utterance')
    output = [model_input(chunk, vocab, tagset) for chunk in chunks]
    if not all(part and len(part[0]) > 2 and len(part[0]) == len(part[1]) for part in output):
        raise ValueError('English frontend returned invalid phoneme or POS IDs')
    return json.dumps(output)

def style(count):
    return voice[min(count - 3, len(voice) - 1)]

def breath(length):
    return np.random.default_rng(0).standard_normal(length).astype(np.float32)

def jitter(length):
    return creak_jitter(length, np.random.default_rng(1))
`;

export async function openNanoEdgeFrontend(asset) {
  const py = await openBrowserPython(asset, sources, pythonSetup);
  const prepare = py.globals.get('prepare');
  const [style, breath, jitter] = ['style', 'breath', 'jitter'].map(name => py.globals.get(name));
  return {
    prepareText(text) { return sentences(text).flatMap(sentence => JSON.parse(prepare(sentence))); },
    style(ids) { return fromPythonArray(style, ids.length); },
    breath(samples) { return fromPythonArray(breath, samples); },
    jitter(samples) { return fromPythonArray(jitter, samples); },
    close() { for (const fn of [prepare, style, breath, jitter]) fn.destroy(); },
  };
}
