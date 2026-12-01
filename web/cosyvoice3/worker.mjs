import { observeComputeDispatches, requestHardwareWebGpuAdapter } from '../piper/webgpu.mjs';
import { fetchModelAsset } from '../cache-model-asset.mjs';
import { BpeTokenizer } from './tokenizer.mjs';
import { fromHalf, packSourceScriptText, prepareJapaneseTextDetails, prepareText, synthesize } from './generate.mjs';
import { initializeOpenJTalkReadingNodes } from '../kokoro/openjtalk-reading-nodes.mjs';

const modelRevision = 'dcdb9df4bce4a47d318f5f8736de0b080efd944f';
const modelRoot = '/models/cosyvoice3/' + modelRevision + '/';
const ortRoot = '/runtimes/onnxruntime-web/1.31.1/';
const graphs = {
  flowEncoder: 'flow_encoder_q4.onnx',
  hift: 'hift_q4c8.onnx',
  embed: 'embed_q4.onnx',
  flowStep: 'flow_step_q8.onnx',
  llm: 'llm_q8.onnx',
};
const CROSS_LANGUAGE_ROUTES = Object.freeze({
  ja: {id: 'ja-article-v1', sha256: '288437490ed89136edf80153031e936e6a33aebba80760b2cfb7287fc98504b6'},
  fr: {id: 'fr-article-v1', sha256: '4383169bb50c860cac854434fde77b93b72bba73443a445d32764cc16688b196'},
  de: {id: 'de-article-v1', sha256: 'f171154d19dc0598f221e45f15365be632ed8d275eb07822c2134971190d0931'},
  'es-ES': {id: 'es-es-article-v1', sha256: '8acee2d2fe70fb184d7a3f30e000d4a7cf5a9e09fc7523f32e958e7b1451653e'},
  it: {id: 'it-article-v1', sha256: '9deb44d6edb942644c0e018446040f24984e2c2a032a9665b3bb4d4bff17023a'},
  ru: {id: 'ru-article-v1', sha256: '14bd6d91b7738d8f3e275885d235540a362f5bf956294e3dfb779e0f3e5abf2f'},
  ko: {id: 'ko-article-v1', sha256: '05840f7eaccf97ddf51d594872319bfa5319b38b4b5bf150439a4ad6b8192528'},
  'zh-Hans': {id: 'zh-hans-article-v1', sha256: 'e3d2cc5e084b4eaca45a17e5856f3eb6b8225a60c31a19395512cb51b3db0336'},
});
const CROSS_LANGUAGE_PROBES = Object.freeze({
  ja: '短いブラウザー音声テストです。',
  fr: 'Bonjour, ceci est un test vocal court.',
  de: 'Dies ist ein kurzer Sprachtest.',
  'es-ES': 'Esta es una prueba de voz breve.',
  it: 'Questa è una breve prova vocale.',
  ru: 'Это короткая проверка речи.',
  ko: '짧은 음성 확인입니다.',
  'zh-Hans': '这是一段简短的语音测试。',
});
const gpuOutputs = {
  llm: Array.from({length: 24}, (_, layer) => [`present.${layer}.key`, `present.${layer}.value`]).flat(),
  flowEncoder: ['mu', 'spks', 'cond'],
  flowStep: ['x_next'],
};
let engine;
let activeLanguage = 'en';
const nativeFetch = self.fetch.bind(self);
self.fetch = (input, options) => {
  const url = new URL(input instanceof Request ? input.url : input, self.location);
  if (url.origin !== self.location.origin) throw new Error('CosyVoice3 requested an external resource');
  return nativeFetch(input, options);
};

async function asset(path, cacheOptions) {
  const response = await fetchModelAsset(modelRoot + path, modelRevision, cacheOptions);
  if (!response.ok) throw new Error(`CosyVoice3 asset ${path} returned HTTP ${response.status}`);
  return response;
}

async function release() {
  const sessions = Object.values(engine?.sessions ?? {});
  engine = null;
  activeLanguage = 'en';
  for (const session of sessions) await session.release();
}

async function initialize({backend, probe, probeText, fixtureId = 'english-20k-v1', language = 'en', sourceSha256}) {
  const crossLanguage = language !== 'en';
  if (crossLanguage) {
    const route = CROSS_LANGUAGE_ROUTES[language];
    if (!route || fixtureId !== route.id || (sourceSha256 !== undefined && sourceSha256 !== route.sha256)) {
      throw new Error(`CosyVoice3 ${language} requires its registered canonical fixture and unchanged source SHA-256.`);
    }
  } else if (fixtureId !== 'english-20k-v1') {
    throw new Error('CosyVoice3 English supports only its existing english-20k-v1 route.');
  }
  activeLanguage = language;
  const gpu = backend === 'webgpu';
  if (!gpu && backend !== 'cpu') throw new Error('Unknown CosyVoice3 execution provider');
  const description = {
    backendEffective: gpu ? 'webgpu+wasm' : 'cpu/wasm',
    voice: 'LibriTTS-R 4446 default',
    precision: 'Q8 LLM and flow steps; Q4 embeddings and flow encoder; Q4/int8 HiFT',
    settings: {
      executionProviders: gpu ? ['webgpu', 'wasm'] : ['wasm'],
      language, sampleRate: 24000, wasmThreads: 4, flowSteps: 10, guidance: 0.7,
      sampler: 'RAS top-p 0.8 / top-k 25 / repeat window 10, unseeded',
      frontend: language === 'ja'
        ? 'Pinned pyopenjtalk-plus 0.4.1.post10 Open JTalk reading nodes (predict_nani=false); complete source coverage; valid recovered Katakana accepted for unknown nodes; devoicing apostrophe markers removed while adjacent spoken Katakana is retained; packs <=80 Qwen2 BPE tokens'
        : crossLanguage
          ? `Original ${language} source script; Intl.Segmenter word/grapheme boundaries; exact source reconstruction; bounded <=80 Qwen2 BPE token packs; no English normalization`
          : 'Quick Inference English normalization, Qwen2 BPE, sentence packing up to nominal 80 tokens',
      ...(crossLanguage ? {
        fixtureId,
        fixtureSha256: CROSS_LANGUAGE_ROUTES[language].sha256,
        assetLoading: 'Fetch pinned graphs and ONNX Runtime WASM from the local benchmark server without CacheStorage writes.',
        llmLanguageControlPrefixIds: [2610, 525, 264, 10950, 17847, 13, 151646],
        llmPrompt: language === 'ja'
          ? 'CosyVoice3 SOS, cross-lingual control prefix, Open JTalk Katakana readings, task token; preset transcript and prompt speech tokens excluded from LLM input'
          : `CosyVoice3 SOS, cross-lingual control prefix, original ${language} source-script text, task token; preset transcript and prompt speech tokens excluded from LLM input`,
        flowConditioning: '109 LibriTTS-R 4446 preset speech tokens are flow-only for this cross-lingual route; retain prompt features and speaker embedding unchanged',
      } : {}),
      generation: crossLanguage
        ? '109 preset prompt speech tokens retained flow-only; cap 20 generated speech tokens per text token with required stop, fixed start noise and upstream HiFT uniform noise'
        : '109 preset prompt speech tokens, cap 20 speech tokens per text token with required stop, fixed start noise and upstream HiFT uniform noise',
    },
  };
  if (crossLanguage && !gpu) {
    const reason = `CosyVoice3 ${language} is available only on WebGPU; CPU was not initialized.`;
    return {...description, status: 'unsupported', backendEffective: 'none', settings: {...description.settings, executionProviders: []}, reason, capability: {gpuDispatchVerified: false, description: reason}};
  }
  const hardware = gpu ? await requestHardwareWebGpuAdapter(navigator.gpu) : null;
  if (hardware?.reason) return {...description, status: 'unsupported', backendEffective: 'none', reason: hardware.reason, capability: {gpuDispatchVerified: false, description: hardware.reason}};
  if (language === 'ja') await initializeOpenJTalkReadingNodes();
  const ort = await import(ortRoot + (gpu ? 'ort.webgpu.min.mjs' : 'ort.wasm.min.mjs'));
  ort.env.wasm.numThreads = 4;
  ort.env.wasm.proxy = false;
  const prefix = 'ort-wasm-simd-threaded' + (gpu ? '.asyncify' : '');
  ort.env.wasm.wasmPaths = {mjs: ortRoot + prefix + '.mjs', wasm: ortRoot + prefix + '.wasm'};
  const wasmHash = gpu ? 'ca319e9539cd0f1e291cf56074760121eaf39650f5dbf84b6e52c07f4b2944ec' : '4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d';
  const cacheOptions = {cacheStorage: !crossLanguage};
  const wasmResponse = await fetchModelAsset(ortRoot + prefix + '.wasm', wasmHash, cacheOptions);
  ort.env.wasm.wasmBinary = new Uint8Array(await wasmResponse.arrayBuffer());
  if (gpu) ort.env.webgpu.adapter = hardware.adapter;
  engine = {
    ort,
    sessions: {},
    tokenizer: BpeTokenizer.fromJSON(await (await asset('tokenizer.json', cacheOptions)).json()),
    voice: await (await asset('voice_default.json', cacheOptions)).json(),
    flowNoise: fromHalf(new Uint16Array(await (await asset('flow_noise_f16.bin', cacheOptions)).arrayBuffer())),
  };
  for (const [stage, file] of Object.entries(graphs)) {
    const bytes = new Uint8Array(await (await asset('onnx/' + file, cacheOptions)).arrayBuffer());
    try {
      engine.sessions[stage] = await ort.InferenceSession.create(bytes, {
        executionProviders: gpu ? [{name: 'webgpu', storageBufferCacheMode: 'bucket'}, 'wasm'] : ['wasm'],
        enableCpuMemArena: false,
        graphOptimizationLevel: 'all',
        ...(gpu && gpuOutputs[stage] ? {preferredOutputLocation: Object.fromEntries(gpuOutputs[stage].map(name => [name, 'gpu-buffer']))} : {}),
      });
    } catch (e) { throw new Error(`CosyVoice3 ${stage} session: ${e.message ?? e}`); }
  }
  let dispatches = 0;
  if (probe) {
    const hook = gpu ? observeComputeDispatches(self) : null;
    try {
      await synthesize(engine, probeText || (crossLanguage ? CROSS_LANGUAGE_PROBES[language] : 'A short browser speech check.'), part => {
        if (!part.length || !part.every(Number.isFinite)) throw new Error('Invalid CosyVoice3 probe PCM');
      }, {language, sourceSpanId: 'probe'});
    } finally { dispatches = hook?.stop() ?? 0; }
    if (gpu && !dispatches) {
      const reason = 'CosyVoice3 synthesis produced no hardware WebGPU dispatch';
      return {...description, status: 'unsupported', backendEffective: 'none', reason, capability: {gpuDispatchVerified: false, description: reason}};
    }
  }
  return {...description, status: 'measured', ...(gpu ? {gpu: hardware.description} : {}), capability: {
    gpuDispatchVerified: gpu ? dispatches > 0 : null,
    description: gpu ? `Observed ${dispatches} WebGPU compute dispatches during a separate PCM probe; WASM fallback enabled.` : 'Four WASM threads for the five ONNX graphs; browser-worker frontend and sampling.',
  }};
}

self.onmessage = async ({data}) => {
  try {
    let value;
    if (data.action === 'initialize') value = await initialize(data.options);
    else if (data.action === 'generate') {
      const parts = [];
      await synthesize(engine, data.chunk.text, part => {
        if (!part.length) throw new Error('CosyVoice3 returned empty PCM');
        if (!parts.length) self.postMessage({id: data.id, event: 'first-pcm'});
        parts.push(part);
      }, {language: activeLanguage, sourceSpanId: data.chunk.id});
      value = {parts, sampleRate: 24000, completedChunkId: data.chunk.id};
    } else if (data.action === 'audit') {
      if (activeLanguage === 'ja') {
        const details = await prepareJapaneseTextDetails(data.text, engine.tokenizer, data.sourceSpanId ?? 'audit');
        value = {chunks: details.chunks.map(text => ({text, ids: engine.tokenizer.encode(text)})), devoicingMarkersRemoved: details.devoicingMarkersRemoved};
      } else {
        const chunks = activeLanguage === 'en'
          ? prepareText(data.text, engine.tokenizer)
          : packSourceScriptText(data.text, engine.tokenizer, activeLanguage, data.sourceSpanId ?? 'audit');
        value = chunks.map(text => ({text, ids: engine.tokenizer.encode(text)}));
      }
    } else if (data.action === 'dispose') { await release(); value = null; }
    else throw new Error('Unexpected CosyVoice3 message');
    self.postMessage({id: data.id, value}, value?.parts?.map(p => p.buffer) ?? []);
  } catch (e) {
    await release().catch(() => {});
    self.postMessage({id: data.id, error: String(e.message ?? e)});
  }
};
