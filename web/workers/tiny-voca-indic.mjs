import { fetchModelAsset } from '../cache-model-asset.mjs';

const id = 'tiny-voca-indic-30m';
const revision = '87dac47b8a2c3a3f51cdea0c3fbbd5e7a737a311';
const fixtureId = 'hi-article-v1';
const modelRoot = `/models/${id}/${revision}/`;
const runtimeRoot = `/runtimes/${id}/ggml-0.29.0/`;
const modelPath = '/tmp/tts-indic.gguf';
const voice = 'hi_f';
const sampleRate = 24000;
let engine;

async function bytes(url) {
  const response = await fetchModelAsset(url, revision, { bufferBeforeCache: true });
  return new Uint8Array(await response.arrayBuffer());
}

function invoke(name, types, values) {
  const result = engine.ccall(name, 'number', types, values);
  if (!result) {
    throw new Error(engine.ccall('indic_error', 'string', [], []) || 'Tiny Voca Indic returned no output');
  }
  return result;
}

function normalize(text) {
  const normalized = globalThis.normalizeHi(text, { english: false });
  if (!/[\u0900-\u097F]/u.test(normalized) || /[A-Za-z0-9]/u.test(normalized)) {
    throw new Error('Tiny Voca Indic Hindi requires a fully normalized Devanagari span');
  }
  return normalized;
}

async function initialize(options) {
  const supported = options.backend === 'cpu' && options.fixtureId === fixtureId && options.language === 'hi';
  const settings = {
    language: 'hi', locale: 'hi-IN', supportedLanguages: ['hi'],
    modelId: 'RL10x/tiny-voca-indic-30m', modelRevision: revision, fixtureId, voice,
    style: 'neutral', speed: 1, seed: 'zero-based utterance index within each source span',
    sampleRate, threads: 1, precision: 'Q8_0',
    frontend: 'Released m22 Hindi G2P and normalizeHi(text, { english: false })',
    runtimeRelease: 'ggml v0.29.0 / Emscripten 4.0.9 WebAssembly SIMD',
    fixtureAudit: { spans: options.auditTexts?.length ?? 0 },
  };
  if (!supported) {
    return { status: 'unsupported', backendEffective: 'none', voice, precision: 'Q8_0', settings,
      reason: 'This checkpoint profile runs the Hindi article using CPU/WASM.' };
  }

  await import(modelRoot + 'web/hindi_norm.js');
  if (typeof globalThis.normalizeHi !== 'function') throw new Error('Could not load the pinned Hindi normalizer');
  const [{ default: createModule }, wasmBinary, weights] = await Promise.all([
    import(runtimeRoot + 'benchmark-indic.mjs'),
    bytes(runtimeRoot + 'benchmark-indic.wasm'),
    bytes(modelRoot + 'models/tts_indic_30m_q8_0.gguf'),
  ]);
  engine = await createModule({ wasmBinary });
  engine.FS.writeFile(modelPath, weights);
  try {
    if (invoke('indic_load', ['string'], [modelPath]) !== sampleRate) {
      throw new Error('Unexpected Tiny Voca Indic sample rate');
    }
  } finally {
    engine.FS.unlink(modelPath);
  }
  for (const { id: span, text } of options.auditTexts ?? []) {
    try {
      invoke('indic_run', ['string', 'number'], [normalize(text), 1]);
    } catch (error) {
      throw new Error(`Tiny Voca Indic fixture span ${span}: ${error.message}`);
    }
  }
  return { status: 'measured', backendEffective: 'cpu/wasm', voice, precision: 'Q8_0', settings,
    capability: { gpuDispatchVerified: false, description: 'Single-threaded GGML WASM SIMD, with the released Hindi phoneme and token coverage checked before scoring.' } };
}

function generate(chunk) {
  const count = invoke('indic_run', ['string', 'number'], [normalize(chunk.text), 0]);
  const start = engine.ccall('indic_pcm', 'number', [], []) / Float32Array.BYTES_PER_ELEMENT;
  if (!Number.isInteger(start) || start <= 0 || start + count > engine.HEAPF32.length) {
    throw new Error('Tiny Voca Indic returned an invalid audio buffer');
  }
  const pcm = engine.HEAPF32.slice(start, start + count);
  if (!pcm.some(value => value !== 0)) throw new Error('Tiny Voca Indic returned silent audio');
  return { parts: [pcm], sampleRate, completedChunkId: chunk.id };
}

self.onmessage = async ({ data: { id: requestId, action, options, chunk } }) => {
  try {
    let value;
    if (action === 'initialize') value = await initialize(options);
    else if (action === 'generate') {
      value = generate(chunk);
      self.postMessage({ id: requestId, event: 'first-pcm' });
    } else if (action === 'dispose') engine = null;
    else throw new Error('Unknown Tiny Voca Indic worker action');
    self.postMessage({ id: requestId, value }, value?.parts?.map(part => part.buffer) ?? []);
  } catch (error) {
    self.postMessage({ id: requestId, error: String(error?.message ?? error) });
  }
};
