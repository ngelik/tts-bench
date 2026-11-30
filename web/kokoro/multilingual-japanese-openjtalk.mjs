import { japaneseNodesToPhonemesStrict } from './multilingual-japanese-strict.mjs';
import { HEPBURN, PUNCT, hiraganaWordToPhonemes } from './multilingual-japanese-table.mjs';
import { getOpenJTalkReadingNodes, initializeOpenJTalkPyodide } from './openjtalk-pyodide.mjs';

/** Initialize the shared, source-aligned Open JTalk reading provider. */
export async function initializeJapaneseOpenJTalk() {
  const runtime = await initializeOpenJTalkPyodide();
  return {
    ...runtime,
    ipaTable: 'Cutlet-derived HEPBURN/PUNCT adapted from nerosui/kokoro-js-jp 8eadd00e25759e5f6d067009dd02943c17048508',
    nativeParity: 'not established; Open JTalk readings are separately reviewed before qualification',
  };
}

/**
 * Consume source-aligned reading nodes from the shared model-neutral provider,
 * then apply Kokoro's pinned Cutlet-derived IPA table and strict symbol checks.
 */
export async function phonemizeJapaneseOpenJTalk(text, {
  sourceSpanId = 'unknown',
  fixtureId = 'ja-article-v1',
  fixtureSha256,
  readingOverrideManifest,
} = {}) {
  if (typeof text !== 'string' || !text.trim()) {
    throw new Error('Japanese source span ' + sourceSpanId + ': source text is empty.');
  }
  const readingNodes = await getOpenJTalkReadingNodes(text, sourceSpanId, { retainNumericExpansions: true });
  const sourceChars = Array.from(text);
  let nodes = readingNodes.map(node => ({
    string: node.source,
    read: node.read,
    pron: node.pron,
    openJtalkReading: node.reading,
    is_unknown: node.unknown,
    is_ignored: node.ignored,
    charSpan: node.charSpan,
    numericExpansionReading: node.numericExpansionReading,
    openJtalkSurface: node.surface,
  }));
  nodes = nodes.map(node => {
    const [start, end] = node.charSpan;
    // The approved article uses an en dash to indicate a year range.
    if (node.string === '–' && /^\p{Nd}$/u.test(sourceChars[start - 1]) && /^\p{Nd}$/u.test(sourceChars[end])) {
      return { ...node, read: 'カラ', pron: 'カラ', numericRangeSeparator: true };
    }
    return node;
  });
  // The registered article splits 31,400 between canonical spans 25 and 26.
  // Keep both source ranges and read the two parts as a single amount.
  if (String(sourceSpanId) === '25' && text.endsWith('26,000ドルから31,')) {
    const [ones, comma] = nodes.slice(-2);
    if (ones?.string !== '1' || ones.openJtalkReading !== 'ジューイチ' ||
        comma?.string !== ',' || comma.openJtalkReading !== '、') {
      throw new Error('Unexpected Open JTalk nodes at the registered boundary inside 31,400.');
    }
    nodes.splice(-2, 2, {
      ...ones,
      string: '1,',
      read: 'マンセン',
      pron: 'マンセン',
      charSpan: [ones.charSpan[0], comma.charSpan[1]],
      numericExpansionReading: undefined,
      boundaryReading: '31,400 across source spans 25 and 26',
    });
  }
  if (readingOverrideManifest !== undefined) {
    nodes = applyReviewedReadingOverrides(nodes, {
      sourceSpanId, fixtureId, fixtureSha256, manifest: readingOverrideManifest,
    });
  }
  return japaneseNodesToPhonemesStrict(nodes, {
    sourceSpanId,
    fixtureId,
    fixtureSha256,
    hepburn: HEPBURN,
    punctuation: PUNCT,
    hiraWordToPhonemes: hiraganaWordToPhonemes,
  });
}

function applyReviewedReadingOverrides(nodes, { sourceSpanId, fixtureId, fixtureSha256, manifest }) {
  if (!manifest || manifest.schemaVersion !== 1 || manifest.status !== 'reviewed' ||
      manifest.frontendVersion !== 'kokoro-ja-openjtalk-cutlet-review-v1' ||
      manifest.fixture?.id !== fixtureId || !fixtureSha256 || manifest.fixture?.sha256 !== fixtureSha256 ||
      typeof manifest.reviewedBy !== 'string' || !manifest.reviewedBy.trim() ||
      typeof manifest.reviewedAt !== 'string' || !Number.isFinite(Date.parse(manifest.reviewedAt)) ||
      !Array.isArray(manifest.entries)) {
    throw new Error(`Japanese source span ${sourceSpanId}: reading overrides require a reviewed, versioned manifest bound to the exact fixture.`);
  }
  const entries = manifest.entries.filter((entry) => entry?.sourceSpanId === sourceSpanId);
  if (entries.length > 1) {
    throw new Error(`Japanese source span ${sourceSpanId}: reviewed reading override manifest has duplicate entries.`);
  }
  if (!entries.length) return nodes;
  const entry = entries[0];
  const index = entry.nodeIndex;
  if (!Number.isSafeInteger(index) || index < 0 || index >= nodes.length || nodes[index].string !== entry.source ||
      typeof entry.originalReading !== 'string' || nodes[index].openJtalkReading !== entry.originalReading ||
      typeof entry.approvedReading !== 'string' || !entry.approvedReading.trim() ||
      typeof entry.rationale !== 'string' || !entry.rationale.trim()) {
    throw new Error(`Japanese source span ${sourceSpanId}: reviewed reading override does not match the exact source and original Open JTalk reading.`);
  }
  return nodes.map((node, nodeIndex) => nodeIndex === index
    ? {
      ...node,
      read: entry.approvedReading,
      pron: entry.approvedReading,
      reviewedReadingOverride: {
        frontendVersion: manifest.frontendVersion,
        fixtureId,
        fixtureSha256,
        sourceSpanId,
        nodeIndex: index,
        source: entry.source,
        reviewedBy: manifest.reviewedBy,
        reviewedAt: manifest.reviewedAt,
        originalReading: entry.originalReading,
        approvedReading: entry.approvedReading,
        rationale: entry.rationale,
      },
    }
    : node);
}
