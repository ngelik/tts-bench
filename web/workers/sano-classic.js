// Original benchmark integration of pinned upstream SanoTTS WASM interfaces.
const ROOT = '/models/sano-classic/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/';
const MAX_IDS = 1024,
  MAX_SECONDS = 120;
let g2p, voice, meta, profile, front, decoder, special, normalizeChineseNumbers;
async function bytes(path) {
  const response = await fetch(ROOT + path);
  if (!response.ok) throw Error(`Asset ${path}: HTTP ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}
async function json(path) {
  return JSON.parse(new TextDecoder().decode(await bytes(path)));
}
function widen(input, dims) {
  const h = dims.meta_bytes,
    n = dims.weight_floats;
  if (!Number.isInteger(h) || !Number.isInteger(n) || h < 0 || n <= 0 || input.length !== h + 2 * n)
    throw Error('Invalid f16 voice blob');
  const out = new Uint8Array(h + 4 * n);
  out.set(input.subarray(0, h));
  const src = new DataView(input.buffer, input.byteOffset + h, 2 * n),
    dst = new DataView(out.buffer, h, 4 * n);
  for (let i = 0; i < n; i++) {
    const b = src.getUint16(i * 2, true),
      e = (b >> 10) & 31,
      f = b & 1023,
      s = b & 32768 ? -1 : 1;
    const v =
      e === 0 ? s * f * 2 ** -24 : e === 31 ? (f ? NaN : s * Infinity) : s * 2 ** (e - 25) * (1024 + f);
    dst.setFloat32(i * 4, v, true);
  }
  return out;
}
function checkIdCount(n) {
  const modelLimit = meta.front_dims?.d_max_tokens;
  if (!Number.isSafeInteger(modelLimit) || n <= 0 || n >= MAX_IDS || n > modelLimit) {
    const error = Error(`Phoneme count ${n} exceeds safe runtime/model limits (${MAX_IDS - 1}/${modelLimit})`);
    if (n > modelLimit && n < MAX_IDS) error.overModelLimit = true;
    throw error;
  }
}
function setVoice() {
  const set = g2p.cwrap('snt_g2p_set_voice', 'number', ['string', 'number']);
  const rc = set(meta.espeak_voice, meta.g2p_voice_slot);
  if (rc !== 0) throw Error(`Voice selection failed: ${rc}`);
}
async function idsFor(text) {
  if (typeof text !== 'string' || !text.trim()) throw Error('Empty source text');
  if (meta.phoneme_type === 'pinyin') {
    // The upstream frontend deliberately drops unknown characters and phonemes.
    // Reject letters/numbers without a reading after its numeric expansion.
    const normalized = normalizeChineseNumbers(text);
    const chars = Array.from(normalized);
    const readings = special.lexicon.syllables(normalized);
    if (chars.length !== readings.length) throw Error('Chinese reading alignment mismatch');
    const missingCharacters = [
      ...new Set(
        chars.filter(
          (ch, i) => /[\p{L}\p{N}]/u.test(ch) && !readings[i] && !Object.hasOwn(meta.phoneme_id_map, ch),
        ),
      ),
    ];
    if (missingCharacters.length) throw Error(`Chinese frontend cannot read: ${missingCharacters.join(' ')}`);
    const result = special.textToIds(text, meta.phoneme_id_map);
    if (result.missing || result.unmapped?.length)
      throw Error(`Unmapped Chinese phonemes: ${result.unmapped}`);
    const ids = Int32Array.from(result.ids);
    checkIdCount(ids.length);
    return ids;
  }
  if (meta.espeak_voice === 'ar') text = special.diacritize(text);
  setVoice();
  if (meta.espeak_voice === 'ru') await special.prepare(g2p, text);
  const size = g2p.lengthBytesUTF8(text) + 1,
    p = g2p._malloc(size),
    q = g2p._malloc(MAX_IDS * 4);
  try {
    g2p.stringToUTF8(text, p, size);
    const n = g2p._snt_g2p_text_to_ids(p, q, MAX_IDS);
    checkIdCount(n);
    return new Int32Array(g2p.HEAP32.buffer, q, n).slice();
  } finally {
    g2p._free(p);
    g2p._free(q);
  }
}
function heap(data) {
  const ptr = voice._malloc(data.byteLength);
  if (!ptr) throw Error('WASM allocation failed');
  voice.HEAPU8.set(data, ptr);
  return ptr;
}
async function init(options) {
  profile = options.profile;
  if (options.backend !== 'cpu' || !profile?.voiceKey) throw Error('Invalid profile/backend');
  meta = await json(`voices/${profile.voiceKey}/meta.json`);
  if (
    meta.key !== profile.voiceKey ||
    meta.sample_rate !== 22050 ||
    !Number.isFinite(meta.length_scale) ||
    meta.length_scale <= 0
  )
    throw Error('Voice metadata mismatch');
  const expected = {
    vi: 'vi',
    id: 'id',
    ne: 'ne',
    hi: 'hi',
    'zh-Hans': null,
    de: 'de',
    fr: 'fr',
    'es-ES': 'es',
    it: 'it',
    'pt-BR': 'pt-br',
    ru: 'ru',
    cs: 'cs',
    ro: 'ro',
    tr: 'tr',
    ar: 'ar',
    pl: 'pl',
  };
  if (
    meta.espeak_voice !== expected[profile.language] ||
    (profile.language === 'zh-Hans') !== (meta.phoneme_type === 'pinyin')
  )
    throw Error('Voice language or phoneme type mismatch');
  [front, decoder] = await Promise.all([
    bytes(`voices/${profile.voiceKey}/${meta.front || 'front_f32.bin'}`),
    bytes(`voices/${profile.voiceKey}/${meta.dec || 'dec_f32.bin'}`),
  ]);
  if (meta.weights === 'f16') {
    front = widen(front, meta.front_dims);
    decoder = widen(decoder, meta.dec_dims);
    for (const [data, expected] of [
      [front, meta.front_widened_sha256],
      [decoder, meta.dec_widened_sha256],
    ]) {
      if (!expected) throw Error('Missing widened weight digest');
      const digest = [...new Uint8Array(await crypto.subtle.digest('SHA-256', data))]
        .map((x) => x.toString(16).padStart(2, '0'))
        .join('');
      if (digest !== expected) throw Error('Widened weight digest mismatch');
    }
  } else if (meta.weights && meta.weights !== 'f32') throw Error('Unsupported voice precision');
  importScripts(ROOT + 'snt_voice.js');
  voice = await SaanoVoice({ locateFile: (path) => ROOT + path });
  if (meta.phoneme_type !== 'pinyin') {
    importScripts(ROOT + 'snt_g2p.js');
    g2p = await SaanoG2P({ locateFile: (path) => ROOT + path });
    if (g2p._snt_g2p_init() !== 0) throw Error('G2P init failed');
  }
  if (meta.espeak_voice === 'ru') {
    const { RuLexicon } = await import(ROOT + 'ru_lexicon.js');
    const archive = await json('g2p-lazy/ru/archive.json');
    special = new RuLexicon({
      baseUrl: ROOT + 'g2p-lazy/ru',
      fetchText: async (path) => {
        if (!Object.hasOwn(archive, path)) throw Error(`Missing Russian shard ${path}`);
        return archive[path];
      },
    });
    await special.init(g2p);
  }
  if (meta.espeak_voice === 'ar') {
    const { loadTashkeel } = await import(ROOT + 'tashkeel/tashkeel.mjs');
    special = await loadTashkeel(ROOT + 'tashkeel/', (url, opts) => fetch(url, opts));
  }
  if (meta.phoneme_type === 'pinyin') {
    const { loadZhG2P, numbersToWords } = await import(ROOT + 'g2p-lazy/zh/zh_g2p.mjs');
    normalizeChineseNumbers = numbersToWords;
    special = await loadZhG2P(ROOT + 'g2p-lazy/zh/', (url, opts) => fetch(url, opts));
  }
  if (options.probe) {
    const p = await synth({ id: 0, text: options.probeText });
    if (!p.parts[0].every(Number.isFinite)) throw Error('Probe produced invalid PCM');
  }
  return {
    status: 'measured',
    backendEffective: 'cpu',
    voice: `Sano ${profile.voiceKey}`,
    precision: meta.weights === 'f16' ? 'FP16 storage widened to FP32' : 'FP32',
    settings: {
      ...profile,
      espeakVoice: meta.espeak_voice,
      frontend:
        meta.phoneme_type === 'pinyin'
          ? 'pinyin lexicon'
          : meta.espeak_voice === 'ru'
            ? 'espeak with Russian stress lexicon'
            : meta.espeak_voice === 'ar'
              ? 'Arabic tashkeel and espeak'
              : 'espeak',
      lengthScale: meta.length_scale,
      sampleRate: meta.sample_rate,
      maxSeconds: MAX_SECONDS,
      maxPhonemeIds: MAX_IDS,
      maxPieceCharacters: pieceLimit(),
      overflowPolicy: 'Re-phonemize at an internal whitespace boundary or reject',
      maxModelTokens: meta.front_dims.d_max_tokens,
      executionProviders: ['wasm'],
      revision: 'f6530fa957464dcf6960479fa1ab383f5c041f5d',
    },
    capability: {
      gpuDispatchVerified: null,
      description: 'Pinned Sano classic CPU WebAssembly; no GPU dispatch.',
    },
  };
}
function pieceLimit() {
  return meta?.phoneme_type === 'pinyin' || ['vi', 'hi', 'id'].includes(meta?.espeak_voice) ? 64 : 120;
}
// Keep every UTF-16 source unit in order. The 120-character piece limit follows
// the upstream demo; Chinese, Vietnamese, Hindi and Indonesian use 64 to stay within its model token limit; prefer a space without dropping it, and avoid splitting a
// surrogate pair. Each piece is additionally checked against the model limit.
function splitText(text) {
  const out = [];
  const max = pieceLimit();
  const min = Math.floor(max / 3);
  while (text.length > max) {
    // Keep a numeric expression intact, including decimal/group separators.
    const protectedRanges = [...text.matchAll(/\p{Nd}+(?:[.,，．]\p{Nd}+)*/gu)].map((match) => [
      match.index,
      match.index + match[0].length,
    ]);
    const safe = (cut) => !protectedRanges.some(([start, end]) => start < cut && cut < end);
    let cut = -1;
    for (let i = min; i <= max; i++) {
      if (/[\s,;:，；：、。！？.!?]/u.test(text[i - 1]) && safe(i)) cut = i;
    }
    if (cut < 0) {
      cut = max;
      while (cut > 0 && !safe(cut)) cut--;
      if (cut === 0) throw Error('Numeric expression exceeds frontend piece limit');
    }
    if (cut < text.length && /[\uD800-\uDBFF]/.test(text[cut - 1]) && /[\uDC00-\uDFFF]/.test(text[cut]))
      cut--;
    if (cut <= 0) throw Error('Cannot split source text safely');
    out.push(text.slice(0, cut));
    text = text.slice(cut);
  }
  if (text) out.push(text);
  return out;
}
// Retry only model-limit overflows, splitting at a word boundary, never clipping IDs.
async function* utterances(text) {
  for (const piece of splitText(text)) {
    if (!piece.trim()) continue;
    try {
      yield await idsFor(piece);
    } catch (error) {
      if (!error.overModelLimit) throw error;
      const candidates = [...piece.matchAll(/\s+/gu)].map(m => m.index)
        .filter(i => piece.slice(0, i).trim() && piece.slice(i).trim());
      if (!candidates.length) throw error;
      const distance = i => Math.abs(i - piece.length / 2);
      const cut = candidates.sort((a, b) => distance(a) - distance(b))[0];
      yield* utterances(piece.slice(0, cut));
      yield* utterances(piece.slice(cut));
    }
  }
}
async function synth(chunk, requestId) {
  const parts = [];
  for await (const ids of utterances(chunk.text)) {
    const ptrs = [];
    try {
      for (const b of [front, decoder, new Uint8Array(ids.buffer, ids.byteOffset, ids.byteLength)])
        ptrs.push(heap(b));
      const cap = 22050 * MAX_SECONDS,
        out = voice._malloc(cap * 4);
      if (!out) throw Error('Output allocation failed');
      ptrs.push(out);
      const n = voice._snt_voice_synthesize(...ptrs.slice(0, 3), ids.length, meta.length_scale, out, cap);
      if (n <= 0 || n >= cap) throw Error(`Synthesis output at invalid/capped length ${n}`);
      const pcm = new Float32Array(n);
      pcm.set(voice.HEAPF32.subarray(out >> 2, (out >> 2) + n));
      parts.push(pcm);
      if (parts.length === 1 && requestId !== undefined)
        self.postMessage({ id: requestId, event: 'first-pcm' });
    } finally {
      for (const p of ptrs) voice._free(p);
    }
  }
  if (!parts.length) throw Error('Empty synthesis output');
  return { parts, sampleRate: 22050, completedChunkId: chunk.id };
}
const rpc = async ({ data }) => {
  try {
    let value;
    if (data.action === 'initialize') {
      value = await init(data.options);
    } else if (data.action === 'generate') {
      value = await synth(data.chunk, data.id);
    } else if (data.action === 'diagnostic') {
      if (data.options?.action !== 'frontend-audit' || !Array.isArray(data.options.chunks)) {
        throw Error('Expected frontend-audit chunks');
      }
      value = [];
      for (const chunk of data.options.chunks) {
        const counts = [];
        for await (const ids of utterances(chunk.text)) counts.push(ids.length);
        value.push({
          id: chunk.id,
          characters: chunk.text.length,
          pieceCount: counts.length,
          phonemeCounts: counts,
        });
      }
    } else if (data.action === 'dispose') {
      g2p = voice = meta = front = decoder = special = null;
      value = null;
    } else {
      throw Error('Unknown action');
    }
    self.postMessage({ id: data.id, value }, value?.parts?.map((p) => p.buffer) || []);
  } catch (error) {
    self.postMessage({ id: data.id, error: String(error?.message || error) });
  } finally {
    // Emscripten's worker setup can replace our handler.
    self.onmessage = rpc;
  }
};
self.onmessage = rpc;
