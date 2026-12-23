import createMini from '/runtimes/neutts-mini-1/mini.mjs';
import { fetchModelAsset } from '../cache-model-asset.mjs';
import { miniLanguage, miniSegments, miniVoices } from './neutts-mini-profile.mjs';

const revision = '0d00c58515ae2063ef41a9781a64005a0bab6ed0';
const file = path => fetchModelAsset('/models/neutts-mini-1/' + path, revision);
let runtime, language, iso;

function call(name, text) {
  const error = runtime.ccall(name, 'string', ['string', 'string'], [iso, text]);
  if (error) throw new Error('NeuTTS Mini 1 ' + name + ': ' + error);
}

function generate({ text, id }, request) {
  const parts = [];
  runtime.receive = pcm => {
    if (!parts.length && request !== undefined) self.postMessage({ id: request, event: 'first-pcm' });
    parts.push(pcm);
  };
  try {
    for (const segment of miniSegments(text, language)) {
      const before = parts.length;
      call('speak', segment);
      if (parts.length === before) throw new Error('Mini 1 returned no PCM');
    }
  } finally { runtime.receive = null; }
  return { parts, sampleRate: 24000, completedChunkId: id };
}

async function initialize(options) {
  language = miniLanguage(options.fixtureId, options.language);
  iso = language.split('-')[0];
  const voice = miniVoices[language];
  const info = { voice, precision: 'GGUF Q8_0 backbone and decoder', settings: {
    language, iso, threads: 4, sampleRate: 24000, seed: 42, runtime: 'NeuTTS 2.0.0 / Emscripten 4.0.23',
    frontend: 'NeuTTS native normaliser, ICU 78.3, Chinese G2P and Open JTalk',
    spanPolicy: 'Word boundaries within each chunk, up to 160 UTF-16 units (ko 76, ja 54, zh 52)',
    executionProviders: ['wasm'], telemetry: false,
  }};
  if (options.backend !== 'cpu') {
    const reason = 'Mini 1 GGUF uses CPU/WASM only';
    return { ...info, status: 'unsupported', backendEffective: 'none', reason,
      capability: { gpuDispatchVerified: false, description: reason } };
  }
  if (!self.crossOriginIsolated) throw new Error('Mini 1 needs shared memory');
  runtime = await createMini();
  async function mount(path, target) {
    const data = new Uint8Array(await (await file(path)).arrayBuffer());
    runtime.FS.mkdirTree(target.slice(0, target.lastIndexOf('/')) || '/');
    runtime.FS.writeFile(target, data);
  }
  const name = voice.toLowerCase();
  const stock = (await (await file('voices.json')).json())[name];
  if (stock.language !== iso || !stock.transcript) throw new Error('Wrong Mini 1 voice');
  for (const part of ['backbone', 'decoder']) await mount('neutts-' + part + '-q8_0.gguf', '/' + part + '.gguf');
  await mount(name + '.mtv', '/voice.mtv');
  for (const dir of ['base', 'english', 'french', 'german', 'spanish', 'portuguese', 'korean']) {
    await mount(dir + '/acronyms.txt', '/data/' + dir + '/acronyms.txt');
  }
  if (iso === 'zh') await mount('zh_g2p.bin', '/data/zh_g2p.bin');
  if (iso === 'ja') {
    for (const path of ['char.bin', 'matrix.bin', 'sys.dic', 'unk.dic']) {
      await mount('japanese/' + path, '/data/japanese/' + path);
    }
  }
  call('init', stock.transcript);
  if (options.probe) generate({ text: options.probeText });
  return { ...info, status: 'measured', backendEffective: 'cpu/wasm',
    capability: { gpuDispatchVerified: null, description: 'ggml CPU only, streamed 24 kHz PCM via WebAssembly SIMD and pthreads.' } };
}

self.onmessage = async ({ data }) => {
  try {
    let value;
    if (data.action === 'initialize') value = await initialize(data.options);
    else if (data.action === 'generate') value = generate(data.chunk, data.id);
    else if (data.action === 'dispose') runtime?._cleanup();
    else throw new Error('Unknown Mini 1 action');
    self.postMessage({ id: data.id, value }, value?.parts?.map(part => part.buffer) ?? []);
  } catch (error) {
    self.postMessage({ id: data.id, error: String(error?.message ?? error) });
  }
};
