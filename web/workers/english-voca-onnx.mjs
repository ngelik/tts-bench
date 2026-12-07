import { fetchModelAsset } from '../cache-model-asset.mjs';
import * as tinyVoca from '../tiny-voca/oddadmix-english.mjs';
import * as wilga from '../wilga/english.mjs';

const profiles = { 'tiny-voca-english': tinyVoca, 'wilga-en': wilga };
const ortBase = '/runtimes/onnxruntime-web/1.23.2/';
let ort, session, profile, config, frontend;

async function infer(phones, { retryFrameOverflow = false } = {}) {
  const n = phones.ids.length;
  if (n < 3 || n > config.max_tokens - 12 || phones.stress.length !== n) throw new Error('Invalid phoneme length');
  const ids = values => new ort.Tensor('int64', BigInt64Array.from(values, BigInt), [1, n]);
  const scalar = value => new ort.Tensor('float32', Float32Array.of(value), [1]);
  const feeds = {
    tokens: ids(phones.ids), stress: ids(phones.stress),
    voice: new ort.Tensor('int64', BigInt64Array.of(0n), [1]),
    speed: scalar(1), pitch_shift: scalar(0), pitch_range: scalar(1),
  };
  if (profile === wilga) feeds.express = new ort.Tensor('float32', new Float32Array(2), [1, 2]);
  let outputs;
  try {
    outputs = await session.run(feeds);
    const durations = outputs.durations.data;
    const frames = durations.reduce((sum, value) => sum + Number(value), 0);
    if (durations.length !== n || frames < 1) throw new Error('Invalid graph durations');
    if (retryFrameOverflow && frames > config.max_frames) return null;
    const samples = outputs.audio.data;
    if (frames > config.max_frames || samples.length !== frames * config.hop) throw new Error('Incomplete graph waveform');
    return samples.slice();
  } finally {
    for (const tensor of Object.values(feeds)) tensor.dispose();
    for (const tensor of Object.values(outputs ?? {})) tensor.dispose();
  }
}

async function generate(chunk, onFirstPcm) {
  let first = true;
  const parts = await frontend.speak(chunk.text, async (phones, options) => {
    const pcm = await infer(phones, options);
    if (pcm && first) { first = false; onFirstPcm?.(); }
    return pcm;
  });
  if (first) throw new Error('Source span produced no speech');
  return { completedChunkId: chunk.id, sampleRate: config.sample_rate, parts };
}

async function initialize({ modelId, backend, fixtureId, language, probe, probeText, auditTexts = [] }) {
  profile = profiles[modelId];
  // The original full English receipt predates the explicit language field.
  const spokenLanguage = language ?? (fixtureId === 'english-20k-v1' ? 'en' : undefined);
  if (!profile || spokenLanguage !== 'en') throw new Error('Expected an English speech profile');
  const settings = { language: spokenLanguage, voiceId: 0, threads: 1, speed: 1, pitchShift: 0, pitchRange: 1,
    sampleRate: 24000, runtimeRelease: 'onnxruntime-web@1.23.2', ...profile.settings };
  const info = { voice: profile.voice, precision: 'FP32', settings };
  if (backend !== 'cpu') {
    const reason = 'This checkpoint profile implements single-thread CPU/WASM only.';
    return { ...info, status: 'unsupported', backendEffective: 'none', reason,
      capability: { gpuDispatchVerified: false, description: reason } };
  }
  const base = '/models/' + modelId + '/' + profile.revision + '/';
  const asset = path => fetchModelAsset(base + path, profile.revision);
  config = await (await asset(profile.configFile)).json();
  if (config.voices[0] !== profile.voice || config.sample_rate !== 24000 || config.hop !== 256 ||
      config.max_tokens !== 512 || config.max_frames !== 3000) throw new Error('Unexpected English ONNX configuration');
  frontend = await profile.openFrontend({ asset, base, config });
  ort = await import(ortBase + 'ort.wasm.min.mjs');
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.proxy = false;
  ort.env.wasm.wasmPaths = {
    wasm: ortBase + 'ort-wasm-simd-threaded.wasm', mjs: ortBase + 'ort-wasm-simd-threaded.mjs',
  };
  session = await ort.InferenceSession.create(await (await asset(profile.modelFile)).arrayBuffer(), { executionProviders: ['wasm'] });
  if (session.inputNames.join() !== config.inputs.join() || session.outputNames.join() !== config.outputs.join()) {
    throw new Error('Graph I/O differs from the pinned export metadata');
  }
  let description = 'ONNX Runtime Web with the explicit WASM provider and one thread.';
  if (probe) {
    let utterances = 0;
    for (const { text } of auditTexts) {
      const count = frontend.audit(text);
      if (!count) throw new Error('Empty frontend audit span');
      utterances += count;
    }
    if (auditTexts.length) description += ' Audited ' + auditTexts.length + ' source spans and ' + utterances + ' utterances.';
    const { parts } = await generate({ id: 0, text: probeText });
    if (!parts.every(p => p.every(Number.isFinite)) || !parts.some(p => p.some(v => v !== 0))) throw new Error('Invalid probe PCM');
  }
  return { ...info, status: 'measured', backendEffective: 'cpu/wasm', capability: { gpuDispatchVerified: null, description } };
}

self.onmessage = async ({ data }) => {
  try {
    let value;
    if (data.action === 'initialize') value = await initialize(data.options);
    else if (data.action === 'generate') value = await generate(data.chunk, () => self.postMessage({ id: data.id, event: 'first-pcm' }));
    else if (data.action === 'dispose') { await session?.release(); frontend?.close?.(); }
    else throw new Error('Unknown English ONNX worker action');
    self.postMessage({ id: data.id, value }, value?.parts?.map(part => part.buffer) ?? []);
  } catch (error) { self.postMessage({ id: data.id, error: String(error?.message ?? error) }); }
};
