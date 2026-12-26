import { japaneseText, readings, checkUtterances } from './japanese-text.mjs';

let speaker, engine;
const encoder = new TextEncoder();

async function loadKoyori() {
  const bytes = Uint8Array.from(atob(self.koyori.nanoWasm), c => c.charCodeAt(0));
  const unavailable = () => 8;
  const { instance } = await WebAssembly.instantiate(bytes, { wasi_snapshot_preview1: {
    proc_exit() { throw new Error('Koyori WASI exit'); },
    fd_close: unavailable, fd_write: unavailable, fd_seek: unavailable, fd_fdstat_get: unavailable,
  } });
  instance.exports._initialize();
  return instance.exports;
}

function render(kana) {
  const input = encoder.encode(kana + '\0');
  if (input.length > 1025) throw new Error('Koyori input overflow');
  new Uint8Array(engine.memory.buffer, engine.text(), input.length).set(input);
  const n = engine.render();
  if (n <= 0 || engine.phones() > 64 || engine.phones() < 1) {
    const details = new Uint8Array(engine.memory.buffer, engine.detail(), 256);
    throw new Error('Koyori render ' + n + ' for ' + kana + ': ' +
      new TextDecoder().decode(details.subarray(0, details.indexOf(0))));
  }
  return Float32Array.from(new Int16Array(engine.memory.buffer, engine.pcm(), n), x => x / 32768);
}

function generate({ text, id }, request) {
  const input = japaneseText(text);
  const parts = [];
  function receive(pcm) {
    if (!(pcm instanceof Float32Array) || !pcm.length) throw new Error('Missing Japanese PCM');
    if (!parts.length && request !== undefined) self.postMessage({ id: request, event: 'first-pcm' });
    parts.push(pcm);
  }
  if (engine) {
    for (const kana of readings(input, self.toKana, self.koyori.ids)) receive(render(kana));
  } else {
    const { audio, sampleRate, phonemes } = speaker.speak(input, { voice: 'yamato', speed: 1 });
    receive(audio);
    if (sampleRate !== 24000) throw new Error('Unexpected chibi-tts output rate');
    checkUtterances(input, phonemes);
  }
  if (!parts.length) throw new Error('No speech for Japanese span ' + id);
  return { parts, sampleRate: 24000, completedChunkId: id };
}

async function initialize({ model, backend, language, fixtureId, probe, probeText }) {
  if (language !== 'ja' || fixtureId !== 'ja-article-v1') throw new Error('Japanese article required');
  const nano = model === 'koyori-tts-nano';
  const info = {
    voice: nano ? 'Koyori' : 'yamato',
    precision: nano ? 'A34 row INT8, browser reader' : 'INT4 GGUF voice and reader',
    settings: {
      language, threads: 1, sampleRate: 24000, executionProviders: ['wasm'],
      normalization: 'Japanese numbers and notation v1',
      frontend: nano ? 'Koyori browser reader, punctuation then balanced groups up to 28 morae' :
        'chibi-yomi INT4 with words.tsv, Speaker.speak speed 1 with upstream span peak limiter',
    },
  };
  if (backend !== 'cpu') {
    const reason = 'The official Japanese WASM runtime has no WebGPU kernels.';
    return { ...info, status: 'unsupported', reason, backendEffective: 'none',
      capability: { gpuDispatchVerified: false, description: reason } };
  }
  if (nano) engine = await loadKoyori();
  else {
    const { load } = await import('/runtimes/chibi-runtime/0.6.0/js/tts.mjs');
    const { build } = await import('/runtimes/chibi-runtime/0.6.0/js/load.mjs');
    speaker = await load('chibi-tts:int4', { base: '/models/chibi-tts-int4' });
    info.settings.simd = build;
    if (speaker.sampleRate !== 24000 || !speaker.voices.includes('yamato')) throw new Error('Wrong chibi voice model');
  }
  if (probe) generate({ text: probeText });
  return { ...info, backendEffective: 'cpu/wasm', status: 'measured',
    capability: { gpuDispatchVerified: null, description: 'Single-threaded CPU WebAssembly, 24 kHz mono PCM.' } };
}

self.onmessage = async ({ data }) => {
  try {
    let value;
    if (data.action === 'initialize') value = await initialize(data.options);
    else if (data.action === 'generate') value = generate(data.chunk, data.id);
    else if (data.action === 'dispose') {
      speaker?.synthesizer.free();
      speaker?.reader.free();
      engine = speaker = null;
    } else throw new Error('Unknown Japanese worker action');
    self.postMessage({ id: data.id, value }, value?.parts?.map(p => p.buffer) ?? []);
  } catch (error) {
    self.postMessage({ id: data.id, error: String(error.message ?? error) });
  }
};
