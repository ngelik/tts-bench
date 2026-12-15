// Language tags identify the benchmark article, not a claim about every dialect.
const languages = {
  vietnamese: 'vi',
  indonesian: 'id',
  nepali: 'ne',
  hindi: 'hi',
  'chinese-xiaoya': 'zh-Hans',
  german: 'de',
  french: 'fr',
  spanish: 'es-ES',
  italian: 'it',
  portuguese: 'pt-BR',
  russian: 'ru',
  czech: 'cs',
  romanian: 'ro',
  turkish: 'tr',
  arabic: 'ar',
  polish: 'pl',
};
const tiny = new Set([
  'german',
  'spanish',
  'italian',
  'portuguese',
  'russian',
  'czech',
  'romanian',
  'turkish',
]);
export const SANO_CLASSIC_PROFILES = Object.freeze(
  Object.fromEntries(
    Object.entries(languages).flatMap(([key, language]) =>
      [key, ...(tiny.has(key) ? [`${key}-tiny`] : [])].map((voiceKey) => [
        `sano-web-${voiceKey}`,
        { voiceKey, language },
      ]),
    ),
  ),
);
