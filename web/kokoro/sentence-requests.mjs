const segmenters = new Map();

/** Retain every source character when forming sentence-level synthesis requests. */
export function splitKokoroSentenceRequests(text, language) {
  if (!segmenters.has(language)) {
    segmenters.set(language, new Intl.Segmenter(language, { granularity: 'sentence' }));
  }
  const requests = [];
  let prefix = '';
  for (const { segment } of segmenters.get(language).segment(text)) {
    if (segment.trim()) {
      requests.push(prefix + segment);
      prefix = '';
    } else if (requests.length) {
      requests[requests.length - 1] += segment;
    } else {
      prefix += segment;
    }
  }
  return requests;
}
