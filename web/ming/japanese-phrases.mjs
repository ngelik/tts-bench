export const MING_JAPANESE_PHRASES = 'japanese-phrases-v1';

/** Split a canonical span at Japanese pauses while retaining every source character. */
export function splitMingJapanesePhrases(text) {
  const pauses = /[。！？、；\r\n]+[」』）】”’]*\s*/gu;
  const phrases = [];
  let start = 0;
  for (const pause of text.matchAll(pauses)) {
    const end = pause.index + pause[0].length;
    const phrase = text.slice(start, end);
    if (/[\p{L}\p{N}]/u.test(phrase)) {
      phrases.push(phrase);
      start = end;
    }
  }
  const tail = text.slice(start);
  if (!phrases.length || /[\p{L}\p{N}]/u.test(tail)) phrases.push(tail);
  else phrases[phrases.length - 1] += tail;
  return phrases;
}
