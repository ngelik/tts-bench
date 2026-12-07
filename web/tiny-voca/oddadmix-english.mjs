import { sentences, fit } from './frontend.mjs';

export const revision = 'fdc1245c29917d7fc71192ebf7103370ca2a3195';
export const configFile = 'onnx/model.json';
export const modelFile = 'onnx/model.onnx';
export const voice = 'a000';
export const settings = {
  frontend: 'Checkpoint Dizione reading fixes, Pyodide 0.26.4 / NumPy 1.26.4',
  sentenceGapSeconds: 0.12, gapScope: 'between utterances within a source span',
  waveform: 'Raw graph PCM before demo playback normalization',
};
const packageFiles = [
  '__init__.py', '__main__.py', 'align.py', 'convert.py', 'engine.py', 'g2p.py',
  'homographs.py', 'morphology.py', 'normalize.py', 'sentence.py', 'symbols.py', 'tables.py',
  ...['abbreviations', 'chat', 'endings', 'exceptions', 'function_words', 'homograph_fixes',
    'homograph_rules', 'letters', 'phrases', 'units'].map(name => 'data/' + name + '.txt'),
];
const dataFiles = ['lexicon.tsv', 'align.json', 'g2p.json', 'g2p.npz', 'homographs.json'];

export async function openFrontend({ asset, config }) {
  const base = '/runtimes/pyodide/0.26.4/';
  await import(base + 'pyodide.js');
  const py = await globalThis.loadPyodide({ indexURL: new URL(base, self.location.href).href });
  await py.loadPackage('numpy');
  py.FS.mkdirTree('/code/dizione/data');
  py.FS.mkdirTree('/phonemizer');
  const paths = [...packageFiles.map(name => 'code/dizione/' + name), ...dataFiles.map(name => 'phonemizer/' + name)];
  await Promise.all(paths.map(async path => py.FS.writeFile('/' + path, new Uint8Array(await (await asset(path)).arrayBuffer()))));
  py.runPython(`
import os, sys, json
sys.path.insert(0, '/code')
os.environ['DIZIONE_DATA'] = '/phonemizer'
import dizione
from dizione.symbols import SYMBOLS
def phonemize_json(text):
    p = dizione.phonemize(text)
    if p.unknown:
        raise ValueError('Unknown Dizione phones: ' + str(p.unknown))
    return json.dumps({'ids': list(p.ids), 'stress': list(p.stress)})
phonemize_json('Warm up.')
`);
  const symbols = JSON.parse(py.runPython('json.dumps(list(SYMBOLS))'));
  if (JSON.stringify(symbols) !== JSON.stringify(config.symbols)) throw new Error('Dizione vocabulary differs from ONNX export');
  const phonemize = py.globals.get('phonemize_json');
  const prepare = text => sentences(text).flatMap(sentence => {
    const finished = /[.!?…"')\]]$/u.test(sentence) ? sentence : sentence + '.';
    return fit(finished, piece => JSON.parse(phonemize(piece)), config.max_tokens - 12);
  });
  return {
    audit(text) { return prepare(text).length; },
    async speak(text, infer) {
      const parts = [];
      const gap = Math.round(config.sample_rate * settings.sentenceGapSeconds);
      for (const phones of prepare(text)) {
        if (parts.length) parts.push(new Float32Array(gap));
        parts.push(await infer(phones));
      }
      return parts;
    },
    close() { phonemize.destroy(); },
  };
}
