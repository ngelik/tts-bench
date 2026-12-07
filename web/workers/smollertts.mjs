import { fetchModelAsset } from '../cache-model-asset.mjs';

const revision = 'c046ac7b52d71e28c56510b70a811e62e9b4363d';
const root = '/models/smollertts/' + revision + '/';
const settings = {
  language: 'en', threads: 1, sampleRate: 22050, runtimeRelease: 'onnxruntime-web@1.31.1',
  speed: 1, pitch: 0, energy: 0, splitCompounds: true, punctuation: true,
  graphOptimizationLevel: 'disabled',
  frontend: 'Publisher English v27 with its pronunciation lexicon',
};
const info = { voice: 'LJSpeech (single voice)', precision: 'FP32', settings };
const asset = async name => (await fetchModelAsset(root + name, revision, { bufferBeforeCache: true })).arrayBuffer();
let engine, lexicon, vocabulary, pronounce;

function prepare(text) {
  const { chunks } = pronounce(text, lexicon, vocabulary, { splitCompounds: true, punctuation: true });
  if (!chunks.length || chunks.some(({ tokens, stress }) => !tokens.length || tokens.length !== stress.length)) {
    throw new Error('SmollerTTS frontend returned incomplete phonemes');
  }
  return chunks;
}

async function generate(chunk, firstPcm) {
  const parts = [];
  for (const input of prepare(chunk.text)) {
    const { wave } = await engine.run({ ...input, controls: { speed: 1, pitch: 0, energy: 0 } });
    if (!wave.length) throw new Error('SmollerTTS returned an empty waveform');
    parts.push(wave);
    if (parts.length === 1) firstPcm?.();
  }
  return { parts, sampleRate: settings.sampleRate, completedChunkId: chunk.id };
}

async function initialize({ backend, probe, probeText, auditTexts = [] }) {
  if (backend !== 'cpu') {
    const reason = 'The published SmollerTTS browser engine uses CPU/WASM.';
    return { ...info, status: 'unsupported', backendEffective: 'none', reason,
      capability: { gpuDispatchVerified: false, description: reason } };
  }
  const [{ loadEngine }, frontend, { Lexicon }] = await Promise.all([
    import(root + 'engine.mjs'), import(root + 'frontend-v27.bundle.mjs'), import(root + 'lexicon.mjs'),
  ]);
  const [encoder, frames, vocoder, ortWasm, dictionary, metadata] = await Promise.all(
    ['encoder.onnx', 'frames.onnx', 'vocoder.onnx', 'ort/ort-wasm-simd-threaded.wasm',
      'en.lex', 'frontend.json'].map(asset),
  );
  lexicon = new Lexicon(dictionary);
  vocabulary = JSON.parse(new TextDecoder().decode(metadata)).vocabulary;
  pronounce = frontend.pronounceEnglishV27;
  engine = await loadEngine({ encoder, frames, vocoder }, ortWasm);
  let description = 'Explicit single-thread WASM using the published, unfused graphs. Every synthesis is fresh PCM.';
  if (probe) {
    const chunks = auditTexts.reduce((total, span) => total + prepare(span.text).length, 0);
    if (auditTexts.length) description += ` Audited ${auditTexts.length} source spans and ${chunks} utterances.`;
    const { parts } = await generate({ id: 'probe', text: probeText });
    if (!parts.some(part => part.some(sample => sample !== 0))) throw new Error('Silent SmollerTTS capability probe');
  }
  return { ...info, status: 'measured', backendEffective: 'cpu/wasm',
    capability: { gpuDispatchVerified: null, description } };
}

self.onmessage = async ({ data: { id, action, options, chunk } }) => {
  try {
    let value;
    if (action === 'initialize') value = await initialize(options);
    else if (action === 'generate') value = await generate(chunk, () => self.postMessage({ id, event: 'first-pcm' }));
    else if (action === 'dispose') await engine?.close();
    else throw new Error('Unknown SmollerTTS worker action');
    self.postMessage({ id, value }, value?.parts?.map(part => part.buffer) ?? []);
  } catch (error) {
    self.postMessage({ id, error: String(error?.message ?? error) });
  }
};
