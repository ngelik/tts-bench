import { startOnnxCpuWorker } from './onnx-cpu-worker.mjs';

const revision = '74caa6228cad0175eeb29c163af794a9f95176de';
const sampleRate = 24000;
const voiceId = 1;

startOnnxCpuWorker({
  cacheWasmRuntime: true,
  id: 'tiny-voca-vi', revision, voice: 'Quỳnh Anh', sampleRate, precision: 'FP16 weights / FP32 compute',
  settings: { language: 'vi', voiceId, speed: 1, pitchShift: 0, pause: 1, stress: 1, shortFirst: true },
  async open({ asset, ort, root }) {
    await import(root + 'en_lexicon.js');
    await import(root + 'g2p.js');
    const { chunkText, phonemize, stressFeatures } = globalThis.TinyVocaG2P;
    const session = await ort.InferenceSession.create(await asset('model.onnx'), { executionProviders: ['wasm'] });
    const integers = (values, dims = [1, values.length]) => new ort.Tensor('int64', BigInt64Array.from(values, BigInt), dims);
    const scalar = value => new ort.Tensor('float32', Float32Array.of(value), [1]);
    return {
      prepare(text) {
        const pieces = chunkText(text);
        return pieces.map((piece, index) => ({ utterance: phonemize(piece), gap: index + 1 < pieces.length && /[.!?]$/.test(piece) }));
      },
      async *synthesize({ utterance, gap }) {
        const { phonemeIds, toneIds, sylPos } = utterance;
        if (!phonemeIds.length) throw new Error('Vietnamese frontend returned no phonemes');
        const feeds = {
          phoneme_ids: integers(phonemeIds), tone_ids: integers(toneIds), syl_pos: integers(sylPos),
          speed: scalar(1), pitch_shift: scalar(0), pause: scalar(1), voice_id: integers([voiceId], [1]),
          stress: new ort.Tensor('float32', Float32Array.from(stressFeatures(utterance, 1)), [1, phonemeIds.length, 3]),
        };
        let outputs;
        let audio;
        try {
          outputs = await session.run(feeds);
          const speech = outputs.audio.data;
          if (!speech.length) throw new Error('Vietnamese checkpoint returned no speech');
          audio = new Float32Array(speech.length + (gap ? sampleRate / 4 : 0));
          let peak = 0.98;
          for (const sample of speech) peak = Math.max(peak, Math.abs(sample));
          if (peak === 0.98) audio.set(speech);
          else for (let i = 0; i < speech.length; i++) audio[i] = speech[i] * (0.98 / peak);
        } finally {
          for (const tensor of Object.values(feeds)) tensor.dispose();
          for (const tensor of Object.values(outputs ?? {})) tensor.dispose();
        }
        yield audio;
      },
      close: () => session.release(),
    };
  },
});
