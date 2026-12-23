// Run only after verifying the chosen profile's assets and reviewing its terms.
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { startServer } from '../lib/server.mjs';

const profile = process.argv[2];
if (!['nano', 'air', '2e'].includes(profile)) throw new Error('Specify nano, air or 2e');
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
  const result = await page.evaluate(async profile => {
    const { createNeuTtsAdapter } = await import('/web/adapters/neutts.mjs');
    const worker = createNeuTtsAdapter(profile);
    const text = await (await fetch('/fixtures/en-20000.txt')).text();
    const { chunks, articleSha256 } = await (await fetch('/fixtures/en-20000.chunks.json')).json();
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    const digest = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    if (digest !== articleSha256 || chunks.length !== 93) throw new Error('Article mismatch');
    try {
      const fixture = await window.bench.fixture(false, 'english-20k-v1');
      const info = await worker.initialize({ backend: 'cpu', fixtureId: fixture.id, language: fixture.language });
      if (info.settings.language !== 'en') throw new Error('Unresolved English language');
      const texts = chunks.map(({ start, end }) => text.slice(start, end));
      if (texts.join('') !== text) throw new Error('Incomplete article');
      const audit = await worker.diagnostic({ texts });
      return { profile, articleSha256, ...audit };
    } finally { await worker.dispose(); }
  }, profile);
  if (external.length) throw new Error('Unexpected external requests');
  console.log(result);
} finally {
  await context?.close();
  await server.close();
  await rm(directory, { recursive: true, force: true });
}
