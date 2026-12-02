/**
 * Versioned source-preserving sentence requests for non-English Audio8.
 * Every returned fragment is an exact contiguous slice of the input. The
 * soft size limit is 96 Unicode code points; indivisible words and numeric
 * tokens are kept whole even when that means a fragment exceeds the limit.
 */
export const AUDIO8_SENTENCE_FRAGMENT_PROFILE = 'audio8-sentence-fragments-v1';
export const AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS = 96;

const SENTENCE_END = new Set(['.', '!', '?', '\u3002', '\uff01', '\uff1f', '\u061f', '\u06d4', '\u0964', '\u0965']);
const CJK_SENTENCE_END = new Set(['\u3002', '\uff01', '\uff1f']);
const CLOSERS = new Set(['"', "'", '\u2019', '\u201d', '\u00bb', ')', ']', '}', '\u3011', '\u3009', '\u300b', '\u300d', '\u300f']);
const OPENING_QUOTES = new Set(['\u00ab', '\u2018', '\u201c', '\u201e', '\u2039', '\u300c', '\u300e', '(', '[', '{', '\u00bf', '\u00a1']);
const NUMBER_ATOM = /[\p{Sc}]?\p{N}+(?:[.,:/\-\u2010-\u2014]\p{N}+)*(?:(?:[ \u00a0\u202f])+\p{N}+(?:[.,:/\-\u2010-\u2014]\p{N}+)*)*(?:[%\u2030\u00b0])?/gu;
const SPOKEN_CONTENT = /[\p{L}\p{N}]/u;

function codePointBefore(text, index) {
  if (index <= 0) return '';
  const point = text.codePointAt(index - 1);
  if (point >= 0xdc00 && point <= 0xdfff && index > 1) return String.fromCodePoint(text.codePointAt(index - 2));
  return String.fromCodePoint(point);
}

function codePointAt(text, index) {
  if (index >= text.length) return '';
  return String.fromCodePoint(text.codePointAt(index));
}

function nextCodeUnitIndex(text, index) {
  return index + (text.codePointAt(index) > 0xffff ? 2 : 1);
}

function sentenceSlices(text) {
  const result = [];
  let start = 0;
  for (let i = 0; i < text.length;) {
    const mark = codePointAt(text, i);
    const afterMark = nextCodeUnitIndex(text, i);
    if (!SENTENCE_END.has(mark)) { i = afterMark; continue; }

    // Decimal and grouped numeric separators are internal token characters,
    // never sentence boundaries.
    if (mark === '.' && /\p{N}/u.test(codePointBefore(text, i)) && /\p{N}/u.test(codePointAt(text, afterMark))) {
      i = afterMark;
      continue;
    }

    let end = afterMark;
    while (SENTENCE_END.has(codePointAt(text, end))) end = nextCodeUnitIndex(text, end);
    while (CLOSERS.has(codePointAt(text, end))) end = nextCodeUnitIndex(text, end);
    const following = codePointAt(text, end);
    const boundary = end === text.length || /\s/u.test(following) || CJK_SENTENCE_END.has(mark);
    if (!boundary) { i = afterMark; continue; }
    while (/\s/u.test(codePointAt(text, end))) end = nextCodeUnitIndex(text, end);
    if (end > start) result.push(text.slice(start, end));
    start = end;
    i = end;
  }
  if (start < text.length) result.push(text.slice(start));
  return result.length ? result : [text];
}

function numberSpans(text) {
  const spans = [];
  NUMBER_ATOM.lastIndex = 0;
  for (const match of text.matchAll(NUMBER_ATOM)) spans.push([match.index, match.index + match[0].length]);
  return spans;
}

function insideNumber(cut, spans) {
  return spans.some(([start, end]) => cut > start && cut < end);
}

function codeUnitAtCodePointLimit(text, start, limit) {
  let index = start;
  for (let count = 0; count < limit && index < text.length; count++) index = nextCodeUnitIndex(text, index);
  return index;
}

function splitLongSentence(sentence, maxCodePoints) {
  if (Array.from(sentence).length <= maxCodePoints) return [sentence];
  const numbers = numberSpans(sentence);
  const parts = [];
  let start = 0;
  while (Array.from(sentence.slice(start)).length > maxCodePoints) {
    const target = codeUnitAtCodePointLimit(sentence, start, maxCodePoints);
    const boundaries = [];
    const remainder = sentence.slice(start);
    for (const match of remainder.matchAll(/\s+/gu)) {
      const cut = start + match.index + match[0].length;
      if (cut <= start || cut >= sentence.length || insideNumber(cut, numbers)) continue;
      // Do not create a leading whitespace-only request for pathological
      // source indentation; retain it with the first spoken token instead.
      if (!sentence.slice(start, cut).trim()) continue;
      boundaries.push(cut);
    }
    const withinLimit = boundaries.filter(cut => cut <= target);
    const cut = withinLimit.length ? withinLimit.at(-1) : boundaries[0];
    if (cut === undefined) break; // An indivisible overlong word/number stays whole.
    parts.push(sentence.slice(start, cut));
    start = cut;
  }
  if (start < sentence.length) parts.push(sentence.slice(start));
  return parts.length ? parts : [sentence];
}

function orphanPunctuationDirection(fragment, sourceBefore) {
  const visible = fragment.trim();
  if (!visible) return 'next';
  const first = codePointAt(visible, 0);
  if (OPENING_QUOTES.has(first) || /[\p{Ps}\p{Pi}]/u.test(first)) return 'next';
  if (first === '"' || first === "'") {
    const markCount = Array.from(sourceBefore).filter(char => char === first).length;
    return markCount % 2 === 0 ? 'next' : 'previous';
  }
  if (CLOSERS.has(first) || /[\p{Pe}\p{Pf}]/u.test(first)) return 'previous';
  return 'previous';
}

function mergeOrphanPunctuation(fragments, source) {
  const merged = [];
  let pendingPrefix = '', sourceOffset = 0;
  for (const fragment of fragments) {
    if (SPOKEN_CONTENT.test(fragment)) {
      merged.push(pendingPrefix + fragment);
      pendingPrefix = '';
    } else if (pendingPrefix || orphanPunctuationDirection(fragment, source.slice(0, sourceOffset)) === 'next' || !merged.length) {
      pendingPrefix += fragment;
    } else {
      merged[merged.length - 1] += fragment;
    }
    sourceOffset += fragment.length;
  }
  if (pendingPrefix) {
    if (merged.length) merged[merged.length - 1] += pendingPrefix;
    else return [pendingPrefix]; // Entirely punctuation/whitespace; worker rejects before inference.
  }
  return merged;
}

/** Split text into exact, ordered sentence-oriented requests. Never discard a
 * punctuation-only source span or split an indivisible lexical/numeric token.
 */
export function fragmentAudio8TextV1(text, {maxCodePoints = AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS} = {}) {
  if (typeof text !== 'string' || text.length === 0) throw new TypeError('Audio8 sentence profile requires nonempty source text.');
  if (!Number.isSafeInteger(maxCodePoints) || maxCodePoints < 1) throw new RangeError('Audio8 fragment size must be a positive integer.');
  const rawFragments = sentenceSlices(text).flatMap(sentence => splitLongSentence(sentence, maxCodePoints));
  const mergedFragments = mergeOrphanPunctuation(rawFragments, text);
  const sizeBoundedFragments = mergedFragments.flatMap(fragment => splitLongSentence(fragment, maxCodePoints));
  const fragments = mergeOrphanPunctuation(sizeBoundedFragments, text);
  if (!fragments.length || fragments.some(fragment => fragment.length === 0) || fragments.join('') !== text) {
    throw new Error('Audio8 sentence profile failed exact contiguous source reconstruction.');
  }
  if (SPOKEN_CONTENT.test(text) && fragments.some(fragment => !SPOKEN_CONTENT.test(fragment))) {
    throw new Error('Audio8 sentence profile left punctuation-only internal requests after adjacent-fragment merging.');
  }
  return fragments;
}
