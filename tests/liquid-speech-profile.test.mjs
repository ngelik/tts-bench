import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  generateMandarinOmniSpan,
  liquidAudioLanguageTags,
  liquidSpeechLanguageTags,
  resolveLiquidAudioProfile,
  resolveLiquidOmniProfile,
  splitMandarinOmniSentences,
  usesMandarinSentenceRequests,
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

test('sentence requests are scoped to Mandarin Omni and reconstruct every canonical span', () => {
  for (const language of liquidSpeechLanguageTags()) {
    assert.equal(usesMandarinSentenceRequests('omni', language), language === 'zh-Hans');
    assert.equal(usesMandarinSentenceRequests('audio', language), false);
  }
  const { articleFile, chunksFile } = registry.fixtures.find(({ language }) => language === 'zh-Hans');
  const readFixture = (file) => fs.readFileSync(new URL(`../fixtures/${file}`, import.meta.url), 'utf8');
  const article = readFixture(articleFile);
  const { chunks } = JSON.parse(readFixture(chunksFile));
  let requestCount = 0;
  let reconstructed = '';
  for (const { start, end } of chunks) {
    const text = article.slice(start, end);
    const requests = splitMandarinOmniSentences(text);
    assert.ok(requests.every(request => request.trim()));
    assert.equal(requests.join(''), text);
    requestCount += requests.length;
    reconstructed += requests.join('');
  }
  assert.equal(reconstructed, article);
  assert.ok(requestCount > chunks.length);
});

test('Mandarin Omni exposes first PCM once and fails closed on an incomplete sentence', async () => {
  const chunk = { id: 'span', text: '第一句话。第二句话。' };
  const requests = [];
  let firstSignals = 0;
  const generate = async ({ text }, first) => {
    requests.push(text);
    first();
    return { parts: [new Float32Array([requests.length])] };
  };
  const result = await generateMandarinOmniSpan(chunk, generate, () => { firstSignals += 1; });
  assert.equal(requests.join(''), chunk.text);
  assert.equal(firstSignals, 1);
  assert.equal(result.completedChunkId, chunk.id);
  assert.deepEqual(result.parts.map(part => part[0]), [1, 2]);
  await assert.rejects(generateMandarinOmniSpan(chunk, async ({ text }, first) => {
    if (text.startsWith('第二')) throw new Error('generation cap');
    return generate({ text }, first);
  }), /Omni Mandarin span span, sentence 2\/2: generation cap/);
});
