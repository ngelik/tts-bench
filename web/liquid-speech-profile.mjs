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

export const MANDARIN_SENTENCE_PROFILE = 'mandarin-sentences-v1';

export function usesMandarinSentenceRequests(kind, language) {
  return kind === 'omni' && language === 'zh-Hans';
}

let mandarinSentenceSegmenter;

/** Split a canonical Omni Mandarin span into verbatim sentence requests. */
export function splitMandarinOmniSentences(text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('Omni Mandarin requires nonempty source text.');
  mandarinSentenceSegmenter ??= new Intl.Segmenter('zh-Hans', { granularity: 'sentence' });
  const sentences = [];
  let prefix = '';
  for (const { segment } of mandarinSentenceSegmenter.segment(text)) {
    if (segment.trim()) {
      sentences.push(prefix + segment);
      prefix = '';
    } else if (sentences.length) {
      sentences[sentences.length - 1] += segment;
    } else {
      prefix += segment;
    }
  }
  if (sentences.length === 0 || sentences.join('') !== text) {
    throw new Error('Omni Mandarin sentence requests do not reconstruct the source span.');
  }
  return sentences;
}

/** Deliver every request in order before acknowledging the canonical span. */
export async function generateMandarinOmniSpan(chunk, generateRequest, onFirstPcm) {
  const sentences = splitMandarinOmniSentences(chunk?.text);
  const parts = [];
  let reportedFirst = false;
  const first = () => {
    if (reportedFirst) return;
    reportedFirst = true;
    onFirstPcm?.();
  };
  for (const [index, text] of sentences.entries()) {
    try {
      const sentence = await generateRequest({ id: chunk.id, text }, first);
      parts.push(...sentence.parts);
    } catch (error) {
      throw new Error(`Omni Mandarin span ${chunk.id}, sentence ${index + 1}/${sentences.length}: ${error.message}`, { cause: error });
    }
  }
  return { parts, sampleRate: 24000, completedChunkId: chunk.id };
}
