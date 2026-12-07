import { startOnnxCpuWorker } from './onnx-cpu-worker.mjs';

const revision = '512ee9c9b09f750893cb96c1ee8f036bb9dee80b';

startOnnxCpuWorker({
  cacheWasmRuntime: true,
  id: 'aria-it', revision, voice: 'Aria', sampleRate: 24000, precision: 'Mixed UINT8 / FP32',
  settings: { language: 'it', speed: 1, emotion: 'auto', melody: 'mean', seed: 0 },
  async open({ asset, ort, root }) {
    // The publisher's Aria module expects the runtime in its worker global.
    globalThis.ort = ort;
    const [{ Aria, splitSentences, addClauseBreaths }, { modelPhonemes, normalizeText, setLexicon }, { TextEmotion }] =
      await Promise.all([
        import(root + 'js/aria.js'), import(root + 'js/text.js?v=3'), import(root + 'js/emotion.js?v=1'),
      ]);
    const json = async name => JSON.parse(new TextDecoder().decode(await asset('model/' + name)));
    const [info, lexicon, emotionMetadata, emotionWeights] = await Promise.all([
      json('aria.web.json'), json('lexicon.json'), json('emotion_words.json'), asset('model/emotion_words.bin'),
    ]);
    if (info.sr !== 24000) throw new Error('Unexpected Aria sample rate');
    setLexicon(lexicon);
    const sessions = {};
    try {
      for (const name of ['text', 'prosody', 'painter', 'envelopes']) {
        sessions[name] = await ort.InferenceSession.create(await asset('model/' + name + '.onnx'), { executionProviders: ['wasm'] });
      }
    } catch (error) {
      await Promise.all(Object.values(sessions).map(session => session.release()));
      throw error;
    }
    const model = new Aria(info, sessions, new TextEmotion(emotionMetadata, new Int8Array(emotionWeights)));
    return {
      prepare(text, audit) {
        if (audit) {
          const sentences = splitSentences(normalizeText(text));
          if (!sentences.length) throw new Error('Aria frontend did not retain any sentences');
          for (const sentence of sentences) model.encode(modelPhonemes(addClauseBreaths(sentence)));
        }
        return [text];
      },
      async *synthesize(text) {
        yield (await model.speak(text)).wave;
      },
      async close() { await Promise.all(Object.values(sessions).map(session => session.release())); },
    };
  },
});
