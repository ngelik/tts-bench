// Summary, comparison and scatter plot share the dashboard's receipt selection and player.
// Text play symbols can render as a boxed emoji on phones. Keep both states font-independent.
export const playbackIcon = `<svg class="playback-icon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false">
  <path class="play-shape" d="M6 5.8C6 4.35 7.56 3.44 8.82 4.16L19.52 10.36C20.78 11.09 20.78 12.91 19.52 13.64L8.82 19.84C7.56 20.56 6 19.65 6 18.2Z"/>
  <g class="pause-shape"><rect x="5" y="4" width="5" height="16" rx="1.7"/><rect x="14" y="4" width="5" height="16" rx="1.7"/></g>
</svg>`;

const icons = {
  chart: 'M4 4v16h16M9 6h8M9 11h12M9 16h5',
  split: 'M3 4h7v16H3zM14 4h7v16h-7z',
  scatter: 'M3 3v18h18 M8 15h1m0-7h1m4 4h1m4-7h1m-2 11h1',
  sound: 'M2 10v4m4-8v12M10 2v20m4-16v12m4-10v8m4-6v4',
  globe: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0h18M12 3C6 7 6 17 12 21C18 17 18 7 12 3',
  chip: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
  chrome: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 8h8M8.5 14 4.5 7M15.5 14l-4 7',
  filter: 'M3 7h5m4 0h9M3 17h9m4 0h5M8 5v4h4V5zM12 15v4h4v-4z',
  search: 'M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0M15.5 15.5l5 5',
  menu: 'M3 8h18M3 16h18',
  down: 'm6 9 6 6 6-6',
  plus: 'M5 12h14M12 5v14',
  check: 'm4 12 5 5L20 6',
  close: 'M5 5l14 14M19 5 5 19',
  swap: 'M3 8h17l-4-4M21 16H4l4 4',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
};
const icon = (name) =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const $ = (selector) => document.querySelector(selector);
const backends = ['cpu', 'webgpu'];
const backendName = (b) => (b === 'cpu' ? 'CPU' : 'WebGPU');
const pageSize = 8;
const pageTitles = { explorer: 'Benchmark explorer', compare: 'Compare models', map: 'Performance map' };

function hero(tab) {
  const lines = [];
  if (tab === 'map') {
    for (let n = 0; n < 120; n++) {
      const x = n / 120;
      const height =
        5 +
        Math.abs(Math.cos(x * 14 + 1.9)) *
          Math.sin(x * Math.PI) *
          118 *
          (0.68 + 0.22 * Math.sin(n * 2) + 0.1 * Math.cos(n));
      lines.push(
        `<path stroke="hsl(${226 - 60 * x},95%,65%)" stroke-width="2.7" stroke-linecap="round" d="M${5 * n} ${90 - height / 2}v${height}"/>`
      );
    }
  } else {
    for (let n = 0; n < 37; n++) {
      const f = n / 36;
      lines.push(
        `<path stroke="url(#aqua)" stroke-width="1.3" d="M0 92 C114 90 134 ${173 - 110 * f} 235 ${103 - 62 * f} S345 ${3 + 200 * f} 437 ${98 + 4 * f} S520 ${-51 + 175 * f} 600 ${62 + 42 * f}"/>`
      );
    }
  }
  return `<svg viewBox="0 0 600 180" preserveAspectRatio="none" fill="none"><defs><linearGradient id="aqua"><stop stop-color="#78aaff" stop-opacity="0"/><stop offset=".42" stop-color="#315fff"/><stop offset=".8" stop-color="#008fff"/><stop offset="1" stop-color="#00ccba"/></linearGradient></defs>${lines.join('')}</svg>`;
}

function mark(model) {
  const family = model.id.split('-')[0];
  const hash = [...family].reduce((n, c) => (n * 31 + c.charCodeAt(0)) | 0, 0);
  const hue = { sano: 224, supratts: 262, tiny: 23, kokoro: 231, kitten: 174 }[family] ?? Math.abs(hash) % 360;
  const shapes = [
    icons.sound,
    'M4 15 12 4l8 11M4 20l8-10 8 10',
    'M4 5l7 15m2 0L20 5M10 5l2 6 2-6',
    'M5 4v16M19 4l-9 8 9 8M12 4 8 8',
    'M5 5l7 7 7-7M5 19l7-7 7 7M5 12h14',
  ];
  return `<span class="model-mark" aria-hidden="true" style="--hue:${hue}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${shapes[Math.abs(hash) % shapes.length]}"/></svg></span>`;
}

// Both axes use decades. Exclude nonpositive or missing measurements before projection.
export function logAxis(values) {
  const min = Math.floor(Math.log10(Math.min(...values)));
  const max = Math.max(min + 1, Math.ceil(Math.log10(Math.max(...values))));
  return {
    ticks: Array.from({ length: max - min + 1 }, (_, k) => 10 ** (min + k)),
    position: (value) => 5 + (90 * (Math.log10(value) - min)) / (max - min),
  };
}

export function createExplorer({
  state,
  escape,
  fmt,
  isEligibleWarm,
  isEligibleMemory,
  hasEligibleResult,
  weightValue,
  activeModels,
  outputWarningTag,
  warmCountLabel,
  warmChartRecording,
  boardHeading,
  statusLabel,
  statusDetails,
  sameRecording,
  render,
  syncUrl,
  stateUrl,
}) {
  const root = $('#workspace');
  const pages = new Map();
  const ui = state.ui;
  for (const slot of document.querySelectorAll('[data-icon]')) slot.innerHTML = icon(slot.dataset.icon);
  const name = (model) =>
    `<button class="result-name" data-detail="${escape(model.id)}">${escape(model.name)}</button>${outputWarningTag(model)}`;
  const editionOf = (model) => model.edition ?? ui.edition;
  const eligibleModels = (edition) =>
    activeModels(edition).filter(
      (m) => hasEligibleResult(m) && (!state.modelIds || state.modelIds.includes(m.id))
    );
  const format = (value, unit, digits = 2) => (Number.isFinite(value) ? fmt(value, digits) + unit : '—');
  const meter = (value, max) =>
    `<span class="meter" aria-hidden="true"><b style="width:${max > 0 ? (value / max) * 100 : 0}%"></b></span>`;
  const measure = (model, b, memory = false) => {
    const metric = memory ? model.memory[b] : model.warm[b];
    return memory
      ? isEligibleMemory(metric)
        ? metric.meanMB
        : null
      : isEligibleWarm(metric)
        ? metric.medianSeconds
        : null;
  };
  function description(m, devices = backends) {
    const timings = devices.map((b) => m.warm[b]).filter(isEligibleWarm);
    if (!timings.length) return 'Memory only';
    const versions = [
      ...new Set(timings.map((t) => t.protocolId?.replace('browser-tts-warm-', 'Warm ') || 'Warm')),
    ];
    const counts = [...new Set(timings.map(warmCountLabel))];
    return escape(versions.join(' / ')) + (counts.length === 1 && counts[0] ? ' · ' + counts[0] : '');
  }
  function sample(m, b, compact = false) {
    const entry = warmChartRecording(m, b);
    if (!entry) return '<span class="no-clip">No matching clip</span>';
    const peaks = state.peaks?.[entry.clip.sha256] ?? [];
    const heights = compact ? peaks.filter((_, k) => k % 3 === 0) : peaks;
    const playing = sameRecording(entry, state.playing) && !$('#sample-audio').paused;
    const label = escape(
      `Play or pause ${m.name} · ${backendName(b)} · ${editionOf(m)} · matching warm recording`
    );
    return `<button class="clip" data-play="${escape(m.id)}" data-chart-play data-backend="${b}" aria-label="${label}" title="${label}" aria-pressed="${playing}">
      <span class="clip-symbol">${playbackIcon}</span>
      <span class="wavelet" aria-hidden="true">${heights.map((h) => `<i style="height:${Math.max(5, h)}%"></i>`).join('')}</span>
      ${compact ? '' : `<small>${fmt(entry.clip.seconds, 0)}s</small>`}
    </button>`;
  }
  function pin(m, wide = false) {
    const selected = ui.edition === editionOf(m) && ui.pins.includes(m.id);
    const text = selected ? 'Remove from comparison' : 'Add to comparison';
    return `<button class="pin" data-pin="${escape(m.id)}" aria-pressed="${selected}" title="${text}" aria-label="${text} · ${escape(m.name)}">${icon(selected ? 'check' : 'plus')}${wide ? (selected ? 'Selected' : 'Compare') : ''}</button>`;
  }
  const toggle = (key, options) =>
    `<div class="switch">${options.map(([id, label]) => `<button data-${key}="${id}" aria-pressed="${ui[key] === id}">${label}</button>`).join('')}</div>`;
  const backendToggle = () =>
    toggle(
      'device',
      backends.map((b) => [b, backendName(b)])
    );

  function summaryBoard({ edition, rows }, overview) {
    const results = rows.filter(hasEligibleResult);
    const page = Math.max(0, Math.min(pages.get(edition.id) ?? 0, Math.ceil(results.length / pageSize) - 1));
    const start = page * pageSize;
    const slice = results.slice(start, start + pageSize);
    const memory = ui.measurement === 'memory';
    const max = Math.max(0, ...slice.flatMap((m) => backends.map((b) => measure(m, b, memory))));
    function bar(m, b) {
      const metric = m[memory ? 'memory' : 'warm'][b],
        value = measure(m, b, memory);
      const title = metric.selectionKind
        ? statusDetails(metric)
        : memory
          ? metric.measurementPhase === 'excluded-warmup'
            ? 'Excluded warm-up RAM'
            : 'Cached RAM'
          : 'Warm generation';
      const score =
        value === null
          ? `<span class="missing" title="${escape(statusDetails(metric))}">${metric.waveform ? 'Waveform fault' : escape(statusLabel(metric))}</span>`
          : `${meter(value, max)}<a href="${escape(metric.selectionReportUrl ?? metric.reportUrl)}" title="${escape(title)}">${format(value, memory ? ' MB' : 's', memory ? 0 : 2)}</a>`;
      const other = m.warm[b === 'cpu' ? 'webgpu' : 'cpu'];
      const count =
        !memory &&
        value !== null &&
        isEligibleWarm(other) &&
        (metric.n !== other.n || !!metric.selectionKind !== !!other.selectionKind)
          ? warmCountLabel(metric)
          : '';
      return `<div class="result-bar ${b}"><small>${backendName(b)}</small>${score}${count}</div>`;
    }
    const heading = overview ? boardHeading(edition) : 'Results';
    const nav =
      results.length > pageSize
        ? `<div class="pagination"><span>${start + 1}–${start + slice.length} of ${results.length} · Bars scaled to this page</span>
      ${page ? `<button data-page="${page - 1}">Previous</button>` : ''}
      ${start + pageSize < results.length ? `<button data-page="${page + 1}">Next ${icon('arrow')}</button>` : ''}</div>`
        : '';
    return `<section class="box summary" data-edition="${edition.id}">
      <div class="strip"><h2>${heading} <small>${results.length}</small></h2>
        ${
          results.length
            ? toggle('measurement', [
                ['generation', 'Generation'],
                ['memory', 'Chrome RAM'],
              ])
            : '<small>No eligible measurements</small>'
        }</div>
      ${results.length ? `<div class="scan headings"><span>Model</span><span class="cpu">CPU</span><span class="webgpu">WebGPU</span><span>Weights</span><span>Clip</span><span>Compare</span></div>` : ''}
      ${slice
        .map((m) => {
          const b = warmChartRecording(m, 'cpu') ? 'cpu' : 'webgpu';
          return `<article class="scan" data-model="${escape(m.id)}">
          <div class="model-label">${mark(m)}<div>${name(m)}<small>${description(m)}<span class="mobile-weight"> · ${format(weightValue(m), ' MB')}</span></small></div></div>
          ${bar(m, 'cpu')}${bar(m, 'webgpu')}<span class="weight">${format(weightValue(m), ' MB')}</span>
          ${sample(m, b, true)}${pin(m)}</article>`;
        })
        .join('')}${nav}</section>`;
  }

  function compareModels(pool) {
    const pair = ui.pins.map((id) => pool.find((m) => m.id === id)).filter(Boolean);
    // Prefer a matched example with audio. Never add anything outside the current edition and exact-ID scope.
    const examples = ['kokoro-82m', 'kitten-nano-0.8'].map((id) => pool.find((m) => m.id === id)).filter(Boolean);
    const voiced = pool.filter((m) => warmChartRecording(m, ui.device));
    for (const m of [...examples, ...voiced, ...pool]) if (pair.length < 2 && !pair.includes(m)) pair.push(m);
    if (pair.length < 2)
      return '<p class="empty">Two measured configurations in the same edition are needed. Choose another benchmark language or clear the model subset.</p>';
    const b = ui.device;
    const timing = pair.map((m) => m.warm[b]);
    const same = timing.every(
      (t) =>
        isEligibleWarm(t) &&
        t.origin === 'native' &&
        t.cohortKey &&
        t.cohortKey === timing[0].cohortKey &&
        t.n === timing[0].n &&
        !t.selectionKind
    );
    const slot = (m, k) => `<div class="box slot">
      <div class="chooser">${mark(m)}<label><strong>${escape(m.name)}</strong>${icon('down')}
        <select data-slot="${k}" aria-label="Choose model ${k + 1}">${pool.map((x) => `<option value="${escape(x.id)}" ${x === m ? 'selected' : ''}>${escape(x.name)}</option>`).join('')}</select></label></div>
      <small>${format(weightValue(m), ' MB')} · ${m.support?.voiceCount ? fmt(m.support.voiceCount, 0) + (m.support.voiceCount === 1 ? ' voice' : ' voices') : 'Voices unspecified'}</small>
      ${m.warm[b].selectionKind ? warmCountLabel(m.warm[b]) : ''}
      ${sample(m, b)}<div class="slot-meta">${outputWarningTag(m)}<button data-detail="${escape(m.id)}">Model details ${icon('arrow')}</button></div></div>`;
    function row(label, values, unit, digits, metrics) {
      const max = Math.max(0, ...values.filter(Number.isFinite));
      return `<section class="duel-row"><h3>${label}</h3>${values
        .map((v, k) => {
          const metric = metrics?.[k];
          const number = format(v, unit, digits);
          const link = metric?.selectionReportUrl ?? metric?.reportUrl;
          const value = link && Number.isFinite(v) ? `<a href="${escape(link)}">${number}</a>` : number;
          return `<div class="measure"><strong>${value}</strong>${Number.isFinite(v) ? meter(v, max) : ''}</div>`;
        })
        .join('')}</section>`;
    }
    return `<div class="pair">${pair.map(slot).join('')}<button class="swap" data-swap aria-label="Swap models">${icon('swap')}</button></div>
      <div class="box duel"><div class="strip"><h2>Performance</h2>${backendToggle()}</div>
      <p class="match">${same ? icon('check') + ' Same warm test setup · ' + description(pair[0], [b]) : 'Warm tests differ or are incomplete. Check model details before comparing.'}</p>
      ${row(
        'Generation time',
        pair.map((m) => measure(m, b)),
        's',
        2,
        timing
      )}
      ${row(
        'First PCM',
        timing.map((t) => (isEligibleWarm(t) ? t.firstPcmMs : null)),
        ' ms',
        0,
        timing
      )}
      ${row(
        'Mean Chrome RAM',
        pair.map((m) => measure(m, b, true)),
        ' MB',
        0,
        pair.map((m) => m.memory[b])
      )}
      ${row('Model weights', pair.map(weightValue), ' MB', 2)}
      <p class="caption">RAM can come from separate runs. Open model details for measurement phases, counts and receipts. A dash means no eligible value.</p></div>`;
  }

  function map(rows) {
    const b = ui.device;
    const points = rows.filter((m) => weightValue(m) > 0 && measure(m, b) > 0);
    if (!points.length)
      return `<div class="box strip"><h2>No measured times with known weights</h2>${backendToggle()}</div>`;
    const x = logAxis(points.map(weightValue)),
      y = logAxis(points.map((m) => measure(m, b)));
    const m = points.find((m) => m.id === ui.focus) ?? points.find((m) => m.id === 'tiny-voca') ?? points[0];
    const index = points.indexOf(m);
    const neighbor = (offset) => escape(points[(index + offset + points.length) % points.length].id);
    const max = Math.max(...backends.map((k) => measure(m, k)));
    const grid = (axis, dim) =>
      axis.ticks
        .map(
          (t) =>
            `<div class="axis-${dim}" style="${dim === 'x' ? 'left' : 'bottom'}:${axis.position(t)}%"><span>${t >= 1000 ? t / 1000 + 'k' : t}</span></div>`
        )
        .join('');
    return `<div class="map-grid">
      <section class="box plot"><div class="strip"><h2>Time vs. weights</h2>${backendToggle()}</div>
        <div class="axis-title">Generation time (s) · log scale</div>
        <div id="field">${grid(x, 'x')}${grid(y, 'y')}
        ${points.map((p) => `<button data-point="${escape(p.id)}" class="dot" aria-label="${escape(p.name)} · ${fmt(p.modelMB)} MB · ${fmt(measure(p, b))}s" aria-pressed="${p === m}" title="${escape(p.name)} · ${fmt(p.modelMB)} MB · ${fmt(measure(p, b))}s" style="left:${x.position(p.modelMB)}%;bottom:${y.position(measure(p, b))}%"><span>${escape(p.name)}</span></button>`).join('')}</div>
        <div class="x-title">Model weights (MB) · log scale</div>
        <p class="caption">Select a point or a model below. Both axes increase tenfold per step. Setups vary. Only positive weights and eligible timings appear.</p>
      </section>
      <aside class="box inspect">
        <div class="overline">Selected model <div><button data-point="${neighbor(-1)}" aria-label="Previous model">‹</button><button data-point="${neighbor(1)}" aria-label="Next model">›</button></div></div>
        <div class="model-label">${mark(m)}<div>${name(m)}<small>${description(m, [b])} · ${fmt(m.modelMB)} MB</small></div></div>
        ${sample(m, b)}
        <div class="stats">${backends.map((k) => `<div class="${k}">${backendName(k)}<strong>${format(measure(m, k), 's')}</strong>${measure(m, k) !== null ? meter(measure(m, k), max) : ''}</div>`).join('')}</div>
        <div class="morestats"><span>Mean Chrome RAM · ${backendName(b)}</span><strong>${format(measure(m, b, true), ' MB', 0)}</strong><span>Voices</span><strong>${m.support?.voiceCount ?? '—'}</strong></div>
        <div class="inspect-actions">${pin(m, true)}<button data-detail="${escape(m.id)}">Details ${icon('arrow')}</button></div>
      </aside></div>
      <div class="directory"><h2>Models on this map <small>${points.length}</small></h2>
      ${points.map((p) => `<article><button data-point="${escape(p.id)}">${mark(p)}${escape(p.name)}</button><span>${fmt(p.modelMB)} MB</span><span>${fmt(measure(p, b))}s</span>${pin(p)}</article>`).join('')}</div>`;
  }

  // Keep every point interactive. Place only labels that fit clear of other points.
  function labels() {
    const field = $('#field');
    if (!field) return;
    const box = field.getBoundingClientRect();
    const dots = [...field.querySelectorAll('.dot')].sort(
      (a, b) => Number(b.ariaPressed === 'true') - Number(a.ariaPressed === 'true')
    );
    const taken = dots.map((d) => d.getBoundingClientRect());
    let remaining = box.width < 420 ? 3 : 7;
    for (const dot of dots) {
      const label = dot.firstChild;
      label.className = '';
      if (!remaining) continue;
      for (const side of ['right', 'left', 'under', 'above']) {
        label.className = side;
        const r = label.getBoundingClientRect();
        if (
          r.left > box.left &&
          r.right < box.right &&
          r.top > box.top &&
          r.bottom < box.bottom &&
          !taken.some((p) => p.left < r.right && p.right > r.left && p.top < r.bottom && p.bottom > r.top)
        ) {
          taken.push(r);
          remaining--;
          break;
        }
        label.className = '';
      }
    }
  }
  window.addEventListener('resize', labels);

  function update(models, boards) {
    const explorer = ui.tab === 'explorer';
    const summary = explorer && state.view === 'summary';
    const all = state.language === 'all';
    const edition = all ? ui.edition : state.language;
    const rows = all ? models.filter((m) => m.edition === edition) : models;
    if (document.body.dataset.tab !== ui.tab) {
      document.body.dataset.tab = ui.tab;
      $('#page-title').textContent = pageTitles[ui.tab];
      $('#hero-art').innerHTML = hero(ui.tab);
    }
    for (const tab of document.querySelectorAll('[data-tab-link]')) {
      const url = stateUrl(state.language, { removeModel: true });
      if (tab.dataset.tabLink === 'explorer') url.searchParams.delete('tab');
      else url.searchParams.set('tab', tab.dataset.tabLink);
      tab.href = url.pathname + url.search;
      if (tab.dataset.tabLink === ui.tab) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    }
    $('#pin-count').textContent = ui.pins.length || '';
    const tray = $('#shortlist');
    tray.hidden = !ui.pins.length || ui.tab === 'compare';
    tray.innerHTML = tray.hidden
      ? ''
      : `<button data-unpin aria-label="Clear comparison">${icon('close')}</button><span>${escape(edition)} · ${ui.pins.length} of 2</span><a href="${escape($('[data-tab-link=compare]').getAttribute('href'))}">Compare ${icon('arrow')}</a>`;
    $('.results-top').hidden = !explorer;
    $('.filters').hidden = ui.tab === 'compare';
    $('#no-results').hidden = ui.tab === 'compare' || models.length > 0;
    root.hidden = explorer ? !summary || !models.length : false;
    if (root.hidden) {
      root.replaceChildren();
      return;
    }
    if (summary) {
      const groups = boards ?? [{ edition: { id: edition }, rows }];
      const ordered = [...groups].sort((a, b) => Number(b.edition.id === 'en') - Number(a.edition.id === 'en'));
      root.innerHTML = ordered.map((group) => summaryBoard(group, all)).join('');
      return;
    }
    const picker = all
      ? `<label class="board-picker">Benchmark edition <select id="board-choice">${state.editions.map((e) => `<option value="${e.id}" ${edition === e.id ? 'selected' : ''}>${escape(e.englishName)}</option>`).join('')}</select></label>`
      : '';
    const pool = eligibleModels(edition);
    root.innerHTML =
      picker +
      `<section data-edition="${edition}">${ui.tab === 'compare' ? compareModels(pool) : models.length ? map(rows) : ''}</section>`;
    if (ui.tab === 'map') labels();
  }

  function chooseEdition(id) {
    if (id !== ui.edition) {
      ui.pins = [];
      ui.focus = '';
      ui.edition = id;
    }
  }
  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.id === 'board-choice') chooseEdition(target.value);
    else if (target.hasAttribute('data-slot')) {
      const ids = [...root.querySelectorAll('[data-slot]')].map((s) => s.value);
      if (ids[0] === ids[1]) ids[1 - Number(target.dataset.slot)] = target.querySelector('option[selected]').value;
      ui.pins = ids;
    } else return;
    render();
    syncUrl();
    if (target.id) $('#board-choice')?.focus();
    else root.querySelector(`[data-slot="${target.dataset.slot}"]`)?.focus();
  });
  document.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-tab-link]');
    if (tab && state.data) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      ui.tab = tab.dataset.tabLink;
      render();
      syncUrl({ push: true, removeModel: true });
      window.scrollTo(0, 0);
      return;
    }
    const button = event.target.closest('#workspace button, [data-unpin]');
    if (!button) return;
    const { pin: id, device, measurement, point, page } = button.dataset;
    const edition = button.closest('[data-edition]')?.dataset.edition;
    const group = button.closest('.summary');
    const jump = button.closest('.directory');
    const oldTop = group?.getBoundingClientRect().top;
    if (button.hasAttribute('data-unpin')) ui.pins = [];
    else if (id) {
      if (ui.pins.length && ui.edition !== edition && !confirm('Start a new comparison in this language?')) return;
      chooseEdition(edition);
      if (ui.pins.includes(id)) ui.pins = ui.pins.filter((x) => x !== id);
      else {
        if (ui.pins.length === 2 && !confirm('Replace the first selected model?')) return;
        ui.pins = [...ui.pins.slice(-1), id];
      }
    } else if (device) ui.device = device;
    else if (measurement) ui.measurement = measurement;
    else if (point) ui.focus = point;
    else if (page) pages.set(edition, Number(page));
    else if (button.hasAttribute('data-swap'))
      ui.pins = [...root.querySelectorAll('[data-slot]')].map((s) => s.value).reverse();
    else return;
    const source = button.closest('.inspect,.directory,.plot')?.className;
    render();
    syncUrl();
    const container = group ? root.querySelector(`[data-edition="${edition}"]`) : root;
    const replacement = [...container.querySelectorAll('button')].find(
      (el) =>
        el.className === button.className &&
        JSON.stringify(el.dataset) === JSON.stringify(button.dataset) &&
        el.closest('.inspect,.directory,.plot')?.className === source
    );
    replacement?.focus({ preventScroll: true });
    if (page || jump) (jump ? $('.plot') : container)?.scrollIntoView({ block: 'start' });
    else if (group) window.scrollBy(0, container.getBoundingClientRect().top - oldTop);
  });
  return { update, resetPages: () => pages.clear() };
}
