# Small TTS family comparison

Five of the families in Eren Golge’s comparison were missing from the Chrome benchmark on November 17, 2026. The table identifies the English checkpoints selected for our M1 Pro runs. [Source comparison](https://erogol.com/small_tts_bench/) · [Reference results at selection](https://github.com/ngelik/tts-bench/tree/f456cce4422663e3217a885a4c52e8ef4735dd6d#reference-results)

| Family | Selected checkpoint |
| --- | --- |
| Linnet | [VoxRT/linnet-en-35m](https://huggingface.co/VoxRT/linnet-en-35m) |
| SupraTTS | [SupraLabs/SupraTTS-1.0-Preview](https://huggingface.co/SupraLabs/SupraTTS-1.0-Preview) |
| Silencio | [BlueRoseLabs/Silencio-2](https://huggingface.co/BlueRoseLabs/Silencio-2) |
| Klein-TTS | [klein-ml/Klein-TTS-X1.5-Pro](https://huggingface.co/klein-ml/Klein-TTS-X1.5-Pro) |
| Sopro | [samuel-vitorino/sopro-v2-turbo](https://huggingface.co/samuel-vitorino/sopro-v2-turbo) |

Eight entries have existing family coverage: Phonon, Tiny Voca, Mach Boom, Paradee, Pocket TTS, Kokoro, Underdog Woof and Inflect. The source names nano-edge-tts as a Kokoro variant and lists both Silencio and Silencio-2. Selecting by family gives Kokoro its existing result and Silencio a single new entry. Phonon and Woof have historical measurements. Mach Boom has a CPU measurement and an unsupported GPU result.

## Measurements

Each supported backend runs the fixed 20,000-character English article in headed Google Chrome on the eight-core, 16 GiB Apple M1 Pro. One full warm-up precedes five timed articles. A separate cached article provides average Chrome process-tree memory during generation. The warm timing includes model output through the final CPU-readable audio samples. The configuration records the selected voice and precision, including any backend-specific differences. [Benchmark protocol](../../PROTOCOL.md) · [Memory measurement](../../MEMORY.md)

### Five-family M1 Pro results

Warm columns show the median of five scored articles after one excluded warm-up. Cached memory is the mean Chrome process-tree RSS from a separate one-article run (n=1); it includes browser baseline and workers and is not model-only RAM or VRAM. These are per-model runtime cohorts; cross-backend values are not a hardware-only comparison.

| Family | CPU warm median | CPU cached mean RSS | WebGPU warm median | WebGPU cached mean RSS | Focused chart | Reports |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| Linnet en-35m | 212.580 s | 1,284.581 MB | 831.844 s | 2,778.327 MB | [Chart](https://ngelik.github.io/tts-bench/?models=linnet-en-35m) | [CPU](../../../reports/linnet-en-35m-cpu-m1pro/overview.md) · [WebGPU](../../../reports/linnet-en-35m-webgpu-m1pro/overview.md) |
| SupraTTS 1.0 Preview | 21.876 s | 1,212.813 MB | 16.469 s | 2,024.568 MB | [Chart](https://ngelik.github.io/tts-bench/?models=supratts-1.0-preview) | [Report](../../../reports/supratts-1.0-preview-m1pro/overview.md) |
| Silencio-2 | 607.96 s | 1,601.69 MB | 1,962.27 s | 1,664.92 MB | [Chart](https://ngelik.github.io/tts-bench/?models=silencio-2) | [Report](../../../reports/silencio2-m1-2026-11-18/overview.md) |
| Klein-TTS X1.5 Pro | 251.73 s | 1,331.76 MB | 22.00 s | 1,903.43 MB | [Chart](https://ngelik.github.io/tts-bench/?models=klein-tts-x1.5-pro) | [Report](../../../reports/klein-x1-5-pro/overview.md) |
| Sopro v2 Turbo | 616.59 s | 1,680.16 MB | 507.48 s | 1,792.63 MB | [Chart](https://ngelik.github.io/tts-bench/?models=sopro-v2-turbo) | [CPU](../../../reports/erogol-sopro-cpu/overview.md) · [WebGPU](../../../reports/erogol-sopro/overview.md) |

Sopro’s CPU and WebGPU profiles use different precisions. Linnet CPU runs the official VoxRT WASM runtime; WebGPU dispatches qualifying dense operations to the GPU and keeps the remaining work on WASM/CPU. Linnet’s scored outputs differ in duration (1,051.76 s CPU and 1,014.8 s WebGPU), so this table does not state a direct speedup. Its WebGPU warm timing also retains a bounded, uncertain publication-I/O overlap note and a validation-only receipt recovery; details are linked from the [Linnet runtime and licensing notes](../../MODEL_SUPPORT.md#linnet-en-35m) and [recovery/audit record](linnet-result-recovery-and-audio-audit.json). Two earlier CPU warm attempts are preserved as Cache.put asset-loading errors. The CPU cached preflight separately stopped before inference with `listen EPERM: operation not permitted 127.0.0.1` and produced no native receipt; the later completed CPU cached run is the measured resource result. These are setup/loading failures, not unsupported-backend findings.

### SupraTTS M1 Pro results

The pinned preview checkpoint has **1,031,754 parameters**. Its four FP32 TTS ONNX graphs total **4,155,840 bytes (4.16 MB)**; adding the **2,806,853-byte** OOV G2P classifier gives **6,962,693 bytes (6.96 MB)** of registered model weights. Runtime, language dictionaries and other frontend assets are excluded. The model has one fixed English voice. All four receipts below use the clean merged source `ef1163d7a243fe0d82b4c0ecccb5de113d58a9a1`, Chrome 157.0.8103.40, and all 93 spans of the 20,000-character fixture. Warm cells include one excluded full-article warm-up and five scored runs. The WebGPU capability probe observed 681 compute dispatches in a separate untimed synthesis. [Parameter and checkpoint evidence](../../MODEL_SUPPORT.md#supratts-1.0-preview) · [Runtime and output licensing](../../LICENSING.md#supratts-10-preview-browser-onnx)

| Backend and receipts | Warm median (n=5) | Warm range | Cached render (n=1) | Mean generation-window RSS | Generation-window peak RSS | Whole-call peak RSS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| CPU/WASM ([warm](../../../results/2026-11-18t08-13-28-317z-supratts-1.0-preview-cpu-warm-9a02ca76/summary.md), [cached](../../../results/2026-11-18t08-16-35-187z-supratts-1.0-preview-cpu-cached-43089de0/summary.md)) | 21.876 s | 21.807–21.917 s | 22.580 s | 1,212.813 MB (44 samples) | 1,292.812 MB | 1,668.891 MB |
| WebGPU + WASM ([warm](../../../results/2026-11-18t08-27-58-590z-supratts-1.0-preview-webgpu-warm-c60a14d6/summary.md), [cached](../../../results/2026-11-18t08-38-52-443z-supratts-1.0-preview-webgpu-cached-58e39c47/summary.md)) | 16.469 s | 16.355–16.521 s | 17.362 s | 2,024.568 MB (34 samples) | 2,136.637 MB | 2,552.709 MB |

RSS is the owned Chrome process-tree total, including browser baseline; MB are decimal. The generation-window peak is the maximum of samples taken every 500 ms between the first request and final PCM. The whole-call peak spans setup and post-timer validation/export. These peak scopes are distinct. Listening examples use each backend’s final scored warm trial. Full WAVs and 30-second clips are receipt-bound in [`audio/manifest.json`](../../../audio/manifest.json); use the focused chart links above to reach each model’s published results and audio.

No listening review was performed; the timing, waveform integrity and hashes do not establish pronunciation or speech quality.

The generated [four-cell campaign overview](../../../reports/supratts-1.0-preview-m1pro/overview.md) keeps warm timing and cached-resource observations together while preserving their separate measurement scopes.

The source comparison used five shorter texts and a Linux AMD EPYC CPU. Its audio and timings belong to that experiment. For these browser runs, the reference table links each submitted receipt, and the dashboard displays its associated audio when available. [All five browser results](https://ngelik.github.io/tts-bench/?models=linnet-en-35m,supratts-1.0-preview,silencio-2,klein-tts-x1.5-pro,sopro-v2-turbo)

## Replay a browser measurement

Each plan pins the source revision that implements its model. Keep the plan outside the checkout while switching revisions. The example runs Sopro on both CPU and WebGPU. Set the machine label to the hardware and RAM on which you run Chrome. Before execution, edit the local plan’s `conditions` field to record the actual browser version, power and background load. To match the reference, set `CHROME_PATH` to the headed Google Chrome 157.0.8103.40 executable on an eight-core M1 Pro with 16 GiB RAM. [Registered replay plans](plans/)

```sh
git clone https://github.com/ngelik/tts-bench.git
cd tts-bench
model=sopro-v2-turbo
plan_dir=$(mktemp -d)
plan="$plan_dir/$model.json"
git show "origin/main:docs/campaigns/erogol-small-tts/plans/$model.json" > "$plan"
revision=$(node -p 'require(process.argv[1]).sourceCommit' "$plan")
git checkout --detach "$revision"
npm ci
node bin/bench.mjs assets fetch --model "$model" --accept-license
node tools/run-campaign.mjs --plan "$plan" --dry-run
node tools/run-campaign.mjs --plan "$plan" --machine "Your actual machine, processor and RAM" --accept-license
```

The Linnet plan uses the official VoxRT WASM runtime for CPU. Its WebGPU configuration runs dense matrix operations on hardware and the remaining operations in WASM. [Linnet GPU runtime](../../../tools/linnet-webgpu-runtime/) · [Source-pinned plan](plans/linnet-en-35m.json)

Warm and cached-memory receipts use different timing boundaries. Sopro’s CPU and WebGPU profiles also use different precision. The source receipt for each observation records its profile and effective backend. [How to submit results](../../../CONTRIBUTING.md)

## Full-article CPU checks in hosted Chrome

Each recording contains the same 20,000-character English article. The time covers one cached generation through the last audio sample. Each machine exposed four logical cores. Hardware and Chrome patch versions varied between jobs, so use the M1 Pro dashboard for like-for-like warm timings.

| Model | Linux runner CPU | Chrome 157 build | Generation | Speech duration | Article check |
| --- | --- | --- | ---: | ---: | --- |
| SupraTTS | AMD EPYC 9V74 | 8103.50 | 0:24 | 21:24 | [93/93 spans](https://github.com/ngelik/tts-bench/actions/runs/44107462780/job/134123604018) |
| Klein-TTS | Intel Xeon 6975P-C | 8103.78 | 3:28 | 20:59 | [93/93 spans](https://github.com/ngelik/tts-bench/actions/runs/44108678629/job/134127968330) |
| Linnet | AMD EPYC 7763 | 8103.50 | 4:44 | 17:32 | [93/93 spans](https://github.com/ngelik/tts-bench/actions/runs/44110232347) |
| Silencio | AMD EPYC 9V74 | 8103.50 | 16:51 | 20:05 | [93/93 spans](https://github.com/ngelik/tts-bench/actions/runs/44124788882/job/134185489479) |
| Sopro | AMD EPYC 7763 | 8103.50 | 23:20 | 20:24 | [93/93 spans](https://github.com/ngelik/tts-bench/actions/runs/44107462780/job/134123603712) |

Times are minutes:seconds. The jobs verified the full WAV against the browser receipt and cut the first 30 seconds from that recording. An offline recognizer also checked the opening and closing passages of all five articles. [Speech check](https://github.com/ngelik/tts-bench/actions/runs/44128647210)

[Listen to the five recordings in your browser](https://ngelik.github.io/tts-bench/diagnostics/erogol-small-tts/) or [download the listening comparison](https://github.com/ngelik/tts-bench/releases/download/small-tts-families-chrome-cpu-2026-11-17/listen-and-compare.zip) (5.4 MB). Extract the ZIP and open `index.html` for five 30-second examples, the duration chart and links to the full articles. [Full WAVs and credits](https://github.com/ngelik/tts-bench/releases/tag/small-tts-families-chrome-cpu-2026-11-17)

For source-pinned replay plans whose upstream ONNX Runtime notice URLs return HTTP 404, use the [historical asset recovery instructions](../../REPLAY_ASSETS.md) before model fetch and verification. The restored notice bytes retain the original asset digests.

## December 7 English CPU follow-up

The selection uses the published one-thread `speed_x` values and a strict greater-than-10 threshold. The source uses five English prompts on an AMD EPYC Rome virtual machine, while the browser scores use the fixed 20,000-character English article on Apple M1 Pro. [Leaderboard](https://erogol.com/small_tts_bench/) · [Raw timing data](https://erogol.com/small_tts_bench/results/results.json)

| Browser benchmark candidate | Source speed | Release or voice |
| --- | ---: | --- |
| PAWP-TTS 1.5M | 56.31× | EXP-015a folded English ONNX, single target voice |
| Nano Edge TTS Standalone | 28.19× | v2.3, af_heart |
| Kale TTS 1 Tiny | 22.65× | INT8, Kenzie |
| Paradee 8M | 20.84× | v1.3 INT8, af_heart |
| SmollerTTS | 11.97× | FP32, LJSpeech |
| Nano Edge TTS (Kokoro) | 10.09× | Kokoro 0.9.4 with the original Nano Edge decoder, af_heart |

Existing browser results cover Heart Nano, SupraTTS Preview, the original Tiny Voca, Kale Nano, Inflect Micro v3, and Wilga. The Inflect Micro v3 checkpoint has the same SHA-256 at the two compared revisions. The new Paradee v1.3 checkpoint differs from the published v1.2 result. Kitten TTS 2 Pico stays outside the selection at 9.84×.

All six profiles ran on headed Google Chrome 158.0.8127.108 on the same native eight-core Apple M1 Pro MacBook Pro with 16 GiB RAM. The fixed English article contains 20,000 characters and 93 source spans. Each profile ran one excluded full article followed by five scored full articles on one WASM thread. The Mac ran on AC with other applications active. Each final WAV matched the sample count, byte count and SHA-256 recorded by the final scored trial. The recordings remain local.

| Model | Median | Observed range | Real-time speed | First PCM |
| --- | ---: | ---: | ---: | ---: |
| [PAWP-TTS 1.5M English](../../../results/2026-12-07t14-12-42-295z-pawp-tts-1p5m-cpu-warm-a4fea1ae/summary.md) | 33.57 s | 33.34–33.64 s | 36.95× | 7 ms |
| [Nano Edge TTS Standalone v2.3](../../../results/2026-12-07t14-16-14-548z-nano-edge-tts-standalone-v23-cpu-warm-3f6cec60/summary.md) | 39.82 s | 39.65–39.90 s | 32.75× | 158 ms |
| [Kale TTS 1 Tiny INT8](../../../results/2026-12-07t13-58-52-265z-kale-tts-1-tiny-int8-cpu-warm-85556f1c/summary.md) | 77.06 s | 76.91–77.11 s | 15.67× | 244 ms |
| [Paradee 8M v1.3 INT8](../../../results/2026-12-07t14-20-29-041z-paradee-8m-v13-int8-cpu-warm-0a53c5f0/summary.md) | 82.76 s | 82.49–82.92 s | 15.76× | 248 ms |
| [SmollerTTS](../../../results/2026-12-07t13-45-30-682z-smollertts-cpu-warm-03c0ab83/summary.md) | 131.98 s | 131.48–133.13 s | 9.99× | 386 ms |
| [Nano Edge TTS (Kokoro)](../../../results/2026-12-07t14-28-54-935z-nano-edge-tts-kokoro-v1-cpu-warm-cd28ff37/summary.md) | 160.51 s | 160.24–161.40 s | 8.19× | 538 ms |

Both Nano Edge configurations use local FP32 ONNX with the published packaged English frontend and NumPy noise. The source Standalone timing uses PyTorch streaming, while the Chrome ONNX adapter yields a complete utterance at a time. The original Nano Edge Chrome profile uses the source-built Kokoro planner and v1 renderer. PAWP uses the official English streaming window sizes and browser eSpeak NG on lexicon misses. The source runs and browser runs use distinct machines and workloads.
