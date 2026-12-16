# Benchmark dashboard

Live: <https://ngelik.github.io/tts-bench/>.
The original listening room and deep links remain at `/audio/`.

## Build and preview

With Node 22 or newer, from a full repository clone:

```sh
npm ci --ignore-scripts
npm run dashboard:build
npm run dashboard:preview
# In another terminal, run the headed Google Chrome UI checks:
npm run dashboard:check
```

Open the loopback address printed by the preview server. The generated site lives
in `.cache/listening-site`, which is ignored. The site build itself uses only Node
built-ins and needs no model assets. Never publish private runs or model caches.

The framework-free UI in `dashboard/` uses system fonts. `app.mjs` owns the
filters, evidence selection, details and player. `explorer.mjs` renders three
responsive views using that same data. The build derives `assets/peaks.json`
from verified clips for waveform previews. Audio loads only on play. Full WAVs
remain links to the existing GitHub release assets.

## Navigation

- Explorer opens with a summary of CPU and WebGPU timings grouped by benchmark
  language. Switch to Chrome RAM or page through eight configurations at a time.
  Summary bars share a scale within each page. Charts and Table retain their
  full metric, evidence and recording controls. Older query links without a
  view still open Charts.
- In Charts, Generation opens with the shortest warm generation time first,
  independently for CPU and WebGPU. All languages lists each measured model
  and edition with its article length. Select an article to compare the same
  text, or choose By language (`group=language`) to see separate charts.
  Reset restores Fastest first. Other metrics keep their language groups.
- Use the plus buttons in Explorer or Map to pin two models from the same
  edition. Compare keeps those choices across searches, respects exact model
  subsets and offers separate CPU and WebGPU views. Changing edition clears
  the pair. Without a complete pair, the page suggests eligible models.
- Map plots positive warm generation times against known positive model weights
  on logarithmic axes. Select a dot or use the equivalent model list.
  In All languages, Map and Compare show one edition at a time.

Share the current URL to retain the tab (`tab=compare` or `tab=map`),
Explorer view (`view=summary`, `charts` or `table`), summary metric
(`measurement=memory`), edition (`board` in All languages), backend
(`device=webgpu`), pinned model IDs (`pair`) and map selection (`point`).

## Evidence selection

`tools/dashboard-data.mjs` builds `assets/data.json` from the pinned catalog,
validated published result bundles and the audio manifest. It does not run models
or invent measurements. The date comes from retained receipts, not build time.

- Latest warm attempt per model/backend, preferring native evidence to historical
  imports. Failures remain visible instead of being replaced by older success.
- Only warm trials supply generation medians, ranges and first PCM timings.
- Average RAM comes from a cached resource diagnostic or the excluded warm-up
  of a Warm v3 run. Mean and sampled peak use the recorded window. Each metric keeps its
  own source, protocol, environment, date and result link.
- Verified core model weights determine model MB. Runtime, voice and configuration
  assets are excluded. MB means 1,000,000 bytes.
- A matched pair requires compatible native CPU/GPU source, assets, environment,
  fixture and model configuration. Different pairs can belong to different cohorts.
  Historical CPU/GPU timing protocols are not interchangeable.
- Source cohort filters apply to warm timing evidence. RAM retains its own source
  in model details; it is not relabeled as a warm measurement.
- Exact selected warm recordings are preferred. When absent, a published recording
  from the same model/backend is clearly identified as a separate example receipt.
  Every recording keeps its voice, attribution and model terms.

All-model charts provide an overview of published evidence, not a controlled
cross-cohort ranking. Sorts do not imply speech quality. Unsupported or unavailable
paths remain explicit, never zero. Details expose voice and language counts for
the pinned model/catalog, not the number tested (English and one selected voice).

## Checks and publication

```sh
npm test
npm run validate
node tools/compare.mjs --check comparisons
npm run reference -- --check
npm run audio -- check
npm run dashboard:build
# Review and stage intended changes, then:
node tools/publication-check.mjs
```

Review in real Chrome at desktop and mobile widths: search, license/source filters,
sorting, all chart metrics, model details and keyboard focus, audio playback and
legacy `/audio/?sample=...` links. Inspect console/network errors and confirm no
third-party requests on load. `?model=MODEL_ID` opens a model's details directly. Use `?models=ID1,ID2` or
repeat `models` (`?models=ID1&models=ID2`) to select exact configurations.
The selected IDs compose with search, evidence and license filters. A visible
subset note names recognized configurations, calls out unknown IDs and provides
a clear control; an unknown ID never falls back to the full model list. Clearing
the subset removes only `models`, preserving `q`, `view` and `model`.

Publish changes through a pull request. The existing validation workflow builds
the dashboard. After merge to `main`, `listening.yml` builds and deploys GitHub
Pages when UI, results, catalog, audio or builder dependencies change. Verify the
exact merge commit's workflow and the live page before reporting publication.
New benchmark submissions automatically enter this same dashboard via their
validated result bundles and verified audio manifest; do not hand-edit generated
scores or create a competing results page.

The default table and Reset sort by CPU generation time, fastest first. Column
headings (or the mobile Sort menu) can select another table order. Each chart
sorts independently by its displayed value, lowest first: generation seconds,
average memory, or model size. Unavailable measurements stay last, and ties use
the model name. Table sorting does not change chart ranking.
