// Misaki 0.9.4 EspeakG2P compatibility for Kokoro v1.0 non-English profiles.
// The eSpeak CLI is supplied by the pinned espeak-ng 1.0.2 WASM runtime.
const VOICES = Object.freeze({
  e: 'es',
  f: 'fr-fr',
  h: 'hi',
  i: 'it',
  p: 'pt-br',
});
const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let tokenizerPunctuation = new Set(';:,.!?');

export function configureKokoroPunctuation(tokenTokens) {
  if (!tokenTokens || typeof tokenTokens.has !== 'function') throw new TypeError('Expected the pinned Kokoro tokenizer token map.');
  tokenizerPunctuation = new Set([...tokenTokens.keys()].filter(symbol => [...symbol].length === 1 && /\p{P}/u.test(symbol)));
}
const E2M = Object.entries({
  'a^ɪ': 'I', 'a^ʊ': 'W',
  'd^z': 'ʣ', 'd^ʒ': 'ʤ',
  'e^ɪ': 'A',
  'o^ʊ': 'O', 'ə^ʊ': 'Q',
  's^s': 'S',
  't^s': 'ʦ', 't^ʃ': 'ʧ',
  'ɔ^ɪ': 'Y',
}).sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0);

function splitPreservingPunctuation(text) {
  const pieces = [];
  let previous = 0;
  // Apostrophes join words in French and must reach G2P inside the clause.
  const clausePunctuation = [...tokenizerPunctuation].filter(symbol => symbol !== "'");
  const punctuationPattern = new RegExp(`(\\s*[${escapeRegExp(clausePunctuation.join(''))}]+\\s*)+`, 'gu');
  for (const match of text.matchAll(punctuationPattern)) {
    if (previous < match.index) pieces.push({ punctuation: false, text: text.slice(previous, match.index) });
    pieces.push({ punctuation: true, text: match[0] });
    previous = match.index + match[0].length;
  }
  if (previous < text.length) pieces.push({ punctuation: false, text: text.slice(previous) });
  return pieces;
}

function normalizeNonVoicedPunctuation(text) {
  const normalized = text.normalize('NFC').replace(/(?<=\p{L})[’‘](?=\p{L})/gu, "'");
  return [...normalized].map((symbol, index, all) => {
    if (symbol === '¿' || symbol === '¡') return '';
    if (symbol === '…') return tokenizerPunctuation.has('…') ? symbol : tokenizerPunctuation.has('.') ? '...' : ' ';
    if (symbol === '—' || symbol === '–' || symbol === '―' || symbol === '−') {
      return tokenizerPunctuation.has(symbol) ? symbol : tokenizerPunctuation.has(',') ? ',' : ' ';
    }
    if ('“”„‟'.includes(symbol)) return tokenizerPunctuation.has(symbol) ? symbol : tokenizerPunctuation.has('"') ? '"' : ' ';
    if ('«»'.includes(symbol)) return tokenizerPunctuation.has(symbol) ? symbol : tokenizerPunctuation.has('"') ? '"' : ' ';
    if ('‘’'.includes(symbol)) {
      const inWord = index > 0 && index + 1 < all.length && /\p{L}/u.test(all[index - 1]) && /\p{L}/u.test(all[index + 1]);
      return inWord ? "'" : tokenizerPunctuation.has("'") ? "'" : ' ';
    }
    if ('()[]{}'.includes(symbol)) {
      if (tokenizerPunctuation.has(symbol)) return symbol;
      return tokenizerPunctuation.has(',') ? ',' : ' ';
    }
    if (/\p{P}/u.test(symbol) && !tokenizerPunctuation.has(symbol) && symbol !== "'") return ' ';
    return symbol;
  }).join('').replace(/[\r\n\t\f\v]+/gu, ' ').replace(/\s+/gu, ' ').trim();
}

function misakiEspeakPhones(value, sourceText, language) {
  let phones = String(value ?? '').trim();
  // phonemizer-fork uses language_switch='remove-flags'. eSpeak CLI emits
  // the equivalent (^xx) markers; remove those markers, never voiced phones.
  phones = phones.replace(/\(\^[a-z^]+\)/giu, '');
  // Strip/map only non-voiced punctuation. Speech symbols and stress marks
  // remain for the strict tokenizer check to accept or reject.
  phones = [...phones].map(symbol => /\p{P}/u.test(symbol) && !tokenizerPunctuation.has(symbol) ? ' ' : symbol).join('');
  phones = phones.replaceAll("'", ' ');
  for (const [source, target] of E2M) phones = phones.split(source).join(target);
  phones = phones.replaceAll('^', '').replaceAll('-', '');
  // The Italian voice marks /d/ as dental in some borrowed words. Kokoro's
  // tokenizer represents the base consonant without the dental diacritic.
  if (language === 'i') phones = phones.replaceAll('d\u032a', 'd');
  // The Emscripten phonout file may insert line breaks between clauses/words.
  // Keep the word boundary as one ordinary space, never as a tokenizer symbol.
  phones = phones.replace(/[\r\n\t\f\v]+/gu, ' ').replace(/\s+/gu, ' ').trim();
  if (!phones && /[\p{L}\p{N}]/u.test(sourceText)) {
    throw new Error('eSpeak returned no phones for a clause containing spoken text.');
  }
  return phones;
}

/**
 * First-generation Misaki EspeakG2P behavior (language-specific eSpeak,
 * preserve punctuation, stress, tie='^', remove language flags, tie mapping).
 * `espeak` must return raw IPA from `espeak-ng --ipa --tie=^ -v <voice>`.
 */
export async function phonemizeMisakiEspeak(text, language, espeak) {
  const voice = VOICES[language];
  if (!voice) throw new Error(`Unsupported Kokoro v1.0 eSpeak language code: ${language}`);
  if (typeof text !== 'string' || typeof espeak !== 'function') throw new TypeError('Kokoro Misaki eSpeak requires text and a pinned eSpeak callback.');

  // Normalize unsupported non-voiced punctuation before punctuation-aware G2P.
  const prepared = normalizeNonVoicedPunctuation(text);
  const pieces = splitPreservingPunctuation(prepared);
  const spoken = await Promise.all(pieces.map(async piece => {
    if (piece.punctuation || !piece.text.trim()) return piece.text;
    return misakiEspeakPhones(await espeak(piece.text, voice), piece.text, language);
  }));
  return spoken.join('').replace(/\s+/gu, ' ').trim();
}

export const KOKORO_ESPEAK_VOICES = VOICES;
