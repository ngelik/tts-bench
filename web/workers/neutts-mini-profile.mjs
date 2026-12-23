// First stock voice for each Mini 1 language, in the publisher's voices.json order.
export const miniVoices = {
  en: 'Amelia', fr: 'Camille', de: 'Jonas', 'es-ES': 'Lucia', 'pt-BR': 'Rafael',
  it: 'Giulia', ko: 'Minji', 'zh-Hans': 'Wei', ja: 'Haruka',
};

export function miniLanguage(fixtureId, language) {
  if (fixtureId === 'english-20k-v1' && language === undefined) return 'en';
  if (!Object.hasOwn(miniVoices, language) ||
      fixtureId !== (language === 'en' ? 'english-20k-v1' : language.toLowerCase() + '-article-v1')) {
    throw new Error('Unsupported NeuTTS Mini 1 article or language');
  }
  return language;
}

// The upstream API stops at 30 s. Balance calls inside a fixed benchmark span,
// preferring sentence and clause boundaries, then words. Preserve every character.
export function miniSegments(text, language) {
  const limit = { ko: 76, ja: 54, 'zh-Hans': 52 }[language] ?? 160;
  const words = [...new Intl.Segmenter(language, { granularity: 'word' }).segment(text)];
  const cuts = words.filter(word => word.isWordLike).map(word => word.index);
  const parts = [];
  let start = 0;
  while (text.length - start > limit) {
    const target = (text.length - start) / Math.ceil((text.length - start) / limit);
    let end, best = Infinity;
    for (const i of cuts) {
      const size = i - start;
      if (size < target * 0.6 || size > limit || text.length - i < limit * 0.25) continue;
      const tail = text.slice(start, i).trimEnd();
      const penalty = /[.!?。！？]$/u.test(tail) ? 0 : /[,;:、，；：]$/u.test(tail) ? 0.3 : 0.6;
      const cost = penalty + Math.abs(size - target) / target;
      if (cost < best) { best = cost; end = i; }
    }
    if (!end) throw new Error('No suitable Mini 1 word boundary');
    parts.push(text.slice(start, end));
    start = end;
  }
  parts.push(text.slice(start));
  if (parts.some(part => !/[\p{L}\p{N}]/u.test(part))) throw new Error('Empty Mini 1 segment');
  return parts;
}
