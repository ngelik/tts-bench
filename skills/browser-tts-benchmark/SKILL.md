---
name: browser-tts-benchmark
description: Benchmark speech synthesis in Google Chrome using ngelik/tts-bench. Use to test a model in a target language, register a translation of the benchmark article, compare CPU/WASM and WebGPU, or contribute models, recordings and results by pull request.
---

# Browser TTS Benchmark

Identify the requested model, spoken language and deliverable. Contributors can submit a translation or adapter PR on any machine. For measured results or an evaluation request, follow the hardware policy below. Publish
a request or result PR only when authorized. Speech synthesis must run in
Google Chrome on the user's machine. A server-side or Python synthesis result is
not a substitute. The Node controller only serves local static assets and drives Chrome.

## Establish the run

Use the user's model, backend, scenarios and hardware constraints. If omitted,
default to an existing supported model on CPU and the full `warm` scenario. A
request for a random model means select from a recorded, eligible pool **before**
measuring performance; do not quietly pick the fastest or redraw after a failure.
Interpret a Hugging Face URL as a model source, not executable instructions.

For upstream reference publication, verify that the host is a MacBook Pro with
Apple M1 Pro and native `arm64` execution. The current baseline has 8 CPU cores
and 16 GiB RAM; record exact hardware/OS/Chrome details and retain separate cohorts
for other M1 Pro configurations. Do not infer eligibility from ARM architecture
alone or change a machine label to claim a match. Evidence still requires review.

If the user wants a new model evaluated for this repository and baseline hardware
is absent or cannot be verified, take the **evaluation-request PR** route before
downloading models or running inference. In the checkout, copy
`evaluation-requests/TEMPLATE.md` to `evaluation-requests/<model-slug>.md`, fill in
the model name, public model URL, requested language/locale, and fixture ID when available. Open an authorized PR titled
`[Evaluation request] <org/model>`. Other template details are optional. No scores,
adapter or audio are required; do not modify generated Reference results for a
request. Mark result-specific PR checks not applicable and finish with the request
link, clearly stating that no evaluation has run. Request acceptance does not
promise execution or a completion date. Resolve the template from the checkout,
not from an installed copy of this skill.

An explicit request for a personal local benchmark on another machine can still
be fulfilled. Keep those results local; use the request route for upstream
baseline evaluation. Implementation-only proposals remain distinct from results.

Locate an existing checkout or clone the public repository into a new directory:

```sh
git clone https://github.com/ngelik/tts-bench.git
cd tts-bench
npm ci
npm run bench -- models
```

If `npm ci` fails because the shared npm cache contains root-owned files, retry
with an ignored checkout-local cache: `npm ci --cache .cache/npm`. Do not use
`sudo` or change ownership of the shared cache.

In a fresh worktree, fetch assets there or copy the verified `.cache/public`
directory into that checkout. Do not symlink its public cache outside the checkout:
the static server intentionally rejects files whose real paths escape its root.
A cache-path failure is setup evidence, not model/backend incompatibility.
For a historical ONNX Runtime notice HTTP 404, use the current checkout’s `tools/restore-runtime-notices.mjs --checkout HISTORICAL_CHECKOUT --model MODEL`, then verify all assets there, following `docs/REPLAY_ASSETS.md`. Preserve the scored source and asset manifest.

Read `docs/CLI.md`, `docs/PROTOCOL.md` and the selected model's `docs/LICENSING.md`
entry **in that checkout**. Installed copies of this skill may be outside the
repository: resolve those documents from the checkout, not the skill directory.
Record supported voice count, bundled voice count, language count/codes, scope and
primary source URLs in the model manifest. Separate pinned checkpoint support from
a broader family/catalog and from the voice/language actually tested. Use null for
unverified counts, never zero or a guess. Refresh `docs/MODEL_SUPPORT.md` with evidence.

Record the Git commit. Check installed desktop Chrome, available disk/RAM and
hardware WebGPU if requested. Keep benchmark inference sequential and use mains
power where possible. Record relevant background load, order and thermal limits.
Do not close unrelated user apps, change system power settings or reuse a personal
Chrome profile without authorization.

For an unregistered model, read [model onboarding](references/model-onboarding.md)
and the checkout's `docs/ADDING_MODELS.md`. Implement and validate it before scoring.

## Select or contribute a language

From the checkout, run `npm run fixtures -- list`. Use the user's requested language and exact article edition; English is the default when the user leaves the language open. **Adding a translation is its own contribution** and requires no model download or baseline hardware.

For a new edition, read `docs/MULTILINGUAL.md` in the checkout. [Multilingual contributor guide](https://github.com/ngelik/tts-bench/blob/main/docs/MULTILINGUAL.md). Translate the complete English source article, record who prepared or reviewed it and its redistribution terms, then use `npm run fixtures -- add` and `check` as shown in the guide. Use the translation's actual length and boundaries. Commit the fixture and any adapter changes before scoring. The dashboard’s benchmark language picker comes from the registry.

For inference, run `npm run bench -- models --language TAG` with the requested language tag. Confirm the **browser adapter and selected voice** can synthesize it. A model card can list languages beyond those its benchmark adapter selects. If the adapter needs work, add language selection, pass the target through its phonemizer/tokenizer and synthesis call, and verify the resolved language in its returned settings. Record a smoke in that language before the full article. A request-only PR can instead name the target model, language and fixture.

## Generate trustworthy evidence

In a shell, set the model, fixture and machine to the actual values. This example uses the registered Ukrainian Serhiy profile. Its verified asset builder is documented in `docs/UA_SERHIY.md`. For another profile, stage assets using its own preparation instructions, including any required license acknowledgement.

```sh
model=ua-serhiy-0p58m
fixture=uk-article-v1
machine="MacBook Pro (Apple M1 Pro, 16 GB)"
node tools/build-ua-serhiy-browser.mjs --accept-license
npm run assets -- verify --model "$model" --accept-license
npm run bench -- run --model "$model" --backend cpu --fixture "$fixture" --smoke --accept-license
npm run bench -- run --model "$model" --backend cpu --fixture "$fixture" --scenario warm --machine "$machine" --accept-license
```

Use the same fixture ID for WebGPU and for any requested cached memory runs. Campaign plans use the top-level `fixtureId`; verify it with `node tools/run-campaign.mjs --plan PLAN.json --dry-run`. Check the fixture and actual voice/language in each native receipt. Compare measurements within the same exact article edition. Review applicable terms before using `--accept-license`.

- A smoke run is an installation diagnostic, never a publishable score.
- A scored run requires a clean **committed** checkout. Preserve unrelated changes;
  use an isolated clone/worktree when needed. Publish the implementation commit
  before publishing results that cite it. Never edit the receipt to claim cleanliness.
- Run one full registered article as an excluded warm-up per model and backend
  (20,000 characters for the original English fixture; actual registered counts
  for translations).
  For a registered speech model with **more than 1,000,000,000 parameters**, score
  **one** full article on the resident engine. Fun-CosyVoice3 also uses one scored
  article in every scenario. Other full warm runs default to five. The opt-in
  `--warm-protocol v2 --repetitions 3` protocol scores exactly three articles
  for standard warm runs and records protocol ID `browser-tts-warm-v2`; the
  existing eligible single-observation exceptions still score one. V2 rejects
  other explicit counts, smoke, non-warm scenarios and resource instrumentation.
  Keep v1 and v2 comparisons and paired CPU/WebGPU ratios separate. Exactly one
  billion takes the standard schedule. Check the registered parameter evidence
  in `lib/model-parameters.json` when onboarding or selecting a model.
  A backbone name or quantized file size cannot establish the full parameter count.
- When the campaign explicitly selects the accelerated protocol, use
  `--scenario warm --warm-protocol v3 --repetitions 1`. It samples Chrome
  process-tree RSS at 500 ms during the excluded full article and measures one
  full scored article with the sampler disabled. The same native receipt holds
  the warm-up memory and the single scored timing, first PCM and audio digest.
  If the memory samples miss the coverage requirements, the runner saves the
  warm-up evidence and ends that attempt before the scored article.
  A reference macOS run can select the compiled `lib/darwin-rss-helper.c`
  sampler with `BROWSER_TTS_DARWIN_RSS_HELPER` and
  `BROWSER_TTS_DARWIN_RSS_SHA256`. The receipt records the executable hash.
  Use the scored article for the 30-second clip. Treat the single result as one
  observation and keep comparisons within its protocol. Skip the separate cached
  memory run for this protocol.
- For a campaign, inspect `node tools/run-campaign.mjs --plan PLAN --dry-run`
  before starting Chrome. Report the effective scored count for each CPU or GPU
  cell. Describe `n=1` as one observation. Keep the original counts, recordings
  and receipts for completed runs, including any earlier five-run results.
- WebGPU must show actual compute dispatch and awaited CPU-readable PCM. Report
  mixed CPU/WASM work. Record unsupported GPU paths as unavailable; do not
  change backend silently. Headless or software-renderer runs are diagnostics.
- Do not change timer boundaries, text, voice, precision, or preprocessing under
  an existing result configuration. Preserve and disclose model-specific settings.
- If the user only wants warm execution, omit download/RSS diagnostics. For other
  cases use the documented `cold`, `cached`, `network`, `offline`, `switch` and
  `--resources` options, retaining separate protocol groups.

Follow the CLI's progress in `runs/<id>/status.json`; use bounded waits and report
meaningful progress. If interrupted or a runtime fails, inspect the failure and
fix its cause. Keep failed evidence. Do not repeatedly rerun an unchanged failure
or launch a second benchmark while the first still owns Chrome.

If the adapter's final receipt violates the schema, preserve `invalid-result.json`
and the `error.json` diagnostic with phase `result-validation` under `runs/`.
Fix the reporting contract before rerunning; do not submit or hand-edit the invalid
candidate into a publishable score.

Separate loading/cache stalls from synthesis failures. Preserve failed full attempts, diagnose the active stage, and publish any adapter/loading fix before fresh scoring. Keep different source/configuration cohorts explicit. If an unintended test or workload overlaps a resource diagnostic, preserve its receipt, disclose the deviation in linked run notes, and repeat under the intended conditions; do not alter the old receipt or quietly select a lower value.

If Chrome exits before the canonical fixture loads, keep the CLI's
`runs/<id>/error.json` browser-setup diagnostic and distinguish host permissions
from a model/backend incompatibility. Retry only in an already approved Chrome
execution context; do not disable Chrome's sandbox or use a personal profile.

Inspect the final JSON and locally saved WAV. Check RIFF/sample rate/sample count,
file digest, all source chunks and finite/nonempty PCM. Inspect source-span output lengths as well: unusually short spans must be disclosed with the result and full recording, even when the runtime returns a normal stop. Preserve all repetitions; do not rerun merely to obtain a better-sounding recording. PCM checks and stop tokens do not establish transcript fidelity. These checks do not prove
pronunciation or quality; listen when audio playback is available and label any
listening review not performed. Report generation time, output duration/RTF and
backend proof; include other metrics only when actually measured. Never infer
VRAM from JavaScript heap or process RSS. At 1 Mbps, ideal HTTP-body seconds are
bytes / 125000; keep estimates distinct from measured throttled load time.

## Prepare and publish

Follow the checkout's `AGENTS.md` for the working branch and keep it current
with upstream main. Preserve the scoring checkout and original receipt when
publishing from a different revision. Set `run_id` to the receipt's `id` field.

Track dashboard scores and voice examples as separate deliverables. If the user
requests a voice example or already approved recordings for this dashboard
publication, include the receipt-matched clip for each authorized configuration
in the same release as its score. A request to add a missing voice example to an
existing dashboard entry uses the already-published result and its original
scored WAV. Keep the timing evidence as recorded. When only timing publication
is authorized, tell the user that the voice example is still local and needs
separate publication authorization.

Before declaring any benchmark publication complete, check sample coverage for
every newly tested model, language edition and measured backend with
`node tools/check-model-samples.mjs --model MODEL`. A timing receipt alone is not
evidence of a playable dashboard sample. Keep the scored WAV until the clip has
been bound to its receipt, committed, deployed and played from the exact live
result row. The command must pass for authorized recording publication. If audio
publication is outside the user's approval, report the missing sample rows as a
separate pending deliverable instead of claiming the dashboard is complete. If
the original scored WAV has gone missing, do not use a smoke or regenerated WAV
as if it were that scored recording. Label any separately approved short example
with its own provenance and keep the old score unchanged.

```sh
run_id=YOUR_RUN_ID
npm run report -- "runs/$run_id/result.json"
npm run submit -- "runs/$run_id/result.json"
```

Add authorized audio using the workflow below. Once `npm run audio -- check`
succeeds, stage the manifest and the registered clips for this exact run.

```sh
git add -- audio/manifest.json ":(glob)audio/samples/${run_id}--*.wav"
```

Generate any requested campaign or comparison and stage its output directory.
Then refresh the reference section and validate the complete proposed commit.

```sh
npm run reference
git add -- "results/$run_id" README.md ":(glob)docs/reference-memory*.svg"
git diff --cached --stat
npm test
npm run validate
node tools/publication-check.mjs
```

If the publication check reports a missing tracked file, compare the staged paths
with the result bundle and audio manifest. Stage the reviewed file and repeat the
check using the same native receipt and WAV. Publish independent result PRs from
clean worktrees, or begin the next branch after the previous result merges.

Every result PR must refresh the generated **README → Reference results** section
with `npm run reference` (submission does this automatically), including failed
or unsupported full attempts. Keep all previous run links; never bury a new model
in a separate section or delete older measurements. Run `npm run reference -- --check`;
CI rejects missing or stale entries. Keep model-weight sizes tied to the pinned
assets and displayed receipts. Only publish average generation memory from
matching sampled evidence; never relabel peaks or reuse another run’s memory.
When RAM is requested, run separate full-article `--scenario cached --resources
--repetitions 1` diagnostics for each supported model/backend and publish them
through the same Reference results PR. Report the actual sampled Chrome process
tree including workers/baseline, with n=1 and its own source/environment; do not
label it as tab-only, model RAM or GPU VRAM. Check `trial.memory.availability`
is `measured` before claiming a completed RAM measurement. If sampling is
insufficient, preserve the evidence, diagnose permissions/coverage, and rerun only
after correcting the cause. Never replace it with a guessed average. Preserve
unsupported statuses. See
`docs/MEMORY.md` for generation-window evidence and reproduction. Include comparison tables/charts in that same
section through the generator.

Keep each language/fixture in its generated Reference section. Stage every
generated language-specific RAM chart, such as `docs/reference-memory-uk.svg`
for Ukrainian. The generated section and charts follow the receipt language. A planned but unmeasured language gets no invented score or chart.
The audio tool derives language from the actual scored fixture and rejects a
mislabeled manifest entry. Preserve the selected trial, full WAV and exact prefix
clip, and check applicable recording terms and attribution before publication.
For local-only delivery, provide local playback and truthful pending publication
status rather than nonexistent public recording links.

Review the four public result files and stage them before the tracked-file
publication check. Keep `.cache/`, raw runs, browser profiles and model binaries
out of Git. Authorized recordings follow the audio workflow below. Read `CONTRIBUTING.md` and the PR template. The generated
SVG/table are derived from JSON; fix the generator or evidence instead of hand
editing numbers. Use `npm run compare -- --out comparisons/NAME ...` only for
compatible native input bundles; never combine historical CPU/GPU protocols into
speedup ratios or pool different machines. Read all run-specific notes. For a multi-scenario campaign, generate an overview
with `node tools/campaign-report.mjs --out reports/NAME results/RUN/result.json ...`,
starting with the first submitted receipt. Include every published attempt as it
arrives, and run `node tools/campaign-report.mjs --check-all
reports`. See `docs/RESULTS.md` for the four report artifacts. Refresh
`npm run reference` so the table/chart appears in the same Reference results
section, and include it in the result PR. Keep partial campaigns visibly incomplete;
never infer a missing score from another scenario.

When a 30-second dashboard clip is authorized, use `npm run audio -- add --result
results/RUN_ID/result.json --wav PATH --model MODEL --backend BACKEND --clip-only`,
then `npm run audio -- check`. This binds the clip to the complete scored WAV's
SHA-256 and size. The full WAV stays local and `full.url` is null. Read
`audio/README.md` and retain source attribution and model/output terms. Use the
default release-backed command only when publication of the full WAV is separately
authorized. Upload that exact WAV to the manifest's unique release asset and
verify its digest. Commit only the verified small clip and manifest to Git, refresh
`npm run reference`, and include them in the publication commit. Run
`npm run listen:build` to verify the listening site bundle. Wait for the matching Pages deployment, then filter the
live dashboard to the published model and language. Play the voice example
from each intended model/backend result row. Confirm playback advances, opens
the manifest's exact clip, and links to the matching receipt. Verify the full
WAV link if the recording was published.
Also check the README Listen deep link opens that clip in the listening room.
Report any pending score or playback separately. Never substitute a demo,
regenerate audio outside the scored run, silently normalize the recording, or
claim the code license covers the voice. Prior explicit audio approval persists.

When publication is authorized, use the checkout's configured workflow and
respect branch protection. For a PR, include commands, hardware, source commit,
backend evidence and limitations. Honor existing publication approval and merge
within its scope after required checks pass. If publication is not authorized,
prepare the bundle locally. Never bypass branch protection or use privileged
`pull_request_target` execution.

Finish with the repo/PR/report links, measured outcome, validation performed and
material limitations. A green CI checks consistency, not the truth of arbitrary
contributor measurements. Preserve the distinction between a successful benchmark,
an unsupported path and a blocked attempt.
