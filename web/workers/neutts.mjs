import { Wllama } from '/runtimes/wllama/4.1.0/index.js';
import * as ort from '/runtimes/onnxruntime-web/1.23.2/ort.wasm.min.mjs';
import { fetchModelAsset } from '../cache-model-asset.mjs';
import { referenceCodes, resolveLanguage, nanoTranslations, normalize2e, phones, speechCodes, splitSingleton } from './neutts-text.mjs';

const revisions = {
  '2e': '0117b26976a087d56358f0a85a10d81294d3c6eb',
  nano: 'b5ef353abc40e5fc93f2363582408b6b31f58f3e',
  air: 'eac191e03231319e2c12df8611171834ab83f194',
};
const base = '/models/neutts/';
const context = 2048;
const sampling = { seed: 42, temperature: 1, top_k: 50, top_p: 0.95, min_p: 0.05,
  repeat_penalty: 1, cache_prompt: false, stop: ['<|SPEECH_GENERATION_END|>'] };
let engine, session, reference, prefix, phonemize, locale;

// The English phonemizer package ships no non-English voice data. Reuse
// the multilingual CLI build pinned for Kokoro, without its IPA rewrites.
async function multilingualFrontend() {
  const root = '/runtimes/espeak-ng/npm-1.0.2/';
  const { default: createEspeak } = await import(root + 'espeak-ng.js');
  const response = await fetch(root + 'espeak-ng.wasm');
  if (!response.ok) throw new Error('Cannot load multilingual eSpeak NG');
  const wasm = await WebAssembly.compile(await response.arrayBuffer());
  return async (text, voice) => {
    const instance = await createEspeak({
      arguments: ['--phonout', 'out', '-q', '--ipa', '-v', voice, '--', text],
      instantiateWasm(imports, receive) {
        const module = new WebAssembly.Instance(wasm, imports);
        receive(module, wasm);
        return module.exports;
      },
    });
    return [instance.FS.readFile('out', { encoding: 'utf8' })];
  };
}

async function prepare(text) {
  const input = phonemize ? await phones(text, phonemize, locale) : normalize2e(text);
  const prompt = prefix + input + '<|TEXT_PROMPT_END|>' +
    (phonemize ? '\nassistant:' : '') + '<|SPEECH_GENERATION_START|>' + reference;
  const tokens = await engine.tokenize(prompt, { addSpecial: true, parseSpecial: true });
  if (tokens.length >= context - 2) throw new Error('NeuTTS prompt too long');
  return { prompt, length: tokens.length };
}

async function generate(chunk, allowSplit = locale === 'es') {
  const { prompt, length } = await prepare(chunk.text);
  const result = await engine.createCompletion({ prompt, ...sampling, max_tokens: context - length, special: true });
  const pieces = allowSplit && splitSingleton(chunk.text, result.choices[0]);
  if (pieces) {
    const parts = [];
    for (const text of pieces) parts.push(...(await generate({ id: chunk.id, text }, false)).parts);
    return { parts, sampleRate: 24000, completedChunkId: chunk.id };
  }
  const codes = speechCodes(result.choices[0]);
  const tensor = new ort.Tensor('int32', codes, [1, 1, codes.length]);
  let outputs;
  try {
    outputs = await session.run({ codes: tensor });
    const pcm = outputs.audio.data;
    if (!(pcm instanceof Float32Array) || !pcm.length || pcm.length !== (codes.length - 1) * 480) {
      throw new Error('Unexpected NeuCodec output length ' + pcm.length + ' for ' + codes.length + ' codes');
    }
    return { parts: [pcm.slice()], sampleRate: 24000, completedChunkId: chunk.id };
  } finally {
    tensor.dispose();
    for (const value of Object.values(outputs ?? {})) value.dispose();
  }
}

async function initialize({ profile, backend, fixtureId, language: requestedLanguage, probe, probeText }) {
  const translated = Object.hasOwn(nanoTranslations, profile) ? nanoTranslations[profile] : null;
  if (!translated && !Object.hasOwn(revisions, profile)) throw new Error('Invalid NeuTTS profile');
  const language = resolveLanguage(profile, fixtureId, requestedLanguage);
  locale = translated?.locale ?? 'en-us';
  const bpe = profile === '2e';
  const voice = translated?.voice ?? (bpe ? 'Emily' : 'Dave');
  const quant = translated ? 'Q8_0' : 'Q4_0';
  const info = { voice, precision: (bpe ? 'Local GGUF Q8_0' : 'GGUF ' + quant) + ' + NeuCodec INT8 ONNX', settings: {
    language, frontend: translated ? 'eSpeak NG ' + locale + ' with localized numbers, punctuation and stress' :
      bpe ? '2E BPE, NFKC, normalized quotes, neutral emotion' : 'MMS numeric expansion, eSpeak NG en-us with punctuation and stress',
    threads: 6, decoderThreads: 4, context, sampling, sampleRate: 24000,
    ...(locale === 'es' ? { spanPolicy: 'Spanish v2: split once near midpoint on a single valid speech token, all calls timed' } : {}),
    executionProviders: ['wasm'], watermark: false, runtime: 'wllama 4.1.0 / ONNX Runtime Web 1.23.2',
  }};
  if (backend !== 'cpu') {
    const reason = 'This NeuTTS profile supports CPU/WASM only';
    return { ...info, status: 'unsupported', backendEffective: 'none', reason, capability: { gpuDispatchVerified: false, description: reason } };
  }
  const file = path => fetchModelAsset(base + path, translated?.revision ?? revisions[profile]);
  const name = voice.toLowerCase();
  const codes = referenceCodes(await (await file(name + '.pt')).arrayBuffer(), name);
  info.settings.referenceCodes = codes.length;
  reference = codes.map(id => '<|speech_' + id + '|>').join('');
  const transcript = (await (await file(name + '.txt')).text()).trim();
  if (bpe) prefix = '<|TEXT_PROMPT_START|>' + normalize2e(transcript) + ' ';
  else {
    phonemize = translated ? await multilingualFrontend() : (await import('/runtimes/phonemizer/1.2.1/phonemizer.js')).phonemize;
    prefix = 'user: Convert the text to speech:<|TEXT_PROMPT_START|>' + await phones(transcript, phonemize, locale) + ' ';
  }
  engine = new Wllama({ default: new URL('/runtimes/wllama/4.1.0/wllama.wasm', self.location.href).href });
  const weights = await (await file(bpe ? 'neutts-2e-local-Q8_0.gguf' : 'neutts-' + profile + '-' + quant + '.gguf')).blob();
  await engine.loadModel([weights], { n_ctx: context, n_threads: 6, n_gpu_layers: 0, n_batch: 512, n_ubatch: 512, ctx_shift: false });
  if (!engine.isMultithread() || engine.getNumThreads() !== 6) throw new Error('Expected six wllama CPU threads');
  if ((await engine.tokenize(reference)).length !== codes.length) throw new Error('Invalid reference tokenization');
  ort.env.wasm.numThreads = 4;
  ort.env.wasm.wasmPaths = new URL('/runtimes/onnxruntime-web/1.23.2/', self.location.href).href;
  session = await ort.InferenceSession.create(await (await file('neucodec-decoder-int8.onnx')).arrayBuffer(), { executionProviders: ['wasm'] });
  if (probe) {
    const out = await generate({ text: probeText, id: 0 });
    if (!out.parts[0].every(Number.isFinite)) throw new Error('Nonfinite NeuTTS probe');
  }
  return { ...info, status: 'measured', backendEffective: 'cpu/wasm',
    capability: { gpuDispatchVerified: null, description: 'wllama CPU with zero GPU layers, WebAssembly-only NeuCodec decoder, CPU-readable PCM.' } };
}

self.onmessage = async ({ data }) => {
  try {
    let value;
    if (data.action === 'initialize') value = await initialize(data.options);
    else if (data.action === 'generate') value = await generate(data.chunk);
    else if (data.action === 'diagnostic') {
      const lengths = [];
      for (const text of data.options.texts) lengths.push((await prepare(text)).length);
      value = { spans: lengths.length, maxPromptTokens: Math.max(...lengths) };
    } else if (data.action === 'dispose') {
      try { await session?.release(); } finally { await engine?.exit(); }
    } else throw new Error('Unknown NeuTTS action');
    self.postMessage({ id: data.id, value }, value?.parts?.map(part => part.buffer) ?? []);
  } catch (error) {
    self.postMessage({ id: data.id, error: String(error?.message ?? error) });
  }
};
