import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { assembleDashboardData, buildDashboardData, selectLatestAttempt, summarizeMemoryTrials, verifySourcesOnce } from '../tools/dashboard-data.mjs';
import { generationMemoryTrials, resultPaths, readResult } from '../tools/results.mjs';
import { listBenchmarkFixtures } from '../lib/benchmark-fixtures.mjs';
import { getAssetLock } from '../lib/catalog.mjs';

let dashboard;
let results;
let manifestEntries;
let shortExampleEntries;

before(async () => {
  dashboard = await buildDashboardData();
  const paths = await resultPaths('results');
  results = await Promise.all(paths.map(path => readResult(path, { publication: true })));
  manifestEntries = JSON.parse(await readFile('audio/manifest.json', 'utf8')).entries;
  shortExampleEntries = JSON.parse(await readFile('audio/examples.json', 'utf8')).entries;
});

test('exports all catalog models with explicit warm, memory, license, and support fields', () => {
  const catalog = getAssetLock().models;
  assert.equal(dashboard.schemaVersion, 1);
  const rows = [...dashboard.models, ...Object.values(dashboard.byLanguage).flatMap(group => group.models)];
  assert.deepEqual([...new Set(rows.map(model => model.id))].sort(), Object.keys(catalog).sort());
  assert.ok(Date.parse(dashboard.updatedAt));
  for (const model of rows) {
    assert.equal(model.name, catalog[model.id].displayName);
    if (model.modelMB !== null) assert.ok(Number.isFinite(model.modelMB) && model.modelMB > 0, `${model.id} model size is tied to a selected receipt`);
    assert.equal(model.license.model, catalog[model.id].license.model);
    assert.equal(model.license.code, catalog[model.id].license.runtime ?? catalog[model.id].license.frontend ?? null);
    assert.deepEqual(model.support, catalog[model.id].support);
    if (model.sourceUrl) assert.match(model.sourceUrl, /^https:\/\//);
    for (const backend of ['cpu', 'webgpu']) {
      assert.ok(['measured', 'unsupported', 'error', 'unavailable'].includes(model.warm[backend].status));
      assert.ok(['measured', 'unsupported', 'error', 'unavailable'].includes(model.memory[backend].status));
      assert.ok('cohortKey' in model.warm[backend] && 'cohortKey' in model.memory[backend]);
      for (const metric of [model.warm[backend], model.memory[backend]]) {
        if (metric.resultId) {
          const receipt = results.find(result => result.id === metric.resultId);
          assert.equal(metric.scenario, receipt.protocol.scenario);
        } else {
          assert.equal(metric.scenario, undefined);
        }
      }
      if (model.warm[backend].status !== 'measured') {
        assert.equal(model.warm[backend].medianSeconds, null);
        assert.equal(model.warm[backend].n, null);
      } else {
        const receipt = results.find(result => result.id === model.warm[backend].resultId);
        const cell = receipt.cells.find(value => value.model === model.id && value.backendRequested === backend);
        assert.equal(model.warm[backend].n, cell.trials.length);
        assert.ok(model.warm[backend].n >= 1);
        assert.ok(model.warm[backend].medianSeconds > 0);
      }
      if (model.memory[backend].status === 'measured') {
        const receipt = results.find(result => result.id === model.memory[backend].resultId);
        const cell = receipt.cells.find(value => value.model === model.id && value.backendRequested === backend);
        const memoryTrials = generationMemoryTrials(receipt, cell);
        assert.equal(model.memory[backend].n, memoryTrials.length);
        assert.ok(model.memory[backend].n >= 1);
        assert.ok(model.memory[backend].sampleCount >= 2);
        const middle = [Math.floor((memoryTrials.length - 1) / 2), Math.floor(memoryTrials.length / 2)];
        for (const [field, values] of [
          ['generationSeconds', memoryTrials.map(t => t.generationMs / 1000)],
          ['audioSeconds', memoryTrials.map(t => t.samples / t.sampleRate)],
        ]) {
          values.sort((a, b) => a - b);
          assert.equal(model.memory[backend][field], (values[middle[0]] + values[middle[1]]) / 2);
        }
        assert.ok(model.memory[backend].meanMB > 0);
        assert.ok(model.memory[backend].peakMB >= model.memory[backend].meanMB);
      } else {
        assert.equal(model.memory[backend].generationSeconds, null);
        assert.equal(model.memory[backend].audioSeconds, null);
        assert.equal(model.memory[backend].meanMB, null);
        assert.equal(model.memory[backend].peakMB, null);
      }
    }
  }
});

test('keeps unsupported cells, historical warm provenance, and independent RAM provenance', () => {
  const byId = Object.fromEntries(dashboard.models.map(model => [model.id, model]));
  assert.equal(byId['sano-amy'].warm.webgpu.status, 'unsupported');
  assert.match(byId['sano-amy'].warm.webgpu.reason, /WebGPU|GPU|unsupported/i);
  assert.match(byId['sano-amy'].license.code, /GPL/i);
  assert.match(byId['piper-en-gb-southern-english-female-low'].license.code, /GPL/i);
  assert.equal(byId.woof.warm.cpu.status, 'unavailable');
  assert.equal(byId.woof.memory.cpu.status, 'unsupported');

  const leokani = byId['leokani-4.5m'];
  assert.equal(leokani.warm.cpu.origin, 'historical-import');
  assert.equal(leokani.memory.cpu.origin, 'native');
  assert.notEqual(leokani.warm.cpu.sourceCommit, leokani.memory.cpu.sourceCommit);
  assert.equal(leokani.warm.cpu.reportUrl, `https://github.com/ngelik/tts-bench/blob/main/results/${leokani.warm.cpu.resultId}/summary.md`);
});

test('shows only the hash-bound two-trial CosyVoice3 CPU selection and preserves its error provenance', () => {
  const cosy = dashboard.models.find(model => model.id === 'fun-cosyvoice3-0.5b-2512');
  const receipt = results.find(result => result.id === cosy.warm.cpu.resultId);
  const rawCell = receipt.cells[0];
  assert.equal(cosy.warm.cpu.status, 'measured');
  assert.equal(cosy.warm.cpu.n, 2);
  assert.equal(cosy.warm.cpu.originalPlannedRepetitions, 5);
  assert.equal(cosy.warm.cpu.selectionKind, 'operator-shortened-warm-selection');
  assert.equal(cosy.warm.cpu.receiptStatus, 'error');
  assert.equal(cosy.warm.cpu.receiptReason, rawCell.reason);
  assert.equal(cosy.warm.cpu.selectedTrialIndexes.join(','), '1,2');
  assert.equal(cosy.warm.cpu.pairedCachedResultId, '2026-11-14t19-46-27-024z-fun-cosyvoice3-0.5b-2512-cpu-cached-7c12aec4');
  assert.equal(cosy.pairedWarm, false, 'two selected CPU trials do not pair with five GPU trials');
  assert.equal(cosy.warm.webgpu.n, 5);
  const times = rawCell.trials.map(trial => trial.generationMs).sort((a, b) => a - b);
  assert.equal(cosy.warm.cpu.medianSeconds, (times[0] + times[1]) / 2 / 1000);
});

test('missing warm results distinguish configured backends, CPU-only variants, and separate diagnostic evidence', () => {
  // Work from a fixed published diagnostic so future warm submissions can supersede it.
  const cosy = 'fun-cosyvoice3-0.5b-2512', fusor = 'ming-3.0-tts-0.5b-fusor-mix-cpu';
  const models = getAssetLock().models;
  const diagnostic = results.find(r => r.protocol.scenario === 'cached' && r.cells.some(c =>
    c.model === cosy && c.backendRequested === 'webgpu' && c.status === 'measured'));
  assert.ok(diagnostic);
  const subset = assembleDashboardData({
    results: [diagnostic], models: { [cosy]: models[cosy], [fusor]: models[fusor] },
    campaignCells: [
      { model: cosy, backend: 'webgpu', scenario: 'warm' },
      { model: cosy, backend: 'cpu', scenario: 'cached' },
    ],
  });
  const [cosyRow, fusorRow] = subset.models;
  assert.equal(cosyRow.warm.webgpu.displayStatus, 'Awaiting warm result');
  assert.equal(cosyRow.warm.cpu.displayStatus, 'No warm score');
  assert.match(cosyRow.warm.webgpu.reason, /full-article memory run/);
  assert.equal(cosyRow.warm.webgpu.medianSeconds, null);
  assert.equal(cosyRow.memory.cpu.displayStatus, 'No memory run');
  assert.equal(fusorRow.warm.webgpu.displayStatus, 'CPU only');
  assert.equal(fusorRow.memory.webgpu.displayStatus, 'CPU only');
  assert.equal(fusorRow.warm.webgpu.resultId, null);
});

test('forms comparison-compatible cohorts and only pairs matching measured native warm receipts', () => {
  const models = Object.fromEntries(dashboard.models.map(model => [model.id, model]));
  const kokoro = models['kokoro-82m'];
  assert.equal(kokoro.pairedWarm, true);
  assert.equal(kokoro.warm.cpu.cohortKey, kokoro.warm.webgpu.cohortKey);
  assert.equal(models['sano-amy'].pairedWarm, false);
  assert.equal(models['leokani-4.5m'].pairedWarm, false);
});

test('keeps every verified audio example and marks exact warm matches separately', () => {
  const expectedCount = manifestEntries.length + shortExampleEntries.length;
  const rows = [...dashboard.models, ...Object.values(dashboard.byLanguage).flatMap(group => group.models)];
  assert.equal(rows.reduce((sum, model) => sum + model.audio.length, 0), expectedCount);
  for (const model of rows) {
    for (const backend of ['cpu', 'webgpu']) {
      const preferred = model.preferredAudio[backend];
      if (preferred) {
        assert.equal(preferred.backend, backend);
        assert.equal(preferred.matchesSelectedWarm, true);
        assert.equal(preferred.resultId, model.warm[backend].resultId);
      }
    }
    for (const entry of model.audio) {
      assert.equal(typeof entry.scenario, 'string');
      assert.equal(typeof entry.sourceCreatedAt, 'string');
      assert.ok(['native', 'historical-import'].includes(entry.sourceOrigin));
      assert.ok(entry.reportUrl.startsWith(`https://github.com/ngelik/tts-bench/blob/main/${entry.sampleOnly ? 'audio/receipts/' : 'results/'}`));
      assert.ok(Array.isArray(entry.sourceUrls) && entry.sourceUrls.length > 0);
      const warm = model.warm[entry.backend];
      assert.equal(entry.matchesSelectedWarm, warm.status === 'measured' && entry.resultId === warm.resultId);
      if (entry.scenario !== 'warm') assert.equal(entry.matchesSelectedWarm, false);
    }
  }
  const cachedExamples = dashboard.models.flatMap(model => model.audio).filter(entry => entry.scenario === 'cached');
  assert.ok(cachedExamples.length > 0);
  assert.ok(cachedExamples.every(entry => entry.matchesSelectedWarm === false));
});

test('diagnostic-only Dutch audio keeps its model discoverable without creating scores or ranked audio', () => {
  const model = getAssetLock().models['tiny-voca'];
  const diagnostic = {
    id: 'tiny-voca-opening-diagnostic', model: 'tiny-voca', backend: 'cpu', language: 'nl',
    voice: 'Alex', diagnosticOnly: true,
    clip: { path: 'diagnostics/audio/tiny-voca-opening-diagnostic.wav', seconds: 30 },
  };
  const data = assembleDashboardData({
    results: [], models: { 'tiny-voca': model }, diagnosticAudioEntries: [diagnostic],
    fixtureRegistry: listBenchmarkFixtures(),
  });
  const dutch = data.byLanguage.nl.models.find(row => row.id === 'tiny-voca');
  assert.ok(dutch, 'diagnostic-only model remains discoverable in its Dutch edition');
  assert.deepEqual(dutch.diagnosticAudio, [diagnostic]);
  assert.deepEqual(dutch.audio, []);
  assert.deepEqual(dutch.playbackAudio, { cpu: null, webgpu: null });
  for (const backend of ['cpu', 'webgpu']) {
    assert.equal(dutch.warm[backend].medianSeconds, null);
    assert.equal(dutch.memory[backend].meanMB, null);
  }
});

test('a later failed attempt supersedes a prior score without emitting zero metrics', () => {
  const successful = results.find(result => result.id === dashboard.models.find(model => model.id === 'paradee').warm.cpu.resultId);
  const successfulCell = successful.cells.find(cell => cell.model === 'paradee' && cell.backendRequested === 'cpu');
  const failure = {
    result: { ...successful, id: 'test-only-later-failure', createdAt: '2099-01-01T00:00:00.000Z' },
    cell: { ...successfulCell, status: 'error', reason: 'synthetic selection test only', warmup: [], trials: [] },
  };
  failure.result.cells = [failure.cell];
  const selected = selectLatestAttempt([{ result: successful, cell: successfulCell }, failure]);
  assert.equal(selected.result.id, failure.result.id);
  assert.equal(selected.cell.status, 'error');

  const assembled = assembleDashboardData({
    results: [successful, failure.result],
    models: { paradee: getAssetLock().models.paradee },
    audioEntries: [],
    campaignCells: [{ model: 'paradee', backend: 'cpu', scenario: 'warm' }],
  });
  const metric = assembled.models[0].warm.cpu;
  assert.equal(metric.status, 'error');
  assert.equal(metric.displayStatus, undefined);
  assert.equal(metric.resultId, failure.result.id);
  assert.equal(metric.medianSeconds, null);
  assert.equal(metric.n, null);
});

test('averages article memory means equally and derives peak only from in-window samples', () => {
  const trials = [
    {
      metrics: { generationMeanRssBytes: 300_000_000 },
      memory: { availability: 'measured', generationStartedAtEpochMs: 100, finalPcmAtEpochMs: 200, samples: [[150, 300_000_000]] },
    },
    {
      metrics: { generationMeanRssBytes: 100_000_000 },
      memory: { availability: 'measured', generationStartedAtEpochMs: 100, finalPcmAtEpochMs: 200, samples: [[110, 100_000_000], [190, 100_000_000], [201, 900_000_000]] },
    },
  ];
  assert.deepEqual(summarizeMemoryTrials(trials), { meanMB: 200, peakMB: 300, n: 2, sampleCount: 3 });
});

test('source verification checks every native receipt while deduplicating commit keys', () => {
  const native = results.filter(result => result.origin === 'native');
  const expected = new Set(native.map(result => result.source.gitCommit));
  const calls = [];
  const count = verifySourcesOnce(results, '/unused-in-test', result => calls.push(result.source.gitCommit));
  assert.equal(count, expected.size);
  assert.equal(calls.length, native.length);
  assert.deepEqual(new Set(calls), expected);
});

test('checks each receipt fingerprint even when source commits share the cache key', () => {
  const first = results.find(result => result.origin === 'native');
  const changed = structuredClone(first);
  changed.source.manifestSha256 = '0'.repeat(64);
  assert.throws(() => verifySourcesOnce([first, changed], process.cwd()), /fingerprint does not match/);
});

test('a newer recording in a translated language cannot displace the English article', () => {
  const id = 'paradee';
  const original = results.find(result => result.id === dashboard.models.find(model => model.id === id).warm.cpu.resultId);
  const translation = structuredClone(original);
  translation.id = 'ukrainian-language-selection-test';
  translation.createdAt = '2099-01-01T00:00:00Z';
  translation.fixture = {id:'uk-article-v1', language:'uk'};
  const row = assembleDashboardData({
    results:[original, translation],
    models:{[id]:getAssetLock().models[id]},
  });
  assert.equal(row.models[0].warm.cpu.resultId, original.id);
  assert.equal(row.byLanguage.uk.models[0].warm.cpu.resultId, translation.id);
});

test('dashboard assembly includes a third registered language without changing the English default', () => {
  const id = 'paradee';
  const original = results.find(result => result.id === dashboard.models.find(model => model.id === id).warm.cpu.resultId);
  const french = structuredClone(original);
  french.id = 'french-language-selection-test';
  french.createdAt = '2099-01-01T00:00:00Z';
  french.fixture = {id:'fr-article-v1', language:'fr', sha256:'c'.repeat(64), characters:1200,
    unicodeCodePoints:1200, utf8Bytes:1320, chunks:7, source:{type:'translation', sourceLanguage:'en'}};
  const englishAudio = {resultId:original.id, model:id, backend:'cpu', clip:{path:'audio/samples/english-current.wav'}, full:{sha256:'a'.repeat(64)}};
  const frenchAudio = {resultId:french.id, model:id, backend:'cpu', clip:{path:'audio/samples/french-current.wav'}, full:{sha256:'b'.repeat(64)}};
  const frenchFixture = {...french.fixture, smokeId:'fr-article-smoke-v1', articleFile:'fr-article-v1.txt',
    chunksFile:'fr-article-v1.chunks.json', metadataFile:'fr-article-v1.meta.json'};
  const assembled = assembleDashboardData({
    results:[original, french],
    models:{[id]:getAssetLock().models[id]},
    audioEntries:[englishAudio, frenchAudio],
    fixtureRegistry:[...listBenchmarkFixtures(), frenchFixture],
  });
  assert.equal(assembled.models[0].warm.cpu.resultId, original.id);
  assert.ok(assembled.languages.some(language => language.id === 'fr' && language.label === 'Français'));
  assert.equal(assembled.byLanguage.fr.fixture.id, 'fr-article-v1');
  assert.equal(assembled.byLanguage.fr.fixture.language, 'fr');
  assert.equal(assembled.byLanguage.fr.models[0].warm.cpu.resultId, french.id);
  assert.equal(assembled.recordings.find(entry => entry.resultId === original.id).matchesSelectedWarm, true);
  assert.equal(assembled.recordings.find(entry => entry.resultId === french.id).matchesSelectedWarm, true);
});

test('a fixture-only edition does not replace a measured edition until it has an eligible full result', () => {
  const id = 'paradee';
  const original = results.find(result => result.id === dashboard.models.find(model => model.id === id).warm.cpu.resultId);
  const english = listBenchmarkFixtures().find(fixture => fixture.language === 'en');
  const newerFixture = {...english, id:'english-20k-v2', smokeId:'english-20k-v2-smoke', articleFile:'en-20000-v2.txt',
    chunksFile:'en-20000-v2.chunks.json', metadataFile:'en-20000-v2.meta.json', sha256:'d'.repeat(64),
    characters:20001, unicodeCodePoints:20001, utf8Bytes:20001, chunks:94};
  const registry = [...listBenchmarkFixtures(), newerFixture];
  const models = {[id]:getAssetLock().models[id]};
  const oldAudio = {resultId:original.id, model:id, backend:'cpu', clip:{path:'audio/samples/english-v1.wav'}, full:{sha256:'e'.repeat(64)}};
  const pending = assembleDashboardData({results:[original], models, fixtureRegistry:registry, audioEntries:[oldAudio]});
  assert.equal(pending.fixture.id, english.id);
  assert.equal(pending.models[0].warm.cpu.resultId, original.id);
  assert.equal(pending.models[0].audio[0].clip.path, oldAudio.clip.path);
  assert.equal(pending.recordings[0].clip.path, oldAudio.clip.path);

  const v2Result = structuredClone(original);
  v2Result.id = 'english-v2-full-result';
  v2Result.createdAt = '2099-01-01T00:00:00Z';
  v2Result.fixture = {...newerFixture};
  const newAudio = {resultId:v2Result.id, model:id, backend:'cpu', clip:{path:'audio/samples/english-v2.wav'}, full:{sha256:'f'.repeat(64)}};
  const promoted = assembleDashboardData({results:[original, v2Result], models, fixtureRegistry:registry, audioEntries:[oldAudio,newAudio]});
  assert.equal(promoted.fixture.id, newerFixture.id);
  assert.equal(promoted.models[0].warm.cpu.resultId, v2Result.id);
  assert.deepEqual(promoted.models[0].audio.map(entry => entry.clip.path), [newAudio.clip.path]);
  assert.deepEqual(promoted.recordings.map(entry => entry.clip.path).sort(), [oldAudio.clip.path,newAudio.clip.path].sort());
  assert.equal(promoted.recordings.find(entry => entry.resultId === original.id).matchesSelectedWarm, false);
  assert.equal(promoted.recordings.find(entry => entry.resultId === v2Result.id).matchesSelectedWarm, true);
});

test('warm v3 presents the scored trial and the excluded warm-up RSS from the same receipt', () => {
  const id = 'paradee';
  const model = getAssetLock().models[id];
  const original = results.find(result => result.id === '2026-11-09t04-55-36-509z-paradee-cpu-warm-244b2a2f');
  const result = structuredClone(original);
  result.protocol.id = 'browser-tts-warm-v3';
  result.protocol.repetitions = 1;
  const [cell] = result.cells;
  cell.trials = cell.trials.slice(0, 1);
  const [warmup] = cell.warmup;
  warmup.metrics = { ...warmup.metrics, generationMeanRssBytes: 990_000_000 };
  warmup.memory = { availability: 'measured', generationStartedAtEpochMs: 1000,
    finalPcmAtEpochMs: 2000, samples: [[1200, 900_000_000], [1700, 1_080_000_000]] };
  const [row] = assembleDashboardData({ results: [result], models: { [id]: model } }).models;
  assert.equal(row.warm.cpu.resultId, result.id);
  assert.equal(row.warm.cpu.n, 1);
  assert.equal(row.warm.cpu.medianSeconds, cell.trials[0].generationMs / 1000);
  assert.equal(row.memory.cpu.resultId, result.id);
  assert.equal(row.memory.cpu.measurementPhase, 'excluded-warmup');
  assert.equal(row.memory.cpu.meanMB, 990);
  assert.equal(row.memory.cpu.sampleCount, 2);
});
