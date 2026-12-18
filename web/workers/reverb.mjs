import tgpu from 'typegpu';
import { createTextToSpeech, initRunntime } from 'runntime/zoo';
import { Verbalizer } from 'verbalis';
import { observeComputeDispatches, requestHardwareWebGpuAdapter } from '../piper/webgpu.mjs';

const BASE = '/models/reverb-tts/9e9eb5673cded5a27d7731cbe52c7c9ff568e2b2/';
const CODEC = '/models/reverb-codec/e0d9ccd2935d7f953764a83b09444dc0677a44a0/model.safetensors';
const VOICES = {
  en: 'en_male_narrator_1', de: 'de_male_standard', fr: 'fr_male_standard',
  'es-ES': 'es_male_standard_1', it: 'it_male_standard', pl: 'pl_male_standard',
  'pt-BR': 'pt_male_standard',
};
let tts = null;
let root = null;
let device = null;
let voice = null;
let language = null;
let voiceName = null;
let gpu = null;
let restoreFetch = null;

function unsupported(reason) {
  return { status: 'unsupported', reason, backendEffective: 'none', voice: voiceName ?? 'none',
    precision: 'INT4 weights; FP32 math', settings: { language },
    capability: { gpuDispatchVerified: false, description: reason } };
}

function localFetchOnly() {
  const original = self.fetch.bind(self);
  self.fetch = (input, init) => {
    const requested = typeof input === 'string' || input instanceof URL ? String(input) : input.url;
    const url = new URL(requested, self.location.href);
    if (url.origin !== self.location.origin) throw new Error(`Reverb attempted an external fetch: ${url.origin}`);
    return original(input, init);
  };
  restoreFetch = () => { self.fetch = original; };
}

async function synthesize(text) {
  if (!tts || !voice) throw new Error('Reverb is not initialized.');
  const pcm = await tts.synthesize(text, voice, { steps: 8, seed: 0 });
  if (!(pcm instanceof Float32Array) || !pcm.length || !pcm.every(Number.isFinite)) {
    throw new Error('Reverb returned empty or nonfinite PCM.');
  }
  return pcm;
}

async function initialize(options = {}) {
  const { backend, probe, probeText } = options;
  language = options.language ?? 'en';
  voiceName = VOICES[language] ?? null;
  if (!voiceName) throw new Error(`Reverb has no benchmark voice for ${language}.`);
  if (backend !== 'webgpu') return unsupported('The official ruNNtime Reverb browser runtime requires WebGPU.');
  const selected = await requestHardwareWebGpuAdapter(self.navigator?.gpu);
  if (selected.reason) return unsupported(selected.reason);
  gpu = selected.description;
  const optionalFeatures = ['subgroups', 'shader-f16'].filter(feature => selected.adapter.features.has(feature));
  device = await selected.adapter.requestDevice({ requiredFeatures: optionalFeatures });
  root = tgpu.initFromDevice({ device });
  initRunntime(root);
  localFetchOnly();
  try {
    const response = await fetch(`${BASE}voices/${voiceName}.json`);
    if (!response.ok) throw new Error(`Reverb voice fetch failed: HTTP ${response.status}`);
    const preset = await response.json();
    if (preset.name !== voiceName || preset.language !== language.split('-')[0]) {
      throw new Error('Pinned Reverb voice does not match the requested language.');
    }
    voice = { codes: Int32Array.from(preset.codes), frames: preset.frames,
      transcript: preset.transcript, language: preset.language, speechFrames: preset.speech_frames };
    tts = await createTextToSpeech({
      modelPath: `${BASE}model/runntime/int4/model.safetensors`, codecPath: CODEC,
      tokenizerPath: `${BASE}model/tokenizer.json`, dtype: 'f32',
      verbalize: (text, nativeLanguage) => new Verbalizer(nativeLanguage).process(text),
    });
    let dispatches = null;
    if (probe) {
      const hooks = observeComputeDispatches(self);
      try { await synthesize(probeText || 'A short browser speech check.'); }
      finally { dispatches = hooks.stop(); }
      if (!dispatches) throw new Error('Reverb synthesized PCM without observed WebGPU compute dispatch.');
    }
    return { status: 'measured', backendEffective: 'webgpu', gpu,
      voice: voiceName, precision: 'INT4 Reverb and INT8 codec weights; FP32 math',
      settings: { language, modelLanguage: voice.language, voice: voiceName, voiceSourceLanguage: voice.language,
        steps: 8, seed: 0, sampleRate: tts.sampleRate, frontend: 'Verbalis 0.1.1 in Chrome worker',
        runtime: 'ruNNtime 0.5.0 / TypeGPU 0.12.5', outputTrim: 'official ruNNtime default 100 ms edge trim',
        gpuExecution: 'Reverb and Higgs codec decoder in TypeGPU WebGPU kernels; CPU text normalization and PCM readback.' },
      capability: { gpuDispatchVerified: probe ? true : null,
        description: probe ? `Observed ${dispatches} WebGPU compute dispatches during separate speech probe.` : 'WebGPU probe not requested.' } };
  } catch (error) {
    await dispose();
    throw error;
  }
}

async function dispose() {
  tts?.dispose();
  tts = null;
  root?.destroy();
  root = null;
  device?.destroy();
  device = null;
  voice = null;
  restoreFetch?.();
  restoreFetch = null;
}

self.onmessage = async ({ data }) => {
  const { id, action } = data;
  try {
    let value;
    if (action === 'initialize') value = await initialize(data.options);
    else if (action === 'generate') {
      const pcm = await synthesize(data.chunk.text);
      self.postMessage({ id, event: 'first-pcm' });
      value = { parts: [pcm], sampleRate: tts.sampleRate, completedChunkId: data.chunk.id };
      self.postMessage({ id, value }, [pcm.buffer]);
      return;
    } else if (action === 'dispose') { await dispose(); value = null; }
    else throw new Error(`Unknown Reverb worker action: ${action}`);
    self.postMessage({ id, value });
  } catch (error) { self.postMessage({ id, error: String(error?.stack ?? error) }); }
};
