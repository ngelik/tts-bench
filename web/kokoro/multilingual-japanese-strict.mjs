// Strict guard for a pinned Cutlet-derived HEPBURN/PUNCT table and a node
// frontend. The upstream kokoro-js-jp loop is not imported here: it drops
// unknown mappings and is Open JTalk-based. Callers must supply the pinned
// table, mapper, and node source; this helper rejects every silent-loss case.
const SMALL_KANA = new Set(['ゃ', 'ゅ', 'ょ', 'ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ']);
const SPECIAL_KANA = new Set(['ー', 'っ', 'ん']);
const KANA_LETTER = /[\u3041-\u3096\u30a1-\u30fa\u30fd-\u30ff\u31f0-\u31ff]/u;

function hiragana(value) {
  return Array.from(value, (char) => {
    const code = char.codePointAt(0);
    return code >= 0x30a1 && code <= 0x30f6 ? String.fromCodePoint(code - 96) : char;
  }).join('');
}

function assertMappedReading(reading, hepburn, punctuation, sourceSpanId) {
  const chars = Array.from(reading);
  for (let i = 0; i < chars.length; i++) {
    const current = chars[i];
    const next = chars[i + 1];
    if (current === 'っ' && next && SMALL_KANA.has(next)) {
      throw new Error(`Japanese source span ${sourceSpanId}: Cutlet table port would drop sokuon before small kana ${JSON.stringify(next)}.`);
    }
    if (SMALL_KANA.has(current)) {
      const previous = chars[i - 1];
      if (!previous || SMALL_KANA.has(previous) || SPECIAL_KANA.has(previous) ||
          (!hepburn[previous] && !hepburn[previous + current])) {
        throw new Error(`Japanese source span ${sourceSpanId}: orphan or unmappable small kana ${JSON.stringify(current)}.`);
      }
      continue;
    }
    if (SPECIAL_KANA.has(current)) continue;
    if (hepburn[current] || punctuation[current]) continue;
    if (next && (hepburn[current + next] || (SMALL_KANA.has(next) && hepburn[current]))) continue;
    throw new Error(`Japanese source span ${sourceSpanId}: no Cutlet-derived mapping for reading ${JSON.stringify(current)}.`);
  }
}

function punctuationPhones(source, punctuation, sourceSpanId) {
  let out = '';
  for (const char of source) {
    if (!Object.hasOwn(punctuation, char) || punctuation[char] === '') {
      throw new Error(`Japanese source span ${sourceSpanId}: no explicit punctuation/source mapping for ${JSON.stringify(char)}.`);
    }
    out += punctuation[char];
  }
  // Explicitly mapped separators may intentionally contribute only spacing.
  // They remain in the returned source trace and are not treated as voiced.
  return out;
}

/**
 * Map browser frontend nodes without permitting any unknown voiced node to
 * disappear. Returns a source-linked trace for qualification audits.
 */
export function japaneseNodesToPhonemesStrict(nodes, {
  sourceSpanId = 'unknown',
  fixtureId = 'ja-article-v1',
  fixtureSha256,
  hepburn,
  punctuation,
  hiraWordToPhonemes,
}) {
  if (!Array.isArray(nodes) || nodes.length === 0) {
    throw new Error(`Japanese source span ${sourceSpanId}: frontend returned no nodes.`);
  }
  if (!hepburn || !punctuation || typeof hiraWordToPhonemes !== 'function') {
    throw new Error('Japanese strict mapper requires the pinned HEPBURN/PUNCT tables and word converter.');
  }
  const trace = [];
  for (const [nodeIndex, node] of nodes.entries()) {
    const source = typeof node?.string === 'string' ? node.string : '';
    if (!source) throw new Error(`Japanese source span ${sourceSpanId}: frontend node has no source text.`);
    const rawReading = typeof node.pron === 'string' && node.pron ? node.pron :
      typeof node.read === 'string' ? node.read : '';
    const devoicingMarkersRemoved = Array.from(rawReading).filter(char => char === "'" || char === '’').length;
    const readingInput = rawReading.replace(/[’']/gu, '');
    const override = node?.reviewedReadingOverride;
    if (override) {
      const validOverride = override.frontendVersion === 'kokoro-ja-openjtalk-cutlet-review-v1' &&
        override.fixtureId === fixtureId && Boolean(fixtureSha256) && override.fixtureSha256 === fixtureSha256 &&
        override.sourceSpanId === sourceSpanId && override.nodeIndex === nodeIndex && override.source === source &&
        typeof node.openJtalkReading === 'string' && override.originalReading === node.openJtalkReading &&
        override.approvedReading === rawReading && typeof override.reviewedBy === 'string' && Boolean(override.reviewedBy.trim()) &&
        typeof override.reviewedAt === 'string' && Number.isFinite(Date.parse(override.reviewedAt)) &&
        typeof override.rationale === 'string' && Boolean(override.rationale.trim());
      if (!validOverride) throw new Error(`Japanese source span ${sourceSpanId}: reviewed reading override lost its fixture/source binding.`);
    }
    let phones;
    let reading = '';
    if (/^\s+$/u.test(source) && !readingInput.trim() && node?.is_unknown !== true) {
      phones = '';
    } else if (readingInput) {
      reading = hiragana(readingInput);
      const hasKanaReading = KANA_LETTER.test(reading);
      if (node?.is_unknown === true && !node?.reviewedReadingOverride && !hasKanaReading) {
        throw new Error(`Japanese source span ${sourceSpanId}: unknown source ${JSON.stringify(source)} has no valid recovered Kana reading.`);
      }
      if (node?.is_unknown === true && node?.reviewedReadingOverride && !hasKanaReading) {
        throw new Error(`Japanese source span ${sourceSpanId}: reviewed reading for unknown source ${JSON.stringify(source)} has no Kana content.`);
      }
      assertMappedReading(reading, hepburn, punctuation, sourceSpanId);
      phones = hiraWordToPhonemes(reading);
      const punctuationOnly = Array.from(reading).every((char) => Object.hasOwn(punctuation, char));
      if (typeof phones !== 'string' || (!phones.trim() && !punctuationOnly)) {
        throw new Error(`Japanese source span ${sourceSpanId}: nonempty reading ${JSON.stringify(reading)} mapped to empty phones.`);
      }
    } else if (node?.is_unknown === true) {
      throw new Error(`Japanese source span ${sourceSpanId}: unknown source ${JSON.stringify(source)} has no recovered reading.`);
    } else {
      phones = punctuationPhones(source, punctuation, sourceSpanId);
    }
    trace.push({
      source,
      reading,
      phones,
      ...(rawReading ? {openJtalkReading: node.openJtalkReading ?? rawReading} : {}),
      ...(devoicingMarkersRemoved ? {devoicingMarkersRemoved} : {}),
      ...(node.numericExpansionReading ? {numericExpansionReading: node.numericExpansionReading} : {}),
      ...(node.numericRangeSeparator ? {numericRangeSeparator: true} : {}),
      ...(node.boundaryReading ? {boundaryReading: node.boundaryReading} : {}),
      ...(node?.reviewedReadingOverride ? {
        readingOverride: { ...node.reviewedReadingOverride },
      } : {}),
    });
  }
  return { phones: trace.map((token) => token.phones).join(' ').replace(/\s+/gu, ' ').trim(), trace };
}
