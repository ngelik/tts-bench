// Run only after verifying the chosen profile's assets and reviewing its terms.
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { startServer } from '../lib/server.mjs';
import { nanoTranslations } from '../web/workers/neutts-text.mjs';

const profile = process.argv[2];
if (!['nano', 'air', '2e', ...Object.keys(nanoTranslations)].includes(profile)) throw new Error('Specify a registered NeuTTS profile');
const root = fileURLToPath(new URL('../', import.meta.url));
const directory = await mkdtemp(join(tmpdir(), 'neutts-frontend-'));
const server = await startServer(root);
let context;
try {
  context = await chromium.launchPersistentContext(directory, {
    channel: 'chrome', headless: false, chromiumSandbox: true,
    ignoreDefaultArgs: ['--enable-unsafe-swiftshader'], args: ['--disable-software-rasterizer'],
  });
  const page = context.pages()[0];
  const external = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.origin !== new URL(server.url).origin) external.push(url.origin);
  });
  page.on('console', message => {
    if (['error', 'warning'].includes(message.type())) console.error(message.text().slice(0, 300));
  });
  await page.goto(server.url);
  const result = await page.evaluate(async ({profile, translation}) => {
    const { createNeuTtsAdapter } = await import('/web/adapters/neutts.mjs');
    const worker = createNeuTtsAdapter(profile);
    const path = '/fixtures/' + (translation?.fixture ?? 'en-20000');
    const text = await (await fetch(path + '.txt')).text();
    const { chunks, articleSha256 } = await (await fetch(path + '.chunks.json')).json();
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    const digest = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    const fixture = await window.bench.fixture(false, translation?.fixture ?? 'english-20k-v1');
    if (digest !== articleSha256 || fixture.sha256 !== digest || chunks.length !== fixture.chunks) throw new Error('Article mismatch');
    try {
      const info = await worker.initialize({ backend: 'cpu', fixtureId: fixture.id, language: fixture.language });
      if (info.settings.language !== (translation?.language ?? 'en') || (translation && info.voice !== translation.voice)) throw new Error('Unresolved NeuTTS language or voice');
      const texts = chunks.map(({ start, end }) => text.slice(start, end));
      if (texts.join('') !== text) throw new Error('Incomplete article');
      const audit = await worker.diagnostic({ texts });
      return { profile, articleSha256, voice: info.voice, language: info.settings.language, ...audit };
    } finally { await worker.dispose(); }
  }, { profile, translation: nanoTranslations[profile] });
  if (external.length) throw new Error('Unexpected external requests');
  console.log(result);
} finally {
  await context?.close();
  await server.close();
  await rm(directory, { recursive: true, force: true });
}
