// Exercise the same worker and language-specific preprocessing as the timed path.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { verifyAllAssets } from '../lib/assets.mjs';
import { defaultFixtureForModel, getBenchmarkFixture } from '../lib/benchmark-fixtures.mjs';
import { findChrome } from '../lib/runner.mjs';
import { startServer } from '../lib/server.mjs';
import { sha256 } from './results.mjs';
import { SANO_CLASSIC_PROFILES } from '../web/adapters/sano-classic-profiles.mjs';

const ids = process.argv.slice(2);
if (!ids.length) ids.push(...Object.keys(SANO_CLASSIC_PROFILES));
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const server = await startServer(process.cwd());
let chrome;
try {
  chrome = await chromium.launch({
    executablePath: await findChrome(),
    headless: false,
    chromiumSandbox: true,
  });
  for (const model of ids) {
    assert.ok(Object.hasOwn(SANO_CLASSIC_PROFILES, model));
    const fixture = getBenchmarkFixture(defaultFixtureForModel(model));
    const assets = await verifyAllAssets(model, fixture.language);
    const article = await readFile('fixtures/' + fixture.articleFile, 'utf8');
    assert.equal(sha256(article), fixture.sha256);
    const { chunks } = JSON.parse(await readFile('fixtures/' + fixture.chunksFile));
    for (const chunk of chunks) {
      chunk.text = article.slice(chunk.start, chunk.end);
      assert.equal(sha256(chunk.text), chunk.sha256);
    }
    assert.equal(chunks.map((c) => c.text).join(''), article);
    const page = await chrome.newPage();
    const external = [];
    page.on('request', (r) => {
      if (new URL(r.url()).origin !== new URL(server.url).origin) external.push(r.url());
    });
    try {
      await page.goto(server.url);
      const { settings, spans } = await page.evaluate(
        async ({ model, fixtureId, chunks }) => {
          const { settings } = await window.bench.initialize({ model, backend: 'cpu', fixtureId });
          try {
            return { settings, spans: await window.bench.diagnostic({ action: 'frontend-audit', chunks }) };
          } finally {
            await window.bench.dispose();
          }
        },
        { model, fixtureId: fixture.id, chunks },
      );
      assert.deepEqual(external, []);
      assert.equal(settings.language, fixture.language);
      assert.equal(settings.voiceKey, SANO_CLASSIC_PROFILES[model].voiceKey);
      assert.equal(spans.length, fixture.chunks);
      for (const [i, span] of spans.entries()) {
        assert.equal(span.id, chunks[i].id);
        assert.equal(span.characters, chunks[i].text.length);
        assert.ok(span.pieceCount > 0 && span.pieceCount === span.phonemeCounts.length);
        assert.ok(span.phonemeCounts.every((n) => Number.isSafeInteger(n) && n > 0));
      }
      const dir = 'runs/diagnostics/' + model;
      await mkdir(dir, { recursive: true });
      const evidence = {
        model,
        sourceCommit: git('rev-parse', 'HEAD'),
        sourceDirty: !!git('status', '--porcelain'),
        fixtureId: fixture.id,
        fixtureSha256: fixture.sha256,
        assets,
        settings,
        spans,
        external,
      };
      await writeFile(dir + '/frontend-audit.json', JSON.stringify(evidence, null, 2) + '\n');
      console.log(
        model,
        fixture.language,
        spans.length,
        'spans, max IDs',
        Math.max(...spans.flatMap((s) => s.phonemeCounts)),
      );
    } catch (error) {
      console.error(model, error.message);
      process.exitCode = 1;
    } finally {
      await page.close();
    }
  }
} finally {
  await chrome?.close();
  await server.close();
}
