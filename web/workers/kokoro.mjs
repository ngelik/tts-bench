import { KokoroTTS } from '../kokoro/kokoro.js';
import { configureKokoroPunctuation } from '../kokoro/multilingual-espeak.mjs';
import { initializeJapaneseOpenJTalk } from '../kokoro/multilingual-japanese-openjtalk.mjs';
import { splitKokoroSentenceRequests } from '../kokoro/sentence-requests.mjs';
import { setJapaneseSourceSpanId } from '../kokoro/phonemize.js';
import { initializeMisakiMandarin } from '../kokoro/multilingual-mandarin.mjs';
import { configureTransformers, verifySelectedGpu } from './transformers-support.mjs';
import { dispatchProbe, hardwareGpu } from './gpu-probe.mjs';
let engine;
let profile;
const ENGLISH_INFO = { voice: 'af_heart', precision: 'FP32', settings: {
  language: 'en', threads: 1, speed: 1, sampleRate: 24000, runtime: 'kokoro-js 1.2.1 / Transformers.js 3.5.1',
  frontend: 'Official Kokoro eSpeak normalization; collapse source whitespace; expand syllabic l/n/m to schwa+consonant; strict 512-token limit; no truncation',
  noise: 'Graph random noise; no public seed input',
}};
const ESPEAK_PROFILES = Object.freeze({
  'es-ES': { language: 'es-ES', code: 'e', voice: 'ef_dora', label: 'Spanish (Spain)', espeak: 'es', fixtureId: 'es-es-article-v1' },
  fr: { language: 'fr', code: 'f', voice: 'ff_siwis', label: 'French', espeak: 'fr-fr', fixtureId: 'fr-article-v1' },
  hi: { language: 'hi', code: 'h', voice: 'hf_alpha', label: 'Hindi', espeak: 'hi', fixtureId: 'hi-article-v1' },
  it: { language: 'it', code: 'i', voice: 'if_sara', label: 'Italian', espeak: 'it', fixtureId: 'it-article-v1' },
  'pt-BR': { language: 'pt-BR', code: 'p', voice: 'pf_dora', label: 'Brazilian Portuguese', espeak: 'pt-br', fixtureId: 'pt-br-article-v1' },
});
const MANDARIN_PROFILE = Object.freeze({
  language: 'zh-Hans', code: 'z', voice: 'zf_xiaobei', label: 'Mandarin Chinese',
  fixtureId: 'zh-hans-article-v1', frontend: 'Misaki 0.9.4 ZHG2P(version=None), Kokoro v1.0 legacy frontend',
});
const JAPANESE_PROFILE = Object.freeze({
  language: 'ja', code: 'j', voice: 'jf_alpha', label: 'Japanese', fixtureId: 'ja-article-v1',
  frontend: 'pyopenjtalk-plus 0.4.1.post10 g2p_mapping(predict_nani=False) readings; contiguous source coverage; unknown nodes require a valid recovered mapped reading or fixture-bound reviewed override; reading-only devoicing apostrophes are removed; Cutlet-derived HEPBURN/PUNCT table',
});
const unsupported = (reason, info = ENGLISH_INFO) => ({ ...info, status: 'unsupported', reason, backendEffective: 'none', capability: { gpuDispatchVerified: false, description: reason } });
function currentInfo() {
  if (!profile) return ENGLISH_INFO;
  if (profile.language === 'en') return ENGLISH_INFO;
  if (profile.code === 'z') return {
    voice: `Kokoro ${profile.label} (${profile.voice})`, precision: 'FP32',
    settings: {
      language: profile.language, threads: 1, speed: 1, sampleRate: 24000,
      runtime: 'kokoro-js 1.2.1 / Transformers.js 3.5.1', fixtureLanguage: profile.language,
      modelLanguage: profile.code, voicePreset: profile.voice, voiceSourceLanguage: profile.language,
      requestSegmentation: 'mandarin-sentences-v1',
      frontend: `${profile.frontend}; Pyodide 0.29.3 loads the local SHA-256-pinned bundle; Misaki provides phonemes without word-level alignment`,
      noise: 'Graph random noise; no public seed input',
    },
  };
  if (profile.code === 'j') return {
    voice: `Kokoro ${profile.label} (${profile.voice})`, precision: 'FP32',
    settings: {
      language: profile.language, threads: 1, speed: 1, sampleRate: 24000,
      runtime: 'kokoro-js 1.2.1 / Transformers.js 3.5.1', fixtureLanguage: profile.language,
      modelLanguage: profile.code, voicePreset: profile.voice, voiceSourceLanguage: profile.language,
      requestSegmentation: 'japanese-sentences-v1',
      frontend: `${profile.frontend}; Pyodide 314.0.8 fullStdLib=false; NumPy 2.4.6 and Pydantic 2.12.5; exact locked local wheels loaded once by Pyodide; source coverage enforced; optional reading overrides require reviewed fixture-bound manifest kokoro-ja-openjtalk-cutlet-review-v1; Open JTalk readings are not Misaki JAG2P-equivalent`,
      noise: 'Graph random noise; no public seed input',
    },
  };
  return {
    voice: `Kokoro ${profile.label} (${profile.voice})`,
    precision: 'FP32',
    settings: {
      language: profile.language, threads: 1, speed: 1, sampleRate: 24000, runtime: 'kokoro-js 1.2.1 / Transformers.js 3.5.1',
      fixtureLanguage: profile.language, modelLanguage: profile.code, voicePreset: profile.voice,
      voiceSourceLanguage: profile.language,
      frontend: `Misaki 0.9.4-compatible first-generation EspeakG2P; eSpeak NG 1.0.2 voice ${profile.espeak}; tie=^, preserve punctuation, remove language flags; ${profile.code === 'i' ? 'Italian dental d encoded as the base d token; ' : ''}unknown tokenizer symbols rejected; strict 512-token limit; no truncation`,
      noise: 'Graph random noise; no public seed input',
    },
  };
}
async function generate(chunk) {
  try {
    if (profile.code === 'j' || profile.code === 'z') {
      if (profile.code === 'j') setJapaneseSourceSpanId(chunk.id);
      const parts = [];
      for (const text of splitKokoroSentenceRequests(chunk.text, profile.language)) {
        const input = profile.code === 'z' ? text.replace(/\s+/gu, ' ') : text;
        const audio = await engine.generate(input, { voice: profile.voice, speed: 1 });
        parts.push(Float32Array.from(audio.audio));
      }
      if (!parts.length) throw new Error('Source span has no synthesis requests.');
      return { parts, sampleRate: 24000, completedChunkId: chunk.id };
    }
    const sourceText = chunk.text.replace(/\s+/gu, ' ');
    const audio = await engine.generate(sourceText, { voice: profile.voice, speed: 1 });
    return { parts: [Float32Array.from(audio.audio)], sampleRate: audio.sampling_rate, completedChunkId: chunk.id };
  } catch (error) {
    if (profile.language === 'en') throw error;
    throw new Error(`Kokoro ${profile.language} source span ${chunk.id}: ${String(error?.message ?? error)}`);
  }
}
async function initialize({ backend, probe, probeText, language = 'en', fixtureId }) {
  if (!['cpu', 'webgpu'].includes(backend)) return unsupported('Unknown backend');
  if (language === 'en') profile = { language: 'en', code: 'a', voice: 'af_heart', label: 'American English' };
  else profile = language === 'zh-Hans' ? MANDARIN_PROFILE : language === 'ja' ? JAPANESE_PROFILE : ESPEAK_PROFILES[language];
  if (!profile) return unsupported(`Kokoro ${language} requires the separate v1.0 Japanese or Mandarin frontend qualification.`);
  if (profile.language !== 'en' && fixtureId !== profile.fixtureId) {
    return unsupported(`Kokoro ${language} is pinned only to fixture ${profile.fixtureId}; received ${String(fixtureId)}.`, currentInfo());
  }
  if (profile.code === 'z') {
    try {
      await initializeMisakiMandarin();
    } catch (error) {
      return unsupported(`Mandarin frontend unavailable: ${String(error?.message ?? error)}`, currentInfo());
    }
  }
  if (profile.code === 'j') {
    try {
      await initializeJapaneseOpenJTalk();
    } catch (error) {
      return unsupported(`Japanese frontend unavailable: ${String(error?.message ?? error)}`, currentInfo());
    }
  }
  let gpu = backend === 'webgpu' ? await hardwareGpu() : null;
  if (backend === 'webgpu' && !gpu) return unsupported('No hardware WebGPU adapter is available', currentInfo());
  configureTransformers();
  engine = await KokoroTTS.from_pretrained('kokoro-82m', { dtype: 'fp32', device: backend === 'cpu' ? 'wasm' : 'webgpu' });
  const tokenizer = engine.tokenizer;
  configureKokoroPunctuation(tokenizer.model.tokens_to_ids);
  engine.tokenizer = (text, options) => {
    for (const symbol of text) if (!tokenizer.model.tokens_to_ids.has(symbol)) throw new Error('Unknown Kokoro phoneme: ' + JSON.stringify(symbol));
    const result = tokenizer(text, { ...options, truncation: false });
    if (result.input_ids.dims.at(-1) > 512) throw new Error('Kokoro input exceeds 512 tokens; refusing silent truncation');
    return result;
  };
  if (backend === 'webgpu') gpu = await verifySelectedGpu();
  let count = 0;
  if (probe) {
    const hook = backend === 'webgpu' ? dispatchProbe() : null;
    try { const out = await generate({ id: 0, text: probeText }); if (!out.parts[0].length || !out.parts[0].every(Number.isFinite)) throw new Error('Invalid probe PCM'); }
    finally { count = hook?.stop() ?? 0; }
    if (backend === 'webgpu' && !count) return unsupported('No actual WebGPU compute dispatch observed during synthesis', currentInfo());
  }
  const info = currentInfo();
  return { ...info, settings: { ...info.settings, fixtureId, executionProviders: backend === 'cpu' ? ['wasm'] : ['webgpu'] }, status: 'measured',
    backendEffective: backend === 'cpu' ? 'cpu/wasm' : 'webgpu+wasm', gpu,
    capability: { gpuDispatchVerified: backend === 'cpu' ? null : count > 0,
      description: backend === 'cpu' ? 'Explicit single-thread WASM provider.' : `Observed ${count} dispatches in separate untimed synthesis. CPU preprocessing and possible WASM operators; CPU-readable output. Hooks removed before timing.` } };
}
self.onmessage = async ({ data }) => {
  try {
    let value;
    if (data.action === 'initialize') value = await initialize(data.options);
    else if (data.action === 'generate') value = await generate(data.chunk);
    else if (data.action === 'dispose') { await engine?.model.dispose(); engine = null; profile = null; value = null; }
    else throw new Error('Unknown Kokoro action');
    self.postMessage({ id: data.id, value }, value?.parts?.map(x => x.buffer) ?? []);
  } catch (error) { self.postMessage({ id: data.id, error: String(error?.message ?? error) }); }
};
