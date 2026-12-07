import { openNanoEdgeFrontend } from './nano-edge-frontend.mjs';
import { startOnnxCpuWorker } from './onnx-cpu-worker.mjs';

async function open({ asset, ort }) {
  const frontend = await openNanoEdgeFrontend(asset);
  const sessions = [];
  const names = ['text_encoder', 'text_frames', 'decoder'];
  for (const name of names) {
    const path = name + '.onnx.data';
    sessions.push(await ort.InferenceSession.create(await asset('onnx/' + name + '.onnx'), {
      executionProviders: ['wasm'],
      externalData: [{ path, data: new Uint8Array(await asset('onnx/' + path)) }],
    }));
  }
  const [encoder, frames, decoder] = sessions;
  return {
    prepare: frontend.prepareText,
    async *synthesize([ids, tags]) {
      const tensors = [];
      const keep = tensor => (tensors.push(tensor), tensor);
      const ints = values => keep(new ort.Tensor('int64', BigInt64Array.from(values, BigInt), [1, values.length]));
      const f32 = (data, dims) => keep(new ort.Tensor('float32', data, dims));
      const run = async (session, feeds) => {
        const outputs = await session.run(feeds);
        Object.values(outputs).forEach(keep);
        return outputs;
      };
      try {
        const voice = f32(frontend.style(ids), [1, 256]);
        const encoded = await run(encoder, { ids: ints(ids), tags: ints(tags), style: voice, speed: f32(Float32Array.of(1), [1]) });
        const count = encoded.dur.data.reduce((sum, value) => sum + Number(value), 0);
        if (count < 1) throw new Error('Nano Edge predicted no frames');
        const acoustic = await run(frames, { ...encoded, style: voice, frames: f32(new Float32Array(count), [count]) });
        const samples = acoustic.f0.dims[1] * 300;
        const noise = f32(frontend.breath(samples), [1, samples]);
        const curve = f32(frontend.jitter(samples), [1, samples]);
        const { audio } = await run(decoder, { ...acoustic, style: voice, noise, jitter: curve });
        yield Float32Array.from(audio.data);
      } finally { for (const tensor of tensors) tensor.dispose(); }
    },
    async close() {
      frontend.close();
      for (const session of sessions) await session.release();
    },
  };
}

startOnnxCpuWorker({
  id: 'nano-edge-tts-standalone-v23', revision: 'ad9bbdbd80e1e017f9c0a86856b62144594f5569',
  voice: 'af_heart', sampleRate: 24000, open,
  settings: { sampleRate: 24000, speed: 1, breathSeed: 0, creakSeed: 1,
    frontend: 'Release American English Nano Edge frontend, tagger and G2P in Pyodide/NumPy',
    output: 'One complete ONNX waveform per frontend utterance' },
});
