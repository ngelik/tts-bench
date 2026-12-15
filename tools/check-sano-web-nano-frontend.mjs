// Untimed whole-fixture audit of the pinned Piper eSpeak frontend in headed Chrome.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { findChrome } from '../lib/runner.mjs';
import { startServer } from '../lib/server.mjs';
import { verifyAllAssets, assetManifestSha256 } from '../lib/assets.mjs';
import { defaultFixtureForModel, getBenchmarkFixture } from '../lib/benchmark-fixtures.mjs';
import { SANO_WEB_NANO_VOICES } from '../web/adapters/sano-web-nano.mjs';
const modelId = process.argv[2],
  key = modelId?.replace(/^sano-web-/, '');
if (modelId !== 'sano-web-' + key || !Object.hasOwn(SANO_WEB_NANO_VOICES, key))
  throw new Error('Pass a registered sano-web-*-nano model ID.');
const root = resolve('.'),
  fixture = getBenchmarkFixture(defaultFixtureForModel(modelId));
const assets = await verifyAllAssets(modelId, fixture.language);
const article = await readFile(join(root, 'fixtures', fixture.articleFile), 'utf8');
const manifest = JSON.parse(await readFile(join(root, 'fixtures', fixture.chunksFile), 'utf8'));
const chunks = manifest.chunks.map((c) => ({ ...c, text: article.slice(c.start, c.end) }));
const profile = await mkdtemp(join(tmpdir(), 'sano-nano-audit-'));
const server = await startServer(root);
let context;
try {
  context = await chromium.launchPersistentContext(profile, {
    executablePath: await findChrome(process.env.CHROME_PATH),
    headless: false,
    chromiumSandbox: true,
    ignoreDefaultArgs: ['--enable-unsafe-swiftshader'],
    args: ['--disable-software-rasterizer', '--no-first-run', '--no-default-browser-check'],
  });
  const origin = new URL(server.url).origin,
    external = [];
  context.on('request', (req) => {
    if (new URL(req.url()).origin !== origin) external.push(req.url());
  });
  const page = await context.newPage();
  await page.goto(server.url, { waitUntil: 'load' });
  const result = await page.evaluate(
    async ({ key, language, chunks }) =>
      new Promise((resolve, reject) => {
        const w = new Worker(
          key === 'heartnano-dsp' ? '/web/workers/sano-web-heartnano.js' : '/web/workers/sano-web-nano.js',
        );
        const timer = setTimeout(() => {
          w.terminate();
          reject(new Error('Sano audit timed out'));
        }, 180000);
        w.onerror = (e) => {
          clearTimeout(timer);
          w.terminate();
          reject(new Error(e.message));
        };
        w.onmessage = ({ data }) => {
          if (data.error) {
            clearTimeout(timer);
            w.terminate();
            reject(new Error(data.error));
          } else if (data.id === 1) w.postMessage({ id: 2, action: 'audit', chunks });
          else {
            clearTimeout(timer);
            w.terminate();
            resolve(data.value);
          }
        };
        w.postMessage({ id: 1, action: 'initialize', key, language });
      }),
    { key, language: fixture.language, chunks },
  );
  const commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const dirty = Boolean(
    execFileSync('git', ['status', '--porcelain=v1', '--untracked-files=all'], { encoding: 'utf8' }).trim(),
  );
  const evidence = {
    schemaVersion: 1,
    model: modelId,
    fixture: fixture.id,
    fixtureSha256: fixture.sha256,
    sourceCommit: commit,
    sourceDirty: dirty,
    assetManifestSha256: await assetManifestSha256(),
    verifiedAssets: assets,
    workerSha256: createHash('sha256')
      .update(
        await readFile(
          key === 'heartnano-dsp' ? 'web/workers/sano-web-heartnano.js' : 'web/workers/sano-web-nano.js',
        ),
      )
      .digest('hex'),
    browser: 'headed Google Chrome',
    synthesis: false,
    result,
    externalRequests: external,
  };
  const path = `runs/diagnostics/${modelId}/frontend-audit.json`;
  await mkdir(join(root, `runs/diagnostics/${modelId}`), { recursive: true });
  await writeFile(path, JSON.stringify(evidence, null, 2) + '\n');
  console.log(JSON.stringify({ evidencePath: path, ...evidence }, null, 2));
  assert.equal(result.spans, chunks.length);
  assert.deepEqual(external, []);
  assert.deepEqual(result.unknown, [], 'Piper frontend silently drops these symbols');
  assert.equal(dirty, false, 'Audit for scoring requires a clean committed checkout');
} finally {
  await context?.close();
  await server.close();
  await rm(profile, { recursive: true, force: true });
}
