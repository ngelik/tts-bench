import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  liquidAudioLanguageTags,
  liquidSpeechLanguageTags,
  resolveLiquidAudioProfile,
  resolveLiquidOmniProfile,
} from '../web/liquid-speech-profile.mjs';

const registry = JSON.parse(fs.readFileSync(new URL('../fixtures/registry.json', import.meta.url), 'utf8'));

test('both Omni registry profiles exactly match the pinned spoken-language resolver', () => {
  const languages = liquidSpeechLanguageTags();
  for (const modelId of ['lfm3-omni-2b-fusor-q7-cpu', 'lfm3-omni-2b-gguf']) {
    assert.deepEqual(registry.modelFrontendLanguages[modelId], languages);
  }
  assert.equal(languages.length, 18);
});

test('the isolated Omni candidate preserves Audio registry coverage and English behavior', () => {
  const audioLanguages = liquidAudioLanguageTags();
  for (const modelId of ['lfm3-audio-2b-fusor-q7-cpu', 'lfm3-audio-2b-gguf']) {
    assert.deepEqual(registry.modelFrontendLanguages[modelId], audioLanguages);
  }
  assert.deepEqual(liquidSpeechLanguageTags(), audioLanguages);
  assert.equal(resolveLiquidAudioProfile('en').systemPrompt,
    'Perform TTS in American English using a female voice.');
  assert.equal(resolveLiquidOmniProfile('en').systemPrompt,
    'Perform TTS in American English using a female voice.');
  assert.equal(resolveLiquidOmniProfile('en').voice,
    'American English female (prompted style; no fixed voice identifier)');
});

test('Omni resolves exact locale tags to the official broad English prompt names', () => {
  for (const [tag, name] of [
    ['ar', 'Arabic'], ['da', 'Danish'], ['de', 'German'], ['el', 'Greek'], ['fi', 'Finnish'],
    ['fr', 'French'], ['he', 'Hebrew'], ['it', 'Italian'], ['ja', 'Japanese'], ['ko', 'Korean'],
    ['nl', 'Dutch'], ['pl', 'Polish'], ['pt-BR', 'Portuguese'], ['es-ES', 'Spanish'],
    ['sv', 'Swedish'], ['tr', 'Turkish'], ['zh-Hans', 'Chinese'],
  ]) {
    const profile = resolveLiquidOmniProfile(tag);
    assert.equal(profile.language, tag);
    assert.equal(profile.promptLanguage, name);
    assert.equal(profile.systemPrompt, `Perform TTS in ${name} using a female voice.`);
  }
});

test('Omni rejects unconfigured and inherited object keys instead of silently using English', () => {
  for (const language of [undefined, 'pt', 'zh', 'en-GB', 'ru', 'constructor', '__proto__', 'toString']) {
    assert.throws(() => resolveLiquidOmniProfile(language), /LFM3-Omni has no approved browser speech profile/);
  }
});
