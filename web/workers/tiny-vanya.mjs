import { loadPinnedNumpy } from './browser-python.mjs';
import { startOnnxCpuWorker } from './onnx-cpu-worker.mjs';

const revision = '4c2bd5ccae1fd397c192d4bcb2d9962a2c6acc20';
const voice = 'M1';
const pyodideRoot = '/runtimes/pyodide/0.26.4/';
const frontendVersion = '?v=20261206-v0414';

startOnnxCpuWorker({
  id: 'tiny-vanya', revision, voice, sampleRate: 24000, precision: 'Mixed INT8 / FP16 / FP32', cacheWasmRuntime: true,
  languages: ['ru', 'en'],
  settings: { language: 'ru', speed: 1.2, pitchShift: -3 * 0.05776, engineRelease: 'v0.4.14' },
  async open({ asset, ort, root }) {
    const app = root + 'app/';
    const [frontendModule, { Speech }, { loadEnglish }, { default: Espeak }] = await Promise.all([
      import(app + 'tinyvanya-frontend.mjs' + frontendVersion), import(app + 'tinyvanya-speech.mjs' + frontendVersion),
      import(app + 'tinyvanya-english.mjs' + frontendVersion), import(app + 'espeak/tv-espeak.mjs'),
    ]);
    const json = async name => JSON.parse(new TextDecoder().decode(await asset('app/' + name + '.json')));
    const [meta, homographs, homographModel, stressForms, stressVariants, capsWords, yoWords, wasmBinary, voiceData] = await Promise.all([
      ...['tinyvanya-meta', 'homograph_defaults', 'homograph_model', 'stress_forms', 'stress_variants', 'caps_words', 'yo_words'].map(json),
      asset('app/espeak/tv-espeak.wasm'), asset('app/espeak/tv-espeak.data'),
    ]);
    if (meta.sample_rate !== 24000 || !meta.voices.includes(voice)) throw new Error('Unexpected Tiny Vanya voice metadata');
    const rpc = globalThis.onmessage;
    let espeak;
    try {
      const module = new WebAssembly.Module(wasmBinary);
      espeak = await Espeak({
        getPreloadedPackage: () => voiceData,
        instantiateWasm: (imports, receive) => receive(new WebAssembly.Instance(module, imports)),
      });
    }
    finally { globalThis.onmessage = rpc; }
    const frontend = new frontendModule.Frontend(espeak, meta.pronunciations, homographs, homographModel,
      stressForms, stressVariants, capsWords, yoWords);
    await import(pyodideRoot + 'pyodide.js');
    const english = await loadEnglish(async () => {
      const py = await globalThis.loadPyodide({ indexURL: new URL(pyodideRoot, self.location.href).href });
      await loadPinnedNumpy(py, revision);
      return py;
    }, async () => new Uint8Array(await asset('app/dizione-web.zip')));
    frontend.setEnglish(english, meta.symbols);
    const session = await ort.InferenceSession.create(await asset('web/v0.4.2/m1.onnx'), {
      executionProviders: ['wasm'], graphOptimizationLevel: 'all',
    });
    const speech = new Speech(ort, session, meta, frontend);
    return {
      prepare(text, audit) {
        if (audit) for (const part of frontendModule.utterances(text)) {
          const phones = frontend.phonemize(part);
          if (phones.unknown.length) throw new Error('Tiny Vanya cannot map these phones: ' + phones.unknown.join(', '));
        }
        return [text];
      },
      async *synthesize(text) {
        frontendModule.takeUnresolvedAccents();
        try { yield await speech.speak(text, voice); }
        finally { frontendModule.takeUnresolvedAccents(); }
      },
      close: () => session.release(),
    };
  },
});
