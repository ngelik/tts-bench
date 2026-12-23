import test from 'node:test';
import assert from 'node:assert/strict';
import {validateSupport} from '../lib/model-support.mjs';
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Optional headed Chrome UI test, never a benchmark. The Ukrainian dataset and
// tone below are deliberately synthetic and served only by this local test.
// TTS_BENCH_UI_CHROME=/path/to/chrome TTS_BENCH_UI_DATA=/path/to/data.json
// node --test tests/dashboard-language.test.mjs
const root = fileURLToPath(new URL('..', import.meta.url));
const eligible = model => ['cpu', 'webgpu'].some(backend =>
  model.warm[backend]?.status === 'measured' && !model.warm[backend].waveform);
async function openLanguagePicker(page) {
  if (!await page.locator('#language-picker').evaluate(dialog => dialog.open)) await page.locator('#language-picker-trigger').click();
}
async function selectLanguage(page, id) {
  await openLanguagePicker(page);
  await page.locator(`#language-${id}`).click();
}
async function expectLanguage(page, id) {
  assert.equal(await page.locator(`#language-${id}`).getAttribute('aria-current'), 'page');
}
function tone() {
  const rate = 8000, frames = rate * 2, out = Buffer.alloc(44 + frames * 2);
  out.write('RIFF', 0); out.writeUInt32LE(out.length - 8, 4); out.write('WAVEfmt ', 8);
  out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22);
  out.writeUInt32LE(rate, 24); out.writeUInt32LE(rate * 2, 28); out.writeUInt16LE(2, 32);
  out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(frames * 2, 40);
  for (let i = 0; i < frames; i++) out.writeInt16LE(Math.round(500 * Math.sin(i * Math.PI / 20)), 44 + i * 2);
  return out;
}
test('language picker isolates metrics, audio, URL state and empty datasets in headed Chrome', {
  skip: !process.env.TTS_BENCH_UI_CHROME,
  timeout: 120000,
}, async t => {
  const { chromium } = await import(process.env.TTS_BENCH_PLAYWRIGHT || 'playwright-core');
  const original = JSON.parse(await readFile(process.env.TTS_BENCH_UI_DATA || resolve(root, '.cache/listening-site/assets/data.json')));
  const en = original.models.filter(model => model.id !== 'matcha-ljspeech' && eligible(model)
    && model.warm.cpu?.status === 'measured' && Number.isFinite(model.warm.cpu.medianSeconds) && !model.warm.cpu.waveform)
    .slice(0, 3).map(model => structuredClone(model));
  assert.equal(en.length,3,'Test needs three real English result rows');
  const syntheticWarmRecording = (model, language, path, resultId, sha256 = 'a'.repeat(64), matchesSelectedWarm = true) => ({
    model: model.id, backend: 'cpu', language, voice: `Synthetic ${language} voice`, scenario: 'warm', resultId,
    matchesSelectedWarm, matchesSelectedMemory: false, reportUrl: `https://example.test/${resultId}`,
    clip: {path, seconds: 2}, full: {sha256},
  });
  for (const model of en) {
    model.playbackAudio = {cpu:null,webgpu:null};
    model.preferredAudio = {cpu:null,webgpu:null};
  }
  en[0].warm.cpu.resultId = 'synthetic-en-warm';
  en[0].playbackAudio.cpu = syntheticWarmRecording(en[0], 'en', '/audio/qa-en.wav', 'synthetic-en-warm');
  en[1].warm.cpu.resultId = 'synthetic-flagged-warm';
  en[1].playbackAudio.cpu = syntheticWarmRecording(en[1], 'en', '/audio/qa-flagged.wav', 'synthetic-flagged-warm', '05664d30dbbdfe2b6731fa8e9b32db822f95b72a2e65e5c11f108bde83a1812f');
  en[2].warm.cpu.resultId = 'synthetic-separate-warm';
  en[2].playbackAudio.cpu = syntheticWarmRecording(en[2], 'en', '/audio/qa-separate.wav', 'synthetic-separate-recording', 'b'.repeat(64), false);
  const ukrainian = structuredClone(en[0]);
  ukrainian.name = 'Synthetic Ukrainian UI fixture';
  ukrainian.warm.cpu.resultId = 'synthetic-uk-warm';
  ukrainian.playbackAudio.cpu = syntheticWarmRecording(ukrainian, 'uk', '/audio/qa-uk.wav', 'synthetic-uk-warm');
  for (const backend of ['cpu', 'webgpu']) {
    const sample = ukrainian.playbackAudio[backend];
    if (sample) { sample.language = 'uk'; sample.voice = 'Synthetic test tone'; sample.clip.path = 'audio/qa-uk.wav'; }
    for (const kind of ['warm', 'memory']) {
      const metric = ukrainian[kind][backend];
      if (metric.status === 'measured') {
        metric.createdAt = '2026-11-20T00:00:00Z';
        if (kind === 'warm') metric.medianSeconds = backend === 'cpu' ? 7.25 : 8.5;
        else metric.meanMB = backend === 'cpu' ? 321.5 : 456.75;
      }
    }
  }
  ukrainian.audio = Object.values(ukrainian.playbackAudio).filter(Boolean);
  const frenchWithoutAudio = structuredClone(ukrainian);
  frenchWithoutAudio.name = 'Synthetic French result without published audio';
  frenchWithoutAudio.playbackAudio = {cpu:null,webgpu:null};
  frenchWithoutAudio.audio = [];
  en[0].preferredAudio.cpu = en[0].playbackAudio.cpu;
  en[0].playbackAudio.cpu = {
    ...syntheticWarmRecording(en[0], 'en', '/audio/qa-table.wav', 'synthetic-en-cached', 'c'.repeat(64), false),
    scenario:'cached',
    matchesSelectedMemory:true,
  };
  const previewTags = ['ar','bn','bn-Latn','de','de-AT','el','es-AR','es-ES','fr','gu','gu-Latn','he','hi','hi-Latn','id','it','ja','ko','ml','ml-Latn','pl','pt-BR','pt-PT','ro','ru','sa','si','sw','te','te-Latn','tr','ur-Latn','zh-Hans','zh-Hant'];
  const nativeLabels = {id:'Indonesia', si:'සිංහල'};
  const previewLanguages = [{id:'en',label:'English'},{id:'uk',label:'Українська'},...previewTags.map(id=>({id,label:nativeLabels[id]}))];
  const previewByLanguage = Object.fromEntries(previewTags.map(id=>[id,{fixture:{id:`${id.toLowerCase()}-preview-v1`,language:id,characters:3000,articleFile:`${id.toLowerCase()}-preview-v1.txt`},models:[]} ]));
  previewByLanguage.uk = {fixture:{id:'uk-article-v1',characters:12345,language:'uk',articleFile:'uk-article-v1.txt'},models:[ukrainian]};
  previewByLanguage.fr = {fixture:{id:'fr-article-v1',characters:4321,language:'fr',articleFile:'fr-article-v1.txt'},models:[frenchWithoutAudio]};
  let data = {...original, models: en, languages: previewLanguages, byLanguage: previewByLanguage};
  const files = new Map([
    ['/assets/explorer.mjs',['dashboard/explorer.mjs','text/javascript']],
    ['/assets/explorer.css',['dashboard/explorer.css','text/css']],
    ['/', ['dashboard/index.html','text/html']], ['/assets/app.mjs',['dashboard/app.mjs','text/javascript']],
    ['/assets/style.css',['dashboard/style.css','text/css']], ['/audio/waveform-integrity.mjs',['audio/waveform-integrity.mjs','text/javascript']],
  ]);
  const server = http.createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    try {
      if (path === '/assets/peaks.json') { res.setHeader('Content-Type','application/json'); res.end('{}'); return; }
      if (path === '/assets/data.json') { res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(data)); return; }
      if (['/audio/qa-en.wav','/audio/qa-uk.wav','/audio/qa-table.wav','/audio/qa-separate.wav'].includes(path)) { res.setHeader('Content-Type','audio/wav'); res.end(tone()); return; }
      const file = files.get(path);
      if (!file) { res.writeHead(404).end(); return; }
      res.setHeader('Content-Type',file[1]); res.end(await readFile(resolve(root,file[0])));
    } catch { res.writeHead(500).end(); }
  });
  await new Promise(ok => server.listen(0,'127.0.0.1',ok));
  t.after(() => new Promise(ok => { server.closeAllConnections(); server.close(ok); }));
  const browser = await chromium.launch({executablePath:process.env.TTS_BENCH_UI_CHROME,headless:false});
  t.after(() => browser.close());
  const page = await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  const errors = []; page.on('pageerror', error => errors.push(String(error)));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const review = resolve(process.env.TTS_BENCH_UI_REVIEW || resolve(root,'.cache/dashboard-language-review'));
  await mkdir(review,{recursive:true});
  // Hold the data request so even a fast local server exercises the loading state.
  let releaseData;
  const dataGate = new Promise(resolve => { releaseData = resolve; });
  await page.route('**/assets/data.json*', async route => { await dataGate; await route.continue(); }, {times: 1});
  const requested = page.waitForRequest(request => new URL(request.url()).pathname === '/assets/data.json');
  const navigation = page.goto(base, {waitUntil: 'domcontentloaded'});
  await requested;
  const picker = page.locator('#language-picker-trigger');
  try {
    assert.equal(await picker.isDisabled(), true, 'Wait for language options before enabling the picker');
  } finally {
    releaseData();
  }
  await navigation;
  await page.locator('#workspace .summary').first().waitFor();
  assert.equal(await page.locator('.summary [data-chart-play]').count(), 2, 'Only matching, healthy recordings appear in Summary');
  const summaryIcon = page.locator('.summary .clip-symbol').first();
  assert.equal(await summaryIcon.locator('svg[aria-hidden=true] .play-shape').isVisible(), true);
  assert.equal(await summaryIcon.evaluate(node => getComputedStyle(node,'::before').content), 'none', 'No platform emoji beneath the vector icon');
  for (const edition of ['en', 'uk']) {
    assert.equal(await page.locator(`.summary[data-edition="${edition}"] [data-play]`).getAttribute('data-play'), en[0].id);
  }
  await page.locator('.summary[data-edition=uk] [data-pin]').click();
  await page.locator('[data-tab-link=compare]').click();
  assert.equal(await page.locator('#board-choice').inputValue(), 'uk');
  assert.equal(await page.locator('[data-slot]').count(), 0, 'A single result never gets paired with an English result');
  await page.locator('#board-choice').selectOption('en');
  assert.equal(await page.locator('.pair [data-play]').count(), 1, 'Compare hides flagged or unrelated samples');
  await page.locator('[data-tab-link=explorer]').click();
  await page.locator('[data-view=charts]').click();
  await page.locator('#charts > .chart-panel.cpu').waitFor();
  assert.equal(await page.locator('[data-group=speed]').getAttribute('aria-pressed'),'true');
  const fastUk = page.locator('#charts .cpu .bar-row[data-edition=uk]');
  assert.equal(await fastUk.locator('.bar-fixture').innerText(), '12,345 Ukrainian characters');
  assert.equal(await fastUk.locator('[data-play]').getAttribute('data-edition'), 'uk');
  await fastUk.locator('[data-detail]').click();
  assert.match(await page.locator('#detail-content').innerText(),/12,345 Ukrainian characters/);
  await page.locator('#close-details').click();
  await page.locator('[data-group=language]').click();
  assert.equal(new URL(page.url()).searchParams.get('group'),'language');
  await page.reload();
  await page.locator('#charts .edition-section').first().waitFor();
  assert.equal(await page.locator('[data-group=language]').getAttribute('aria-pressed'),'true');
  assert.equal(await picker.isEnabled(), true);
  await expectLanguage(page,'all');
  assert.equal(await page.locator('[data-view=charts]').getAttribute('aria-pressed'),'true');
  const englishChartPlay = page.locator(`#charts [data-edition=en] .bar-row[data-model="${en[0].id}"] [data-chart-play]`);
  const ukrainianChartPlay = page.locator(`#charts [data-edition=uk] .bar-row[data-model="${en[0].id}"] [data-chart-play]`);
  assert.equal(await page.locator('#charts [data-chart-play]').count(),2,'Only edition recordings matching displayed warm results and passing waveform audit get chart controls');
  assert.equal(await page.locator(`#charts [data-edition=en] .bar-row[data-model="${en[1].id}"] [data-chart-play]`).count(),0,'Waveform-flagged audio is not offered from a chart bar');
  assert.equal(await page.locator(`#charts [data-edition=en] .bar-row[data-model="${en[2].id}"] [data-chart-play]`).count(),0,'A recording from another result is not offered from the displayed warm bar');
  assert.equal(await page.locator('#charts [data-chart-separate-sample]').count(),1);
  const separate = page.locator(`#charts [data-edition=en] .bar-row[data-model="${en[2].id}"] [data-chart-separate-sample]`);
  assert.equal(await separate.innerText(),'Separate sample');
  assert.equal(await separate.getAttribute('data-play'),en[2].id);
  await separate.click();
  await page.waitForFunction(() => document.querySelector('#sample-audio').readyState >= 2);
  assert.match(await page.locator('#sample-audio').getAttribute('src'),/qa-separate\.wav/);
  await page.locator('#close-player').click();
  const ukrainianChartLabel = await ukrainianChartPlay.getAttribute('aria-label');
  assert.match(ukrainianChartLabel,/Ukrainian edition/,'All-languages playback identifies the edition in its accessible name');
  assert.equal(await ukrainianChartPlay.getAttribute('title'),ukrainianChartLabel,'The tooltip repeats the stable accessible name');
  assert.equal(await ukrainianChartPlay.locator('.chart-play-edition').count(),0,'The edition heading supplies the visible language label without a duplicate badge');
  assert.equal(await ukrainianChartPlay.getAttribute('data-edition'),'uk');
  await ukrainianChartPlay.focus(); await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('#sample-audio').readyState >= 2);
  await page.waitForFunction(() => document.querySelector('#charts [data-edition=uk] [data-chart-play]')?.getAttribute('aria-pressed') === 'true');
  assert.match(await page.locator('#sample-audio').getAttribute('src'),/qa-uk\.wav/,'Repeated model playback uses the Ukrainian recording for the Ukrainian bar');
  assert.match(await page.locator('#player-title').textContent(),/Ukrainian/);
  assert.equal(await ukrainianChartPlay.getAttribute('aria-pressed'),'true');
  assert.equal(await ukrainianChartPlay.getAttribute('aria-label'),ukrainianChartLabel,'The toggle keeps a stable accessible name while active');
  const icon = ukrainianChartPlay.locator('svg.playback-icon[aria-hidden=true]');
  assert.equal(await icon.locator('.pause-shape').isVisible(), true);
  assert.equal(await icon.locator('.play-shape').isVisible(), false);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('#charts [data-edition=uk] [data-chart-play]')?.getAttribute('aria-pressed') === 'false');
  assert.equal(await ukrainianChartPlay.getAttribute('aria-label'),ukrainianChartLabel,'Pausing keeps the same accessible name and exposes state through aria-pressed');
  assert.equal(await icon.locator('.play-shape').isVisible(), true);
  assert.equal(await icon.locator('.pause-shape').isVisible(), false);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('#sample-audio').readyState >= 2 && !document.querySelector('#sample-audio').paused);
  await page.locator('[data-view=table]').click();
  await page.locator('[data-view=charts]').click();
  await page.waitForFunction(() => document.querySelector('#charts [data-edition=uk] [data-chart-play]')?.getAttribute('aria-pressed') === 'true');
  assert.equal(await ukrainianChartPlay.getAttribute('aria-label'),ukrainianChartLabel,'Re-rendering the chart preserves the stable name and active state');
  await page.locator('#close-player').click();
  assert.equal(await page.locator('#player').isVisible(),false);
  assert.equal(await ukrainianChartPlay.evaluate(button=>button===document.activeElement),true,'Closing chart playback restores focus to the same edition control');
  await englishChartPlay.focus(); await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('#sample-audio').readyState >= 2);
  assert.match(await page.locator('#sample-audio').getAttribute('src'),/qa-en\.wav/,'The English bar plays the exact timing clip even when the table prefers a different recording');
  assert.match(await page.locator('#player-receipt').getAttribute('href'),/synthetic-en-warm$/);
  assert.equal(await englishChartPlay.getAttribute('aria-pressed'),'true');
  assert.match(await page.locator('#player-title').textContent(),/English/);
  await page.locator('#close-player').click();
  assert.equal(await englishChartPlay.evaluate(button=>button===document.activeElement),true,'Closing English chart playback restores focus to its bar control');
  await page.locator('[data-view=table]').click();
  await page.locator(`#table-view tr[data-edition=en][data-model="${en[0].id}"] [data-play][data-backend=cpu]`).click();
  await page.waitForFunction(() => document.querySelector('#sample-audio').readyState >= 2);
  assert.match(await page.locator('#sample-audio').getAttribute('src'),/qa-table\.wav/,'The English table keeps its selected listening example');
  await page.locator('#close-player').click();
  await page.locator('[data-view=charts]').click();
  for (const metric of ['memory','size','coverage']) {
    await page.locator(`[data-metric=${metric}]`).click();
    assert.equal(await page.locator('#charts [data-chart-play], #charts [data-chart-separate-sample]').count(),0,`${metric} charts keep their existing controls`);
  }
  await page.locator('[data-metric=generation]').click();
  const ukBoard = page.locator('#charts [data-edition=uk]');
  await ukBoard.locator('[data-detail]').first().click();
  assert.match(await page.locator('#detail-content').innerText(),/12,345 Ukrainian characters/);
  assert.equal(new URL(await page.getByRole('link',{name:'Link to this model'}).getAttribute('href'),base).searchParams.get('lang'),'uk');
  await page.locator('#close-details').click();
  await page.locator('[data-view=table]').click();
  await page.reload();
  assert.equal(await page.locator('tr[data-edition=uk] .model-name').innerText(),ukrainian.name);
  await page.locator('tr[data-edition=uk] [data-play]').first().click();
  assert.match(await page.locator('#sample-audio').getAttribute('src'),/qa-uk.wav/);
  await page.locator('#close-player').click();
  await page.goto(`${base}?lang=en&view=table`);
  await page.waitForFunction(() => document.querySelectorAll('#model-rows tr').length === 3);
  await expectLanguage(page,'en');
  assert.equal(await page.locator('#language-picker').isVisible(),false,'The closed native dialog is hidden');
  await page.locator('#language-picker-trigger').focus(); await page.keyboard.press('Enter');
  assert.equal(await page.locator('#language-picker').isVisible(),true);
  assert.equal(await page.locator('#language-search').evaluate(input=>input===document.activeElement),true,'Desktop opening focuses the labeled search field');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('#language-all').evaluate(link=>link===document.activeElement),true);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('#language-en').evaluate(link=>link===document.activeElement),true,'Tab moves from search to the first real language link');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#language-picker').evaluate(dialog=>dialog.open),false,'Enter selects a locale link');
  assert.equal(await page.locator('#language-picker-trigger').evaluate(button=>button===document.activeElement),true,'Selection restores focus to the picker button');
  await page.locator('#language-picker-trigger').focus(); await page.keyboard.press('Enter');
  assert.equal(await page.locator('#language-options [data-language]').count(),previewLanguages.length + 1,'The picker includes All languages and every fixture edition');
  assert.equal(await page.locator('[data-language-group=measured] [data-language]').count(),4);
  assert.equal(await page.locator('[data-language-group=pending] [data-language]').count(),previewLanguages.length - 3);
  const pairs = [
    ['te', 'te-Latn', 'Romanized Telugu'],
    ['es-ES', 'es-AR', 'Spanish (Argentina)'],
    ['ro', 'bn-Latn', 'Romanized Bengali'],
    ['ml', 'ml-Latn', 'Romanized Malayalam'],
    ['hi', 'hi-Latn', 'Romanized Hindi'],
    ['gu', 'gu-Latn', 'Romanized Gujarati'],
    ['pt-PT', 'pt-BR', 'Brazilian Portuguese'],
  ];
  const sharedCards = page.locator('#language-options .language-card.has-variants');
  assert.equal(await sharedCards.count(), pairs.length);
  for (const [baseTag, variantTag, query] of pairs) {
    const card = sharedCards.filter({has: page.locator(`#language-${baseTag}`)});
    assert.deepEqual(await card.locator('a').evaluateAll(links => links.map(link => new URL(link.href).searchParams.get('lang'))), [baseTag, variantTag]);
    await page.locator('#language-search').fill(query);
    assert.equal(await card.locator('a:visible').count(), 2, `${query} shows both choices on the shared card`);
  }
  await page.locator('#language-search').clear();
  assert.equal(await page.locator('#language-ku-Arab-IQ').count(),0,'The hosted demo is absent from the picker');
  assert.ok((await page.locator('#language-de-AT').innerText()).includes('Austria'),'Regional German editions retain their region label');
  assert.ok((await page.locator('#language-pt-BR').innerText()).includes('Brazil'),'Regional Portuguese editions retain their region label');
  assert.equal(await page.locator('#language-si .language-option-native').textContent(),'සිංහල');
  assert.equal(await page.locator('#language-si .language-option-english').textContent(),'Sinhala');
  const pickerUrl = page.url();
  await page.keyboard.type('francais');
  assert.equal(page.url(),pickerUrl,'Typing in the picker does not add URL state');
  assert.equal(await page.locator('#language-fr').isVisible(),true,'Latin accent folding matches native labels');
  await page.locator('#language-search').fill('no-such-edition');
  assert.equal(await page.locator('#language-no-match').isVisible(),true,'A no-match search has its own empty state');
  await page.locator('#language-search').fill('');
  await page.locator('#language-search').fill('українська');
  assert.equal(await page.locator('#language-uk').isVisible(),true,'A native-script query finds Ukrainian');
  await page.locator('#language-search').fill('الْعَرَبِيَّةُ');
  const arabic = page.locator('#language-ar');
  assert.equal(await arabic.isVisible(), true, 'A vowel-marked Arabic query finds the native language label');
  const arabicLabel = arabic.locator('bdi');
  assert.equal(await arabicLabel.getAttribute('lang'), 'ar');
  assert.equal(await arabicLabel.getAttribute('dir'), 'auto');
  assert.equal(await arabicLabel.evaluate(label => getComputedStyle(label).direction), 'rtl');
  await page.locator('#language-search').fill('עִבְרִית');
  const hebrew = page.locator('#language-he');
  assert.equal(await hebrew.isVisible(), true, 'A vowel-marked Hebrew query finds the native language label');
  const hebrewLabel = hebrew.locator('bdi');
  assert.equal(await hebrewLabel.getAttribute('lang'), 'he');
  assert.equal(await hebrewLabel.getAttribute('dir'), 'auto');
  assert.equal(await hebrewLabel.evaluate(label => getComputedStyle(label).direction), 'rtl');
  await page.locator('#language-search').fill('Bahdini');
  assert.equal(await page.locator('#language-no-match').isVisible(),true,'The hosted demo does not appear in picker search');
  await page.locator('#language-search').fill('Bengali');
  assert.equal(await page.locator('#language-bn').isVisible(), true);
  assert.equal(await page.locator('#language-bn-Latn').isVisible(), true);
  await page.locator('#language-search').fill('Romanised Bengali');
  assert.equal(await page.locator('#language-bn').isVisible(), false);
  assert.equal(await page.locator('#language-ro').isVisible(), true);
  const romanBengali = page.locator('#language-bn-Latn');
  assert.equal(await romanBengali.isVisible(), true);
  assert.equal(await romanBengali.locator('.language-option-english').textContent(), 'Romanized Bengali');
  assert.equal(await romanBengali.locator('bdi').getAttribute('lang'), 'bn-Latn');
  assert.equal(await romanBengali.locator('bdi').textContent(), 'Bangla (Roman horofe)');
  const indonesian = page.locator('#language-id');
  assert.equal(await indonesian.locator('.language-option-native').textContent(), 'Indonesia');
  assert.equal(await indonesian.locator('.language-option-english').textContent(), 'Indonesian');
  for (const query of ['Indonesian', 'Indonesia', 'id', 'Bahasa Indonesia']) {
    await page.locator('#language-search').fill(query);
    assert.equal(await indonesian.isVisible(), true, `Indonesian is searchable as ${query}`);
  }
  for (const query of ['Roman Hindi', 'Romanized Hindi', 'Romanised Hindi', 'Hindi Latin']) {
    await page.locator('#language-search').fill(query);
    assert.equal(await page.locator('#language-hi-Latn').isVisible(), true);
    assert.equal(await page.locator('#language-hi').isVisible(), true);
  }
  await page.locator('#language-search').fill('Romanised Urdu');
  const romanUrdu = page.locator('#language-ur-Latn');
  assert.equal(await romanUrdu.isVisible(), true);
  assert.equal(await romanUrdu.locator('.language-option-english').textContent(), 'Roman Urdu');
  assert.match(await romanUrdu.innerText(), /Latin script/);
  assert.equal(await romanUrdu.locator('.language-option-native').count(), 0);
  await page.locator('#language-search').fill('اردو');
  assert.equal(await romanUrdu.isVisible(), true);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#language-picker').isVisible(),false);
  assert.equal(await page.locator('#language-picker-trigger').evaluate(el=>el===document.activeElement),true,'Escape restores focus to the picker button');
  await page.goto(new URL('?lang=ku-Arab-IQ&view=table',base).href);
  await page.waitForFunction(() => !document.querySelector('#language-picker-trigger')?.disabled);
  await expectLanguage(page,'all');
  assert.equal(new URL(page.url()).searchParams.has('lang'),false,'Old Kurdish hosted demo links open the overview');
  assert.equal(new URL(page.url()).searchParams.get('view'),'table');
  assert.equal(await page.locator('#table-view a[href*="lang=ku-Arab-IQ"]').count(),0);
  assert.equal(await page.getByText('Hosted demo available',{exact:true}).count(),0);
  await page.goBack();
  await page.waitForFunction(()=>document.querySelector('#current-language')?.textContent==='English');
  await selectLanguage(page,'de-AT');
  await expectLanguage(page,'de-AT');
  assert.equal(await page.locator('#model-count').innerText(),'0','Registered editions awaiting measurements remain selectable');
  await selectLanguage(page,'fr');
  await expectLanguage(page,'fr');
  assert.equal(await page.locator('#model-count').innerText(),'1','A measured locale remains visible without a published recording');
  assert.match(await page.locator('#model-rows').innerText(),/Synthetic French result without published audio/);
  assert.equal(await page.locator('#model-rows [data-play]').count(),0,'A measured locale with no selected public recording has no inline play control');
  await selectLanguage(page,'en');
  await expectLanguage(page,'en');
  await page.screenshot({path:resolve(review,'desktop-english.png'),fullPage:true});
  await selectLanguage(page,'uk');
  assert.equal(new URL(page.url()).searchParams.get('lang'),'uk');
  assert.equal(await page.locator('#language-picker-trigger').getAttribute('lang'),null,'Trigger language remains inherited from the English page');
  assert.equal(await page.locator('#current-language bdi').getAttribute('lang'),'uk','Only the native trigger text is tagged with its language');
  assert.equal(await page.locator('#current-language bdi').getAttribute('dir'),'auto');
  assert.match(await page.locator('#language-picker-trigger').getAttribute('aria-label'),/Ukrainian/,'The trigger accessible name stays English');
  assert.equal(await page.locator('#language-announcement').getAttribute('lang'),null,'The live status inherits English');
  assert.equal(await page.locator('#language-uk.language-option').getAttribute('lang'),null,'Locale links keep English surrounding copy');
  assert.equal(await page.locator('#language-uk .language-option-english').getAttribute('lang'),null,'English labels inherit the page language');
  assert.equal(await page.locator('#language-uk .language-option-english bdi').count(),0,'English labels do not receive automatic direction');
  assert.equal(await page.locator('#model-rows tr').count(),1);
  assert.equal(await page.locator('#fixture-language').innerText(),'12,345 Ukrainian characters');
  assert.equal(await page.locator('#model-count').innerText(),'1');
  assert.equal(await page.locator('#method-fixture').textContent(),'12,345 Ukrainian characters');
  assert.equal(await page.locator('#fixture-link').getAttribute('href'),'https://github.com/ngelik/tts-bench/blob/main/fixtures/uk-article-v1.txt');
  assert.match(await page.locator('#model-rows').innerText(),/Synthetic Ukrainian UI fixture/);
  await page.locator('#model-rows .model-name').click();
  assert.match(await page.locator('#detail-content').innerText(),/Warm generation · 12,345 Ukrainian characters/);
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  await page.locator('#close-details').click();
  await page.locator('[data-view=charts]').click();
  assert.equal(await page.locator('#charts .bar-row').count(),['cpu','webgpu'].filter(b=>ukrainian.warm[b].status==='measured'&&!ukrainian.warm[b].waveform).length);
  await page.screenshot({path:resolve(review,'desktop-uk-charts.png'),fullPage:true});
  await page.goBack();
  await expectLanguage(page,'en');
  assert.equal(await page.locator('#model-rows tr').count(),3);
  await page.goForward();
  await expectLanguage(page,'uk');
  assert.equal(await page.locator('[data-view=charts]').getAttribute('aria-pressed'),'true');
  await page.locator('[data-view=table]').click();
  const play = page.locator('#model-rows [data-play]').first();
  if (await play.count()) {
    await play.click();
    await page.waitForFunction(() => document.querySelector('#sample-audio').readyState >= 2);
    assert.match(await page.locator('#sample-audio').getAttribute('src'),/qa-uk.wav/);
    await selectLanguage(page,'en');
    assert.equal(await page.locator('#player').isVisible(),false);
    assert.equal(await page.locator('#sample-audio').getAttribute('src'),null);
  }
  await page.goto(`${base}?lang=uk&models=${en[0].id}&view=charts&metric=memory`);
  await page.waitForFunction(() => document.querySelector('#language-uk')?.getAttribute('aria-current')==='page');
  assert.equal(await page.locator('[data-metric=memory]').getAttribute('aria-pressed'),'true');
  await expectLanguage(page,'uk');
  assert.equal(new URL(page.url()).searchParams.get('models'),en[0].id);
  await page.locator('#theme-toggle').click();
  const theme = await page.locator('html').getAttribute('data-theme');
  await selectLanguage(page,'en');
  assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
  await page.screenshot({path:resolve(review,'desktop-alternate-theme.png'),fullPage:true});
  for (const width of [390,320]) {
    await page.setViewportSize({width,height:844});
    await page.goto(`${base}?lang=uk`);
    await page.waitForFunction(()=>document.querySelectorAll('#model-rows tr').length===1);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`No overflow at ${width}px`);
    await page.screenshot({path:resolve(review,`mobile-uk-${width}.png`),fullPage:true});
  }
  await page.setViewportSize({width:1440,height:1000});
  await page.goto(`${base}?lang=en&view=charts&supports=uk`);
  await page.locator('#charts .chart-panel.elapsed .bar-row').first().waitFor();
  assert.equal(new URL(page.url()).searchParams.get('lang'),'uk','A measured support language opens its article benchmark');
  assert.equal(new URL(page.url()).searchParams.has('supports'),false,'The legacy support link is canonicalized');
  assert.equal(await page.locator('#fixture-language').innerText(),'12,345 Ukrainian characters');
  assert.deepEqual(await page.locator('#charts .chart-panel.elapsed .bar-row').evaluateAll(rows => rows.map(row => ({
    backend:row.dataset.backend,
    seconds:parseFloat(row.querySelector('.bar-value .value').textContent.replace(/,/g,'')),
  }))),[{backend:'cpu',seconds:7.25},{backend:'webgpu',seconds:8.5}],
  'CPU and GPU share one elapsed-time ranking for the selected article');
  const modelsBeforeSupportChoice = data.models;
  data = {...data, models:data.models.map((model,index) => index === 0
    ? {...model, support:{...model.support,languageCount:2,languages:['en','uk']}} : model)};
  await page.goto(`${base}?lang=en&view=charts`);
  await page.locator('#supported-language').selectOption('uk');
  assert.equal(new URL(page.url()).searchParams.get('lang'),'uk','Choosing a measured language opens its benchmark');
  assert.equal(new URL(page.url()).searchParams.has('supports'),false);
  assert.equal(await page.locator('#charts .chart-panel.elapsed').count(),1);
  data = {...data, models:modelsBeforeSupportChoice};
  data = {...data, byLanguage:{uk:{models:[]}}};
  await page.goto(`${base}?lang=uk`);
  await page.getByText('No published Ukrainian results yet.',{exact:true}).waitFor();
  assert.equal(await page.locator('#load-error').isVisible(),false);
  assert.equal(await page.locator('#model-rows tr').count(),0);
  assert.equal(await page.locator('#clear-filters').isVisible(),false);
  await page.screenshot({path:resolve(review,'mobile-uk-empty.png'),fullPage:true});
  await selectLanguage(page,'en');
  assert.equal(await page.locator('#model-rows tr').count(),3);
  // Deliberately synthetic support metadata exercises unknowns and exact
  // filter boundaries without changing the real publication input.
  const capabilityModels = structuredClone(en);
  Object.assign(capabilityModels[0], {modelMB:10, support:{...en[0].support,languageCount:2,voiceCount:1,bundledVoiceCount:1,languages:['en','uk']}});
  Object.assign(capabilityModels[1], {modelMB:50, support:{...en[1].support,languageCount:7,voiceCount:11,bundledVoiceCount:1,languages:['en','uk','de','fr','ja','es','pt']}});
  Object.assign(capabilityModels[2], {modelMB:null, support:{...en[2].support,languageCount:null,voiceCount:null,bundledVoiceCount:null,languages:null}});
  capabilityModels.forEach(model=>validateSupport(model.support));
  data = {...data, models:capabilityModels, fixture:{characters:9999}};
  await page.setViewportSize({width:1440,height:1000});
  await page.goto(`${base}?lang=en&view=table`);
  await page.waitForFunction(()=>document.querySelectorAll('#model-rows tr').length===3);
  assert.equal(await page.locator('#fixture-language').innerText(),'9,999 English characters');
  await page.goto(`${base}?lang=en&view=table&cohort=historical&voices=all`);
  await page.waitForFunction(()=>document.querySelectorAll('#model-rows tr').length===3);
  assert.equal(new URL(page.url()).searchParams.has('cohort'),false);
  assert.equal(new URL(page.url()).searchParams.get('voices'),'all');
  const filterCases = [
    ['weight-filter','le10',1],['weight-filter','10to50',1],['weight-filter','unknown',1],
    ['supported-language','uk',2],['supported-language','unlisted',1],
    ['language-count','2to5',1],['language-count','6to20',1],['language-count','unknown',1],
    ['voice-count','one',1],['voice-count','11to100',1],['voice-count','unknown',1],
  ];
  for (const [id,value,count] of filterCases) {
    await page.locator(`#${id}`).selectOption(value);
    assert.equal(await page.locator('#model-rows tr').count(),count,`${id} ${value}`);
    await page.locator(`#${id}`).selectOption('all');
  }
  await page.goto(`${base}?lang=en&view=table`);
  await page.waitForFunction(()=>document.querySelectorAll('#model-rows tr').length===3);
  await page.locator('#search').fill(en[0].name);
  await page.locator('#supported-language').selectOption('uk');
  await page.locator('#license').selectOption(en[0].license.model);
  assert.equal(await page.locator('#model-rows tr').count(),1,'The changed search and locale filter identify the synthetic matching model');
  await page.locator('[data-view=charts]').click();
  await page.locator('[data-metric=coverage]').click();
  await page.locator('#language-picker-trigger').click();
  const filteredEditionHref = new URL(await page.locator('#language-uk').getAttribute('href'),page.url());
  assert.equal(filteredEditionHref.searchParams.get('lang'),'uk');
  assert.equal(filteredEditionHref.searchParams.get('q'),en[0].name);
  assert.equal(filteredEditionHref.searchParams.get('view') ?? 'charts','charts');
  assert.equal(filteredEditionHref.searchParams.get('metric'),'coverage');
  assert.equal(filteredEditionHref.searchParams.has('sort'),false,'Default sort stays canonical when omitted');
  assert.equal(filteredEditionHref.searchParams.has('supports'),false,'Copied destinations drop unsupported locale-specific support filters');
  assert.equal(filteredEditionHref.searchParams.has('license'),false,'Copied destinations drop licenses unavailable in the target edition');
  await page.locator('#language-uk').click();
  assert.equal(new URL(page.url()).searchParams.has('supports'),false,'Ordinary selection and the real href resolve incompatible support filters alike');
  assert.equal(new URL(page.url()).searchParams.has('license'),false,'Ordinary selection and the real href resolve incompatible licenses alike');
  assert.equal(new URL(page.url()).searchParams.get('q'),en[0].name);
  assert.equal(new URL(page.url()).searchParams.get('view') ?? 'charts','charts');
  assert.equal(new URL(page.url()).searchParams.get('metric'),'coverage');
  await page.goBack();
  await page.waitForFunction(()=>document.querySelector('#language-en')?.getAttribute('aria-current')==='page');
  await page.goto(`${base}?lang=en&view=table`);
  await page.waitForFunction(()=>document.querySelectorAll('#model-rows tr').length===3);
  await page.locator('#weight-filter').selectOption('le10');
  await page.locator('#supported-language').selectOption('uk');
  await page.locator('#voice-count').selectOption('one');
  assert.equal(await page.locator('#model-rows tr').count(),1);
  await page.locator('#language-count').selectOption('6to20');
  assert.equal(await page.locator('#model-rows tr').count(),0);
  await page.locator('#clear-filters').click();
  assert.equal(await page.locator('#model-rows tr').count(),3);
  await page.locator('#voice-count').selectOption('unknown');
  assert.match(await page.locator('#model-rows').innerText(),/Languages not specified · Voices not specified/);
  await selectLanguage(page,'uk');
  await page.goBack();
  await page.waitForFunction(()=>document.querySelector('#language-en')?.getAttribute('aria-current')==='page');
  assert.equal(await page.locator('#voice-count').inputValue(),'unknown');
  await page.goForward();
  await expectLanguage(page,'uk');
  await page.goto(`${base}?lang=en&view=table&voices=unknown`);
  await page.waitForFunction(()=>document.querySelector('#voice-count').value==='unknown');
  assert.equal(await page.locator('#model-rows tr').count(),1);
  await page.locator('#reset').click();
  await page.locator('[data-view=charts]').click();
  await page.locator('[data-metric=coverage]').click();
  assert.equal(await page.locator('#charts .bar-row').count(),4,'Unknown totals are omitted, known counts remain');
  assert.equal(await page.getByRole('region',{name:'Supported languages chart'}).getByRole('heading').innerText(),'Supported languages');
  assert.equal(await page.getByRole('region',{name:'Supported voices chart'}).getByRole('heading').innerText(),'Supported voices');
  assert.doesNotMatch(await page.locator('#charts').innerText(),/undefined/);
  assert.equal(await page.locator('#charts .key').count(),0,'Coverage uses a neutral accent, not backend colors');
  assert.equal(await page.locator('#chart-order').innerText(),'Reported support · broadest first');
  for (const label of ['Supported languages chart','Supported voices chart']) {
    const ids = await page.getByRole('region',{name:label}).locator('.bar-row').evaluateAll(nodes=>nodes.map(node=>node.dataset.model));
    assert.deepEqual(ids,[capabilityModels[1].id,capabilityModels[0].id],'Coverage places the larger known total first');
  }
  await page.locator('[data-metric=memory]').click();
  assert.equal(await page.locator('#chart-order').innerText(),'Eligible results · lowest first');
  await page.locator('[data-metric=coverage]').click();
  assert.doesNotMatch(await page.locator('#results').innerText(),/matched|matching pair|historical/i);
  await page.locator('#charts [data-detail]').first().click();
  assert.doesNotMatch(await page.locator('#detail-content').innerText(),/Matched native|Historical|Contains archived/);
  await page.locator('#close-details').click();
  // Verify the full real English dataset remains usable; no synthetic score
  // is ever included in this screenshot or in a generated site asset.
  data = {...original, languages:data.languages, byLanguage:{uk:{models:[]}}};
  await page.setViewportSize({width:1440,height:1000});
  await page.goto(`${base}?lang=en&view=table`);
  await page.waitForFunction(() => document.querySelector('#model-count').textContent !== '—');
  const eligibleReal = original.models.filter(model=>['cpu','webgpu'].some(backend=>
    (model.warm[backend]?.status==='measured'&&Number.isFinite(model.warm[backend].medianSeconds)&&!model.warm[backend].waveform)||
    (model.memory[backend]?.status==='measured'&&Number.isFinite(model.memory[backend].meanMB)&&!model.memory[backend].waveform)));
  assert.equal(await page.locator('#model-rows tr').count(),eligibleReal.length);
  await page.locator('#theme-toggle').click();
  assert.ok(await page.locator('#model-rows .license-tag').evaluateAll(nodes=>nodes.every(node=>node.textContent.length<=36&&node.title.length>0)));
  await page.screenshot({path:resolve(review,'desktop-real-english.png')});
  await page.locator('[data-view=charts]').click();
  await page.locator('[data-metric=coverage]').click();
  await page.screenshot({path:resolve(review,'desktop-real-coverage.png')});
  await page.setViewportSize({width:390,height:844});
  await page.locator('[data-view=table]').click();
  await page.locator('#filter-details summary').focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#filter-details').getAttribute('open'),'');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.screenshot({path:resolve(review,'mobile-real-filters.png')});
  await page.locator('#weight-filter').selectOption('le10');
  assert.equal(await page.locator('#weight-filter').inputValue(),'le10');
  await page.locator('#reset').focus(); await page.keyboard.press('Enter');
  assert.equal(await page.locator('#weight-filter').inputValue(),'all');
  assert.equal(await page.locator('#model-rows tr').count(),eligibleReal.length);
  await page.goto(`${base}?model=${en[0].id}`);
  await page.locator('#details').waitFor({state:'visible'});
  assert.equal(await page.locator('#detail-title').innerText(),en[0].name);
  await page.locator('#close-details').click();
  await page.goto(`${base}?lang=uk&model=${en[0].id}`);
  await page.getByText('No published Ukrainian results yet.',{exact:true}).waitFor();
  assert.equal(await page.locator('#details').isVisible(),false);
  // A newly registered language must work without another frontend release.
  const french = structuredClone(ukrainian); french.name = 'Synthetic French UI fixture';
  for (const sample of Object.values(french.playbackAudio).filter(Boolean)) sample.language = 'fr';
  data = {...original, languages:[{id:'en',label:'English'},{id:'uk',label:'Українська'},{id:'fr',label:'Français'}],
    byLanguage:{uk:{models:[]},fr:{models:[french],fixture:{id:'fr-article-v1',language:'fr',characters:3210,articleFile:'fr-article-v1.txt'}}}};
  await page.goto(`${base}?lang=fr&model=${french.id}&view=charts&metric=coverage`);
  await page.locator('#language-fr').waitFor({state:'attached'});
  assert.equal(await page.locator('#language-fr .language-option-native bdi').getAttribute('lang'),'fr');
  assert.equal(await page.locator('#language-fr').getAttribute('lang'),null);
  await expectLanguage(page,'fr');
  assert.equal(await page.locator('#fixture-language').innerText(),'3,210 French characters');
  assert.match(await page.locator('#detail-content').innerText(),/Warm generation · 3,210 French characters/);
  assert.equal(await page.getByRole('link',{name:'Link to this model'}).getAttribute('href'),`/?lang=fr&model=${french.id}&view=charts&metric=coverage`);
  assert.equal(await page.locator('#fixture-link').getAttribute('href'),'https://github.com/ngelik/tts-bench/blob/main/fixtures/fr-article-v1.txt');
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  await page.locator('#close-details').click();
  await selectLanguage(page,'en');
  assert.equal(new URL(page.url()).searchParams.has('model'),false,'Changing editions removes the stale model detail selection');
  assert.equal(new URL(page.url()).searchParams.get('view') ?? 'charts','charts');
  assert.equal(new URL(page.url()).searchParams.get('metric'),'coverage');
  await page.goBack();
  await expectLanguage(page,'fr');
  // Back restores the legacy model deep link as well as the language.
  await page.locator('#close-details').click();
  await openLanguagePicker(page);
  await page.locator('#language-fr').focus(); await page.keyboard.press('Enter');
  await expectLanguage(page,'fr');
  assert.equal(await page.locator('#language-picker-trigger').evaluate(el=>el===document.activeElement),true);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  for (const articleFile of ['../outside.txt','https://example.com/fixture.txt','fr.txt?download=1']) {
    data.byLanguage.fr.fixture.articleFile = articleFile;
    await page.goto(`${base}?lang=fr`);
    await page.waitForFunction(()=>document.querySelector('#language-fr')?.getAttribute('aria-current')==='page');
    assert.equal(await page.locator('#fixture-link').getAttribute('href'),null,'Unsafe fixture paths never become links');
  }
  // Missing labels use endonyms, while unknown URL languages safely use the overview.
  data.languages[2] = {id:'fr'};
  await page.goto(`${base}?lang=fr`); await page.locator('#language-fr').waitFor({state:'attached'});
  await page.goto(`${base}?lang=de&q=Kokoro`);
  await page.waitForFunction(()=>document.querySelector('#language-all')?.getAttribute('aria-current')==='page');
  assert.equal(new URL(page.url()).searchParams.has('lang'),false);
  assert.equal(new URL(page.url()).searchParams.get('q'),'Kokoro');
  assert.deepEqual(errors,[]);
  data = {...original, models:en, languages:previewLanguages, byLanguage:previewByLanguage};
  const touchContext = await browser.newContext({viewport:{width:320,height:720},isMobile:true,hasTouch:true});
  const touchPage = await touchContext.newPage();
  await touchPage.goto(base);
  await touchPage.locator('#workspace .summary').first().waitFor();
  assert.ok(await touchPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Summary fits the 320px viewport');
  await touchPage.locator('[data-view=charts]').tap();
  await touchPage.locator('#charts > .chart-panel.cpu').waitFor();
  assert.ok(await touchPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Fastest first fits 320px');
  await touchPage.locator('[data-jump=gpu]').tap();
  assert.equal(await touchPage.locator('[data-jump=cpu]').evaluate(el=>el===document.activeElement),true);
  await touchPage.locator('[data-jump=cpu]').tap();
  await touchPage.locator('[data-group=language]').tap();
  await touchPage.locator('.edition-section').first().waitFor();
  assert.equal(await touchPage.locator('#current-language').textContent(),'All languages');
  assert.ok(await touchPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Charts fit the 320px viewport');
  assert.equal(await touchPage.locator('#language-picker').isVisible(),false,'Touch preview starts with a hidden dialog');
  assert.equal(await touchPage.locator('#language-picker').getAttribute('tabindex'),null,'The dialog does not set the disallowed tabindex attribute');
  await touchPage.locator('#language-picker-trigger').tap();
  assert.equal(await touchPage.locator('#language-picker').isVisible(),true);
  assert.equal(await touchPage.locator('#close-language-picker').evaluate(button=>button===document.activeElement),true,'Touch opening focuses the close button instead of the search field');
  assert.notEqual(await touchPage.locator('#language-search').evaluate(input=>input===document.activeElement),true,'Touch opening does not focus search or summon the software keyboard');
  assert.ok(await touchPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'The picker does not cause page overflow at 320 px');
  await touchPage.locator('#language-de-AT').waitFor({state:'attached'});
  assert.equal(await touchPage.locator('#language-picker').evaluate(dialog=>dialog.scrollHeight<=innerHeight),true,'Picker dialog remains within the viewport');
  await touchPage.keyboard.press('Escape');
  assert.equal(await touchPage.locator('#language-picker').isVisible(),false,'Touch preview dialog is hidden after Escape');
  await touchContext.close();
});
