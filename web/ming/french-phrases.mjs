export const MING_FRENCH_PHRASES = 'french-phrases-v1';

const sentences = new Intl.Segmenter('fr', { granularity: 'sentence' });
const clauseBoundary = /(?<=[,;:!?…])(?=\s)|(?<=\n)/u;
const spokenText = /[\p{L}\p{N}]/u;

/** Retain the entire canonical span while splitting at French sentence and clause pauses. */
export function splitMingFrenchPhrases(text) {
  const phrases = [];
  let pending = '';
  for (const { segment } of sentences.segment(text)) {
    for (const clause of segment.split(clauseBoundary)) {
      if (spokenText.test(clause)) {
        phrases.push(pending + clause);
        pending = '';
      } else if (phrases.length) {
        phrases[phrases.length - 1] += clause;
      } else {
        pending += clause;
      }
    }
  }
  return phrases.length ? phrases : [pending];
}
