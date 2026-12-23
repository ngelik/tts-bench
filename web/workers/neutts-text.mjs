import { normalizeMms } from '../mms/normalize.mjs';

// The original full English fixture omits language in its legacy receipt.
export function resolveEnglish(fixtureId, language) {
  if (fixtureId !== 'english-20k-v1' || (language !== undefined && language !== 'en')) {
    throw new Error('NeuTTS requires the registered English article');
  }
  return 'en';
}

export const nanoTranslations = {
  'nano-french': { language: 'fr', locale: 'fr-fr', voice: 'Juliette', fixture: 'fr-article-v1',
    revision: '79ba1f67cba2ea3f25f428362f8392d51f92af2a' },
  'nano-german': { language: 'de', locale: 'de', voice: 'Greta', fixture: 'de-article-v1',
    revision: 'cc687c9510bf4d7b007a476a6038d662759452c6' },
  'nano-spanish': { language: 'es-ES', locale: 'es', voice: 'Mateo', fixture: 'es-es-article-v1',
    revision: 'cc6803185bdaabb1e0e6ec4d47dfb2f3d0b44749' },
};

export function resolveLanguage(profile, fixtureId, language) {
  if (!Object.hasOwn(nanoTranslations, profile)) return resolveEnglish(fixtureId, language);
  const expected = nanoTranslations[profile];
  if (fixtureId !== expected.fixture || language !== expected.language) throw new Error('Wrong NeuTTS article for ' + profile);
  return language;
}

const layouts = {
  dave: ['dave', 372, 448, 372],
  emily: ['emily', 628, 704, 402],
  juliette: ['voice_actor_fem', 628, 704, 405],
  greta: ['fleurs_fem_1', 628, 704, 199],
  mateo: ['voiceactor_male', 628, 704, 318],
};

// The pinned, uncompressed ZIP members are little-endian IntStorage.
// Read only its raw conditioning codes. Never execute the pickle.
export function referenceCodes(buffer, voice) {
  if (!Object.hasOwn(layouts, voice)) throw new Error('Unknown NeuTTS reference');
  const [folder, nameOffset, offset, count] = layouts[voice];
  const member = folder + '/data/0';
  const data = new DataView(buffer);
  const end = offset + count * 4;
  if (new TextDecoder().decode(new Uint8Array(buffer, nameOffset, member.length)) !== member ||
      data.getUint32(end, true) !== 0x08074b50 || data.getUint32(end + 8, true) !== count * 4) {
    throw new Error('Unexpected reference layout');
  }
  const codes = Array.from({ length: count }, (_, i) => data.getInt32(offset + i * 4, true));
  if (codes.some(code => code < 0 || code > 65535)) throw new Error('Invalid reference code');
  return codes;
}

export function normalize2e(text) {
  if (!text.trim() || text.includes('<|')) throw new Error('Invalid 2E input');
  return text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').normalize('NFKC');
}

export async function phones(text, phonemize, locale = 'en-us') {
  const english = locale === 'en-us';
  const normalized = english ? normalizeMms(text) : text.normalize('NFC').replace(/[’‘]/gu, "'").trim();
  if (!normalized || normalized.includes('<|') || (english && /\d/.test(normalized))) throw new Error('Invalid NeuTTS source');
  // Keep times, decimals and thousands groups intact for the selected eSpeak voice.
  const pieces = english ? normalized.split(/([;:,.!?"()[\]]+)/u)
    : normalized.split(/((?:[;!?"«»“”„()[\]]|(?<!\d)[:,.]|[:,.](?!\d))+)/u);
  const output = [];
  for (const [i, piece] of pieces.entries()) {
    if (i % 2 || !piece.trim()) { output.push(piece); continue; }
    let ipa = (await phonemize(piece.trim(), locale)).join(' ').trim();
    if (!english) ipa = ipa.replace(/\([a-z]{2,3}(?:-[a-z]+)?\)/g, '').trim();
    if (locale === 'fr-fr') ipa = ipa.replaceAll('-', '');
    if (!ipa || /\d/.test(ipa)) throw new Error('Missing NeuTTS phonemes');
    output.push((piece.startsWith(' ') ? ' ' : '') + ipa + (piece.endsWith(' ') ? ' ' : ''));
  }
  return output.join('').replace(/\s+/gu, ' ').trim();
}

// A single NeuCodec code yields zero samples. Spanish v2 can reprocess
// that input once as two contiguous pieces, within the original span timer.
export function splitSingleton(text, choice) {
  const match = /^<\|speech_(\d{1,5})\|>$/.exec(choice.text);
  if (choice.finish_reason !== 'stop' || !match || Number(match[1]) > 65535) return null;
  const middle = text.length / 2;
  const boundaries = Array.from(text.matchAll(/\s+/gu), m => m.index)
    .filter(i => i >= middle / 2 && i <= middle * 1.5 && text.slice(0, i).trim() && text.slice(i).trim())
    .sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle));
  const at = boundaries.find(i => /[.!?]/u.test(text[i - 1])) ?? boundaries[0];
  return at === undefined ? null : [text.slice(0, at), text.slice(at)];
}

export function speechCodes(choice) {
  if (choice.finish_reason !== 'stop') throw new Error('NeuTTS generation did not stop normally');
  const text = choice.text;
  if (!/^(?:<\|speech_\d{1,5}\|>)+$/.test(text)) throw new Error('Expected only NeuTTS speech tokens, got ' + JSON.stringify(text.slice(0, 80)));
  const codes = Array.from(text.matchAll(/speech_(\d+)/g), match => Number(match[1]));
  if (codes.length < 2 || codes.some(x => x > 65535)) throw new Error('Invalid NeuCodec sequence');
  return Int32Array.from(codes);
}
