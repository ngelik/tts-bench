// The pinned Audio and Omni model cards publish the same spoken-language scope.
// Keep this map limited to the exact benchmark locale tags enabled in the registry.
const SPEECH_LANGUAGE_NAMES = Object.freeze({
  en: 'American English',
  ar: 'Arabic',
  da: 'Danish',
  de: 'German',
  el: 'Greek',
  fi: 'Finnish',
  fr: 'French',
  he: 'Hebrew',
  it: 'Italian',
  ja: 'Japanese',
  ko: 'Korean',
  nl: 'Dutch',
  pl: 'Polish',
  'pt-BR': 'Portuguese',
  'es-ES': 'Spanish',
  sv: 'Swedish',
  tr: 'Turkish',
  'zh-Hans': 'Chinese',
});

function resolveProfile(language, modelName) {
  if (!Object.hasOwn(SPEECH_LANGUAGE_NAMES, language)) {
    throw new Error(`${modelName} has no approved browser speech profile for language ${String(language)}.`);
  }
  const promptLanguage = SPEECH_LANGUAGE_NAMES[language];
  const systemPrompt = `Perform TTS in ${promptLanguage} using a female voice.`;
  const voice = language === 'en'
    ? 'American English female (prompted style; no fixed voice identifier)'
    : `Female voice prompted in ${promptLanguage} (no fixed voice identifier)`;
  return Object.freeze({ language, promptLanguage, systemPrompt, voice });
}

export function resolveLiquidAudioProfile(language) {
  return resolveProfile(language, 'LFM3-Audio');
}

export function resolveLiquidOmniProfile(language) {
  return resolveProfile(language, 'LFM3-Omni');
}

export function liquidSpeechLanguageTags() {
  return Object.keys(SPEECH_LANGUAGE_NAMES);
}

export function liquidAudioLanguageTags() {
  return liquidSpeechLanguageTags();
}
