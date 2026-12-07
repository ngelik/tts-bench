import { openNanoEdgeFrontend } from './nano-edge-frontend.mjs';
import { startOnnxCpuWorker } from './onnx-cpu-worker.mjs';

async function open({ asset, ort }) {
  const frontend = await openNanoEdgeFrontend(asset);
  const opts = { executionProviders: ['wasm'] };
  const planner = await ort.InferenceSession.create(await asset('export/kokoro-planner.onnx'), opts);
  const renderer = await ort.InferenceSession.create(await asset('export/nano-edge-renderer.onnx'), opts);
  return {
    prepare: frontend.prepareText,
    async *synthesize([ids]) {
      const tensors = [];
      const keep = tensor => (tensors.push(tensor), tensor);
      const f32 = (data, dims) => keep(new ort.Tensor('float32', data, dims));
      try {
        const style = frontend.style(ids);
        const inputs = {
          ids: keep(new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length])),
          style: f32(style, [1, 256]), speed: f32(Float32Array.of(1), [1]),
        };
        const { asr, f0, energy, durations } = await planner.run(inputs);
        for (const tensor of [asr, f0, energy, durations]) keep(tensor);
        const frames = f0.dims[1];
        const samples = frames * 300;
        if (!samples || frames !== 2 * durations.data.reduce((sum, n) => sum + Number(n), 0)) {
          throw new Error('Unexpected Kokoro frame schedule');
        }
        const { audio } = await renderer.run({
          asr, f0, energy, style: f32(style.slice(0, 128), [1, 128]),
          noise: f32(frontend.breath(samples), [1, samples]),
          jitter: f32(frontend.jitter(samples), [1, samples]),
        });
        keep(audio);
        if (audio.data.length !== samples) throw new Error('Nano Edge waveform length differs from its frame schedule');
        yield Float32Array.from(audio.data);
      } finally { for (const tensor of tensors) tensor.dispose(); }
    },
    async close() {
      frontend.close();
      await planner.release();
      await renderer.release();
    },
  };
}

startOnnxCpuWorker({
  id: 'nano-edge-tts-kokoro-v1', revision: '37b4935e4d1a986b149c3a299dbe9306e55cb2e5',
  voice: 'af_heart', sampleRate: 24000, open,
  settings: { sampleRate: 24000, speed: 1, breathSeed: 0, creakSeed: 1,
    frontend: 'Nano Edge packaged American English frontend using the matching Kokoro token IDs',
    planner: 'Kokoro 0.9.4 text and prosody networks exported from official FP32 weights',
    renderer: 'Original Nano Edge v1 decoder with ONNX STFT overlap-add and NumPy noise inputs' },
});
