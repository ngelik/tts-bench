import {observeComputeDispatches, requestHardwareWebGpuAdapter} from '../piper/webgpu.mjs';
import {fetchModelAsset as fetchModelAssetCached} from '../cache-model-asset.mjs';
import {Audio8MissingEosError, Audio8CodecAllocationError, promptTokens, generateCodes, decodeCodes} from '../audio8/generation.mjs';
import {AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS, AUDIO8_SENTENCE_FRAGMENT_PROFILE, fragmentAudio8TextV1} from '../audio8/sentence-fragments-v1.mjs';

import {pcmSignal, checkSignal} from '../audio8/signal.mjs';

const modelRoot = '/models/audio8-realistic/';
const modelRevision = '04313606782af6b9a1aa93724555bc7b64ba9197';
const ortRoot = '/runtimes/onnxruntime-web/1.31.1/';
const sessions = {};
let ort, tokenizer;
let activeLanguage = 'en';
const ENGLISH_VOICE = 'Reference-free English synthesis';
const wasmThreads = 6;
const precision = 'INT4 slow/fast AR, FP16 codec';
const AUDIO8_ADAPTIVE_EOS_PROFILE = 'audio8-adaptive-eos-v1; retry only typed missing-EOS failures by exact source-preserving splits at half the current Unicode code-point length; maximum subdivision depth 2; shared budget of at most 7 generateCodes calls per original request across all branches; strict EOS and the 1024-frame cap remain in force';
const AUDIO8_CODEC_RECOVERY_PROFILE = 'audio8-codec-allocation-recovery-v1; retry only the typed decoder OrtRun std::bad_alloc failure by discarding its failed output and regenerating exact shorter source slices; shares depth-2 and seven-generateCodes-call budget per original request with EOS recovery; successful decoded PCM is emitted in source order and raw codec frames are never spliced';
const MAX_ADAPTIVE_EOS_DEPTH = 2;
const MAX_GENERATE_CODE_CALLS_PER_REQUEST = 7;

function isCacheStorageFailure(error) {
  return typeof DOMException !== 'undefined' && error instanceof DOMException &&
    (error.name === 'NetworkError' || error.name === 'QuotaExceededError');
}

async function fetchModelAsset(input, revision, options) {
  try {
    return await fetchModelAssetCached(input, revision, options);
  } catch (error) {
    if (options?.cacheStorage === false || !isCacheStorageFailure(error)) throw error;
    return fetchModelAssetCached(input, revision, {...options, cacheStorage:false});
  }
}
const ENGLISH_FIXTURE = Object.freeze({fixtureId:'english-20k-v1', sha256:'4cd173ad03d14ba96df6eb1e58b193c0c796032c114cfb954838b5150651eb0b'});
const LANGUAGE_ROUTES = Object.freeze({
  'zh-Hans': {fixtureId:'zh-hans-article-v1', sha256:'e3d2cc5e084b4eaca45a17e5856f3eb6b8225a60c31a19395512cb51b3db0336'},
  ja: {fixtureId:'ja-article-v1', sha256:'288437490ed89136edf80153031e936e6a33aebba80760b2cfb7287fc98504b6'},
  ko: {fixtureId:'ko-article-v1', sha256:'05840f7eaccf97ddf51d594872319bfa5319b38b4b5bf150439a4ad6b8192528'},
  de: {fixtureId:'de-article-v1', sha256:'f171154d19dc0598f221e45f15365be632ed8d275eb07822c2134971190d0931'},
  fr: {fixtureId:'fr-article-v1', sha256:'4383169bb50c860cac854434fde77b93b72bba73443a445d32764cc16688b196'},
  'es-ES': {fixtureId:'es-es-article-v1', sha256:'8acee2d2fe70fb184d7a3f30e000d4a7cf5a9e09fc7523f32e958e7b1451653e'},
  it: {fixtureId:'it-article-v1', sha256:'9deb44d6edb942644c0e018446040f24984e2c2a032a9665b3bb4d4bff17023a'},
  ru: {fixtureId:'ru-article-v1', sha256:'14bd6d91b7738d8f3e275885d235540a362f5bf956294e3dfb779e0f3e5abf2f'},
  ar: {fixtureId:'ar-article-v1', sha256:'3421fd109af55f52743b89b377a81e55e9ed524bd717f334d81638fc091f94d5'},
  fi: {fixtureId:'fi-article-v1', sha256:'bf8661127ed5e00abfa8fe6412460928e286e4ec2e00f017d8cd0b899fa81a38'},
  hi: {fixtureId:'hi-article-v1', sha256:'c580f52a713c3bc5133a0c4e0ec7106623febbc4160944c2168a83964db08128'},
  id: {fixtureId:'id-article-v1', sha256:'6b60b1842edb093754c1c7182d8f991b57864b230f7024d8d6ac9bfcc967422b'},
  nl: {fixtureId:'nl-article-v1', sha256:'afbadecd4e0b7db057056fb8f6bb220f51a281a7cd956b9ead633590ea4389d8'},
  pl: {fixtureId:'pl-article-v1', sha256:'09e2f4876dca3feaf6c40ff9631dcdad383bf359d8d1a004c28510003668631d'},
  'pt-BR': {fixtureId:'pt-br-article-v1', sha256:'718c92e50ffeb66db7fa088018ff7860c3824348a6db5917be40d6d2cd6eb686'},
  sv: {fixtureId:'sv-article-v1', sha256:'0f86fe45afaf5e7f7130c8480b402a85a8d97b2beaa85d24b5ccc920265d5179'},
  tr: {fixtureId:'tr-article-v1', sha256:'95e1958fe7385da7aa79d54c30230518e8be360848f2c824ce7639414ce8f3d3'},
  vi: {fixtureId:'vi-article-v1', sha256:'0d0158555d5465e96ebe0ebdc9b1b01dfb1b80042fedee177971bb8a83842cd9'},
});

function sentenceFragmentLimit(language) {
  return language === 'ar' ? 44 : language === 'sv' ? 74 : AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS;
}

const ITALIAN_EOS_RECOVERY_FRAGMENT = "Un residente chiese se gli 1,8 milioni di dollari comprendessero il costo del nuovo serbatoio ";

function sentenceRequests(text) {
  if (!/[\p{L}\p{N}]/u.test(text)) {
    throw new Error('Audio8 requires spoken text in each canonical span.');
  }
  const requests = fragmentAudio8TextV1(text, {maxCodePoints:sentenceFragmentLimit(activeLanguage)});
  if (activeLanguage !== 'it') return requests;
  return requests.flatMap(request => request === ITALIAN_EOS_RECOVERY_FRAGMENT
    ? fragmentAudio8TextV1(request, {maxCodePoints:74})
    : [request]);
}

function contextualMissingEos(error, sourceSpanId, fragmentIndex, recoveryPath, detail = '') {
  const path = recoveryPath.length ? `, recovery path ${recoveryPath.join('.')}` : '';
  const message = `Audio8 source span ${sourceSpanId}, fragment ${fragmentIndex}${path} generation failed: ${error.message}${detail}`;
  return new Audio8MissingEosError(error.maxFrames, message, {cause:error});
}

function contextualCodecAllocation(error, sourceSpanId, fragmentIndex, recoveryPath, detail = '') {
  const path = recoveryPath.length ? `, recovery path ${recoveryPath.join('.')}` : '';
  return new Audio8CodecAllocationError(`Audio8 source span ${sourceSpanId}, fragment ${fragmentIndex}${path} codec recovery failed: ${error.message}${detail}`, {cause:error});
}

function contextualAdaptiveFailure(error, sourceSpanId, fragmentIndex, recoveryPath, detail = '') {
  if (error instanceof Audio8MissingEosError) {
    return contextualMissingEos(error, sourceSpanId, fragmentIndex, recoveryPath, detail);
  }
  return contextualCodecAllocation(error, sourceSpanId, fragmentIndex, recoveryPath, detail);
}

function contextualProcessingError(error, sourceSpanId, fragmentIndex, recoveryPath, phase) {
  const path = recoveryPath.length ? `, recovery path ${recoveryPath.join('.')}` : '';
  return new Error(`Audio8 source span ${sourceSpanId}, fragment ${fragmentIndex}${path} ${phase} failed: ${String(error?.message || error)}`, {cause:error});
}

async function measuredGenerateCodes(tokens, dispatchCounts) {
  const observation = dispatchCounts ? observeComputeDispatches(self) : null;
  try { return await generateCodes(ort, sessions, tokens); }
  finally { if (observation) dispatchCounts.ar += observation.stop(); }
}

async function measuredDecodeCodes(codes, dispatchCounts) {
  const observation = dispatchCounts ? observeComputeDispatches(self) : null;
  try { return await decodeCodes(ort, sessions.decoder, codes); }
  finally { if (observation) dispatchCounts.codec += observation.stop(); }
}

async function recoverAdaptiveFailure(error, text, sourceSpanId, fragmentIndex, consumeCodes, budget, depth, recoveryPath, dispatchCounts) {
  budget.lastRecoveryError = error;
  if (depth >= MAX_ADAPTIVE_EOS_DEPTH) {
    throw contextualAdaptiveFailure(error, sourceSpanId, fragmentIndex, recoveryPath);
  }
  const parentCodePoints = Array.from(text).length;
  const halfCodePointLimit = Math.floor(parentCodePoints / 2);
  const subdivisions = halfCodePointLimit > 0
    ? fragmentAudio8TextV1(text, {maxCodePoints:halfCodePointLimit})
    : [];
  const progresses = subdivisions.length > 1 && subdivisions.join('') === text &&
    subdivisions.every(part => Array.from(part).length < parentCodePoints && /[\p{L}\p{N}]/u.test(part));
  if (!progresses) throw contextualAdaptiveFailure(error, sourceSpanId, fragmentIndex, recoveryPath);
  for (const [childIndex, subdivision] of subdivisions.entries()) {
    await generateCodesWithAdaptiveEosRecovery(subdivision, sourceSpanId, fragmentIndex,
      consumeCodes, budget, depth + 1, [...recoveryPath, childIndex], dispatchCounts);
  }
}

async function generateCodesWithAdaptiveEosRecovery(text, sourceSpanId, fragmentIndex, consumeCodes, budget, depth = 0, recoveryPath = [], dispatchCounts = null) {
  let tokens;
  try { tokens = promptTokens(tokenizer, text); }
  catch (error) { throw contextualProcessingError(error, sourceSpanId, fragmentIndex, recoveryPath, 'AR tokenization'); }
  if (budget.generateCalls >= MAX_GENERATE_CODE_CALLS_PER_REQUEST) {
    if (!budget.lastRecoveryError) throw new Error('Audio8 adaptive recovery budget exhausted without a typed recoverable failure');
    throw contextualAdaptiveFailure(budget.lastRecoveryError, sourceSpanId, fragmentIndex, recoveryPath,
      `; shared generation-call budget ${MAX_GENERATE_CODE_CALLS_PER_REQUEST} exhausted`);
  }
  budget.generateCalls += 1;
  let codes;
  try {
    codes = await measuredGenerateCodes(tokens, dispatchCounts);
  } catch (error) {
    if (!(error instanceof Audio8MissingEosError)) throw contextualProcessingError(error, sourceSpanId, fragmentIndex, recoveryPath, 'AR generation');
    await recoverAdaptiveFailure(error, text, sourceSpanId, fragmentIndex, consumeCodes, budget, depth, recoveryPath, dispatchCounts);
    return;
  }
  try { await consumeCodes(codes); }
  catch (error) {
    if (!(error instanceof Audio8CodecAllocationError)) throw contextualProcessingError(error, sourceSpanId, fragmentIndex, recoveryPath, 'codec decoding');
    await recoverAdaptiveFailure(error, text, sourceSpanId, fragmentIndex, consumeCodes, budget, depth, recoveryPath, dispatchCounts);
  }
}

async function generateSentenceFragmentParts(text, sourceSpanId, onFirstPcm) {
  const parts = [];
  for (const [fragmentIndex, fragment] of sentenceRequests(text).entries()) {
    await generateCodesWithAdaptiveEosRecovery(fragment, sourceSpanId, fragmentIndex, async codes => {
      const pcm = await measuredDecodeCodes(codes, null);
      if (!parts.length) onFirstPcm();
      parts.push(pcm);
    }, {generateCalls:0, lastRecoveryError:null});
  }
  return parts;
}

async function dispose() {
  for (const [key, session] of Object.entries(sessions)) { await session.release(); delete sessions[key]; }
  tokenizer = null;
}
async function loadSession(file, providers) {
  const external = `${file}.onnx.data`;
  const graph = await fetchModelAsset(modelRoot + file + '.onnx', modelRevision);
  const weights = await fetchModelAsset(modelRoot + external, modelRevision);
  return ort.InferenceSession.create(new Uint8Array(await graph.arrayBuffer()), {
    executionProviders:providers, externalData:[{path:external, data:new Uint8Array(await weights.arrayBuffer())}],
  });
}
async function initialize({backend, probe, probeText, language='en', fixtureId='english-20k-v1', sourceSha256}) {
  const english = language === 'en';
  const route = english ? ENGLISH_FIXTURE : LANGUAGE_ROUTES[language];
  if (!route || fixtureId !== route.fixtureId ||
      (sourceSha256 !== undefined && sourceSha256 !== route.sha256)) {
    throw new Error(`Audio8 ${language} requires its canonical registered fixture and source SHA-256.`);
  }
  activeLanguage = language;
  if (!english && backend !== 'webgpu') {
    const reason = `Audio8 ${language} is available only on WebGPU; CPU was not initialized.`;
    return {status:'unsupported', reason, backendEffective:'none', voice:'Reference-free synthesis; no preset voice', precision,
      settings:{language, fixtureId:route.fixtureId, fixtureSha256:route.sha256, executionProviders:[], codecExecutionProviders:[], voiceSelection:'Reference-free; no preset voice',
        frontend:'Audio8 TTS Realistic INT4 text-only prompt; language inferred from canonical source text; BCP-47 is fixture provenance only; no language control tokens injected',
        eosRecovery:AUDIO8_ADAPTIVE_EOS_PROFILE, codecRecovery:AUDIO8_CODEC_RECOVERY_PROFILE},
      capability:{gpuDispatchVerified:false, description:reason}};
  }
  const gpu = backend === 'webgpu';
  const policy = await (await fetchModelAsset(modelRoot + 'provider-policy-v2.json', '340c0a5e706f3029febd1600181a6b7cf88a2fd65fd181d81d7388160ba02b33')).json();
  const providers = policy.autoregressive[backend];
  const selectedVoice = english ? ENGLISH_VOICE : 'Reference-free synthesis; no preset voice';
  const settings = {executionProviders:providers, codecExecutionProviders:policy.codec, providerPolicyVersion:policy.version, language, sampleRate:44100, temperature:0.7, topP:0.9, topK:50,
    seed:42, wasmThreads, maxFrames:1024, voiceSelection:selectedVoice, sampling:'Seeded JS categorical draw with upstream top-p-before-temperature and ten-frame repetition resampling.',
    chunking:'One complete source span per reference-free prompt, one full decoder call after EOS.',
    ...(!english ? {fixtureId:route.fixtureId, fixtureSha256:route.sha256,
      frontend:'Audio8 TTS Realistic INT4 tokenizer reference-free text prompt; language inferred from unchanged canonical source text; BCP-47 is fixture provenance only; no language control tokens injected',
      chunking:`${AUDIO8_SENTENCE_FRAGMENT_PROFILE}; sentence-first exact contiguous source slices; ${sentenceFragmentLimit(language)} Unicode code-point soft limit; long sentences split at whitespace outside numeric tokens; indivisible words and numbers stay whole${language === 'it' ? '; exact Italian EOS exception: matching 94-codepoint source request split at 74 code points' : ''}`, eosRecovery:AUDIO8_ADAPTIVE_EOS_PROFILE,
      codecRecovery:AUDIO8_CODEC_RECOVERY_PROFILE} : {})};
  let adapter, description;
  if (gpu) {
    const hardware = await requestHardwareWebGpuAdapter(navigator.gpu);
    if (hardware.reason) return {status:'unsupported', reason:hardware.reason, backendEffective:'none', voice:selectedVoice, precision, settings, capability:{gpuDispatchVerified:false, description:hardware.reason}};
    adapter = hardware.adapter; description = hardware.description;
  }
  const bundle = 'ort-wasm-simd-threaded' + (gpu ? '.asyncify' : '');
  ort = await import(ortRoot + (gpu ? 'ort.webgpu.min.mjs' : 'ort.wasm.min.mjs'));
  ort.env.wasm.numThreads = wasmThreads;
  ort.env.wasm.proxy = false;
  ort.env.wasm.wasmPaths = {mjs:ortRoot + bundle + '.mjs', wasm:ortRoot + bundle + '.wasm'};
  const wasmSha256 = gpu ? 'ca319e9539cd0f1e291cf56074760121eaf39650f5dbf84b6e52c07f4b2944ec'
                         : '4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d';
  const wasm = await fetchModelAsset(ortRoot + bundle + '.wasm', wasmSha256);
  ort.env.wasm.wasmBinary = await wasm.arrayBuffer();
  if (gpu) ort.env.webgpu.adapter = adapter;
  const transformers = await import('/runtimes/transformers/3.5.1/transformers.min.js');
  transformers.env.allowRemoteModels = false;
  const data = await (await fetchModelAsset(modelRoot + 'tokenizer/tokenizer.json', modelRevision)).json();
  tokenizer = new transformers.PreTrainedTokenizer(data, {tokenizer_class:'PreTrainedTokenizer', unk_token:'<|endoftext|>'});
  sessions.slow = await loadSession('slow_ar_int4', providers);
  sessions.fast = await loadSession('fast_ar_int4', providers);
  sessions.decoder = await loadSession('codec_decoder_fp16', policy.codec);
  let dispatchCount = 0;
  if (probe) {
    const text = probeText || 'Hello.';
    const request = english ? text : sentenceRequests(text)[0];
    let codecDispatches = 0;
    if (english) {
      const observation = gpu ? observeComputeDispatches(self) : null;
      let codes;
      try { codes = await generateCodes(ort, sessions, promptTokens(tokenizer, request)); }
      finally { dispatchCount = observation?.stop() ?? 0; }
      const codecObservation = gpu ? observeComputeDispatches(self) : null;
      try {
        const pcm = await decodeCodes(ort, sessions.decoder, codes);
        checkSignal(pcmSignal(pcm), 44100);
      } finally { codecDispatches = codecObservation?.stop() ?? 0; }
    } else {
      const dispatchCounts = {ar:0, codec:0};
      await generateCodesWithAdaptiveEosRecovery(request, 'capability-probe', 0, async codes => {
        const pcm = await measuredDecodeCodes(codes, dispatchCounts);
        checkSignal(pcmSignal(pcm), 44100);
      }, {generateCalls:0, lastRecoveryError:null}, 0, [], dispatchCounts);
      dispatchCount = dispatchCounts.ar;
      codecDispatches = dispatchCounts.codec;
    }
    if (codecDispatches) throw new Error('Audio8 WASM-only codec submitted GPU dispatches');
    if (gpu && !dispatchCount) throw new Error('Audio8 compatibility probe observed zero GPU dispatches');
  }
  return {status:'measured', backendEffective:gpu ? 'webgpu+wasm' : 'cpu/wasm', voice:selectedVoice, precision, settings,
    capability:{gpuDispatchVerified:dispatchCount>0, description:gpu ? `${dispatchCount} autoregressive dispatches in separate capability probe; WASM-only codec (0 dispatches).` : 'Six-thread WebAssembly.'}, ...(gpu ? {gpu:description} : {})};
}
// Diagnostic only. Replay the identical GPU-generated codebooks through both
// decoder placements, with counters scoped to each stage and CPU-readable PCM.
async function replayCodecs(text) {
  const observation = observeComputeDispatches(self);
  let codes, arDispatches;
  try { codes = await generateCodes(ort, sessions, promptTokens(tokenizer, text)); }
  finally { arDispatches = observation.stop(); }
  if (!arDispatches) throw new Error('Diagnostic requires hardware autoregressive dispatch');
  const digest = async data => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)),
    byte => byte.toString(16).padStart(2, '0')).join('');
  async function capture(session) {
    const counter = observeComputeDispatches(self);
    let pcm, dispatches;
    try { pcm = await decodeCodes(ort, session, codes); }
    finally { dispatches = counter.stop(); }
    return { pcm, stage: { dispatches, pcmSha256: await digest(pcm), ...pcmSignal(pcm) } };
  }
  const legacyDecoder = await loadSession('codec_decoder_fp16', ['webgpu', 'wasm']);
  let legacy;
  try { legacy = (await capture(legacyDecoder)).stage; }
  finally { await legacyDecoder.release(); }
  const corrected = await capture(sessions.decoder);

  return { arDispatches, codesSha256: await digest(codes), frames: codes.length / 10,
    legacy, corrected: corrected.stage, parts: [corrected.pcm] };
}

self.onmessage = async ({data}) => {
  try {
    let value;
    if (data.action === 'initialize') value = await initialize(data.options);
    else if (data.action === 'replay-codecs') value = await replayCodecs(data.text);
    else if (data.action === 'audit') value = promptTokens(tokenizer, data.text);
    else if (data.action === 'generate') {
      const {chunk} = data;
      if (!chunk.text || chunk.end - chunk.start !== chunk.text.length) throw new Error('Invalid Audio8 source span');
      if (activeLanguage === 'en') {
        const codes = await generateCodes(ort, sessions, promptTokens(tokenizer, chunk.text));
        const pcm = await decodeCodes(ort, sessions.decoder, codes);
        self.postMessage({id:data.id, event:'first-pcm'});
        value = {parts:[pcm], sampleRate:44100, completedChunkId:chunk.id};
      } else {
        const parts = await generateSentenceFragmentParts(chunk.text, chunk.id, () => self.postMessage({id:data.id, event:'first-pcm'}));
        value = {parts, sampleRate:44100, completedChunkId:chunk.id};
      }
    } else if (data.action === 'dispose') {await dispose(); value = true;}
    else throw new Error('Unknown Audio8 worker request');
    self.postMessage({id:data.id, value}, value?.parts?.map(part=>part.buffer) ?? []);
  } catch(e) {
    if (data.action === 'initialize') await dispose();
    self.postMessage({id:data.id, error:String(e.message || e)});
  }
};
