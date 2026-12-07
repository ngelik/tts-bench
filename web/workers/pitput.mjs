import { openBrowserPython } from './browser-python.mjs';
import { startOnnxCpuWorker } from './onnx-cpu-worker.mjs';

const revision = 'f709514a0c325518306c4cb6adab1061cf08ae7a';
const options = { seed: 0, speed: 1, temperature: 0.55 };
const style = 'default';

startOnnxCpuWorker({
  id: 'pitput', revision, voice: 'Pitput (default)', sampleRate: 24000, cacheWasmRuntime: true,
  ortBase: '/runtimes/onnxruntime-web-pocket/1.31.1/',
  settings: { ...options, language: 'he', style, pitchRange: 1.2, runtimeRelease: 'onnxruntime-web@1.31.1',
    numberNormalization: 'Publisher Python RenikudPlus number normalization' },
  async open({ asset, ort, root }) {
    const [{ Pitput }, { Student }, { finished, sentences, tokenize }, py] = await Promise.all([
      import(root + 'js/synth.js'), import(root + 'js/student.js'), import(root + 'js/hebrew.js'),
      openBrowserPython(asset, ['phonemizer/renikud_onnx.py'], `
import sys
sys.path.insert(0, '/model/phonemizer')
from renikud_onnx import normalize_numbers
`, revision),
    ]);
    const normalizeNumbers = py.globals.get('normalize_numbers');
    const sessionOptions = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
    const model = await Pitput.load(ort, name => asset('onnx/' + name), sessionOptions);
    const config = JSON.parse(new TextDecoder().decode(await asset('phonemizer/config.json')));
    if (model.meta.sample_rate !== 24000 || !model.meta.speakers.includes(style)) throw new Error('Unexpected Pitput model');
    const session = await ort.InferenceSession.create(await asset('phonemizer/model.onnx'), sessionOptions);
    const frontend = new Student(ort, session, {
      characters: config.characters, first_id: 2, unk: 1, max_len: config.max_len, vowel_classes: config.vowels.length,
      consonants: config.consonants, vowels: config.vowels, geresh: config.decoder.geresh, speaker: 2,
    });
    return {
      async prepare(text, audit) {
        const spoken = /\d/u.test(text) ? normalizeNumbers(text) : text;
        if (audit) for (const sentence of sentences(finished(spoken))) tokenize(await frontend.label(sentence));
        return [spoken];
      },
      async *synthesize(text) { yield (await model.speakText(frontend, text, style, options)).audio; },
      async close() {
        normalizeNumbers.destroy();
        await Promise.all([session, ...Object.values(model.sessions)].map(part => part.release()));
      },
    };
  },
});
