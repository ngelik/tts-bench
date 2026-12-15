// Official heart-nano DSP browser implementation, pinned to the demo revision.
const REV = 'f6530fa957464dcf6960479fa1ab383f5c041f5d';
const ROOT = `/models/sano-web-heartnano-dsp/${REV}/web/`;
let frontend, voice, meta;
async function get(name) {
  const r = await fetch(ROOT + name);
  if (!r.ok) throw Error('Missing heart-nano asset: ' + name);
  return new Uint8Array(await r.arrayBuffer());
}
function tokenize(text) {
  const r = frontend.textToIds(text);
  if (
    !Array.isArray(r.ids) ||
    r.ids.length < 3 ||
    r.ids.length > 207 ||
    r.ids[0] !== 1 ||
    r.ids.at(-1) !== 2 ||
    /\S/u.test(r.dropped || '')
  )
    throw Error('heart-nano frontend rejected or dropped phonemes: ' + (r.dropped || ''));
  return r.ids;
}
function pieces(text) {
  const p = self.SanoRobotTrellisText.splitChunks(text);
  self.SanoRobotTrellisText.assertCoverage(text, p);
  return p;
}
async function initialize(data) {
  if (data.key !== 'heartnano-dsp' || data.language !== 'en') throw Error('Invalid heart-nano profile');
  importScripts(
    '/web/sano/robot-trellis-text.js',
    ROOT + 'snt_g2p.js',
    ROOT + 'trellis_frontend.js',
    ROOT + 'heartnano_dsp.js',
  );
  const handler = self.onmessage;
  let g2p;
  try {
    g2p = await self.SaanoG2P({ locateFile: (f) => ROOT + f });
  } finally {
    self.onmessage = handler;
  }
  if (g2p._snt_g2p_init() !== 0) throw Error('heart-nano G2P initialization failed');
  frontend = self.SaanoTrellisFrontend.createFrontend({ module: g2p });
  meta = JSON.parse(new TextDecoder().decode(await get('voices/heartnano-dsp/meta.json')));
  if (meta.runtime !== 'nano_dsp_js' || meta.params !== 104215 || meta.sample_rate !== 24000)
    throw Error('Unexpected heart-nano metadata');
  const [front, dsp] = await Promise.all([
    get('voices/heartnano-dsp/' + meta.front),
    get('voices/heartnano-dsp/' + meta.dsp),
  ]);
  voice = self.SaanoNanoDsp.createVoice({ meta, front, dsp });
  if (data.probe) {
    const r = voice.synthesize(tokenize(pieces(data.probeText || 'A short browser speech check.')[0]));
    if (!r.pcm.length || !r.pcm.every(Number.isFinite)) throw Error('Invalid heart-nano probe PCM');
  }
  return {
    status: 'measured',
    backendEffective: 'cpu',
    voice: 'heart-nano 104k',
    precision: 'INT8 front and FP32 DSP decoder',
    settings: {
      runtime: 'official heartnano_dsp JavaScript and eSpeak WASM',
      modelRevision: REV,
      voiceKey: 'heartnano-dsp',
      language: 'en',
      sampleRate: 24000,
      seed: meta.seed,
      executionProviders: ['javascript', 'wasm'],
      callPattern: 'Official 120-character splitting and one DSP synthesis per piece.',
    },
    capability: {
      gpuDispatchVerified: false,
      description: 'Official JavaScript synthesis and WebAssembly phonemization on CPU.',
    },
  };
}
self.onmessage = async ({ data }) => {
  try {
    if (data.action === 'initialize') self.postMessage({ id: data.id, value: await initialize(data) });
    else if (data.action === 'audit') {
      let maxIds = 0,
        count = 0;
      for (const c of data.chunks)
        for (const p of pieces(c.text)) {
          maxIds = Math.max(maxIds, tokenize(p).length);
          count++;
        }
      self.postMessage({
        id: data.id,
        value: {
          spans: data.chunks.length,
          pieces: count,
          maxIds,
          unknown: [],
          removedParenthesizedTags: [],
        },
      });
    } else if (data.action === 'generate') {
      let count = 0;
      for (const p of pieces(data.chunk.text)) {
        const r = voice.synthesize(tokenize(p));
        if (!(r.pcm instanceof Float32Array) || !r.pcm.length || r.sampleRate !== 24000)
          throw Error('Invalid heart-nano PCM');
        count += r.pcm.length;
        self.postMessage({ id: data.id, event: 'pcm', samples: r.pcm }, [r.pcm.buffer]);
      }
      if (!count) throw Error('Empty heart-nano output');
      self.postMessage({ id: data.id, value: { sampleRate: 24000, completedChunkId: data.chunk.id } });
    } else throw Error('Unknown heart-nano action');
  } catch (e) {
    self.postMessage({ id: data.id, error: String(e?.message ?? e) });
  }
};
