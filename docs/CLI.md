# Command reference

Use Node 22+, npm and an installed desktop Google Chrome. Run commands from the
repository root. Chrome runs headed in a disposable profile; close unrelated
heavy applications and keep the benchmark foregrounded. Do not run two benchmark
commands at once. Use `--note "Mains power; performance mode; room temperature 22 C"`
to record relevant power/thermal conditions without personal information. `--chrome PATH` or `CHROME_PATH` selects an explicit Chrome binary.

## Install and stage assets

```sh
npm ci
npm run bench -- models
npm run bench -- models --language fr
npm run assets -- fetch --model phonon
npm run assets -- verify --model phonon
```

The optional `models --language TAG` filter lists the browser profiles configured for that exact spoken language. Each entry exposes `frontendLanguages` alongside the source-backed model inventory in `support.languages`.

`assets.lock.json` records upstream URLs, revisions, SHA-256 digests and exact byte
counts. A changed or missing upstream file fails explicitly. Staged model/runtime
files live in ignored `.cache/public/`; no text or audio is sent to upstream hosts.
Linnet's source-built WebGPU WASM, Apache `LICENSE` and VoxRT `NOTICE` are fetched
from its digest-versioned GitHub release; the pinned Rust source can be rebuilt
with `npm run linnet:runtime:build` when the Rust 1.95.0 WebAssembly toolchain is installed.
The install/fetch stage uses the network; synthesis is confined to the local
static origin. Downloading assets is separate from measuring a customer's browser
transfer. The latter is measured by the cold/network scenarios.

For models requiring acknowledgment, review [LICENSING.md](LICENSING.md) and use
`--accept-license` on both asset and run commands. This acknowledges terms; it does
not grant commercial or redistribution rights. An administrator can instead copy
an already reviewed asset tree, preserving the lockfile's relative target paths:

```sh
npm run assets -- import --model phonon --source /path/to/asset-tree
```

Never commit this cache, downloaded weights or upstream bundles. Explicitly authorized recordings use the validated [audio publication workflow](../audio/README.md).

The Linnet CPU path uses VoxRT's pinned demo WASM. For Linnet WebGPU, build the
separate Apache-2.0 hybrid runtime from its pinned VoxRT Rust source before
running the benchmark:

```sh
rustup toolchain install 1.95.0 --profile minimal
rustup target add --toolchain 1.95.0 wasm32-unknown-unknown
npm run linnet:runtime:build
npm run assets -- fetch --model linnet-en-35m --accept-license
npm run bench -- run --model linnet-en-35m --backend webgpu --scenario warm --machine "My laptop" --accept-license
```

The builder checks the upstream source commit, Rust toolchain, output size and
WASM SHA-256. It stages only the runtime under ignored `.cache/`; it never stages
or uploads Linnet weights. The hybrid sends dense matrix operations at or above
32,768 multiply-accumulates to a non-fallback WebGPU adapter and keeps the other
operations on WASM SIMD128/CPU. Software adapters are unsupported for scored
runs. CPU results remain on the existing official browser runtime. See the
Linnet entry in [model support](MODEL_SUPPORT.md) and [licensing](LICENSING.md).

## Choose an article language

```sh
npm run fixtures -- list
npm run fixtures -- check --id uk-article-v1
```

Pass `--fixture ID` to each `bench run`, including the smoke. A campaign accepts the same ID as top-level `fixtureId`. The [multilingual guide](MULTILINGUAL.md) shows how to add and test an edition, including the files to include in a PR.

## Choose a backend and workload

```sh
npm run bench -- run --model phonon --backend cpu --smoke
npm run bench -- run --model phonon --backend webgpu --smoke
npm run bench -- run --model phonon --backend cpu --scenario warm --machine "My laptop"
```

`cpu` requests CPU/WASM explicitly; `webgpu` requires a real dispatch probe.
A software renderer or CPU-only fallback is not a GPU result. `--smoke` uses three canonical source
chunks, skips the full warm-up and defaults to one scored diagnostic repetition.
It cannot be submitted as a benchmark score.

Full `warm` runs start with one excluded full article in the selected language on each backend.
The engine stays resident for the scored articles.

| Registered model | Scored warm articles per backend |
|---|---:|
| More than 1,000,000,000 parameters | 1 |
| Fun-CosyVoice3 | 1 in every scored scenario |
| Other models, including exactly 1,000,000,000 parameters | 5 by default, minimum 5 |

For a one-score model, a valid explicit warm count such as `--repetitions 5`
resolves to one. Hand-authored campaign plans follow the same rule. Inspect the
effective counts with `node tools/run-campaign.mjs --plan PLAN --dry-run`.
The receipt records the applied count and the WAV comes from the last scored article.
The default remains `browser-tts-warm-v1`. To opt in to `browser-tts-warm-v2`,
add `--warm-protocol v2 --repetitions 3` to a full warm command. Standard models
use exactly three scored articles; eligible single-observation models resolve
the requested three to one and record that adjustment. V2 rejects any other
explicit repetition count, smoke runs, non-warm scenarios, and `--resources`.
Campaign cells select v2 with `"warmProtocol": "v2"` and
`"repetitions": 3`; dry-run output shows the protocol ID and effective count.
V1 and v2 receipts remain separate for comparisons and paired backend ratios.

Use `--scenario warm --warm-protocol v3 --repetitions 1` for an excluded
full-article warm-up with Chrome RSS sampling followed by a single full scored
article. Pass the same fixture ID through the CLI or campaign plan. The warm-up
memory is available in the timing receipt. Run v3 without `--resources`.

Default per-article timeout is 120 minutes; `--timeout-minutes N` accepts up to 1,440 (24 hours) for slow models. Campaign plans can set `timeoutMinutes` per cell. The timeout applies to each full article independently.
The separate capability probe synthesizes the first source span for F5-TTS ONNX
and Chatterbox V3 Q4. These two profiles allow up to 60 minutes for that probe.
Other probes and ordinary model initialization keep their 20-minute limit.
PiVo WebGPU can take several hours for the complete warm sequence.

## Other scenarios

Replace the model/backend in these examples as appropriate:

```sh
npm run bench -- run --model phonon --backend cpu --scenario cold
npm run bench -- run --model phonon --backend cpu --scenario cached
npm run bench -- run --model phonon --backend cpu --scenario network
npm run bench -- run --model phonon --backend cpu --scenario offline
npm run bench -- run --model paradee --backend cpu --scenario switch --predecessor phonon
```

- **Cold:** three trials, each with a new empty profile. Initialization and
  generation are separate metrics. `controllerTrialElapsedMs` additionally
  includes browser/page setup, validation and output export; it is not a widget
  click-to-audio measurement.
- **Cached:** three new-engine trials after a separate untimed capability/load
  pass populates the profile cache. It is not a resident warm model.
- **Network:** three fresh-profile trials with a shared **1,000,000 bit/s** HTTP
  body limiter across concurrent responses. Setup downloads are unthrottled.
  `loadMs` is observed initialization; `idealDownloadSecondsAt1Mbps` is arithmetic,
  not a simulated internet latency measurement. Browser HTML/runtime/model body
  bytes are included; headers and TLS are not. The server uses identity encoding.
- **Offline:** one trial after caching. The page is loaded, network is disabled,
  an uncached fetch must fail, then model initialization and generation must work.
  `offlineInferenceNetworkBytes` must be zero; overall `downloadBytes` also
  includes page bootstrap before the offline toggle.
- **Switch:** one trial. Initialize and exercise the predecessor, dispose it,
  initialize the target and generate. Both models must support the chosen backend.
  `switchTransitionMs` includes predecessor disposal plus target initialization;
  target transfer bytes exclude predecessor preparation. Generation stays separate.

Append `--resources` for 500 ms samples of the owned Chrome process-tree RSS on
macOS/Linux. This changes the protocol ID. RSS includes browser baseline and the
entire generation call, including validation/export after the synthesis timer;
it is not GPU VRAM. Generation-window sample averages and raw observations are
also retained for ordinary Chrome RAM comparison; use separate full-article
`--scenario cached --resources --repetitions 1` diagnostics for this purpose.
See [memory methodology](MEMORY.md). Unavailable values remain null. Prefer timing-only runs for
small performance differences. Windows resource sampling is unavailable.

## Inspect and contribute

Each run prints its relative result path. `runs/<id>/` contains progress, trial
receipts, final JSON, Markdown, SVG and the last WAV. It is ignored by Git. A
failure remains a failure receipt; do not relabel it as unsupported or discard
slow successful repetitions. A setup failure before loading the fixture produces
an error diagnostic rather than a benchmark score.

```sh
npm run report -- runs/<id>/result.json
npm run submit -- runs/<id>/result.json
npm run validate
npm test
```

Submission copies only the validated JSON, table, chart and checksums to
`results/<id>/`. Native submissions require a clean committed source checkout,
headed Chrome and a full workload. Inspect the bundle for personal information,
then follow [CONTRIBUTING.md](../CONTRIBUTING.md) to open a pull request. No command
uploads results automatically. CI validates evidence structure and arithmetic;
it cannot certify contributor hardware or reproduce local GPU measurements.

## Compare several published runs

After submitting compatible full runs, generate a combined table and chart:

```sh
npm run compare -- --out comparisons/my-machine results/<cpu-id>/result.json results/<gpu-id>/result.json
node tools/compare.mjs --check comparisons
```

Commit the comparison folder with its input result bundles. CI verifies input
hashes and regenerates the table/chart exactly. The comparison command rejects
historical imports, different timing protocols, source fingerprints, machines,
Chrome versions and repeated model/backend cells. For one model, voice, precision
and inference settings must match except for the selected execution providers.
Different models retain their own voices/configurations; a resource comparison
does not imply equal speech quality. Comparisons never pool repetitions from
independent runs. Keep all run-specific power/thermal/order notes in the inputs.

### Ming with the Fusor CPU runtime

```sh
npm run assets -- fetch --model ming-3.0-tts-0.5b-fusor-mix-cpu --accept-license
node tools/check-ming-fusor-assets.mjs --accept-license
npm run bench -- run --model ming-3.0-tts-0.5b-fusor-mix-cpu --backend cpu --smoke --accept-license
```

This configuration uses the six-thread relaxed-SIMD build from the pinned Hugging Face Space. The 15 weight files contain 838,595,904 bytes. With the tokenizer they total 850,027,293 bytes. The model's runtime revalidates every BLAKE3 digest on load, including parts read from the revision-scoped Chrome Cache Storage. The local staging tool also verifies SHA-256. It passes the complete source span to the upstream fragmenter and uses US_James, quality preset, seed 1895 and a maximum of 512 frames per fragment. Any reported frame at that cap rejects the span. Record and compare this configuration separately from the Q8_0 GGUF export. [Pinned model bundle](https://huggingface.co/fusorlabs/ming-3.0-tts-0.5b-web/tree/62588575d91dceb33822fe1e3925e748393c6b3e)

On the six-thread Q8_0 GGUF CPU configuration, the untimed capability check returned finite PCM. After Chrome reopened the cached page, the trial raised a WebAssembly `unreachable` error before completing the article. The receipt contains zero scored trials and no recording. It does not identify which internal runtime stage failed. The Fusor CPU configuration completed the same article using its own runtime and weights. [GGUF attempt](../results/2026-11-14t23-56-30-288z-ming-3.0-tts-0.5b-gguf-cpu-cached-a590a0df/summary.md) · [Fusor result](../results/2026-11-14t19-30-24-576z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-cached-40143301/summary.md)

### Historical asset sources

For a pinned replay whose ONNX Runtime license download returns HTTP 404, use the [verified notice recovery steps](REPLAY_ASSETS.md) before fetching model assets. The helper retains the scoring checkout’s original source and asset digests.
