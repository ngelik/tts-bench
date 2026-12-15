// Pinned official browser modules are staged as same-origin assets, not bundled.
const REVISION = 'f6530fa957464dcf6960479fa1ab383f5c041f5d';
const ROOT = `/models/sano-web-runtime/${REVISION}/web/`;
let voice, meta, key, language, g2p, config;
async function getBytes(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Sano asset unavailable: ${path} (${response.status})`);
  return new Uint8Array(await response.arrayBuffer());
}
async function initialize(data) {
  key = data.key;
  language = data.language;
  if (!/^[a-z]+-nano$/.test(key) && key !== 'en-hfc-26k') throw new Error('Invalid voice key');
  const base = `/models/sano-web-${key}/${REVISION}/web/voices/${key}/`;
  meta = JSON.parse(new TextDecoder().decode(await getBytes(base + 'meta.json')));
  if (meta.key !== key || meta.frontend?.type !== 'piper-espeak' || meta.sample_rate !== 24000)
    throw new Error('Unexpected Sano nano metadata');
  const expected = language === 'en' ? (key === 'kristin-nano' ? 'en' : 'en-us') : language.split('-')[0];
  if (meta.frontend.espeak_voice !== expected)
    throw new Error('Sano eSpeak voice does not match fixture language');
  const handler = self.onmessage;
  importScripts(ROOT + 'snt_g2p_piper18.js');
  g2p = await self.SaanoG2PPiper18({ locateFile: (p) => ROOT + p });
  self.onmessage = handler;
  config = JSON.parse(new TextDecoder().decode(await getBytes(base + 'piper-phoneme-config.json')));
  const { loadPiperNanoVoice } = await import(ROOT + 'nano_piper_voice.js');
  const loadVoice =
    key === 'en-hfc-26k' ? (await import(ROOT + 'tiny_voice.js')).loadTinyVoice : loadPiperNanoVoice;
  voice = await loadVoice({
    meta,
    g2p,
    readFile: (name) => {
      if (!/^[a-zA-Z0-9_.-]+$/.test(name)) throw new Error('Invalid Sano asset name');
      return getBytes(base + name);
    },
  });
  if (data.probe) {
    const r = voice.synthesize(data.probeText || 'A short browser speech check.');
    if (!r.samples.length || !r.samples.every(Number.isFinite))
      throw new Error('Invalid Sano nano probe PCM');
  }
  return {
    status: 'measured',
    backendEffective: 'cpu',
    voice: key,
    precision: meta.weights,
    settings: {
      runtime: 'official sanoTTS browser JS and Piper 1.8 eSpeak WASM',
      modelRevision: REVISION,
      voiceKey: key,
      language,
      espeakVoice: meta.frontend.espeak_voice,
      sampleRate: 24000,
      seed: '2236265385529901705',
      executionProviders: ['javascript', 'wasm'],
      callPattern: 'Official stream per canonical source chunk; Piper sentence splitting retained.',
    },
    capability: {
      gpuDispatchVerified: false,
      description: 'Official JavaScript neural synthesis and WebAssembly phonemization on CPU.',
    },
  };
}
self.onmessage = async ({ data }) => {
  try {
    if (data.action === 'initialize') {
      const value = await initialize(data);
      self.postMessage({ id: data.id, value });
    } else if (data.action === 'audit') {
      if (!voice || !Array.isArray(data.chunks))
        throw new Error('Audit requires initialized voice and chunks');
      const setVoice = g2p.cwrap('snt_g2p_set_voice', 'number', ['string', 'number']);
      if (setVoice(meta.frontend.espeak_voice, Number(meta.frontend.g2p_voice_slot ?? 0)) !== 0)
        throw new Error('eSpeak voice selection failed');
      const call = g2p.cwrap('snt_g2p_piper18_text', 'number', ['number', 'number', 'number']);
      const out = g2p._malloc(32768),
        unknown = new Set(),
        tags = new Set();
      let maxIds = 0;
      try {
        for (const chunk of data.chunks) {
          const size = g2p.lengthBytesUTF8(chunk.text.trim()) + 1,
            ptr = g2p._malloc(size);
          try {
            g2p.stringToUTF8(chunk.text.trim(), ptr, size);
            const n = call(ptr, out, 32768);
            if (n < 0 || n >= 32767) throw new Error('Piper G2P failed or hit output capacity');
            const raw = g2p.UTF8ToString(out, n);
            if ((raw.match(/\([^)]+\)/gu) ?? []).some((tag) => !/^\([a-z-]+\)$/.test(tag)))
              throw Error('Unexpected IPA annotation');
            for (const tag of raw.match(/\([^)]+\)/gu) ?? []) tags.add(tag);
            const clean = raw.replace(/\([^)]+\)/gu, '').normalize('NFD');
            for (const cp of clean)
              if (!Object.hasOwn(config.phoneme_id_map, cp) && !/\s/u.test(cp)) unknown.add(cp);
            const sentences = voice.sentences(chunk.text);
            if (!sentences.length || sentences.some((ids) => ids.length <= 2))
              throw new Error('Piper frontend emitted empty sentence');
            maxIds = Math.max(maxIds, ...sentences.map((ids) => ids.length));
          } finally {
            g2p._free(ptr);
          }
        }
      } finally {
        g2p._free(out);
      }
      self.postMessage({
        id: data.id,
        value: {
          spans: data.chunks.length,
          maxIds,
          unknown: [...unknown],
          removedParenthesizedTags: [...tags],
        },
      });
    } else if (data.action === 'generate') {
      if (!voice || !data.chunk?.text) throw new Error('Sano nano is uninitialized or received empty text');
      let count = 0;
      for (const part of voice.stream(data.chunk.text)) {
        if (!(part.samples instanceof Float32Array) || !part.samples.length)
          throw new Error('Empty Sano nano PCM');
        count += part.samples.length;
        const pcm = part.samples.slice();
        self.postMessage({ id: data.id, event: 'pcm', samples: pcm }, [pcm.buffer]);
      }
      if (!count) throw new Error('Sano nano emitted no PCM');
      self.postMessage({
        id: data.id,
        value: { sampleRate: voice.sampleRate, completedChunkId: data.chunk.id },
      });
    } else throw new Error('Unknown Sano nano worker action');
  } catch (e) {
    self.postMessage({ id: data.id, error: String(e?.message ?? e) });
  }
};
