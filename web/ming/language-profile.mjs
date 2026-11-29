export const MING_LANGUAGE_PROFILE = Object.freeze({
  en: Object.freeze({ modelLanguage: 'en', label: 'English' }),
  'zh-Hans': Object.freeze({ modelLanguage: 'zh', label: 'Chinese' }),
  ja: Object.freeze({ modelLanguage: 'ja', label: 'Japanese' }),
  ko: Object.freeze({ modelLanguage: 'ko', label: 'Korean' }),
  de: Object.freeze({ modelLanguage: 'de', label: 'German' }),
  fr: Object.freeze({ modelLanguage: 'fr', label: 'French' }),
  'es-ES': Object.freeze({ modelLanguage: 'es', label: 'Spanish' }),
});

export function resolveMingLanguage(fixtureLanguage) {
  return Object.hasOwn(MING_LANGUAGE_PROFILE, fixtureLanguage)
    ? MING_LANGUAGE_PROFILE[fixtureLanguage]
    : null;
}
