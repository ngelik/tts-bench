# Browser TTS Benchmark

[![Validate benchmark submissions](https://github.com/ngelik/tts-bench/actions/workflows/validate.yml/badge.svg)](https://github.com/ngelik/tts-bench/actions/workflows/validate.yml)

Repeatable, local text-to-speech benchmarks in **Google Chrome**: CPU/WASM,
and WebGPU. Select a model and a registered article language, then contribute
baseline results or request an evaluation through a pull request. English is the
default. Anyone can [contribute a translated article](docs/MULTILINGUAL.md).

All inference happens in the browser. A local Node process serves static assets
and controls Chrome; it never performs speech synthesis. Results are not uploaded
automatically. Model assets are pinned, verified and kept outside Git.

[**Explore the interactive dashboard →**](https://ngelik.github.io/tts-bench/) · [▶ Listen to the benchmark samples](https://ngelik.github.io/tts-bench/audio/) · [Run a benchmark](#run-a-benchmark) · [Request a model evaluation](#request-a-model-evaluation)

## Interactive dashboard

[**Open the benchmark dashboard**](https://ngelik.github.io/tts-bench/)
for searchable, sortable results, CPU/GPU charts, average Chrome RAM, model
weights and licenses, and inline audio playback. Open any model for memory peaks,
voice/language support, exact source receipts and recording attribution.
Historical protocols and native source cohorts remain distinct; this is an
explorer of published evidence, not a cross-cohort quality ranking.

The site is static and hosted on GitHub Pages. Its data is built from validated
result receipts, the pinned model catalog and the verified audio manifest.
No inference, analytics or external font services run on the dashboard. Audio
loads when you press play. Existing `/audio/` sample links continue to work.

```sh
npm run dashboard:build
npm run dashboard:preview
# Open the loopback URL printed by the preview server.
```

See [dashboard development and publication](docs/DASHBOARD.md) for the data
selection rules, local checks and deployment workflow.

## Reference results

Supertonic 3’s first multilingual campaign measured WebGPU on all 30 non-English boards. The CPU follow-up uses one WebAssembly thread in Chrome. For each measured backend, the download includes three full-article timings, median time to first audio, mean Chrome memory from a separate run, receipt links and a 30-second recording from round three. [Download Supertonic CPU and WebGPU results (TSV)](docs/campaigns/supertonic-3/non-english-cpu-results.tsv) · [English CPU timing receipt](results/2026-11-10t07-43-34-755z-supertonic-3-cpu-warm-a07fded0/summary.md)

The [Tiny Voca community results](docs/campaigns/tiny-voca-community/coverage.md) list measured models and language editions, alongside the dependencies and browser checks for the remaining entries.

Liquid LFM3: [interactive table](https://ngelik.github.io/tts-bench/?lang=en&view=table&q=LFM3) · [generation charts](https://ngelik.github.io/tts-bench/?lang=en&q=LFM3&view=charts) · [memory charts](https://ngelik.github.io/tts-bench/?lang=en&q=LFM3&view=charts&metric=memory). Four CPU/GPU configurations represent two speech-generating models; their different quantizations and runtimes are not a controlled backend speedup comparison.

[Liquid LFM3 run notes](docs/LIQUID_LFM3_RUN_NOTES.md) document retained initialization failures, the selected clean memory repeat, and speech-completeness observations.

[NeuTTS results, recordings and listening notes](docs/NEUTTS_RUN_NOTES.md) cover English, French, German and Spanish. Spot checks found omissions across languages. Seven Spanish passages produced only 1.10 seconds of audio combined.

<!-- benchmark-results:start -->

Warm and memory tables prefer native receipts that verify the registered model and runtime files for each backend and environment. The latest attempt within that version is shown, including errors. When it has no receipt, earlier evidence stays visible. All runs and recordings remain linked below.

- **E1**: Apple M1 Pro reference machine · Google Chrome 157.0.8103.39 · macOS 26.6.2.
- **E2**: Apple M1 Pro / 16 GiB · Google Chrome 157.0.8103.39 · Darwin 25.6.0.
- **E3**: MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.39 · Darwin 25.6.0.
- **E4**: MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.40 · Darwin 25.6.0.
- **E5**: MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0.
- **E6**: MacBook Pro · Apple M1 Pro · 8-core CPU · 16 GiB RAM · Chrome 157.0.8103.40 · Google Chrome 157.0.8103.40 · Darwin 25.6.0.
- **E7**: Apple M1 Pro MacBook Pro, 8 CPU cores, 16 GiB RAM, macOS 26.6.2, Google Chrome 157.0.8103.40 · Google Chrome 157.0.8103.40 · Darwin 25.6.0.
- **E8**: Apple MacBook Pro M1 Pro / 16 GB · Google Chrome 157.0.8103.40 · Darwin 25.6.0.
- **E9**: Apple MacBook Pro M1 Pro / 8 CPU cores / 16 GiB RAM / native arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0.
- **E10**: Apple M1 Pro 8-core / 16 GiB baseline · Google Chrome 157.0.8103.40 · Darwin 25.6.0.
- **E11**: MacBook Pro (Apple M1 Pro, 16 GB, native arm64; macOS 26.6.2) · Google Chrome 157.0.8103.40 · Darwin 25.6.0.
- **E12**: MacBook Pro (Apple M1 Pro, 8 cores, 16 GiB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0.
- **E13**: MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0.
- **E14**: MacBook Pro 18,3 / Apple M1 Pro 8-core / 16 GB / arm64 · Google Chrome 157.0.8103.79 · Darwin 25.6.0.
- **E15**: Apple M1 Pro / 16 GiB · Google Chrome 157.0.8103.79 · Darwin 25.6.0.
- **E16**: MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0.
- **E17**: MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.89 · Darwin 25.6.0.
- **E18**: MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0.
- **E19**: Apple M1 Pro / 16 GiB · Google Chrome 158.0.8127.108 · Darwin 25.6.0.
- **E20**: M1 Pro (MacBook Pro) · Google Chrome 158.0.8127.108 · Darwin 25.6.0.
- **E21**: MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0.
- **E22**: MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0.
- **E23**: MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0.

### Arabic (ar) — ar-article-v1

28275 characters / 129 spans · fixture SHA-256 `3421fd109af55f52743b89b377a81e55e9ed524bd717f334d81638fc091f94d5`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [105.82 s (n=3)](results/2026-11-23t23-16-32-940z-supertonic-3-webgpu-warm-4e4a6876/summary.md) | Native; independent attempts |
| Tiny Voca Arabic M2 (FP32) | E13 | 21.39 | [140.48 s (n=3)](results/2026-11-23t06-16-48-416z-tiny-voca-ar-cpu-warm-cde348f7/summary.md) | [91.11 s (n=3)](results/2026-11-23t06-26-27-304z-tiny-voca-ar-webgpu-warm-978a9a1e/summary.md) | Native; matched configuration |
| Tiny Voca Arabic Halabi F2 (FP32) | E13 | 21.37 | [94.98 s (n=3)](results/2026-11-23t05-22-26-884z-tiny-voca-ar-halabi-cpu-warm-f9178859/summary.md) | [79.59 s (n=3)](results/2026-11-23t05-29-00-720z-tiny-voca-ar-halabi-webgpu-warm-82fdd147/summary.md) | Native; matched configuration |
| Tiny Voca Arabic CATT a000 (FP32) | E13 | 114.11 | [87.59 s (n=3)](results/2026-11-23t07-52-37-888z-tiny-voca-arabic-cpu-warm-60b19222/summary.md) | [64.50 s (n=3)](results/2026-11-23t08-06-09-230z-tiny-voca-arabic-webgpu-warm-4abbd0ea/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [891.06 s (n=1)](results/2026-11-28t12-57-55-262z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-45189d85/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [576.41 s (n=1)](results/2026-11-28t09-08-22-357z-lfm3-audio-2b-gguf-webgpu-warm-d931a687/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [937.49 s (n=1)](results/2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [626.33 s (n=1)](results/2026-11-28t23-49-55-041z-lfm3-omni-2b-gguf-webgpu-warm-a72a6b3b/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [2242.06 s (n=3)](results/2026-11-25t23-50-31-348z-supertonic-3-cpu-warm-134c73c1/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [259.66 s (n=1)](results/2026-12-01t14-07-22-056z-zonos3-mini-webgpu-warm-5eb1b07c/summary.md) | Native; independent attempts |
| Phonon 40M Arabic q8 | E18 | 74.55 | [347.38 s (n=1)](results/2026-12-10t21-36-06-355z-phonon-40m-ar-cpu-warm-c9277177/summary.md) | — | Native; independent attempts |
| SanoTTS arabic (1,566,124 parameters) | E22 | 3.13 | [686.46 s (n=1)](results/2026-12-16t01-09-58-166z-sano-web-arabic-cpu-warm-507b8226/summary.md) | — | Native; independent attempts |

### Bulgarian (bg) — bg-article-v1

20655 characters / 94 spans · fixture SHA-256 `9c52c5fa5d13dc399221faa8d3fa6b57754aa83d8727e7e64369069de137e8b5`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [85.56 s (n=3)](results/2026-11-24t00-42-36-400z-supertonic-3-webgpu-warm-65be7871/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1861.84 s (n=3)](results/2026-11-26t05-36-29-201z-supertonic-3-cpu-warm-fcb75170/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [230.79 s (n=1)](results/2026-12-01t13-39-27-660z-zonos3-mini-webgpu-warm-a649c358/summary.md) | Native; independent attempts |

### Bangla (Latin) (bn-Latn) — bn-latn-article-v1

22055 characters / 101 spans · fixture SHA-256 `0529bb676fc1a57c11be1a67fa5722e82d26155e1ac78fe192e3eb030a1d2322`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Hansda Bengali Voice Compact INT8 (Jahnavi) | E13 | 2.76 | [86.68 s (n=3)](results/2026-11-23t12-30-20-932z-bengali-voice-cpu-warm-22000b7b/summary.md) | — | Native; independent attempts |

### Bangla (bn) — bn-article-v1

19455 characters / 89 spans · fixture SHA-256 `6047a502a329ec3d83ece032feefbff353185b88c5a55f4ccfe838c677b64fe8`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Hansda Bengali Voice Compact INT8 (Jahnavi) | E13 | 2.76 | [85.23 s (n=3)](results/2026-11-23t12-22-44-499z-bengali-voice-cpu-warm-96cad45e/summary.md) | — | Native; independent attempts |
| Tiny Swara Bengali BF (INT8) | E13 | 8.64 | [82.80 s (n=3)](results/2026-11-23t13-27-16-548z-tiny-swara-cpu-warm-2c97e097/summary.md) | [74.10 s (n=3)](results/2026-11-23t13-32-59-104z-tiny-swara-webgpu-warm-1ae9d42b/summary.md) | Native; matched configuration |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [206.94 s (n=1)](results/2026-12-01t14-44-48-758z-zonos3-mini-webgpu-warm-e26135ad/summary.md) | Native; independent attempts |

### Czech (cs) — cs-article-v1

18724 characters / 85 spans · fixture SHA-256 `a2c49b6e2836315147c99bc0ff79cd1216823f434eae3de3992378b9a334408b`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [78.91 s (n=3)](results/2026-11-24t00-50-41-940z-supertonic-3-webgpu-warm-acc4de87/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1702.95 s (n=3)](results/2026-11-26t08-25-19-099z-supertonic-3-cpu-warm-8c3ee7e0/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [192.27 s (n=1)](results/2026-12-01t12-48-24-428z-zonos3-mini-webgpu-warm-6d42e6bf/summary.md) | Native; independent attempts |
| SanoTTS czech (1,568,044 parameters) | E22 | 3.14 | [527.15 s (n=1)](results/2026-12-16t00-06-44-582z-sano-web-czech-cpu-warm-69c183e6/summary.md) | — | Native; independent attempts |
| SanoTTS czech-tiny (512,971 parameters) | E22 | 1.03 | [216.74 s (n=1)](results/2026-12-15t22-30-10-497z-sano-web-czech-tiny-cpu-warm-03fc9620/summary.md) | — | Native; independent attempts |

### Danish (da) — da-article-v1

20226 characters / 92 spans · fixture SHA-256 `ccef97fc659fea876f8a6af1bb36b3b4062779d3ecbd802beac5de7e22c9516c`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [72.06 s (n=3)](results/2026-11-24t00-58-15-992z-supertonic-3-webgpu-warm-8c099e5e/summary.md) | Native; independent attempts |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [476.33 s (n=1)](results/2026-11-28t13-28-06-011z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-cbd12c95/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [359.59 s (n=1)](results/2026-11-28t09-44-21-417z-lfm3-audio-2b-gguf-webgpu-warm-cdaa63d0/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [494.36 s (n=1)](results/2026-11-29t00-11-11-998z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-fcfe045c/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [373.30 s (n=1)](results/2026-11-29t00-28-10-927z-lfm3-omni-2b-gguf-webgpu-warm-42d352a9/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1464.00 s (n=3)](results/2026-11-26t10-59-56-242z-supertonic-3-cpu-warm-ae15f7ca/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [174.72 s (n=1)](results/2026-12-01t12-55-16-080z-zonos3-mini-webgpu-warm-3045820d/summary.md) | Native; independent attempts |

### Austrian German (de-AT) — de-at-article-v1

23898 characters / 109 spans · fixture SHA-256 `13d72aa0ab868b492fd22384a374df6acd05c1648267da92c2db21bdc05c1324`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Apptor Tiny TTS 4.5M (Austrian German) | E13 | 38.04 | [222.99 s (n=3)](results/2026-11-22t05-39-38-969z-apptor-tiny-tts-at-cpu-warm-106ec536/summary.md) | [156.42 s (n=3)](results/2026-11-22t05-54-50-412z-apptor-tiny-tts-at-webgpu-warm-6c488d22/summary.md) | Native; matched configuration |

### German (de) — de-article-v1

23885 characters / 109 spans · fixture SHA-256 `f171154d19dc0598f221e45f15365be632ed8d275eb07822c2134971190d0931`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Apptor Tiny TTS 4.5M (Standard German) | E13 | 38.03 | [189.32 s (n=3)](results/2026-11-22t01-18-02-717z-apptor-tiny-tts-cpu-warm-1107507d/summary.md) | [136.04 s (n=3)](results/2026-11-22t01-30-59-189z-apptor-tiny-tts-webgpu-warm-050c577c/summary.md) | Native; matched configuration |
| Supertonic 3 FP32 (M3) | E13 | 398.08 | [1607.08 s (n=3)](results/2026-11-24t07-08-56-949z-supertonic-3-cpu-warm-26d00f33/summary.md) | [81.20 s (n=3)](results/2026-11-23t22-29-10-473z-supertonic-3-webgpu-warm-84344e8e/summary.md) | Native; independent attempts |
| Tiny Voca DE/EN 4.6M (Voca64) | E14 | 21.49 | [72.53 s (n=3)](results/2026-11-22t06-59-31-757z-tiny-voca-de-en-cpu-warm-9cd2b0be/summary.md) | [22.88 s (n=3)](results/2026-11-22t07-04-33-937z-tiny-voca-de-en-webgpu-warm-18d91567/summary.md) | Native; matched configuration |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | E16 | 905.67 | — | [2091.80 s (n=1)](results/2026-12-01t20-46-36-094z-fun-cosyvoice3-0.5b-2512-webgpu-warm-979c2c2f/summary.md) | Native; independent attempts |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [669.55 s (n=1)](results/2026-11-28t14-17-45-421z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-88248a07/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [453.50 s (n=1)](results/2026-11-28t10-20-07-560z-lfm3-audio-2b-gguf-webgpu-warm-be129577/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [741.72 s (n=1)](results/2026-11-29t00-41-03-644z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1e68249e/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [504.17 s (n=1)](results/2026-11-29t01-06-42-395z-lfm3-omni-2b-gguf-webgpu-warm-b1bd761f/summary.md) | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | E16 | 838.60 | [1248.84 s (n=1)](results/2026-11-30t05-17-42-786z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-97353aba/summary.md) | — | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | E16 | 1742.28 | — | [7178.70 s (n=1)](results/2026-11-30t06-00-05-866z-ming-3.0-tts-0.5b-gguf-webgpu-warm-2553e069/summary.md) | Native; independent attempts |
| Sopro v2 Turbo | E16 | 509.82 | [782.22 s (n=1)](results/2026-11-29t12-21-17-382z-sopro-v2-turbo-cpu-warm-78ec105a/summary.md) | [655.19 s (n=1)](results/2026-11-29t12-47-54-863z-sopro-v2-turbo-webgpu-warm-6f8d96b0/summary.md) | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [210.26 s (n=1)](results/2026-12-01t11-41-23-735z-zonos3-mini-webgpu-warm-a89efc9c/summary.md) | Native; independent attempts |
| SanoTTS german-nano (110,143 parameters) | E21 | 0.20 | [38.37 s (n=1)](results/2026-12-15t21-50-47-944z-sano-web-german-nano-cpu-warm-221163cb/summary.md) | — | Native; independent attempts |
| SanoTTS german (1,565,324 parameters) | E22 | 3.13 | [371.59 s (n=1)](results/2026-12-15t23-35-59-056z-sano-web-german-cpu-warm-ccbaca72/summary.md) | — | Native; independent attempts |
| SanoTTS german-tiny (511,611 parameters) | E22 | 1.02 | [145.87 s (n=1)](results/2026-12-15t22-37-20-270z-sano-web-german-tiny-cpu-warm-df3e64ce/summary.md) | — | Native; independent attempts |
| NeuTTS Mini 1 Q8_0 | E23 | 78.54 | [945.91 s (n=1)](results/2026-12-23t18-38-10-675z-neutts-mini-1-cpu-warm-e0b880e0/summary.md) | — | Native; independent attempts |
| NeuTTS Nano German Q8_0 + NeuCodec INT8 | E23 | 565.04 | [1091.78 s (n=1)](results/2026-12-23t07-24-03-864z-neutts-nano-german-q8-cpu-warm-70574a66/summary.md) | — | Native; independent attempts |
| Reverb-TTS INT4 (ruNNtime) | E23 | 383.62 | — | [275.08 s (n=5)](results/2026-12-18t01-07-24-869z-reverb-tts-int4-webgpu-warm-e8f3a4b8/summary.md) | Native; independent attempts |

### Greek (el) — el-article-v1

23928 characters / 109 spans · fixture SHA-256 `dbc35fd140cebb09299d642b3afef95ae78b610f28806fb3b92b5079e74c93e9`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [91.58 s (n=3)](results/2026-11-23t23-26-24-329z-supertonic-3-webgpu-warm-7637dd4f/summary.md) | Native; independent attempts |
| Tiny Voca Greek M (FP32) | E13 | 21.36 | [90.32 s (n=3)](results/2026-11-22t19-55-14-092z-tiny-voca-gr-cpu-warm-ed6d78b7/summary.md) | [23.56 s (n=3)](results/2026-11-22t20-01-26-246z-tiny-voca-gr-webgpu-warm-00f2f8e6/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [697.08 s (n=1)](results/2026-11-28t14-40-25-182z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-4b15a66a/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [472.50 s (n=1)](results/2026-11-28t11-01-33-005z-lfm3-audio-2b-gguf-webgpu-warm-25d4196f/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [714.52 s (n=1)](results/2026-11-29t01-24-01-716z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-51c16b69/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [494.15 s (n=1)](results/2026-11-29t01-48-26-907z-lfm3-omni-2b-gguf-webgpu-warm-dd13909d/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1896.06 s (n=3)](results/2026-11-25t09-40-18-343z-supertonic-3-cpu-warm-c32d155a/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [253.87 s (n=1)](results/2026-12-01t13-08-50-357z-zonos3-mini-webgpu-warm-81a0a354/summary.md) | Native; independent attempts |

### English (en) — english-20k-v1

20000 characters / 93 spans · fixture SHA-256 `4cd173ad03d14ba96df6eb1e58b193c0c796032c114cfb954838b5150651eb0b`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Leokani 4.5M INT8 | E1 | 5.14 | [55.96 s (n=5)](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [61.57 s (n=5)](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | Historical; distinct timing protocols |
| Leokani 7M INT8 | E1 | 7.84 | [75.19 s (n=5)](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [58.11 s (n=5)](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | Historical; distinct timing protocols |
| Paradee 8M INT8 | E1 | 8.46 | [111.15 s (n=5)](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [18.72 s (n=5)](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | Historical; distinct timing protocols |
| Phonon 31M q8 | E1 | 64.51 | [270.41 s (n=5)](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [51.73 s (n=5)](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | Historical; distinct timing protocols |
| PiVo 1.4M curated (Pi voice) | E1 | 5.84 | [87.92 s (n=5)](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [2562.69 s (n=5)](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | Historical; distinct timing protocols |
| Underdog Woof one-voice (Isla) | E1 | 31.71 | — | [181.81 s (n=5)](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | Historical; distinct timing protocols |
| Inflect Mini v3 Browser Port | E10 | 137.11 | [2398.30 s (n=5)](results/2026-11-19t16-23-50-621z-inflect-mini-v3-browser-port-cpu-warm-2bdd861d/summary.md) | [2342.30 s (n=5)](results/2026-11-20t01-14-02-658z-inflect-mini-v3-browser-port-webgpu-warm-aa3f07b4/summary.md) | Archived native; independent attempts |
| ZONOS3-Mini (Imogen) | E11 | 2081.59 | [3649.82 s (n=1)](results/2026-11-20t15-39-21-013z-zonos3-mini-cpu-warm-8680490f/summary.md) | — | Native; independent attempts |
| Kale TTS 1 Nano 7.5M (FP32 WebGPU) | E12 | 30.59 | — | [18.83 s (n=5)](results/2026-11-21t00-58-31-330z-kale-tts-1-nano-fp32-webgpu-warm-fa99fd76/summary.md) | Native; independent attempts |
| Kale TTS 1 Nano 7.5M (INT8 CPU) | E12 | 14.77 | [49.78 s (n=5)](results/2026-11-21t00-53-06-603z-kale-tts-1-nano-int8-cpu-warm-1537bbc8/summary.md) | — | Native; independent attempts |
| Fiato | E13 | 21.39 | [60.94 s (n=3)](results/2026-11-23t18-46-00-439z-fiato-cpu-warm-a60b486c/summary.md) | [25.11 s (n=3)](results/2026-11-23t18-50-18-324z-fiato-webgpu-warm-6841c1a0/summary.md) | Native; matched configuration |
| Korean TTS (KSS / Dizione F2) | E13 | 21.44 | [57.26 s (n=3)](results/2026-11-22t13-32-43-659z-korean-tts-cpu-warm-a7ba0fa1/summary.md) | [43.92 s (n=3)](results/2026-11-22t13-36-48-173z-korean-tts-webgpu-warm-f7086089/summary.md) | Native; matched configuration |
| SobbieTTS | E13 | 21.39 | [59.77 s (n=3)](results/2026-11-23t17-43-44-593z-sobbie-tts-cpu-warm-2e30d714/summary.md) | [24.99 s (n=3)](results/2026-11-23t17-47-58-036z-sobbie-tts-webgpu-warm-1150b096/summary.md) | Native; matched configuration |
| Tiny Voca Japanese v3 F2 4.54M FP32 | E13 | 21.39 | [73.10 s (n=3)](results/2026-11-22t16-35-31-457z-tiny-voca-ja-v3-cpu-warm-b71fc77a/summary.md) | [27.16 s (n=3)](results/2026-11-22t16-40-36-069z-tiny-voca-ja-v3-webgpu-warm-cd78835b/summary.md) | Native; matched configuration |
| Tiny Voca DE/EN 4.6M (Voca64) | E14 | 21.49 | [52.09 s (n=3)](results/2026-11-22t07-18-39-233z-tiny-voca-de-en-cpu-warm-f0321520/summary.md) | [17.76 s (n=3)](results/2026-11-22t07-22-17-062z-tiny-voca-de-en-webgpu-warm-94bbf192/summary.md) | Native; matched configuration |
| Browser Voice English INT6 (Nivedita) | E16 | 2.66 | [92.96 s (n=3)](results/2026-11-25t06-15-45-084z-browser-voice-en-int6-cpu-warm-c5fd3db2/summary.md) | — | Native; independent attempts |
| Kale TTS 1 Tiny 45.7M (INT8) | E18 | 79.90 | [77.06 s (n=5)](results/2026-12-07t13-58-52-265z-kale-tts-1-tiny-int8-cpu-warm-85556f1c/summary.md) | — | Native; independent attempts |
| Nano Edge TTS (Kokoro) | E18 | 125.15 | [160.51 s (n=5)](results/2026-12-07t14-28-54-935z-nano-edge-tts-kokoro-v1-cpu-warm-cd28ff37/summary.md) | — | Native; independent attempts |
| Nano Edge TTS Standalone 3.27M v2.3 | E18 | 17.83 | [39.82 s (n=5)](results/2026-12-07t14-16-14-548z-nano-edge-tts-standalone-v23-cpu-warm-3f6cec60/summary.md) | — | Native; independent attempts |
| Paradee 8M v1.3 (INT8) | E18 | 8.46 | [82.76 s (n=5)](results/2026-12-07t14-20-29-041z-paradee-8m-v13-int8-cpu-warm-0a53c5f0/summary.md) | — | Native; independent attempts |
| PAWP-TTS 1.5M English | E18 | 5.29 | [33.57 s (n=5)](results/2026-12-07t14-12-42-295z-pawp-tts-1p5m-cpu-warm-a4fea1ae/summary.md) | — | Native; independent attempts |
| SmollerTTS 2.81M | E18 | 11.34 | [131.98 s (n=5)](results/2026-12-07t13-45-30-682z-smollertts-cpu-warm-03c0ab83/summary.md) | — | Native; independent attempts |
| Tiny Voca English 4.54M (oddadmix) | E18 | 21.40 | [56.04 s (n=5)](results/2026-12-07t12-58-01-698z-tiny-voca-english-cpu-warm-e03cae53/summary.md) | — | Native; independent attempts |
| Wilga English 5.95M | E18 | 24.20 | [165.72 s (n=5)](results/2026-12-07t13-04-06-404z-wilga-en-cpu-warm-01521c67/summary.md) | — | Native; independent attempts |
| LuxTTS INT8 / 48 kHz | E19 | 202.42 | [2958.27 s (n=1)](results/2026-12-07t15-54-50-834z-lux-tts-int8-cpu-warm-3cce8b0c/summary.md) | — | Native; independent attempts |
| Paradee 8M INT8 | E2 | 8.46 | [103.92 s (n=5)](results/2026-11-09t04-55-36-509z-paradee-cpu-warm-244b2a2f/summary.md) | [18.74 s (n=5)](results/2026-11-09t05-06-08-477z-paradee-webgpu-warm-c3836dc0/summary.md) | Native; matched configuration |
| Piper en-GB Southern English Female low | E2 | 63.10 | [170.64 s (n=5)](results/2026-11-09t20-33-26-966z-piper-en-gb-southern-english-female-low-cpu-warm-9a0ba981/summary.md) | [12.07 s (n=5)](results/2026-11-09t20-52-18-629z-piper-en-gb-southern-english-female-low-webgpu-warm-d8fb8392/summary.md) | Native; matched configuration |
| Tiny Vanya v0.4.14 (M1) | E20 | 43.79 | [191.87 s (n=1)](results/2026-12-07t23-54-38-563z-tiny-vanya-cpu-warm-a257c1f6/summary.md) | — | Native; independent attempts |
| SanoTTS amy-nano (110,143 parameters) | E21 | 0.20 | [28.90 s (n=1)](results/2026-12-15t21-56-03-720z-sano-web-amy-nano-cpu-warm-95783452/summary.md) | — | Native; independent attempts |
| SanoTTS en-hfc-26k (26,435 parameters) | E21 | 0.05 | [10.15 s (n=1)](results/2026-12-15t22-00-11-280z-sano-web-en-hfc-26k-cpu-warm-fb93ca6c/summary.md) | — | Native; independent attempts |
| SanoTTS heartnano-dsp (104,215 parameters) | E21 | 0.26 | [26.61 s (n=1)](results/2026-12-15t21-57-09-691z-sano-web-heartnano-dsp-cpu-warm-f4955716/summary.md) | — | Native; independent attempts |
| SanoTTS hfc-nano (110,143 parameters) | E21 | 0.20 | [27.17 s (n=1)](results/2026-12-15t21-52-12-324z-sano-web-hfc-nano-cpu-warm-5bdaf41f/summary.md) | — | Native; independent attempts |
| SanoTTS kristin-nano (109,630 parameters) | E21 | 0.20 | [26.20 s (n=1)](results/2026-12-15t21-59-11-884z-sano-web-kristin-nano-cpu-warm-001dc08e/summary.md) | — | Native; independent attempts |
| Chatterbox Multilingual V3 Q4 (greedy) | E23 | Unknown | [19211.75 s (n=1)](results/2026-12-27t11-09-46-829z-chatterbox-v3-q4-cpu-warm-834176b1/summary.md) | [6257.55 s (n=1)](results/2026-12-26t12-34-37-994z-chatterbox-v3-q4-webgpu-warm-2b6a1216/summary.md) | Native; independent attempts |
| ChatTTS INT8 (LiveBabel) | E23 | 491.81 | [1270.59 s (n=1)](results/2026-12-26t05-46-19-299z-chattts-int8-cpu-warm-85a3ff1e/summary.md) | [8209.50 s (n=1)](results/2026-12-26t17-01-20-150z-chattts-int8-webgpu-warm-1e83d5d3/summary.md) | Native; matched configuration |
| F5-TTS ONNX (CreativeHub008) | E23 | 1453.08 | [42345.38 s (n=1)](results/2026-12-28t02-03-34-369z-f5-tts-onnx-cpu-warm-27a8e2fa/summary.md) | [7687.78 s (n=1)](results/2026-12-26t07-32-43-159z-f5-tts-onnx-webgpu-warm-d6aa1d29/summary.md) | Native; matched configuration |
| MeloTTS ONNX English v2 (BERT disabled) | E23 | 170.61 | [509.85 s (n=1)](results/2026-12-26t02-31-41-479z-melotts-onnx-en-cpu-warm-7556d5ec/summary.md) | [94.24 s (n=1)](results/2026-12-26t02-48-58-681z-melotts-onnx-en-webgpu-warm-41f7b80d/summary.md) | Native; matched configuration |
| NeuTTS 2E local Q8_0 + NeuCodec INT8 | E23 | 570.96 | [1117.99 s (n=1)](results/2026-12-23t02-54-39-963z-neutts-2e-local-q8-cpu-warm-77cb7146/summary.md) | — | Native; independent attempts |
| NeuTTS Air Q4_0 + NeuCodec INT8 | E23 | 839.35 | [1328.03 s (n=1)](results/2026-12-23t03-31-57-464z-neutts-air-q4-cpu-warm-0823569c/summary.md) | — | Native; independent attempts |
| NeuTTS Mini 1 Q8_0 | E23 | 78.54 | [832.87 s (n=1)](results/2026-12-23t17-34-28-236z-neutts-mini-1-cpu-warm-9802469c/summary.md) | — | Native; independent attempts |
| NeuTTS Nano Q4_0 + NeuCodec INT8 | E23 | 506.89 | [676.44 s (n=1)](results/2026-12-23t04-16-42-947z-neutts-nano-q4-cpu-warm-70eaf40c/summary.md) | — | Native; independent attempts |
| Reverb-TTS INT4 (ruNNtime) | E23 | 383.62 | — | [225.08 s (n=5)](results/2026-12-18t00-43-48-875z-reverb-tts-int4-webgpu-warm-3fe39a17/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E3 | 398.08 | [1332.06 s (n=5)](results/2026-11-10t07-43-34-755z-supertonic-3-cpu-warm-a07fded0/summary.md) | [67.09 s (n=5)](results/2026-11-10t09-58-29-882z-supertonic-3-webgpu-warm-97865808/summary.md) | Native; matched configuration |
| Inflect Micro v2 FP32 | E4 | 37.75 | [916.34 s (n=5)](results/2026-11-10t17-52-21-838z-inflect-micro-v2-cpu-warm-c57a83a6/summary.md) | [48.23 s (n=5)](results/2026-11-11t02-50-06-191z-inflect-micro-v2-webgpu-warm-e21ef201/summary.md) | Native; matched configuration |
| Inflect Micro v3 FP32 | E4 | 47.57 | [259.52 s (n=5)](results/2026-11-19t15-32-05-910z-inflect-micro-v3-cpu-warm-eeb09326/summary.md) | [218.89 s (n=5)](results/2026-11-19t21-04-48-801z-inflect-micro-v3-webgpu-warm-28aa8bb1/summary.md) | Native; matched configuration |
| Kitten Nano 0.8 FP32 | E4 | 56.77 | [754.08 s (n=5)](results/2026-11-10t15-16-09-599z-kitten-nano-0.8-cpu-warm-624ea636/summary.md) | [66.15 s (n=5)](results/2026-11-10t19-24-19-116z-kitten-nano-0.8-webgpu-warm-cef85ae4/summary.md) | Native; matched configuration |
| Kokoro 82M FP32 | E4 | 325.53 | [2550.00 s (n=5)](results/2026-11-10t22-06-51-166z-kokoro-82m-cpu-warm-a9cc8d21/summary.md) | [272.86 s (n=5)](results/2026-11-11t02-22-33-290z-kokoro-82m-webgpu-warm-58b6b9b7/summary.md) | Native; matched configuration |
| MMS English FP32 | E4 | 114.26 | [1553.40 s (n=5)](results/2026-11-10t19-31-08-081z-mms-english-cpu-warm-b81daec2/summary.md) | [59.39 s (n=5)](results/2026-11-10t17-46-17-830z-mms-english-webgpu-warm-3eb8b06a/summary.md) | Native; matched configuration |
| Sano Amy 1.46M (English) | E4 | 5.82 | [737.23 s (n=5)](results/2026-11-10t16-32-03-827z-sano-amy-cpu-warm-0a4ec2a0/summary.md) | [unsupported](results/2026-11-10t16-32-02-384z-sano-amy-webgpu-warm-24afcdc7/summary.md) | Native; independent attempts |
| Silencio-2 28M FP32 | E4 | 74.51 | [607.96 s (n=5)](results/2026-11-18t03-09-55-956z-silencio-2-cpu-warm-df3b96bf/summary.md) | [1962.27 s (n=5)](results/2026-11-18t04-11-04-421z-silencio-2-webgpu-warm-a22e3d55/summary.md) | Native; matched configuration |
| SupraTTS 1.0 Preview FP32 | E4 | 6.96 | [21.88 s (n=5)](results/2026-11-18t08-13-28-317z-supratts-1.0-preview-cpu-warm-9a02ca76/summary.md) | [16.47 s (n=5)](results/2026-11-18t08-27-58-590z-supratts-1.0-preview-webgpu-warm-c60a14d6/summary.md) | Native; matched configuration |
| Audio8 TTS Realistic 0.6B INT4 | E5 | 587.71 | [24251.09 s (n=1 of 5 planned; selected)](docs/campaigns/audio8-codec-repair/cpu-warm-selection.md) | [9783.96 s (n=5)](results/2026-11-16t21-11-13-259z-audio8-realistic-0.6b-int4-webgpu-warm-ad53a67c/summary.md) | Native; independent attempts |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | E5 | 905.67 | [15119.14 s (n=2 of 5 planned; selected)](reports/nov14-multilingual-english/overview.md#reviewed-partial-warm-selection) | [1600.61 s (n=5)](results/2026-11-15t10-50-20-682z-fun-cosyvoice3-0.5b-2512-webgpu-warm-fb791de6/summary.md) | Native; independent attempts |
| Inflect Atom v3 157K FP32 | E5 | 0.71 | [89.67 s (n=5)](results/2026-11-19t09-17-11-130z-inflect-atom-v3-cpu-warm-9a4a58db/summary.md) | [88.79 s (n=5)](results/2026-11-19t09-55-07-605z-inflect-atom-v3-webgpu-warm-f29e7b60/summary.md) | Native; matched configuration |
| Klein-TTS X1.5 Pro FP32 | E5 | 52.88 | [251.73 s (n=5)](results/2026-11-18t11-25-32-056z-klein-tts-x1.5-pro-cpu-warm-9ca9d2ee/summary.md) | [22.00 s (n=5)](results/2026-11-18t10-25-17-102z-klein-tts-x1.5-pro-webgpu-warm-47eae0fb/summary.md) | Archived native; independent attempts |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E5 | 2276.67 | [526.05 s (n=5)](results/2026-11-11t09-27-11-391z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-174f10d4/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E5 | 1403.44 | — | [377.75 s (n=5)](results/2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E5 | 2494.57 | [536.34 s (n=5)](results/2026-11-11t11-02-51-665z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4378e428/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E5 | 1606.47 | — | [388.70 s (n=5)](results/2026-11-11t08-11-31-864z-lfm3-omni-2b-gguf-webgpu-warm-0e07e4f7/summary.md) | Archived native; independent attempts |
| Mach Boom 3.5-bit (browser WASM port) | E5 | 18.16 | [1426.15 s (n=5)](results/2026-11-11t23-29-37-690z-mach-boom-cpu-warm-3e5836ed/summary.md) | [unsupported](results/2026-11-12t06-54-44-012z-mach-boom-webgpu-warm-50fcc07b/summary.md) | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | E5 | 838.60 | [894.30 s (n=5)](results/2026-11-16t18-03-47-233z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-5b9985a7/summary.md) | — | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | E5 | 1742.28 | [7539.10 s (n=1)](results/2026-11-17t13-41-42-641z-ming-3.0-tts-0.5b-gguf-cpu-warm-7d9eb112/summary.md) | [5233.21 s (n=1)](results/2026-11-17t18-11-26-404z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d6f2bd29/summary.md) | Native; matched configuration |
| Pocket TTS 100M English (INT8/FP32) | E5 | 146.16 | [854.52 s (n=5)](results/2026-11-12t05-28-59-020z-pocket-tts-100m-english-int8-cpu-warm-72714412/summary.md) | [2158.19 s (n=5)](results/2026-11-12t01-52-33-830z-pocket-tts-100m-english-int8-webgpu-warm-69de3d93/summary.md) | Native; matched configuration |
| Sopro v2 Turbo | E5 | 509.82 | [616.59 s (n=5)](results/2026-11-18t09-23-18-739z-sopro-v2-turbo-cpu-warm-db42548c/summary.md) | [507.48 s (n=5)](results/2026-11-18t10-34-26-402z-sopro-v2-turbo-webgpu-warm-d6dbad7d/summary.md) | Native; independent attempts |
| Tiny Voca 4.5M | E5 | 21.39 | [54.86 s (n=5)](results/2026-11-16t17-55-16-727z-tiny-voca-cpu-warm-be739c20/summary.md) | [21.47 s (n=5)](results/2026-11-17t13-36-15-139z-tiny-voca-webgpu-warm-4f28ad8d/summary.md) | Native; matched configuration |
| Linnet en-35m (f1) | E6 | 83.08 | [212.58 s (n=5)](results/2026-11-18t12-05-28-956z-linnet-en-35m-cpu-warm-f59450f4/summary.md) | [831.84 s (n=5)](results/2026-11-18t12-28-45-296z-linnet-en-35m-webgpu-warm-6ac9ec30/summary.md) | Native; independent attempts |
| sanoTTS Amy 1.83M (Kokopop F16/F32) | E7 | 4.01 | [1123.00 s (n=5)](results/2026-11-19t23-21-13-639z-sano-amy-1p8m-gguf-cpu-warm-a61a04eb/summary.md) | [170.54 s (n=5)](results/2026-11-19t14-02-37-802z-sano-amy-1p8m-gguf-webgpu-warm-5aeea5f0/summary.md) | Native; matched configuration |
| sanoTTS Amy 1.45M (Kokopop F16/F32) | E7 | 3.24 | [1118.90 s (n=5)](results/2026-11-19t07-24-52-683z-sano-amy-gguf-cpu-warm-aa4c26dc/summary.md) | [173.41 s (n=5)](results/2026-11-19t09-37-32-733z-sano-amy-gguf-webgpu-warm-fde5a665/summary.md) | Native; matched configuration |
| sanoTTS Amy small (Kokopop F16/F32) | E7 | 2.49 | [831.37 s (n=5)](results/2026-11-19t21-45-39-297z-sano-amy-small-gguf-cpu-warm-e28a866a/summary.md) | [141.77 s (n=5)](results/2026-11-19t11-19-23-941z-sano-amy-small-gguf-webgpu-warm-8ed449ce/summary.md) | Native; matched configuration |
| sanoTTS Heart (Kokopop F32) | E7 | 9.38 | [39.17 s (n=5)](results/2026-11-19t07-11-20-724z-sano-heart-gguf-cpu-warm-34c4fdc0/summary.md) | [6.06 s (n=5)](results/2026-11-19t07-18-37-488z-sano-heart-gguf-webgpu-warm-52fc27d6/summary.md) | Native; matched configuration |
| sanoTTS heart-nano 294k (Kokopop F32) | E7 | 1.46 | [11.57 s (n=5)](results/2026-11-19t04-36-30-063z-sano-heart-nano-gguf-f32-cpu-warm-c56188aa/summary.md) | [3.71 s (n=5)](results/2026-11-19t04-37-47-792z-sano-heart-nano-gguf-f32-webgpu-warm-29da3d57/summary.md) | Native; matched configuration |
| sanoTTS HFC (Kokopop F16/F32) | E7 | 4.01 | [901.17 s (n=5)](results/2026-11-20t05-11-12-260z-sano-hfc-gguf-cpu-warm-8c06ca10/summary.md) | [140.06 s (n=5)](results/2026-11-19t15-58-25-950z-sano-hfc-gguf-webgpu-warm-b6511d1f/summary.md) | Native; matched configuration |
| sanoTTS Kristin (Kokopop F16/F32) | E7 | 3.12 | [1015.97 s (n=5)](results/2026-11-20t09-14-31-938z-sano-kristin-gguf-cpu-warm-59801e20/summary.md) | [157.80 s (n=5)](results/2026-11-19t21-27-07-061z-sano-kristin-gguf-webgpu-warm-a89b3f8b/summary.md) | Native; matched configuration |
| ZONOS3-Mini (Imogen) | E8 | 2081.59 | — | [153.41 s (n=1)](results/2026-11-19t05-59-40-287z-zonos3-mini-webgpu-warm-091d4772/summary.md) | Native; independent attempts |
| SanoTTS Robot MCU INT8 (English, US) | E9 | 0.68 | [28.06 s (n=5)](results/2026-11-19t14-27-42-754z-sano-robot-mcu-cpu-warm-e90bd1a8/summary.md) | [unsupported](results/2026-11-19t13-50-07-505z-sano-robot-mcu-webgpu-warm-a9d88eaf/summary.md) | Native; independent attempts |
| SanoTTS Trellis experimental FP32 (English, US) | E9 | 3.98 | [132.56 s (n=5)](results/2026-11-19t14-30-39-998z-sano-trellis-cpu-warm-e51e98cc/summary.md) | [unsupported](results/2026-11-19t16-13-20-544z-sano-trellis-webgpu-warm-0d8cc66d/summary.md) | Native; independent attempts |

### Spanish (Argentina) (es-AR) — es-ar-article-v1

22749 characters / 104 spans · fixture SHA-256 `cfcf5a8095bab6894cc93faad6d3a01f2bfbf731144f54a66b61309fb507bcb4`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Alpa Spanish female (FP32) | E13 | 22.53 | [95.67 s (n=3)](results/2026-11-22t23-02-41-155z-alpa-es-cpu-warm-574587f7/summary.md) | [15.25 s (n=3)](results/2026-11-22t23-09-13-541z-alpa-es-webgpu-warm-8e4418d0/summary.md) | Native; matched configuration |

### European Spanish (es-ES) — es-es-article-v1

22965 characters / 105 spans · fixture SHA-256 `8acee2d2fe70fb184d7a3f30e000d4a7cf5a9e09fc7523f32e958e7b1451653e`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Mini Voz 4.5M FP32 (F1) | E13 | 21.37 | [71.70 s (n=3)](results/2026-11-22t20-59-44-485z-mini-voz-cpu-warm-fdccf2be/summary.md) | [52.33 s (n=3)](results/2026-11-22t21-04-39-744z-mini-voz-webgpu-warm-6b3c9f74/summary.md) | Native; matched configuration |
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [82.31 s (n=3)](results/2026-11-23t22-45-15-318z-supertonic-3-webgpu-warm-80c9a3e3/summary.md) | Native; independent attempts |
| Tiny Voca Spanish F2 (FP32) | E13 | 21.38 | [88.36 s (n=3)](results/2026-11-22t21-54-12-758z-tiny-voca-es-cpu-warm-b0e974be/summary.md) | [32.99 s (n=3)](results/2026-11-22t22-00-15-331z-tiny-voca-es-webgpu-warm-4e0436e6/summary.md) | Native; matched configuration |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | E16 | 905.67 | — | [2029.59 s (n=1)](results/2026-12-01t21-57-54-651z-fun-cosyvoice3-0.5b-2512-webgpu-warm-50f80f32/summary.md) | Native; independent attempts |
| Klein-TTS X1.5 Pro FP32 | E16 | 52.88 | [279.95 s (n=1)](results/2026-11-28t07-31-42-234z-klein-tts-x1.5-pro-cpu-warm-0577a232/summary.md) | [27.37 s (n=1)](results/2026-11-28t07-41-14-651z-klein-tts-x1.5-pro-webgpu-warm-141709fb/summary.md) | Native; matched configuration |
| Kokoro 82M FP32 | E16 | 325.53 | [2744.31 s (n=1)](results/2026-11-30t21-10-11-636z-kokoro-82m-cpu-warm-9c48f162/summary.md) | [311.84 s (n=1)](results/2026-11-30t22-42-04-828z-kokoro-82m-webgpu-warm-b7ad55a4/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [689.16 s (n=1)](results/2026-11-28t20-12-18-273z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-5c2a0f60/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [408.89 s (n=1)](results/2026-11-28t20-35-28-199z-lfm3-audio-2b-gguf-webgpu-warm-52e303e3/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [580.80 s (n=1)](results/2026-11-29t07-12-22-346z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-6a1ce05c/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [432.75 s (n=1)](results/2026-11-29t07-32-34-253z-lfm3-omni-2b-gguf-webgpu-warm-906b424b/summary.md) | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | E16 | 838.60 | [1249.26 s (n=1)](results/2026-11-30t14-52-40-692z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-e44eddf7/summary.md) | — | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | E16 | 1742.28 | — | [7517.62 s (n=1)](results/2026-11-30t15-34-55-294z-ming-3.0-tts-0.5b-gguf-webgpu-warm-c66dc5da/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1671.40 s (n=3)](results/2026-11-25t14-59-38-261z-supertonic-3-cpu-warm-57df870e/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [216.77 s (n=1)](results/2026-12-01t11-33-37-519z-zonos3-mini-webgpu-warm-93b3c8ef/summary.md) | Native; independent attempts |
| SanoTTS spanish-nano (110,143 parameters) | E21 | 0.20 | [28.70 s (n=1)](results/2026-12-15t22-00-38-236z-sano-web-spanish-nano-cpu-warm-e06ae174/summary.md) | — | Native; independent attempts |
| SanoTTS spanish (1,562,924 parameters) | E22 | 3.13 | [434.31 s (n=1)](results/2026-12-15t23-21-48-331z-sano-web-spanish-cpu-warm-ba1d9568/summary.md) | — | Native; independent attempts |
| SanoTTS spanish-tiny (510,411 parameters) | E22 | 1.02 | [137.68 s (n=1)](results/2026-12-15t22-20-11-547z-sano-web-spanish-tiny-cpu-warm-41de72fe/summary.md) | — | Native; independent attempts |
| MeloTTS ONNX Spanish (BERT disabled) | E23 | 170.61 | [645.27 s (n=1)](results/2026-12-26t04-23-27-598z-melotts-onnx-es-cpu-warm-ed70273f/summary.md) | [124.11 s (n=1)](results/2026-12-26t04-45-49-416z-melotts-onnx-es-webgpu-warm-3240639b/summary.md) | Native; matched configuration |
| NeuTTS Mini 1 Q8_0 | E23 | 78.54 | [1028.23 s (n=1)](results/2026-12-23t19-10-01-770z-neutts-mini-1-cpu-warm-5da2cfd8/summary.md) | — | Native; independent attempts |
| NeuTTS Nano Spanish Q8_0 + NeuCodec INT8 | E23 | 565.04 | [848.00 s (n=1)](results/2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667/summary.md) | — | Native; independent attempts |
| Reverb-TTS INT4 (ruNNtime) | E23 | 383.62 | — | [223.91 s (n=5)](results/2026-12-18t02-01-16-913z-reverb-tts-int4-webgpu-warm-59c058fa/summary.md) | Native; independent attempts |

### Estonian (et) — et-article-v1

19156 characters / 87 spans · fixture SHA-256 `701a12483833f85cfdb23a4bbd7a7a498a4ea6017a839340a1de3ef8bc22093c`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [81.47 s (n=3)](results/2026-11-24t01-05-10-543z-supertonic-3-webgpu-warm-05d7e3b7/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1767.01 s (n=3)](results/2026-11-26t13-16-44-525z-supertonic-3-cpu-warm-c081eaa1/summary.md) | — | Native; independent attempts |

### Persian (fa) — fa-article-v1

18805 characters / 86 spans · fixture SHA-256 `17d9ce8d7038eb0be3f6b772e8dd47c0acc68bcad6bf64616b9c84bafa2c204a`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Tiny Ava Persian Parisa (FP32) | E16 | 30.13 | [415.96 s (n=3)](results/2026-11-25t01-41-43-438z-tiny-voca-fa-cpu-warm-5a8600fc/summary.md) | [406.85 s (n=3)](results/2026-11-25t02-09-37-256z-tiny-voca-fa-webgpu-warm-494d790f/summary.md) | Native; matched configuration |

### Finnish (fi) — fi-article-v1

20790 characters / 95 spans · fixture SHA-256 `bf8661127ed5e00abfa8fe6412460928e286e4ec2e00f017d8cd0b899fa81a38`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [83.76 s (n=3)](results/2026-11-24t01-20-37-643z-supertonic-3-webgpu-warm-27b92eee/summary.md) | Native; independent attempts |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [591.92 s (n=1)](results/2026-11-28t15-04-02-692z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-01299a4c/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [396.89 s (n=1)](results/2026-11-28t12-05-14-248z-lfm3-audio-2b-gguf-webgpu-warm-5591c669/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [556.84 s (n=1)](results/2026-11-29t02-05-22-568z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-d8624f57/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [419.95 s (n=1)](results/2026-11-29t02-24-31-261z-lfm3-omni-2b-gguf-webgpu-warm-e8d74770/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1828.07 s (n=3)](results/2026-11-26t15-57-08-878z-supertonic-3-cpu-warm-0bb2b470/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [205.56 s (n=1)](results/2026-12-01t13-01-31-410z-zonos3-mini-webgpu-warm-ef45ac4d/summary.md) | Native; independent attempts |
| Phonon 40M Finnish q8 | E18 | 74.55 | [324.34 s (n=1)](results/2026-12-10t21-57-32-889z-phonon-40m-fi-cpu-warm-507bdb04/summary.md) | — | Native; independent attempts |

### French (fr) — fr-article-v1

23757 characters / 108 spans · fixture SHA-256 `4383169bb50c860cac854434fde77b93b72bba73443a445d32764cc16688b196`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [81.24 s (n=3)](results/2026-11-23t23-35-01-075z-supertonic-3-webgpu-warm-4b9e8423/summary.md) | Native; independent attempts |
| Tiny Voca French FR_F1 (FP32) | E13 | 21.37 | [86.95 s (n=3)](results/2026-11-23t00-08-29-212z-tiny-voca-fr-cpu-warm-f9f7e9b0/summary.md) | [32.54 s (n=3)](results/2026-11-23t00-14-27-187z-tiny-voca-fr-webgpu-warm-19a53912/summary.md) | Native; independent attempts |
| Klein-TTS X1.5 Pro FP32 | E16 | 52.88 | [272.85 s (n=1)](results/2026-11-28t07-42-20-253z-klein-tts-x1.5-pro-cpu-warm-78d45f3f/summary.md) | [27.01 s (n=1)](results/2026-11-28t07-51-38-463z-klein-tts-x1.5-pro-webgpu-warm-3fb6077d/summary.md) | Native; matched configuration |
| Kokoro 82M FP32 | E16 | 325.53 | [2742.71 s (n=1)](results/2026-11-30t22-52-51-755z-kokoro-82m-cpu-warm-7386c157/summary.md) | [302.72 s (n=1)](results/2026-12-01t00-24-57-739z-kokoro-82m-webgpu-warm-118a1e99/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [497.54 s (n=1)](results/2026-11-28t15-24-05-840z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-250f1c94/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [376.93 s (n=1)](results/2026-11-28t15-41-09-457z-lfm3-audio-2b-gguf-webgpu-warm-1a414088/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [500.59 s (n=1)](results/2026-11-29t02-38-59-710z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-305bfc9c/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [393.84 s (n=1)](results/2026-11-29t02-56-17-333z-lfm3-omni-2b-gguf-webgpu-warm-35485dbf/summary.md) | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | E16 | 838.60 | [1546.05 s (n=1)](results/2026-11-30t10-16-31-230z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-9db15a8f/summary.md) | — | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | E16 | 1742.28 | — | [6696.23 s (n=1)](results/2026-11-30t11-08-49-990z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d041eeb4/summary.md) | Native; independent attempts |
| Sopro v2 Turbo | E16 | 509.82 | [668.43 s (n=1)](results/2026-11-29t11-39-33-276z-sopro-v2-turbo-cpu-warm-2be8a70f/summary.md) | [555.02 s (n=1)](results/2026-11-29t12-02-15-939z-sopro-v2-turbo-webgpu-warm-cea29069/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1612.81 s (n=3)](results/2026-11-25t18-37-57-097z-supertonic-3-cpu-warm-711f89d4/summary.md) | — | Native; independent attempts |
| Ymelka Tiny Voca French F1 (FP32) | E16 | 21.35 | [58.21 s (n=3)](results/2026-11-25t18-20-16-118z-tiny-voca-french-cpu-warm-9d7f6396/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [223.63 s (n=1)](results/2026-12-01t11-25-44-405z-zonos3-mini-webgpu-warm-67701b0f/summary.md) | Native; independent attempts |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | E17 | 905.67 | — | [1959.53 s (n=1)](results/2026-12-01t23-08-17-491z-fun-cosyvoice3-0.5b-2512-webgpu-warm-11637fa0/summary.md) | Native; independent attempts |
| SanoTTS french-nano (110,143 parameters) | E21 | 0.20 | [35.15 s (n=1)](results/2026-12-15t21-49-30-580z-sano-web-french-nano-cpu-warm-5018bfff/summary.md) | — | Native; independent attempts |
| SanoTTS french (1,565,324 parameters) | E22 | 3.13 | [373.43 s (n=1)](results/2026-12-16t00-25-01-026z-sano-web-french-cpu-warm-7b5098aa/summary.md) | — | Native; independent attempts |
| MeloTTS ONNX French (BERT disabled) | E23 | 170.61 | [552.33 s (n=1)](results/2026-12-26t04-50-13-455z-melotts-onnx-fr-cpu-warm-4177de81/summary.md) | [107.73 s (n=1)](results/2026-12-26t05-08-56-509z-melotts-onnx-fr-webgpu-warm-935309f2/summary.md) | Native; matched configuration |
| NeuTTS Mini 1 Q8_0 | E23 | 78.54 | [1060.27 s (n=1)](results/2026-12-23t18-02-31-681z-neutts-mini-1-cpu-warm-51030eae/summary.md) | — | Native; independent attempts |
| NeuTTS Nano French Q8_0 + NeuCodec INT8 | E23 | 565.04 | [1049.14 s (n=1)](results/2026-12-23t06-48-30-491z-neutts-nano-french-q8-cpu-warm-4f4de598/summary.md) | — | Native; independent attempts |
| Reverb-TTS INT4 (ruNNtime) | E23 | 383.62 | — | [240.89 s (n=5)](results/2026-12-18t01-36-27-455z-reverb-tts-int4-webgpu-warm-bf92b27c/summary.md) | Native; independent attempts |

### Gujarati (Latin) (gu-Latn) — gu-latn-article-v1

24553 characters / 112 spans · fixture SHA-256 `a44c7559473406b9060235133b2886b07ef7b2a4b09612d11f4087ad3d340e27`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Browser Voice Gujarati INT6 (Jahnavi) | E16 | 2.64 | [90.34 s (n=3)](results/2026-11-25t08-56-40-353z-browser-voice-gu-int6-cpu-warm-256432af/summary.md) | — | Native; independent attempts |

### Gujarati (gu) — gu-article-v1

19600 characters / 89 spans · fixture SHA-256 `9c211be0c5462306eac6e9434fbbd2370a00ec671875f0be20693275aa03c73b`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Browser Voice Gujarati INT6 (Jahnavi) | E16 | 2.64 | [89.51 s (n=3)](results/2026-11-24t15-39-38-328z-browser-voice-gu-int6-cpu-warm-740d1bed/summary.md) | — | Archived native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [198.61 s (n=1)](results/2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc/summary.md) | Native; independent attempts |

### Hebrew (he) — he-article-v1

15513 characters / 71 spans · fixture SHA-256 `1f2ac7f4c6f81f21cea8262a64f6893440d49f8b97824c77a59dc8a831b8d3d7`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Tiny Voca Hebrew AH (FP32) | E13 | 332.97 | [443.69 s (n=3)](results/2026-11-23t09-51-57-690z-tiny-voca-he-cpu-warm-0889617d/summary.md) | [440.14 s (n=3)](results/2026-11-23t10-21-45-420z-tiny-voca-he-webgpu-warm-a6ab48f0/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [568.29 s (n=1)](results/2026-11-28t15-54-01-951z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3440557c/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [373.41 s (n=1)](results/2026-11-28t16-13-23-579z-lfm3-audio-2b-gguf-webgpu-warm-7193b241/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [557.38 s (n=1)](results/2026-11-29t03-09-51-584z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4b8b740d/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [405.17 s (n=1)](results/2026-11-29t03-29-06-303z-lfm3-omni-2b-gguf-webgpu-warm-9924e995/summary.md) | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [183.48 s (n=1)](results/2026-12-01t14-16-32-290z-zonos3-mini-webgpu-warm-e90ad3e0/summary.md) | Native; independent attempts |
| Pitput (Hebrew, default style) | E20 | 22.84 | [192.68 s (n=1)](results/2026-12-08t00-01-16-895z-pitput-cpu-warm-37a7e4f0/summary.md) | — | Native; independent attempts |

### Hindi (Latin) (hi-Latn) — hi-latn-article-v1

23420 characters / 107 spans · fixture SHA-256 `acce9de48b72daf86d6fc4126497f55977c64dafa3e7a3d84809051df1298d9e`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Browser Voice Hindi INT6 (Ishwari) | E16 | 2.63 | [88.66 s (n=3)](results/2026-11-25t09-13-42-269z-browser-voice-hi-int6-cpu-warm-61c98a93/summary.md) | — | Native; independent attempts |
| Browser Voice Hindi INT7 (Ishwari) | E16 | 2.72 | [88.65 s (n=3)](results/2026-11-25t13-16-47-193z-browser-voice-hi-int7-cpu-warm-2d2ffbe1/summary.md) | — | Native; independent attempts |

### Hindi (hi) — hi-article-v1

19885 characters / 91 spans · fixture SHA-256 `c580f52a713c3bc5133a0c4e0ec7106623febbc4160944c2168a83964db08128`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [75.77 s (n=3)](results/2026-11-23t23-50-23-187z-supertonic-3-webgpu-warm-503c3b12/summary.md) | Native; independent attempts |
| Tiny Voca Hindi Rasa Q8_0 | E13 | 11.14 | [314.64 s (n=3)](results/2026-11-23t14-21-32-913z-tiny-voca-hindi-cpu-warm-2557ee89/summary.md) | — | Native; independent attempts |
| Browser Voice Hindi INT6 (Ishwari) | E16 | 2.63 | [90.74 s (n=3)](results/2026-11-24t22-32-39-750z-browser-voice-hi-int6-cpu-warm-adafb947/summary.md) | — | Archived native; independent attempts |
| Browser Voice Hindi INT7 (Ishwari) | E16 | 2.72 | [89.57 s (n=3)](results/2026-11-25t03-00-08-613z-browser-voice-hi-int7-cpu-warm-5161c073/summary.md) | — | Archived native; independent attempts |
| Kokoro 82M FP32 | E16 | 325.53 | [3172.47 s (n=1)](results/2026-12-01t00-35-21-118z-kokoro-82m-cpu-warm-aca09dc2/summary.md) | [373.01 s (n=1)](results/2026-12-01t02-21-56-402z-kokoro-82m-webgpu-warm-658fe511/summary.md) | Native; matched configuration |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1591.35 s (n=3)](results/2026-11-26t03-10-17-800z-supertonic-3-cpu-warm-881874f4/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [224.00 s (n=1)](results/2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369/summary.md) | Native; independent attempts |
| Phonon 40M Hindi q8 | E18 | 74.55 | [292.86 s (n=1)](results/2026-12-10t22-08-15-217z-phonon-40m-hi-cpu-warm-d522b95b/summary.md) | — | Native; independent attempts |
| Tiny Voca Indic 30M Q8_0 | E19 | 39.33 | [799.11 s (n=1)](results/2026-12-07t15-26-08-706z-tiny-voca-indic-30m-cpu-warm-65fbbe79/summary.md) | — | Native; independent attempts |
| SanoTTS hindi-nano (109,630 parameters) | E21 | 0.20 | [36.74 s (n=1)](results/2026-12-15t22-02-50-981z-sano-web-hindi-nano-cpu-warm-c1d527e1/summary.md) | — | Native; independent attempts |
| SanoTTS hindi (1,499,407 parameters) | E22 | 6.00 | [332.40 s (n=1)](results/2026-12-16t02-07-47-309z-sano-web-hindi-cpu-warm-75595797/summary.md) | — | Native; independent attempts |

### Croatian (hr) — hr-article-v1

20119 characters / 92 spans · fixture SHA-256 `b059b5fe785462a3b5eec2767bb79d13e26581f24c9ace666ed0e1ee18c1638e`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [82.57 s (n=3)](results/2026-11-24t01-28-34-019z-supertonic-3-webgpu-warm-cea89ac8/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1775.60 s (n=3)](results/2026-11-26t18-43-02-101z-supertonic-3-cpu-warm-5c07e859/summary.md) | — | Native; independent attempts |

### Hungarian (hu) — hu-article-v1

21046 characters / 96 spans · fixture SHA-256 `f5eda9fa18468e6dc526638e68dd8dbe6d171d414b8d6184e799c9e3fa3c2659`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [82.49 s (n=3)](results/2026-11-24t01-36-25-499z-supertonic-3-webgpu-warm-b3757251/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1742.47 s (n=3)](results/2026-11-26t21-25-26-096z-supertonic-3-cpu-warm-b7214b5f/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [198.19 s (n=1)](results/2026-12-01t13-17-48-217z-zonos3-mini-webgpu-warm-4d02170e/summary.md) | Native; independent attempts |

### Indonesian (id) — id-article-v1

22169 characters / 101 spans · fixture SHA-256 `6b60b1842edb093754c1c7182d8f991b57864b230f7024d8d6ac9bfcc967422b`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [79.41 s (n=3)](results/2026-11-24t01-44-14-085z-supertonic-3-webgpu-warm-4c086165/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1605.53 s (n=3)](results/2026-11-27t00-46-18-271z-supertonic-3-cpu-warm-8332b936/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [209.64 s (n=1)](results/2026-12-01t14-29-17-518z-zonos3-mini-webgpu-warm-21c057f0/summary.md) | Native; independent attempts |
| SanoTTS indonesian-nano (109,858 parameters) | E21 | 0.20 | [41.87 s (n=1)](results/2026-12-15t21-53-15-001z-sano-web-indonesian-nano-cpu-warm-9a4c0408/summary.md) | — | Native; independent attempts |
| SanoTTS indonesian (1,562,124 parameters) | E22 | 6.25 | [546.99 s (n=1)](results/2026-12-15t23-48-22-761z-sano-web-indonesian-cpu-warm-fe6e9017/summary.md) | — | Native; independent attempts |

### Italian (it) — it-article-v1

23584 characters / 107 spans · fixture SHA-256 `9deb44d6edb942644c0e018446040f24984e2c2a032a9665b3bb4d4bff17023a`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [89.76 s (n=3)](results/2026-11-23t23-57-33-640z-supertonic-3-webgpu-warm-7b38cdf9/summary.md) | Native; independent attempts |
| Tiny Voca Italian 6.77M (Lorenzo) | E13 | 27.98 | [160.32 s (n=3)](results/2026-11-22t08-31-21-521z-tiny-voca-it-cpu-warm-8ba15836/summary.md) | [135.55 s (n=3)](results/2026-11-22t08-42-15-104z-tiny-voca-it-webgpu-warm-344ea226/summary.md) | Native; matched configuration |
| Vocina Italian v1.0 INT8 | E15 | 8.54 | [68.10 s (n=3)](results/2026-11-22t09-55-34-149z-vocina-it-cpu-warm-f8480ae7/summary.md) | [62.18 s (n=3)](results/2026-11-22t10-00-16-545z-vocina-it-webgpu-warm-360c5624/summary.md) | Native; matched configuration |
| Klein-TTS X1.5 Pro FP32 | E16 | 52.88 | [285.63 s (n=1)](results/2026-11-28t07-52-43-749z-klein-tts-x1.5-pro-cpu-warm-a4a4c704/summary.md) | [27.79 s (n=1)](results/2026-11-28t08-02-26-332z-klein-tts-x1.5-pro-webgpu-warm-e751eab4/summary.md) | Native; matched configuration |
| Kokoro 82M FP32 | E16 | 325.53 | [2803.20 s (n=1)](results/2026-12-01t02-34-45-713z-kokoro-82m-cpu-warm-b23ce6a6/summary.md) | [319.53 s (n=1)](results/2026-12-01t04-08-55-264z-kokoro-82m-webgpu-warm-c9b9cc6d/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [541.33 s (n=1)](results/2026-11-28t16-26-22-012z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-46ab6916/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [404.47 s (n=1)](results/2026-11-28t16-44-56-894z-lfm3-audio-2b-gguf-webgpu-warm-03b5f3a7/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [642.75 s (n=1)](results/2026-11-29t03-43-11-396z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-0ad86077/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [447.93 s (n=1)](results/2026-11-29t04-05-08-243z-lfm3-omni-2b-gguf-webgpu-warm-bbbe3f22/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1891.86 s (n=3)](results/2026-11-24t12-50-55-910z-supertonic-3-cpu-warm-6fb947fe/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [222.69 s (n=1)](results/2026-12-01t11-48-52-576z-zonos3-mini-webgpu-warm-97ed6bc2/summary.md) | Native; independent attempts |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | E17 | 905.67 | — | [2091.21 s (n=1)](results/2026-12-02t00-15-01-302z-fun-cosyvoice3-0.5b-2512-webgpu-warm-0fd1631c/summary.md) | Native; independent attempts |
| Phonon 40M Italian q8 | E18 | 74.55 | [266.84 s (n=1)](results/2026-12-10t22-18-32-908z-phonon-40m-it-cpu-warm-d83b6e17/summary.md) | — | Native; independent attempts |
| Aria (Italian) | E20 | 7.10 | [231.62 s (n=1)](results/2026-12-07t23-35-31-294z-aria-it-cpu-warm-220a7759/summary.md) | — | Native; independent attempts |
| SanoTTS italian-nano (110,143 parameters) | E21 | 0.20 | [27.45 s (n=1)](results/2026-12-15t21-58-10-060z-sano-web-italian-nano-cpu-warm-4310a3a8/summary.md) | — | Native; independent attempts |
| SanoTTS italian (1,565,484 parameters) | E22 | 3.13 | [381.13 s (n=1)](results/2026-12-16t02-33-33-637z-sano-web-italian-cpu-warm-2263c4ef/summary.md) | — | Native; independent attempts |
| SanoTTS italian-tiny (511,691 parameters) | E22 | 1.02 | [175.37 s (n=1)](results/2026-12-15t22-42-34-224z-sano-web-italian-tiny-cpu-warm-eba097d4/summary.md) | — | Native; independent attempts |
| NeuTTS Mini 1 Q8_0 | E23 | 78.54 | [1074.59 s (n=1)](results/2026-12-23t20-20-57-417z-neutts-mini-1-cpu-warm-a042030a/summary.md) | — | Native; independent attempts |
| Reverb-TTS INT4 (ruNNtime) | E23 | 383.62 | — | [281.41 s (n=5)](results/2026-12-18t02-23-57-788z-reverb-tts-int4-webgpu-warm-cc1b8b65/summary.md) | Native; independent attempts |

### Japanese (ja) — ja-article-v1

8399 characters / 38 spans · fixture SHA-256 `288437490ed89136edf80153031e936e6a33aebba80760b2cfb7287fc98504b6`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [56.64 s (n=3)](results/2026-11-23t23-10-56-158z-supertonic-3-webgpu-warm-debf00ee/summary.md) | Native; independent attempts |
| Tiny Voca Japanese Tsukuyomi-chan P1 4.59M FP32 | E13 | 21.88 | [69.88 s (n=3)](results/2026-11-22t15-03-37-242z-tiny-voca-ja-tsukuyomi-chan-cpu-warm-054d2623/summary.md) | — | Native; independent attempts |
| Tiny Voca Japanese v3 F2 4.54M FP32 | E13 | 21.39 | [76.70 s (n=3)](results/2026-11-22t16-16-42-975z-tiny-voca-ja-v3-cpu-warm-c733bdcf/summary.md) | [27.99 s (n=3)](results/2026-11-22t16-22-11-279z-tiny-voca-ja-v3-webgpu-warm-f806d007/summary.md) | Native; matched configuration |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | E16 | 905.67 | — | [2268.18 s (n=1)](results/2026-12-01t17-42-27-798z-fun-cosyvoice3-0.5b-2512-webgpu-warm-e8827e95/summary.md) | Native; independent attempts |
| Kokoro 82M FP32 | E16 | 325.53 | [3438.26 s (n=1)](results/2026-12-01t04-19-52-922z-kokoro-82m-cpu-warm-c26aefb6/summary.md) | [385.93 s (n=1)](results/2026-12-01t06-15-23-904z-kokoro-82m-webgpu-warm-2002f583/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [431.62 s (n=1)](results/2026-11-28t16-58-58-539z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-f3589b95/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [264.80 s (n=1)](results/2026-11-28t17-13-47-337z-lfm3-audio-2b-gguf-webgpu-warm-9217333a/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [471.15 s (n=1)](results/2026-11-29t04-20-29-933z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-9ceda9e2/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [297.39 s (n=1)](results/2026-11-29t04-36-57-665z-lfm3-omni-2b-gguf-webgpu-warm-4f2bfa77/summary.md) | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | E16 | 838.60 | [1478.05 s (n=1)](results/2026-11-29t19-04-14-597z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-29320081/summary.md) | — | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | E16 | 1742.28 | — | [7001.17 s (n=1)](results/2026-11-29t19-54-20-150z-ming-3.0-tts-0.5b-gguf-webgpu-warm-eaa6f5de/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1350.90 s (n=3)](results/2026-11-24t23-39-18-504z-supertonic-3-cpu-warm-0dcebb02/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [201.88 s (n=1)](results/2026-12-01t13-53-37-463z-zonos3-mini-webgpu-warm-850f006a/summary.md) | Native; independent attempts |
| Phonon 40M Japanese q8 | E18 | 74.55 | [288.86 s (n=1)](results/2026-12-10t22-27-48-881z-phonon-40m-ja-cpu-warm-cdf6be71/summary.md) | — | Native; independent attempts |
| chibi-tts INT4 (yamato) | E23 | 9.87 | [25.40 s (n=1)](results/2026-12-26t00-36-41-837z-chibi-tts-int4-cpu-warm-98e15605/summary.md) | — | Native; independent attempts |
| Koyori-TTS Nano 2.0 (Koyori) | E23 | 1.64 | [12.37 s (n=1)](results/2026-12-26t00-36-10-870z-koyori-tts-nano-cpu-warm-b290b2ee/summary.md) | — | Native; independent attempts |
| MeloTTS ONNX Japanese (BERT disabled) | E23 | 177.37 | [637.78 s (n=1)](results/2026-12-26t03-30-23-402z-melotts-onnx-ja-cpu-warm-0059d096/summary.md) | [119.35 s (n=1)](results/2026-12-26t03-52-08-078z-melotts-onnx-ja-webgpu-warm-9b371507/summary.md) | Native; matched configuration |
| NeuTTS Mini 1 Q8_0 | E23 | 78.54 | [1020.02 s (n=1)](results/2026-12-23t21-54-59-123z-neutts-mini-1-cpu-warm-1bcb0acd/summary.md) | — | Native; independent attempts |

### Korean (ko) — ko-article-v1

10196 characters / 47 spans · fixture SHA-256 `05840f7eaccf97ddf51d594872319bfa5319b38b4b5bf150439a4ad6b8192528`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Korean TTS (KSS / Dizione F2) | E13 | 21.44 | [86.00 s (n=3)](results/2026-11-22t13-18-40-602z-korean-tts-cpu-warm-bd3a1d82/summary.md) | [66.06 s (n=3)](results/2026-11-22t13-24-42-985z-korean-tts-webgpu-warm-7ceb0e99/summary.md) | Native; matched configuration |
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [73.31 s (n=3)](results/2026-11-23t23-03-51-223z-supertonic-3-webgpu-warm-f115e856/summary.md) | Native; independent attempts |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | E16 | 905.67 | — | [2109.00 s (n=1)](results/2026-12-01t19-30-45-881z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d8edd7ac/summary.md) | Native; independent attempts |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [418.81 s (n=1)](results/2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [301.27 s (n=1)](results/2026-11-28t17-37-25-141z-lfm3-audio-2b-gguf-webgpu-warm-df997bd9/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [514.14 s (n=1)](results/2026-11-29t04-47-12-916z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3dfc7d34/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [339.40 s (n=1)](results/2026-11-29t05-05-07-409z-lfm3-omni-2b-gguf-webgpu-warm-0e69feb3/summary.md) | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | E16 | 838.60 | [958.19 s (n=1)](results/2026-11-29t23-50-37-250z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-361f3690/summary.md) | — | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | E16 | 1742.28 | — | [8754.74 s (n=1)](results/2026-11-30t00-23-22-179z-ming-3.0-tts-0.5b-gguf-webgpu-warm-51f919ce/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1431.89 s (n=3)](results/2026-11-24t19-56-31-253z-supertonic-3-cpu-warm-3b860d0b/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [176.22 s (n=1)](results/2026-12-01t14-00-59-930z-zonos3-mini-webgpu-warm-ac5c1c28/summary.md) | Native; independent attempts |
| Phonon 40M Korean q8 | E18 | 74.55 | [245.92 s (n=1)](results/2026-12-10t22-37-35-030z-phonon-40m-ko-cpu-warm-2ff836e6/summary.md) | — | Native; independent attempts |
| MeloTTS ONNX Korean (BERT disabled) | E23 | 170.61 | [667.89 s (n=1)](results/2026-12-26t03-56-24-649z-melotts-onnx-ko-cpu-warm-f4b4918b/summary.md) | [121.36 s (n=1)](results/2026-12-26t04-19-07-266z-melotts-onnx-ko-webgpu-warm-11491ba6/summary.md) | Native; matched configuration |
| NeuTTS Mini 1 Q8_0 | E23 | 78.54 | [859.86 s (n=1)](results/2026-12-23t20-57-07-194z-neutts-mini-1-cpu-warm-964c0ac1/summary.md) | — | Native; independent attempts |

### Ganda (lg) — lg-article-v1

25641 characters / 117 spans · fixture SHA-256 `484bdc44ec7a0bfabf0198a081897f993f690e8ff36d6667029e8f982e50bd9e`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Tiny Voca Luganda F2 | E16 | 21.39 | [102.81 s (n=3)](results/2026-11-24t12-22-06-303z-tiny-voca-lg-cpu-warm-a29a6b42/summary.md) | [34.46 s (n=3)](results/2026-11-24t12-29-11-634z-tiny-voca-lg-webgpu-warm-a0885b1a/summary.md) | Native; matched configuration |

### Lithuanian (lt) — lt-article-v1

19776 characters / 90 spans · fixture SHA-256 `a6e1a24d3fc85780c9ac32293ff7a38b48fc856bd6dae1beeb26e6d67036d8d9`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [85.35 s (n=3)](results/2026-11-24t01-59-41-700z-supertonic-3-webgpu-warm-2346e7b0/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1847.96 s (n=3)](results/2026-11-27t03-13-19-610z-supertonic-3-cpu-warm-3d9c0257/summary.md) | — | Native; independent attempts |

### Latvian (lv) — lv-article-v1

20096 characters / 92 spans · fixture SHA-256 `9d03266dc99a50c97d98c0a15ebf58e6037bf0840101c77c1010c469f3405413`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [83.17 s (n=3)](results/2026-11-24t02-07-48-297z-supertonic-3-webgpu-warm-47fbc3f5/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1807.27 s (n=3)](results/2026-11-27t08-11-01-674z-supertonic-3-cpu-warm-e33f3873/summary.md) | — | Native; independent attempts |

### Malayalam (Latin) (ml-Latn) — ml-latn-article-v1

25594 characters / 116 spans · fixture SHA-256 `16638b2f59789d7ce6b4cc0fe7692a6d56d413170eb8272d7002f58281366764`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Browser Voice Malayalam INT6 (Jahnavi) | E16 | 2.62 | [90.87 s (n=3)](results/2026-11-25t17-44-39-430z-browser-voice-ml-int6-cpu-warm-2dbfba92/summary.md) | — | Native; independent attempts |

### Malayalam (ml) — ml-article-v1

23011 characters / 105 spans · fixture SHA-256 `ef98dc2e0c65d273b4b0514501c0b8e45022ad0e5d766beedfd60b03fa5c46fd`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Tui Voice Mini Malayalam F2 (FP32) | E13 | 21.39 | [89.10 s (n=3)](results/2026-11-23t15-38-32-106z-tui-voice-mini-ml-cpu-warm-02e159f8/summary.md) | [22.34 s (n=3)](results/2026-11-23t15-44-39-263z-tui-voice-mini-ml-webgpu-warm-28be0755/summary.md) | Native; matched configuration |
| Browser Voice Malayalam INT6 (Jahnavi) | E16 | 2.62 | [90.82 s (n=3)](results/2026-11-25t05-59-02-774z-browser-voice-ml-int6-cpu-warm-8cb3ef76/summary.md) | — | Archived native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [245.00 s (n=1)](results/2026-12-01t15-07-42-857z-zonos3-mini-webgpu-warm-605e49e2/summary.md) | Native; independent attempts |

### Norwegian Bokmål (nb) — nb-article-v1

20596 characters / 94 spans · fixture SHA-256 `013908e4a65d35dcab1a94391a5eef52f839af53ab94aa1e551130794417aa9a`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Phonon 40M Norwegian q8 | E18 | 74.55 | [247.29 s (n=1)](results/2026-12-10t22-45-58-649z-phonon-40m-no-cpu-warm-d52439ff/summary.md) | — | Native; independent attempts |

### Nepali (ne) — ne-article-v1

18492 characters / 84 spans · fixture SHA-256 `a3bc198d82369fbe2b7ae7b465f27a39e2e546d0a1ec1c2b38ded36de584fd8b`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| SanoTTS nepali-nano (110,143 parameters) | E21 | 0.20 | [30.88 s (n=1)](results/2026-12-15t22-01-42-570z-sano-web-nepali-nano-cpu-warm-e4752351/summary.md) | — | Native; independent attempts |
| SanoTTS nepali (1,474,771 parameters) | E22 | 5.90 | [278.91 s (n=1)](results/2026-12-16t01-44-19-279z-sano-web-nepali-cpu-warm-3bf34a8d/summary.md) | — | Native; independent attempts |

### Dutch (nl) — nl-article-v1

22195 characters / 101 spans · fixture SHA-256 `afbadecd4e0b7db057056fb8f6bb220f51a281a7cd956b9ead633590ea4389d8`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [77.28 s (n=3)](results/2026-11-24t02-15-41-746z-supertonic-3-webgpu-warm-8af6b4d5/summary.md) | Native; independent attempts |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [638.18 s (n=1)](results/2026-11-28t17-47-42-540z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-9e3846bb/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [435.33 s (n=1)](results/2026-11-28t18-30-39-918z-lfm3-audio-2b-gguf-webgpu-warm-719e682c/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [674.67 s (n=1)](results/2026-11-29t05-16-55-977z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-66a62a7a/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [454.02 s (n=1)](results/2026-11-29t05-40-00-632z-lfm3-omni-2b-gguf-webgpu-warm-65cc2056/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1549.17 s (n=3)](results/2026-11-27t10-56-35-815z-supertonic-3-cpu-warm-ed39e2a8/summary.md) | — | Native; independent attempts |
| Tiny Voca Dutch Alex (calibrated FP32) | E16 | 22.47 | [error](results/2026-11-25t12-44-24-932z-tiny-voca-nl-cpu-warm-a1d34dd7/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [193.61 s (n=1)](results/2026-12-01t12-04-38-311z-zonos3-mini-webgpu-warm-2361edc6/summary.md) | Native; independent attempts |
| Phonon 40M Dutch q8 | E18 | 74.55 | [308.41 s (n=1)](results/2026-12-10t21-47-31-664z-phonon-40m-nl-cpu-warm-b9350f22/summary.md) | — | Native; independent attempts |

### Polish (pl) — pl-article-v1

21375 characters / 98 spans · fixture SHA-256 `09e2f4876dca3feaf6c40ff9631dcdad383bf359d8d1a004c28510003668631d`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Słyszę Głosy V1 (Polish F) | E13 | 21.37 | [62.92 s (n=3)](results/2026-11-22t17-31-57-568z-slyszeglosy-v1-cpu-warm-06032682/summary.md) | [46.05 s (n=3)](results/2026-11-22t17-36-20-153z-slyszeglosy-v1-webgpu-warm-3baa8b76/summary.md) | Native; matched configuration |
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [83.88 s (n=3)](results/2026-11-24t00-05-58-599z-supertonic-3-webgpu-warm-7a8024e3/summary.md) | Native; independent attempts |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [605.35 s (n=1)](results/2026-11-28t18-45-37-341z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-de662814/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [424.05 s (n=1)](results/2026-11-28t19-22-23-696z-lfm3-audio-2b-gguf-webgpu-warm-79cfc00a/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [640.84 s (n=1)](results/2026-11-29t05-55-41-641z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-f7cea098/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [454.88 s (n=1)](results/2026-11-29t06-18-00-957z-lfm3-omni-2b-gguf-webgpu-warm-03877523/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1779.68 s (n=3)](results/2026-11-25t03-17-26-772z-supertonic-3-cpu-warm-1e8e4144/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [207.82 s (n=1)](results/2026-12-01t12-11-34-461z-zonos3-mini-webgpu-warm-49a5be30/summary.md) | Native; independent attempts |
| Phonon 40M Polish q8 | E18 | 74.55 | [302.20 s (n=1)](results/2026-12-10t22-54-23-287z-phonon-40m-pl-cpu-warm-51f32fce/summary.md) | — | Native; independent attempts |
| SanoTTS polish (1,565,324 parameters) | E22 | 3.13 | [487.21 s (n=1)](results/2026-12-15t23-04-58-554z-sano-web-polish-cpu-warm-f5e63814/summary.md) | — | Native; independent attempts |
| Reverb-TTS INT4 (ruNNtime) | E23 | 383.62 | — | [236.50 s (n=5)](results/2026-12-18t02-52-25-546z-reverb-tts-int4-webgpu-warm-13e1e390/summary.md) | Native; independent attempts |

### Brazilian Portuguese (pt-BR) — pt-br-article-v1

22164 characters / 101 spans · fixture SHA-256 `718c92e50ffeb66db7fa088018ff7860c3824348a6db5917be40d6d2cd6eb686`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [84.31 s (n=3)](results/2026-11-23t22-53-02-370z-supertonic-3-webgpu-warm-356f1e9d/summary.md) | Native; independent attempts |
| Tiny Broca Brazilian Portuguese F1 (FP32) | E13 | 21.37 | [79.37 s (n=3)](results/2026-11-23t04-09-39-454z-tiny-broca-cpu-warm-738f8a1a/summary.md) | [57.11 s (n=3)](results/2026-11-23t04-15-08-824z-tiny-broca-webgpu-warm-7c717bac/summary.md) | Native; matched configuration |
| Tiny Voca Brazilian Portuguese F_s4 (FP32) | E13 | 21.37 | [93.30 s (n=3)](results/2026-11-23t02-09-13-281z-tiny-voca-ptbr-cpu-warm-9ed2786e/summary.md) | [31.90 s (n=3)](results/2026-11-23t02-15-37-064z-tiny-voca-ptbr-webgpu-warm-31911807/summary.md) | Native; matched configuration |
| Tiny Voca Brazilian Portuguese F (Haple Kokoro, FP32) | E13 | 21.37 | [72.78 s (n=3)](results/2026-11-23t03-19-07-622z-tiny-voca-ptbr-kokoro-cpu-warm-f23b292d/summary.md) | [20.93 s (n=3)](results/2026-11-23t03-24-08-743z-tiny-voca-ptbr-kokoro-webgpu-warm-197906d5/summary.md) | Native; matched configuration |
| Kokoro 82M FP32 | E16 | 325.53 | [2655.42 s (n=1)](results/2026-12-01t06-29-13-862z-kokoro-82m-cpu-warm-03dbedb8/summary.md) | [349.58 s (n=1)](results/2026-12-01t07-58-26-031z-kokoro-82m-webgpu-warm-b1e1ae26/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [624.25 s (n=1)](results/2026-11-28t19-36-47-058z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-6c589a2b/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [416.31 s (n=1)](results/2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [679.48 s (n=1)](results/2026-11-29t06-33-37-828z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-a6e5c627/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [450.23 s (n=1)](results/2026-11-29t06-56-51-923z-lfm3-omni-2b-gguf-webgpu-warm-45d80892/summary.md) | Native; independent attempts |
| Sopro v2 Turbo | E16 | 509.82 | [754.20 s (n=1)](results/2026-11-29t10-53-12-515z-sopro-v2-turbo-cpu-warm-f51b1afa/summary.md) | [615.04 s (n=1)](results/2026-11-29t11-18-28-218z-sopro-v2-turbo-webgpu-warm-77a8b331/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1748.32 s (n=3)](results/2026-11-25t21-11-49-343z-supertonic-3-cpu-warm-d3adb34e/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [218.56 s (n=1)](results/2026-12-01t11-56-48-112z-zonos3-mini-webgpu-warm-1b09c89a/summary.md) | Native; independent attempts |
| SanoTTS portuguese (1,565,324 parameters) | E22 | 3.13 | [462.66 s (n=1)](results/2026-12-16t00-54-24-078z-sano-web-portuguese-cpu-warm-ef88ed66/summary.md) | — | Native; independent attempts |
| SanoTTS portuguese-tiny (511,611 parameters) | E22 | 1.02 | [153.88 s (n=1)](results/2026-12-15t22-09-29-127z-sano-web-portuguese-tiny-cpu-warm-cd27e84c/summary.md) | — | Native; independent attempts |
| NeuTTS Mini 1 Q8_0 | E23 | 78.54 | [1077.27 s (n=1)](results/2026-12-23t19-44-38-747z-neutts-mini-1-cpu-warm-140f1a64/summary.md) | — | Native; independent attempts |
| Reverb-TTS INT4 (ruNNtime) | E23 | 383.62 | — | [241.44 s (n=5)](results/2026-12-18t03-16-21-813z-reverb-tts-int4-webgpu-warm-9f42abc1/summary.md) | Native; independent attempts |

### European Portuguese (pt-PT) — pt-pt-article-v1

23265 characters / 106 spans · fixture SHA-256 `08e524e4a56f05d9a8b6f043bc91accfd6dfc94156601213f4c9ae53585573c7`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Tiny Voca European Portuguese F3 (FP32) | E16 | 21.37 | [66.15 s (n=3)](results/2026-11-24t11-58-36-394z-tiny-voca-ptpt-cpu-warm-a650579f/summary.md) | [25.97 s (n=3)](results/2026-11-24t12-03-09-762z-tiny-voca-ptpt-webgpu-warm-0db4328b/summary.md) | Native; matched configuration |

### Romanian (ro) — ro-article-v1

21543 characters / 98 spans · fixture SHA-256 `96711b4f007a5888114869642febe944945ef3ec5b7c9360d5b283837f58b3e5`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [83.72 s (n=3)](results/2026-11-24t02-23-02-425z-supertonic-3-webgpu-warm-41b3a0bf/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1735.26 s (n=3)](results/2026-11-27t13-30-38-119z-supertonic-3-cpu-warm-e60d6acb/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [214.54 s (n=1)](results/2026-12-01t13-24-51-689z-zonos3-mini-webgpu-warm-af2acd0c/summary.md) | Native; independent attempts |
| SanoTTS romanian (1,565,164 parameters) | E22 | 3.13 | [490.13 s (n=1)](results/2026-12-15t22-48-19-975z-sano-web-romanian-cpu-warm-ece94f79/summary.md) | — | Native; independent attempts |
| SanoTTS romanian-tiny (511,531 parameters) | E22 | 1.02 | [155.09 s (n=1)](results/2026-12-15t22-14-51-926z-sano-web-romanian-tiny-cpu-warm-8ca5de24/summary.md) | — | Native; independent attempts |

### Russian (ru) — ru-article-v1

20732 characters / 95 spans · fixture SHA-256 `14bd6d91b7738d8f3e275885d235540a362f5bf956294e3dfb779e0f3e5abf2f`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [77.83 s (n=3)](results/2026-11-24t00-13-51-506z-supertonic-3-webgpu-warm-51d9742f/summary.md) | Native; independent attempts |
| Tiny Voca Russian M | E13 | 21.37 | [68.00 s (n=3)](results/2026-11-22t18-32-32-311z-tiny-voca-ru-cpu-warm-ec443147/summary.md) | [53.87 s (n=3)](results/2026-11-22t18-37-17-189z-tiny-voca-ru-webgpu-warm-bc7a5c22/summary.md) | Native; matched configuration |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1576.29 s (n=3)](results/2026-11-25t06-34-47-366z-supertonic-3-cpu-warm-fbcbeac0/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [222.59 s (n=1)](results/2026-12-01t12-18-58-253z-zonos3-mini-webgpu-warm-1fbeb04c/summary.md) | Native; independent attempts |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | E17 | 905.67 | — | [2032.75 s (n=1)](results/2026-12-02t01-24-55-358z-fun-cosyvoice3-0.5b-2512-webgpu-warm-5935d36b/summary.md) | Native; independent attempts |
| Tiny Vanya v0.4.14 (M1) | E20 | 43.79 | [228.29 s (n=1)](results/2026-12-07t23-46-45-617z-tiny-vanya-cpu-warm-579eff17/summary.md) | — | Native; independent attempts |
| SanoTTS russian-nano (109,288 parameters) | E21 | 0.20 | [34.14 s (n=1)](results/2026-12-15t21-54-46-876z-sano-web-russian-nano-cpu-warm-54bc1b44/summary.md) | — | Native; independent attempts |
| SanoTTS russian-tiny (512,331 parameters) | E21 | 1.03 | [154.01 s (n=1)](results/2026-12-15t22-04-11-927z-sano-web-russian-tiny-cpu-warm-5da120ac/summary.md) | — | Native; independent attempts |
| SanoTTS russian (1,566,764 parameters) | E22 | 3.13 | [427.94 s (n=1)](results/2026-12-16t02-19-02-736z-sano-web-russian-cpu-warm-9543c2a2/summary.md) | — | Native; independent attempts |

### Sanskrit (sa) — sa-article-v1

19801 characters / 90 spans · fixture SHA-256 `7f1e80ac2b25b36b36fd8af34a863f182cba6572739b00d4f5094cd381ca014c`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Alpa (Sanskrit) | E13 | 22.55 | [148.56 s (n=3)](results/2026-11-23t18-19-03-145z-alpa-sanskrit-cpu-warm-3efb94fb/summary.md) | [34.19 s (n=3)](results/2026-11-23t18-29-11-752z-alpa-sanskrit-webgpu-warm-2a7a248f/summary.md) | Native; matched configuration |

### Sinhala (si) — si-article-v1

19752 characters / 90 spans · fixture SHA-256 `6bf7b054ee96b965287c7b4473f7e66cac06436fac16a0ad9aaea6d31ef00f15`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Tiny Voca Sinhala M1 / F1 | E16 | 21.38 | [98.30 s (n=3)](results/2026-11-24t16-27-10-198z-tiny-voca-sinhala-cpu-warm-5c7f1fe0/summary.md) | — | Native; independent attempts |

### Slovak (sk) — sk-article-v1

19232 characters / 88 spans · fixture SHA-256 `e7b89e5bdbf48b728978a4520dd7454a15a000bccf97315f46fd3f75dc441752`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [80.15 s (n=3)](results/2026-11-24t02-38-27-998z-supertonic-3-webgpu-warm-f2da48d6/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1715.04 s (n=3)](results/2026-11-27t16-09-36-677z-supertonic-3-cpu-warm-90b2d7b2/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [195.05 s (n=1)](results/2026-12-01t13-32-29-159z-zonos3-mini-webgpu-warm-9c94c161/summary.md) | Native; independent attempts |

### Slovenian (sl) — sl-article-v1

20301 characters / 93 spans · fixture SHA-256 `74382fd8e6398023b83d366830dab36a540e798e0bc94f56d1c0b65f79b107a2`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [82.51 s (n=3)](results/2026-11-24t02-46-07-255z-supertonic-3-webgpu-warm-3e136f5c/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1778.81 s (n=3)](results/2026-11-27t18-47-22-709z-supertonic-3-cpu-warm-8936f7a4/summary.md) | — | Native; independent attempts |

### Swedish (sv) — sv-article-v1

20264 characters / 92 spans · fixture SHA-256 `0f86fe45afaf5e7f7130c8480b402a85a8d97b2beaa85d24b5ccc920265d5179`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [78.79 s (n=3)](results/2026-11-24t02-53-58-371z-supertonic-3-webgpu-warm-a8445715/summary.md) | Native; independent attempts |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [547.23 s (n=1)](results/2026-11-28t20-49-36-777z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3fe5db25/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [398.83 s (n=1)](results/2026-11-28t21-08-20-368z-lfm3-audio-2b-gguf-webgpu-warm-4a6c79a6/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [628.33 s (n=1)](results/2026-11-29t07-47-43-759z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3fc0400c/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [423.16 s (n=1)](results/2026-11-29t08-09-10-314z-lfm3-omni-2b-gguf-webgpu-warm-692f7ce7/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1610.67 s (n=3)](results/2026-11-27t21-28-50-220z-supertonic-3-cpu-warm-0d365c60/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [184.30 s (n=1)](results/2026-12-01t12-26-51-969z-zonos3-mini-webgpu-warm-d6e64539/summary.md) | Native; independent attempts |
| Phonon 40M Swedish q8 | E18 | 74.55 | [260.91 s (n=1)](results/2026-12-10t23-04-38-750z-phonon-40m-sv-cpu-warm-9958526a/summary.md) | — | Native; independent attempts |

### Swahili (sw) — sw-article-v1

23917 characters / 109 spans · fixture SHA-256 `7ad4f4839ffb808429c538e40b08e0e6c87655a150a1ceb0d52106cce9ecd4b1`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Tiny Voca Kiswahili | E13 | 21.39 | [123.29 s (n=3)](results/2026-11-23t17-14-17-810z-tiny-voca-swahili-cpu-warm-5f0f319c/summary.md) | [38.03 s (n=3)](results/2026-11-23t17-22-45-151z-tiny-voca-swahili-webgpu-warm-322bcfcb/summary.md) | Native; matched configuration |

### Telugu (Latin) (te-Latn) — te-latn-article-v1

24747 characters / 113 spans · fixture SHA-256 `bb308136b764b649d53d38948bdb707e39b7e952531a80ed73a8a53c5d336eea`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Browser Voice Telugu preview INT8 (Sreekar) | E16 | 2.77 | [87.05 s (n=3)](results/2026-11-25t18-02-15-937z-browser-voice-te-preview-int8-cpu-warm-8daf84bd/summary.md) | — | Native; independent attempts |

### Telugu (te) — te-article-v1

20486 characters / 93 spans · fixture SHA-256 `3dbf5136b343b34f1548c4acb06e209ecdfc755237912932a58d331c5dcc0fdc`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Browser Voice Telugu preview INT8 (Sreekar) | E16 | 2.77 | [88.37 s (n=3)](results/2026-11-24t19-38-00-411z-browser-voice-te-preview-int8-cpu-warm-f5174d41/summary.md) | — | Archived native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [228.46 s (n=1)](results/2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8/summary.md) | Native; independent attempts |

### Turkish (tr) — tr-article-v1

20679 characters / 94 spans · fixture SHA-256 `95e1958fe7385da7aa79d54c30230518e8be360848f2c824ce7639414ce8f3d3`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [75.99 s (n=3)](results/2026-11-24t00-21-12-578z-supertonic-3-webgpu-warm-e72e1f5e/summary.md) | Native; independent attempts |
| Zerre TTS ~4.5M INT8 (Turkish, SES-A) | E13 | 8.55 | [75.49 s (n=3)](results/2026-11-22t11-01-58-328z-zerre-tts-cpu-warm-215ee888/summary.md) | [100.60 s (n=3)](results/2026-11-22t11-07-11-650z-zerre-tts-webgpu-warm-a2baf431/summary.md) | Native; matched configuration |
| Clarvia TTS Tiny 4.54M FP32 (Turkish, female_1) | E15 | 21.38 | [61.77 s (n=3)](results/2026-11-22t11-59-32-801z-clarvia-tts-tiny-cpu-warm-9d9cd530/summary.md) | [45.25 s (n=3)](results/2026-11-22t12-03-52-132z-clarvia-tts-tiny-webgpu-warm-cf22e07f/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [554.69 s (n=1)](results/2026-11-28t21-22-02-497z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-fa132616/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [395.74 s (n=1)](results/2026-11-28t21-41-24-826z-lfm3-audio-2b-gguf-webgpu-warm-c46cd259/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [546.79 s (n=1)](results/2026-11-29t08-23-41-962z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-ce76476f/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [413.49 s (n=1)](results/2026-11-29t08-42-33-981z-lfm3-omni-2b-gguf-webgpu-warm-06012f57/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [1555.67 s (n=3)](results/2026-11-24t16-53-36-044z-supertonic-3-cpu-warm-b7636d51/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [190.56 s (n=1)](results/2026-12-01t12-33-28-111z-zonos3-mini-webgpu-warm-0316d76c/summary.md) | Native; independent attempts |
| SanoTTS turkish (1,562,284 parameters) | E22 | 3.13 | [412.32 s (n=1)](results/2026-12-16t01-53-48-309z-sano-web-turkish-cpu-warm-cbb633b8/summary.md) | — | Native; independent attempts |
| SanoTTS turkish-tiny (510,091 parameters) | E22 | 1.02 | [156.87 s (n=1)](results/2026-12-15t22-24-55-975z-sano-web-turkish-tiny-cpu-warm-40444408/summary.md) | — | Native; independent attempts |

### Ukrainian (uk) — uk-article-v1

19980 characters / 92 spans · fixture SHA-256 `542130c28a312d8e29d4ab7615280bcb661d8c1d8f74e8f2d9c298e4eaceff40`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Serhiy 0.58M (Ukrainian) | E11 | 2.34 | [8.92 s (n=5)](results/2026-11-20t23-21-10-743z-ua-serhiy-0p58m-cpu-warm-c5806285/summary.md) | [9.36 s (n=5)](results/2026-11-20t23-22-31-529z-ua-serhiy-0p58m-webgpu-warm-f8a4d093/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E13 | 398.08 | [1515.35 s (n=3)](results/2026-11-24t09-41-28-236z-supertonic-3-cpu-warm-6baf9686/summary.md) | [72.77 s (n=3)](results/2026-11-24t00-28-23-475z-supertonic-3-webgpu-warm-461123cd/summary.md) | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [229.97 s (n=1)](results/2026-12-01t12-40-15-798z-zonos3-mini-webgpu-warm-a1bf790a/summary.md) | Native; independent attempts |

### Urdu (Latin) (ur-Latn) — ur-latn-article-v1

22486 characters / 103 spans · fixture SHA-256 `1efd405d195af01f6f72acbafb54cfdf25495382f5cc4fece31352d2fffd4c0b`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Tiny Urdu M2 (FP32) | E13 | 21.42 | [73.24 s (n=3)](results/2026-11-23t16-25-32-930z-tiny-urdu-cpu-warm-0f649d25/summary.md) | [31.21 s (n=3)](results/2026-11-23t16-30-36-555z-tiny-urdu-webgpu-warm-eab2a71b/summary.md) | Native; independent attempts |

### Uzbek (uz) — uz-article-v1

23088 characters / 105 spans · fixture SHA-256 `ccf5419bdd654df31cd4df1ff79707cd1e32ffc7fcf26817d8b58d6a204a0254`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Tiny Voca Uzbek Navoiy M2 | E16 | 21.36 | [74.73 s (n=3)](results/2026-11-24t19-19-49-945z-tiny-voca-uz-navoiy-cpu-warm-6bc5b74b/summary.md) | [20.70 s (n=3)](results/2026-11-24t19-25-00-128z-tiny-voca-uz-navoiy-webgpu-warm-9d35be1e/summary.md) | Native; matched configuration |

### Vietnamese (vi) — vi-article-v1

19900 characters / 91 spans · fixture SHA-256 `0d0158555d5465e96ebe0ebdc9b1b01dfb1b80042fedee177971bb8a83842cd9`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Supertonic 3 FP32 (M3) | E13 | 398.08 | — | [94.73 s (n=3)](results/2026-11-24t03-01-28-790z-supertonic-3-webgpu-warm-2098f995/summary.md) | Native; independent attempts |
| Supertonic 3 FP32 (M3) | E16 | 398.08 | [2117.48 s (n=3)](results/2026-11-27t23-57-10-227z-supertonic-3-cpu-warm-b5d7ece0/summary.md) | — | Native; independent attempts |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [170.16 s (n=1)](results/2026-12-01t14-23-09-408z-zonos3-mini-webgpu-warm-863929dc/summary.md) | Native; independent attempts |
| TinyVoca-Vi v0.2.2 (Quỳnh Anh) | E20 | 14.33 | [41.55 s (n=1)](results/2026-12-07t23-43-27-638z-tiny-voca-vi-cpu-warm-05dd7828/summary.md) | — | Native; independent attempts |
| SanoTTS vietnamese-nano (110,143 parameters) | E21 | 0.20 | [28.62 s (n=1)](results/2026-12-15t21-48-25-354z-sano-web-vietnamese-nano-cpu-warm-2a758b02/summary.md) | — | Native; independent attempts |
| SanoTTS vietnamese (1,565,484 parameters) | E22 | 6.26 | [314.10 s (n=1)](results/2026-12-16t01-33-41-690z-sano-web-vietnamese-cpu-warm-0b8b7238/summary.md) | — | Native; independent attempts |

### Simplified Chinese (zh-Hans) — zh-hans-article-v1

6570 characters / 30 spans · fixture SHA-256 `e3d2cc5e084b4eaca45a17e5856f3eb6b8225a60c31a19395512cb51b3db0336`. Compare timing only within this exact fixture and compatible source/settings/environment. Translations are separate workloads.

| Model | Environment | Model weights (MB) | CPU warm median | WebGPU warm median | Evidence scope |
|---|---|---:|---:|---:|---|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | E16 | 905.67 | — | [2079.60 s (n=1)](results/2026-12-01t16-27-40-482z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d9e83abd/summary.md) | Native; independent attempts |
| Kokoro 82M FP32 | E16 | 325.53 | [3488.37 s (n=1)](results/2026-12-01t08-10-18-659z-kokoro-82m-cpu-warm-ee6ba505/summary.md) | [421.58 s (n=1)](results/2026-12-01t10-08-58-583z-kokoro-82m-webgpu-warm-09b6fa1a/summary.md) | Native; matched configuration |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | E16 | 2276.67 | [454.06 s (n=1)](results/2026-11-28t21-55-02-429z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-bc28e697/summary.md) | — | Native; independent attempts |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | E16 | 1403.44 | — | [241.03 s (n=1)](results/2026-11-28t22-10-31-884z-lfm3-audio-2b-gguf-webgpu-warm-69b7f37a/summary.md) | Native; independent attempts |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | E16 | 2494.57 | [678.38 s (n=1)](results/2026-11-29t09-35-09-027z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1a96fc66/summary.md) | — | Native; independent attempts |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | E16 | 1606.47 | — | [515.35 s (n=1)](results/2026-11-29t09-58-46-886z-lfm3-omni-2b-gguf-webgpu-warm-99a5a6de/summary.md) | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | E16 | 838.60 | [973.82 s (n=1)](results/2026-11-29t14-45-53-885z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-df33cbd7/summary.md) | — | Native; independent attempts |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | E16 | 1742.28 | — | [5771.04 s (n=1)](results/2026-11-29t15-19-17-730z-ming-3.0-tts-0.5b-gguf-webgpu-warm-78b06889/summary.md) | Native; independent attempts |
| Blue-Buff Tiny Voca Mandarin F | E16 | 21.41 | [83.02 s (n=3)](results/2026-11-24t23-11-45-368z-tiny-voca-zh-blue-buff-cpu-warm-705edf6a/summary.md) | [13.07 s (n=3)](results/2026-11-24t23-17-36-306z-tiny-voca-zh-blue-buff-webgpu-warm-a816facc/summary.md) | Native; matched configuration |
| ZONOS3-Mini (Imogen) | E16 | Unknown | — | [163.69 s (n=1)](results/2026-12-01t13-47-39-416z-zonos3-mini-webgpu-warm-5ee980d7/summary.md) | Native; independent attempts |
| Tiny Voca Mandarin (Xiaoliukuailiu ZH_F1) | E20 | 21.51 | [47.45 s (n=1)](results/2026-12-07t23-44-58-544z-tiny-voca-zh-xiaoliukuailiu-cpu-warm-f7f707ec/summary.md) | — | Native; independent attempts |
| SanoTTS chinese-xiaoya (1,554,284 parameters) | E22 | 3.11 | [497.72 s (n=1)](results/2026-12-16t00-37-25-640z-sano-web-chinese-xiaoya-cpu-warm-e0645d25/summary.md) | — | Native; independent attempts |
| Chatterbox Multilingual V3 Q4 (greedy) | E23 | Unknown | [15342.04 s (n=1)](results/2026-12-29t07-45-47-615z-chatterbox-v3-q4-cpu-warm-bb694b27/summary.md) | [7166.80 s (n=1)](results/2026-12-29t02-54-59-987z-chatterbox-v3-q4-webgpu-warm-72a92dc7/summary.md) | Native; independent attempts |
| ChatTTS INT8 (LiveBabel) | E23 | 491.81 | [960.46 s (n=1)](results/2026-12-26t06-31-26-190z-chattts-int8-cpu-warm-87d85880/summary.md) | [7117.86 s (n=1)](results/2026-12-26t21-45-49-529z-chattts-int8-webgpu-warm-dbfb3629/summary.md) | Native; matched configuration |
| F5-TTS ONNX (CreativeHub008) | E23 | 1453.08 | [47911.19 s (n=1)](results/2026-12-29t18-07-27-824z-f5-tts-onnx-cpu-warm-1dfd9de7/summary.md) | [8599.07 s (n=1)](results/2026-12-27t20-28-56-106z-f5-tts-onnx-webgpu-warm-7a5c8a79/summary.md) | Native; independent attempts |
| MeloTTS ONNX Mandarin (BERT disabled) | E23 | 170.52 | [470.52 s (n=1)](results/2026-12-26t03-11-10-396z-melotts-onnx-zh-cpu-warm-71bb5cdd/summary.md) | [85.22 s (n=1)](results/2026-12-26t03-27-17-652z-melotts-onnx-zh-webgpu-warm-c3a3e685/summary.md) | Native; matched configuration |
| NeuTTS Mini 1 Q8_0 | E23 | 78.54 | [843.22 s (n=1)](results/2026-12-23t21-26-15-533z-neutts-mini-1-cpu-warm-44302a68/summary.md) | — | Native; independent attempts |

Each native warm score shows the number of timed articles (n) using the fixture size shown in its section after the excluded warm-up. For n=1 the reported time is a single observation. A reviewed partial selection also shows the original planned count. Open the receipts for timing boundaries, observed ranges, voice, precision and power conditions.

**Reviewed CosyVoice3 CPU selection:** the displayed median uses two completed scored articles from five originally planned. The operator stopped during trial 3; the native receipt remains error (page.evaluate: Target page, context or browser has been closed). [Review the raw receipt](results/2026-11-15t22-58-44-576z-fun-cosyvoice3-0.5b-2512-cpu-warm-de0f943e/summary.md) and [hash-bound selection with checkpoints](docs/campaigns/nov14-english/cosy-cpu-warm-selection.json). The following incomplete trial is excluded.

**Reviewed Audio8 TTS Realistic 0.6B INT4 CPU selection:** the displayed time uses 1 completed scored article from 5 originally planned, after one excluded warm-up. At the user’s request, the operator sent SIGTERM to the native CLI after scored trial 1 completed and status had advanced to trial 2. Trial 2 did not complete; trials 3–5 were not run. These repetitions contribute no score. The native receipt remains unchanged with error status after Chrome closed. The native receipt remains error (page.evaluate: Target page, context or browser has been closed). [Review the selection](docs/campaigns/audio8-codec-repair/cpu-warm-selection.md), [raw receipt](results/2026-11-18t14-52-21-179z-audio8-realistic-0.6b-int4-cpu-warm-ed2138bb/summary.md), and [hash-bound sidecar](docs/campaigns/audio8-codec-repair/cpu-warm-selection.json). Uncompleted repetitions contribute no score.

**Original Audio8 WebGPU waveform fault.** 90.31% of this recording is constant at one PCM value. Its elapsed time describes a diagnostic execution. The CPU recording has no constant interval lasting 0.10 s. [Full waveform audit](https://github.com/ngelik/tts-bench/tree/main/diagnostics/audio8-waveform) and [interval data](diagnostics/audio8-waveform/evidence.json).

### Output-length observations

These notes report the shortest measured PCM output per source chunk. A sub-second output alone does not establish truncation or transcript fidelity. Warm-up audio is not archived. Any published clip belongs to the scored trial listed by `trialIndex` in the audio manifest and may not match the trial with the shortest source chunk. Excluded warm-up observations are listed separately from scored trials.

| Model | Language / fixture | Backend | Evidence | Observation | Receipt |
|---|---|---|---|---|---|
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | en / english-20k-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 5 was 0.88 s (21,120 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073](results/2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | en / english-20k-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.64 s (warm-up 1; 15,360 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073](results/2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | ar / ar-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.08 s (warm-up 1; 1,920 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t09-08-22-357z-lfm3-audio-2b-gguf-webgpu-warm-d931a687](results/2026-11-28t09-08-22-357z-lfm3-audio-2b-gguf-webgpu-warm-d931a687/summary.md) |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | ar / ar-article-v1 | CPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.56 s (13,440 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca](results/2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca/summary.md) |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | ar / ar-article-v1 | CPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.56 s (warm-up 1; 13,440 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca](results/2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca/summary.md) |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | ar / ar-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.32 s (warm-up 1; 7,680 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t23-49-55-041z-lfm3-omni-2b-gguf-webgpu-warm-a72a6b3b](results/2026-11-28t23-49-55-041z-lfm3-omni-2b-gguf-webgpu-warm-a72a6b3b/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | de / de-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.72 s (17,280 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t10-20-07-560z-lfm3-audio-2b-gguf-webgpu-warm-be129577](results/2026-11-28t10-20-07-560z-lfm3-audio-2b-gguf-webgpu-warm-be129577/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | es-ES / es-es-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.40 s (9,600 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t20-35-28-199z-lfm3-audio-2b-gguf-webgpu-warm-52e303e3](results/2026-11-28t20-35-28-199z-lfm3-audio-2b-gguf-webgpu-warm-52e303e3/summary.md) |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | es-ES / es-es-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.48 s (11,520 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-29t07-32-34-253z-lfm3-omni-2b-gguf-webgpu-warm-906b424b](results/2026-11-29t07-32-34-253z-lfm3-omni-2b-gguf-webgpu-warm-906b424b/summary.md) |
| NeuTTS Nano Spanish Q8_0 + NeuCodec INT8 | es-ES / es-es-article-v1 | CPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.02 s (480 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667](results/2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667/summary.md) |
| NeuTTS Nano Spanish Q8_0 + NeuCodec INT8 | es-ES / es-es-article-v1 | CPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.02 s (warm-up 1; 480 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667](results/2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | fr / fr-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.16 s (warm-up 1; 3,840 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t15-41-09-457z-lfm3-audio-2b-gguf-webgpu-warm-1a414088](results/2026-11-28t15-41-09-457z-lfm3-audio-2b-gguf-webgpu-warm-1a414088/summary.md) |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | fr / fr-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.32 s (warm-up 1; 7,680 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-29t02-56-17-333z-lfm3-omni-2b-gguf-webgpu-warm-35485dbf](results/2026-11-29t02-56-17-333z-lfm3-omni-2b-gguf-webgpu-warm-35485dbf/summary.md) |
| ZONOS3-Mini (Imogen) | gu / gu-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.67 s (29,400 samples at 44,100 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc](results/2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc/summary.md) |
| ZONOS3-Mini (Imogen) | gu / gu-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.67 s (warm-up 1; 29,400 samples at 44,100 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc](results/2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | he / he-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.64 s (15,360 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t16-13-23-579z-lfm3-audio-2b-gguf-webgpu-warm-7193b241](results/2026-11-28t16-13-23-579z-lfm3-audio-2b-gguf-webgpu-warm-7193b241/summary.md) |
| ZONOS3-Mini (Imogen) | hi / hi-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.87 s (38,220 samples at 44,100 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369](results/2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369/summary.md) |
| ZONOS3-Mini (Imogen) | hi / hi-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.87 s (warm-up 1; 38,220 samples at 44,100 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369](results/2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369/summary.md) |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | ko / ko-article-v1 | CPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.08 s (1,920 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d](results/2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d/summary.md) |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | ko / ko-article-v1 | CPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.08 s (warm-up 1; 1,920 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d](results/2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | ko / ko-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.48 s (warm-up 1; 11,520 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t17-37-25-141z-lfm3-audio-2b-gguf-webgpu-warm-df997bd9](results/2026-11-28t17-37-25-141z-lfm3-audio-2b-gguf-webgpu-warm-df997bd9/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | nl / nl-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.72 s (17,280 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t18-30-39-918z-lfm3-audio-2b-gguf-webgpu-warm-719e682c](results/2026-11-28t18-30-39-918z-lfm3-audio-2b-gguf-webgpu-warm-719e682c/summary.md) |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | nl / nl-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.64 s (15,360 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-29t05-40-00-632z-lfm3-omni-2b-gguf-webgpu-warm-65cc2056](results/2026-11-29t05-40-00-632z-lfm3-omni-2b-gguf-webgpu-warm-65cc2056/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | pl / pl-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.64 s (warm-up 1; 15,360 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t19-22-23-696z-lfm3-audio-2b-gguf-webgpu-warm-79cfc00a](results/2026-11-28t19-22-23-696z-lfm3-audio-2b-gguf-webgpu-warm-79cfc00a/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | pt-BR / pt-br-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.80 s (19,200 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e](results/2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e/summary.md) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | pt-BR / pt-br-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.08 s (warm-up 1; 1,920 samples at 24,000 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e](results/2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e/summary.md) |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | pt-BR / pt-br-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.80 s (19,200 samples at 24,000 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-11-29t06-56-51-923z-lfm3-omni-2b-gguf-webgpu-warm-45d80892](results/2026-11-29t06-56-51-923z-lfm3-omni-2b-gguf-webgpu-warm-45d80892/summary.md) |
| ZONOS3-Mini (Imogen) | te / te-article-v1 | WebGPU | Scored output | The shortest source-chunk output in scored trial 1 was 0.47 s (20,580 samples at 44,100 Hz). Check audio; this is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8](results/2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8/summary.md) |
| ZONOS3-Mini (Imogen) | te / te-article-v1 | WebGPU | Excluded warm-up | The excluded warm-up's shortest source-chunk output was 0.47 s (warm-up 1; 20,580 samples at 44,100 Hz). It is not part of the scored trials and is an output-length observation only, not a diagnosis of truncation or transcript fidelity. | [2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8](results/2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8/summary.md) |

MB = 1,000,000 bytes. Model size counts pinned core model-weight files (including the vocoder), verified against the displayed run receipts; it excludes runtime, G2P, voice/config files and transfer overhead.

### Chrome RAM during generation

Dedicated full-article memory runs measure an isolated Chrome instance with one benchmark tab, including inference workers and browser baseline. These are separate resource diagnostics; their timings do not replace the warm speed measurements above. RSS may double-count shared pages and is not model-only RAM or GPU VRAM. Values are the mean of generation-window samples, averaged equally across recorded articles. [Method and reproduction](docs/MEMORY.md).

Warm v3 measures Chrome RSS during the excluded full-article warm-up. The following scored article runs with RSS sampling disabled.

**RAM 1** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.39 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`fb3290e1`](https://github.com/ngelik/tts-bench/commit/fb3290e1fca0c3a416e1352a1cb7fc8232ea826c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Leokani 4.5M INT8 | 5.14 | [1292.11](results/2026-11-10t12-19-17-960z-leokani-4.5m-cpu-cached-31b8534b/summary.md) | [2321.36](results/2026-11-10t12-20-20-070z-leokani-4.5m-webgpu-cached-2527e2cc/summary.md) |
| Leokani 7M INT8 | 7.84 | [1424.72](results/2026-11-10t12-21-33-736z-leokani-7m-cpu-cached-05654530/summary.md) | [2503.38](results/2026-11-10t12-22-54-319z-leokani-7m-webgpu-cached-fd1cde50/summary.md) |
| Paradee 8M INT8 | 8.46 | [1317.83](results/2026-11-10t12-13-43-130z-paradee-cpu-cached-becd1b05/summary.md) | [1864.65](results/2026-11-10t12-18-50-239z-paradee-webgpu-cached-66f2f822/summary.md) |
| Phonon 31M q8 | 64.51 | [1195.93](results/2026-11-10t12-24-03-928z-phonon-cpu-cached-26724b34/summary.md) | [1268.30](results/2026-11-10t12-28-29-585z-phonon-webgpu-cached-4f21d78e/summary.md) |
| Piper en-GB Southern English Female low | 63.10 | [1384.05](results/2026-11-10t12-32-39-591z-piper-en-gb-southern-english-female-low-cpu-cached-fff0c4ea/summary.md) | [1909.32](results/2026-11-10t12-35-36-473z-piper-en-gb-southern-english-female-low-webgpu-cached-b3f670b8/summary.md) |
| PiVo 1.4M curated (Pi voice) | 5.84 | [1143.26](results/2026-11-10t12-59-54-018z-pivo-curated-cpu-cached-60e6cfd6/summary.md) | [1969.37](results/2026-11-10t13-01-23-404z-pivo-curated-webgpu-cached-d9ffb3e4/summary.md) |
| Supertonic 3 FP32 (M3) | 398.08 | [1971.02](results/2026-11-10t12-37-17-447z-supertonic-3-cpu-cached-9f32062c/summary.md) | [2506.28](results/2026-11-10t12-35-56-902z-supertonic-3-webgpu-cached-3af494cf/summary.md) |
| Underdog Woof one-voice (Isla) | 31.71 | [unsupported](results/2026-11-10t12-29-27-973z-woof-cpu-cached-0c9a58d8/summary.md) | [1043.96](results/2026-11-10t12-29-29-399z-woof-webgpu-cached-14969663/summary.md) |

**RAM 2** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`955a8768`](https://github.com/ngelik/tts-bench/commit/955a87683c0c899cc299161a7b8b127fb75617be).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Inflect Micro v2 FP32 | 37.75 | [1299.45](results/2026-11-11t04-11-48-039z-inflect-micro-v2-cpu-cached-d7106d59/summary.md) | [2060.21](results/2026-11-11t02-55-05-893z-inflect-micro-v2-webgpu-cached-51e2acf0/summary.md) |
| Kitten Nano 0.8 FP32 | 56.77 | [1343.17](results/2026-11-11t04-41-26-026z-kitten-nano-0.8-cpu-cached-5dc541fc/summary.md) | [2337.99](results/2026-11-11t04-10-31-407z-kitten-nano-0.8-webgpu-cached-25f950b4/summary.md) |
| Kokoro 82M FP32 | 325.53 | [2293.74](results/2026-11-11t03-00-52-961z-kokoro-82m-cpu-cached-9b2283f1/summary.md) | [394.93](results/2026-11-11t02-56-02-596z-kokoro-82m-webgpu-cached-b4638a41/summary.md) |
| MMS English FP32 | 114.26 | [1524.37](results/2026-11-11t03-44-05-639z-mms-english-cpu-cached-446def8a/summary.md) | [2303.14](results/2026-11-11t04-27-23-653z-mms-english-webgpu-cached-6aa1e983/summary.md) |
| Sano Amy 1.46M (English) | 5.82 | [997.53](results/2026-11-11t04-28-31-035z-sano-amy-cpu-cached-c0371d1a/summary.md) | [unsupported](results/2026-11-11t04-41-18-742z-sano-amy-webgpu-cached-78dfb9fa/summary.md) |

**RAM 3** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`150db9ef`](https://github.com/ngelik/tts-bench/commit/150db9efe48086e488bf2a206279b2384826b245).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1878.80](results/2026-11-11t08-50-49-901z-lfm3-audio-2b-gguf-webgpu-cached-ffbdd243/summary.md) |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [2232.98](results/2026-11-11t08-57-29-900z-lfm3-omni-2b-gguf-webgpu-cached-f692b3e2/summary.md) |

**RAM 4** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`f8fc69dd`](https://github.com/ngelik/tts-bench/commit/f8fc69dd4860cbae48fe4e398f16419a4af1673f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3668.69](results/2026-11-11t10-46-24-864z-lfm3-audio-2b-fusor-q7-cpu-cpu-cached-b8404098/summary.md) | — |

**RAM 5** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`35f6b198`](https://github.com/ngelik/tts-bench/commit/35f6b1982836fe137fa2293810d9e4a144f76cd7).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [4137.23](results/2026-11-11t11-57-01-791z-lfm3-omni-2b-fusor-q7-cpu-cpu-cached-42d33e30/summary.md) | — |

**RAM 6** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`4a72310b`](https://github.com/ngelik/tts-bench/commit/4a72310bcacf9b2a09b0d9f69982ebe36ee5cce4).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Mach Boom 3.5-bit (browser WASM port) | 18.16 | [1085.29](results/2026-11-12t06-54-45-636z-mach-boom-cpu-cached-3e01ad4c/summary.md) | [unsupported](results/2026-11-12t08-08-33-241z-mach-boom-webgpu-cached-0aeac0ab/summary.md) |
| Pocket TTS 100M English (INT8/FP32) | 146.16 | [1761.60](results/2026-11-12t07-54-10-491z-pocket-tts-100m-english-int8-cpu-cached-b6c2a919/summary.md) | [2135.24](results/2026-11-12t07-18-18-704z-pocket-tts-100m-english-int8-webgpu-cached-1bbe1503/summary.md) |

**RAM 7** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`ab5aec3e`](https://github.com/ngelik/tts-bench/commit/ab5aec3e510420adbcac9971f35f92152b19959c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | 905.67 | [3738.68](results/2026-11-14t19-46-27-024z-fun-cosyvoice3-0.5b-2512-cpu-cached-7c12aec4/summary.md) | [2706.94](results/2026-11-14t15-12-11-363z-fun-cosyvoice3-0.5b-2512-webgpu-cached-168c91d4/summary.md) |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | 838.60 | [1882.03](results/2026-11-14t19-30-24-576z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-cached-40143301/summary.md) | — |

**RAM 8** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`6ad6b9f4`](https://github.com/ngelik/tts-bench/commit/6ad6b9f4f062c77514e1fc8da4254327b2cf2e59).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca 4.5M | 21.39 | [1294.69](results/2026-11-15t22-52-41-928z-tiny-voca-cpu-cached-1379ab10/summary.md) | [2349.25](results/2026-11-15t22-55-04-428z-tiny-voca-webgpu-cached-4a50b4ec/summary.md) |

**RAM 9** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`d77c6428`](https://github.com/ngelik/tts-bench/commit/d77c64289955a57526291d39b22caceffae40413).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | 1742.28 | [1706.77](results/2026-11-16t12-55-40-269z-ming-3.0-tts-0.5b-gguf-cpu-cached-f62b1742/summary.md) | [893.58](results/2026-11-16t19-35-49-962z-ming-3.0-tts-0.5b-gguf-webgpu-cached-069b2bf8/summary.md) |

**RAM 10** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`9c7d8801`](https://github.com/ngelik/tts-bench/commit/9c7d880199e87a15a3959ae94b632f9d9cdd40da).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Audio8 TTS Realistic 0.6B INT4 | 587.71 | [3062.81](results/2026-11-17t21-08-29-351z-audio8-realistic-0.6b-int4-cpu-cached-026c8c6a/summary.md) | [2912.53](results/2026-11-16t15-01-49-165z-audio8-realistic-0.6b-int4-webgpu-cached-d5ca5718/summary.md) |

**RAM 11** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`60565a58`](https://github.com/ngelik/tts-bench/commit/60565a58e6c3240c14a21b462c5f8fd9435ba924).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SupraTTS 1.0 Preview FP32 | 6.96 | [1234.29](results/2026-11-18t07-32-59-909z-supratts-1.0-preview-cpu-cached-976d892f/summary.md) | — |

**RAM 12** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`0d5dd8e4`](https://github.com/ngelik/tts-bench/commit/0d5dd8e407191485dcb34565e7f42baa961f5f3f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Silencio-2 28M FP32 | 74.51 | [1601.69](results/2026-11-18t08-02-54-453z-silencio-2-cpu-cached-ef3f099f/summary.md) | [1664.92](results/2026-11-18t08-49-53-356z-silencio-2-webgpu-cached-d95444ac/summary.md) |

**RAM 13** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`ef1163d7`](https://github.com/ngelik/tts-bench/commit/ef1163d7a243fe0d82b4c0ecccb5de113d58a9a1).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SupraTTS 1.0 Preview FP32 | 6.96 | [1212.81](results/2026-11-18t08-16-35-187z-supratts-1.0-preview-cpu-cached-43089de0/summary.md) | [2024.57](results/2026-11-18t08-38-52-443z-supratts-1.0-preview-webgpu-cached-58e39c47/summary.md) |

**RAM 14** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`37fa12d5`](https://github.com/ngelik/tts-bench/commit/37fa12d505a3691f783fbbe34f4628c55bde9ca1).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Sopro v2 Turbo | 509.82 | [1680.16](results/2026-11-18t08-39-21-266z-sopro-v2-turbo-cpu-cached-371daf7e/summary.md) | [1792.63](results/2026-11-18t08-29-56-036z-sopro-v2-turbo-webgpu-cached-548c984a/summary.md) |

**RAM 15** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`1bf51870`](https://github.com/ngelik/tts-bench/commit/1bf5187012bad86ab324679b05dfc0a712896f80).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Klein-TTS X1.5 Pro FP32 | 52.88 | [1331.76](results/2026-11-18t11-54-42-795z-klein-tts-x1.5-pro-cpu-cached-289eb3eb/summary.md) | [1903.43](results/2026-11-18t12-26-55-316z-klein-tts-x1.5-pro-webgpu-cached-d9dafc80/summary.md) |

**RAM 16** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro · Apple M1 Pro · 8-core CPU · 16 GiB RAM · Chrome 157.0.8103.40 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`1866106d`](https://github.com/ngelik/tts-bench/commit/1866106d8dc126273b4405d664e006a644c83516).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Linnet en-35m (f1) | 83.08 | [1284.58](results/2026-11-18t13-57-01-943z-linnet-en-35m-cpu-cached-ba06fb4d/summary.md) | [2778.33](results/2026-11-18t14-04-23-116z-linnet-en-35m-webgpu-cached-d77f90c2/summary.md) |

**RAM 17** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro / Apple M1 Pro 8-core / 16 GiB / arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`913fb381`](https://github.com/ngelik/tts-bench/commit/913fb381bba216d744b3168705029d0da3ab9a5c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Inflect Atom v3 157K FP32 | 0.71 | [1047.34](results/2026-11-19t07-16-09-709z-inflect-atom-v3-cpu-cached-41e2ea1c/summary.md) | [1788.98](results/2026-11-19t07-19-24-698z-inflect-atom-v3-webgpu-cached-6cca4c3a/summary.md) |

**RAM 18** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · Apple MacBook Pro M1 Pro / 16 GB · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`de9dded4`](https://github.com/ngelik/tts-bench/commit/de9dded4722f160d185b4dcbbb720edec8ee595f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | 2081.59 | — | [1126.22](results/2026-11-19t09-31-21-509z-zonos3-mini-webgpu-cached-b311ae76/summary.md) |

**RAM 19** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · Apple MacBook Pro M1 Pro / 8 CPU cores / 16 GiB RAM / native arm64 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`7f9b7982`](https://github.com/ngelik/tts-bench/commit/7f9b7982e5336be8642f91404584114371582fcd).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS Robot MCU INT8 (English, US) | 0.68 | [835.66](results/2026-11-19t09-36-45-778z-sano-robot-mcu-cpu-cached-0c917edc/summary.md) | — |
| SanoTTS Trellis experimental FP32 (English, US) | 3.98 | [745.52](results/2026-11-19t11-12-09-964z-sano-trellis-cpu-cached-7b7a68cf/summary.md) | — |

**RAM 20** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`796a1274`](https://github.com/ngelik/tts-bench/commit/796a12747ad7c7ed79b3592dfa88c875629c0084).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Inflect Micro v3 FP32 | 47.57 | [939.74](results/2026-11-19t11-14-33-448z-inflect-micro-v3-cpu-cached-2c490708/summary.md) | [1108.40](results/2026-11-19t13-58-17-329z-inflect-micro-v3-webgpu-cached-90200a0e/summary.md) |

**RAM 21** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · Apple M1 Pro 8-core / 16 GiB baseline · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`3aa0b423`](https://github.com/ngelik/tts-bench/commit/3aa0b423b8ba6c36fea0b6ab2db2c046bfb57c49).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Inflect Mini v3 Browser Port | 137.11 | [1136.97](results/2026-11-19t14-44-23-057z-inflect-mini-v3-browser-port-cpu-cached-fcce4af1/summary.md) | — |

**RAM 22** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · Apple M1 Pro 8-core / 16 GiB baseline · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c1ec07c3`](https://github.com/ngelik/tts-bench/commit/c1ec07c3555ab43926a5fdc9213f46f3357065ed).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Inflect Mini v3 Browser Port | 137.11 | — | [1109.12](results/2026-11-19t20-24-45-805z-inflect-mini-v3-browser-port-webgpu-cached-1daec6ab/summary.md) |

**RAM 23** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · Apple M1 Pro MacBook Pro, 8 CPU cores, 16 GiB RAM, macOS 26.6.2, Google Chrome 157.0.8103.40 · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`01d9c9f5`](https://github.com/ngelik/tts-bench/commit/01d9c9f51ed94c41b6dbf480a3a0b1304fc6d661).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| sanoTTS Amy 1.83M (Kokopop F16/F32) | 4.01 | [1406.88](results/2026-11-20t12-24-52-820z-sano-amy-1p8m-gguf-cpu-cached-6661f50b/summary.md) | [1819.99](results/2026-11-20t13-45-35-048z-sano-amy-1p8m-gguf-webgpu-cached-41ff0a84/summary.md) |
| sanoTTS Amy 1.45M (Kokopop F16/F32) | 3.24 | [1311.49](results/2026-11-20t11-28-38-392z-sano-amy-gguf-cpu-cached-93814559/summary.md) | [1719.46](results/2026-11-20t11-48-26-627z-sano-amy-gguf-webgpu-cached-2bfae2ec/summary.md) |
| sanoTTS Amy small (Kokopop F16/F32) | 2.49 | [1233.33](results/2026-11-20t11-56-16-736z-sano-amy-small-gguf-cpu-cached-8ed20ff7/summary.md) | [1765.19](results/2026-11-20t12-11-40-215z-sano-amy-small-gguf-webgpu-cached-6366cda4/summary.md) |
| sanoTTS Heart (Kokopop F32) | 9.38 | [1066.71](results/2026-11-20t11-13-31-659z-sano-heart-gguf-cpu-cached-4b20114d/summary.md) | [1087.79](results/2026-11-20t11-15-05-502z-sano-heart-gguf-webgpu-cached-4f56c5e6/summary.md) |
| sanoTTS heart-nano 294k (Kokopop F32) | 1.46 | [1037.36](results/2026-11-20t14-28-12-714z-sano-heart-nano-gguf-f32-cpu-cached-d4f0b122/summary.md) | [1068.82](results/2026-11-20t14-28-42-585z-sano-heart-nano-gguf-f32-webgpu-cached-2e67019f/summary.md) |
| sanoTTS HFC (Kokopop F16/F32) | 4.01 | [1324.27](results/2026-11-20t13-48-44-853z-sano-hfc-gguf-cpu-cached-42b2bb60/summary.md) | [1751.92](results/2026-11-20t14-04-43-133z-sano-hfc-gguf-webgpu-cached-54adeaeb/summary.md) |
| sanoTTS Kristin (Kokopop F16/F32) | 3.12 | [1159.06](results/2026-11-20t14-07-22-110z-sano-kristin-gguf-cpu-cached-2680b64b/summary.md) | [1878.49](results/2026-11-20t14-25-16-804z-sano-kristin-gguf-webgpu-cached-9bc5cbe1/summary.md) |

**RAM 24** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB, native arm64; macOS 26.6.2) · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`df27dba5`](https://github.com/ngelik/tts-bench/commit/df27dba55480c7c3c79414bd5461f07eb99b0b00).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | 2081.59 | [1879.09](results/2026-11-20t14-37-16-739z-zonos3-mini-cpu-cached-4bf21700/summary.md) | — |

**RAM 25** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro 18,3 / Apple M1 Pro 8-core / 16 GB / arm64 · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`144f1e4a`](https://github.com/ngelik/tts-bench/commit/144f1e4a2e9913f921b3ad559517c0cc9970067d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca DE/EN 4.6M (Voca64) | 21.49 | [1200.00](results/2026-11-22t07-23-37-629z-tiny-voca-de-en-cpu-cached-13c87a78/summary.md) | [1688.26](results/2026-11-22t07-24-38-536z-tiny-voca-de-en-webgpu-cached-7e83045b/summary.md) |

**RAM 26** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`fff67d3b`](https://github.com/ngelik/tts-bench/commit/fff67d3bc4d836adcb1e87671d8a91c18c7f886c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Korean TTS (KSS / Dizione F2) | 21.44 | [1400.53](results/2026-11-22t13-39-59-862z-korean-tts-cpu-cached-7362beb9/summary.md) | [1420.65](results/2026-11-22t13-41-12-063z-korean-tts-webgpu-cached-babc6122/summary.md) |

**RAM 27** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`9bda87df`](https://github.com/ngelik/tts-bench/commit/9bda87dfd44d718d753075bcf7ba223915936b5c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Japanese v3 F2 4.54M FP32 | 21.39 | [1383.26](results/2026-11-22t16-42-38-097z-tiny-voca-ja-v3-cpu-cached-6df6b372/summary.md) | [2089.18](results/2026-11-22t16-44-02-855z-tiny-voca-ja-v3-webgpu-cached-8a2c7435/summary.md) |

**RAM 28** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`54173967`](https://github.com/ngelik/tts-bench/commit/541739673980e4a5789a06360e9bbb3a211ac22f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SobbieTTS | 21.39 | [1078.24](results/2026-11-23t17-49-52-453z-sobbie-tts-cpu-cached-a50fa7d2/summary.md) | [2033.23](results/2026-11-23t17-51-05-540z-sobbie-tts-webgpu-cached-42982eae/summary.md) |

**RAM 29** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`d24857e8`](https://github.com/ngelik/tts-bench/commit/d24857e8727041e252b4a453a0cdac158d541081).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fiato | 21.39 | [1412.91](results/2026-11-23t18-52-15-794z-fiato-cpu-cached-aee03084/summary.md) | [2183.91](results/2026-11-23t18-53-29-835z-fiato-webgpu-cached-f7d5e398/summary.md) |

**RAM 30** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`e30fd645`](https://github.com/ngelik/tts-bench/commit/e30fd6451fe4effd296e22f6fad0ceb04c57a0ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice English INT6 (Nivedita) | 2.66 | [1195.31](results/2026-11-25t06-22-05-553z-browser-voice-en-int6-cpu-cached-472f41b5/summary.md) | — |

**RAM 31** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · Apple M1 Pro / 16 GiB · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`5f90c310`](https://github.com/ngelik/tts-bench/commit/5f90c310b5394c106e57312e99792d5552fc8f11).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LuxTTS INT8 / 48 kHz | 202.42 | [1717.01](results/2026-12-07t15-54-50-834z-lux-tts-int8-cpu-warm-3cce8b0c/summary.md) | — |

**RAM 32** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · M1 Pro (MacBook Pro) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`241961f7`](https://github.com/ngelik/tts-bench/commit/241961f7f52487f6f6bf79cfdb7f46b836a6d069).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Vanya v0.4.14 (M1) | 43.79 | [1422.56](results/2026-12-07t23-54-38-563z-tiny-vanya-cpu-warm-a257c1f6/summary.md) | — |

**RAM 33** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS amy-nano (110,143 parameters) | 0.20 | [949.91](results/2026-12-15t21-56-03-720z-sano-web-amy-nano-cpu-warm-95783452/summary.md) | — |
| SanoTTS en-hfc-26k (26,435 parameters) | 0.05 | [994.75](results/2026-12-15t22-00-11-280z-sano-web-en-hfc-26k-cpu-warm-fb93ca6c/summary.md) | — |
| SanoTTS heartnano-dsp (104,215 parameters) | 0.26 | [888.74](results/2026-12-15t21-57-09-691z-sano-web-heartnano-dsp-cpu-warm-f4955716/summary.md) | — |
| SanoTTS hfc-nano (110,143 parameters) | 0.20 | [871.54](results/2026-12-15t21-52-12-324z-sano-web-hfc-nano-cpu-warm-5bdaf41f/summary.md) | — |
| SanoTTS kristin-nano (109,630 parameters) | 0.20 | [943.25](results/2026-12-15t21-59-11-884z-sano-web-kristin-nano-cpu-warm-001dc08e/summary.md) | — |

**RAM 34** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`850f3698`](https://github.com/ngelik/tts-bench/commit/850f36983f0d4d410d4b19cd74f07b4ae20ec113).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS 2E local Q8_0 + NeuCodec INT8 | 570.96 | [2256.82](results/2026-12-23t02-54-39-963z-neutts-2e-local-q8-cpu-warm-77cb7146/summary.md) | — |
| NeuTTS Air Q4_0 + NeuCodec INT8 | 839.35 | [1870.25](results/2026-12-23t03-31-57-464z-neutts-air-q4-cpu-warm-0823569c/summary.md) | — |
| NeuTTS Nano Q4_0 + NeuCodec INT8 | 506.89 | [2041.98](results/2026-12-23t04-16-42-947z-neutts-nano-q4-cpu-warm-70eaf40c/summary.md) | — |

**RAM 35** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`d1041541`](https://github.com/ngelik/tts-bench/commit/d1041541f252a594af71e25adc275d2e52c9d7d2).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Mini 1 Q8_0 | 78.54 | [1197.39](results/2026-12-23t17-34-28-236z-neutts-mini-1-cpu-warm-9802469c/summary.md) | — |

**RAM 36** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`daadf860`](https://github.com/ngelik/tts-bench/commit/daadf860bf6d682fa9f0a56665a002a8bb19a4c4).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| MeloTTS ONNX English v2 (BERT disabled) | 170.61 | [error](results/2026-12-26t02-30-17-077z-melotts-onnx-en-cpu-warm-672804e4/summary.md) | [error](results/2026-12-26t02-30-18-977z-melotts-onnx-en-webgpu-warm-4bc37f38/summary.md) |

**RAM 37** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`a7796373`](https://github.com/ngelik/tts-bench/commit/a7796373066b08100752449f8437157f9d52a84c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| MeloTTS ONNX English v2 (BERT disabled) | 170.61 | [1684.95](results/2026-12-26t02-31-41-479z-melotts-onnx-en-cpu-warm-7556d5ec/summary.md) | [1294.14](results/2026-12-26t02-48-58-681z-melotts-onnx-en-webgpu-warm-41f7b80d/summary.md) |

**RAM 38** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`27e899b8`](https://github.com/ngelik/tts-bench/commit/27e899b8024c48addb9b9039aa07b9475a7729a3).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ChatTTS INT8 (LiveBabel) | 491.81 | [849.35](results/2026-12-26t05-46-19-299z-chattts-int8-cpu-warm-85a3ff1e/summary.md) | [828.55](results/2026-12-26t17-01-20-150z-chattts-int8-webgpu-warm-1e83d5d3/summary.md) |
| F5-TTS ONNX (CreativeHub008) | 1453.08 | [1805.40](results/2026-12-28t02-03-34-369z-f5-tts-onnx-cpu-warm-27a8e2fa/summary.md) | [898.42](results/2026-12-26t07-32-43-159z-f5-tts-onnx-webgpu-warm-d6aa1d29/summary.md) |

**RAM 39** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8d7f6c40`](https://github.com/ngelik/tts-bench/commit/8d7f6c40f9e212976a87cc048a28ed3afee09986).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Chatterbox Multilingual V3 Q4 (greedy) | Unknown | [error](results/2026-12-27t02-54-15-087z-chatterbox-v3-q4-cpu-warm-7c8ff02c/summary.md) | [1189.27](results/2026-12-26t12-34-37-994z-chatterbox-v3-q4-webgpu-warm-2b6a1216/summary.md) |

**RAM 40** · English (en) · fixture `english-20k-v1` · 20000 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`9533f6f7`](https://github.com/ngelik/tts-bench/commit/9533f6f746eda939754fc915f32b5fd751cd73eb).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Chatterbox Multilingual V3 Q4 (greedy) | Unknown | [1839.37](results/2026-12-27t11-09-46-829z-chatterbox-v3-q4-cpu-warm-834176b1/summary.md) | — |

**RAM 41** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`e8b4600b`](https://github.com/ngelik/tts-bench/commit/e8b4600bfb29c562fbab4d4fb9f3c4dc9bb994d4).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Arabic Halabi F2 (FP32) | 21.37 | [1271.61](results/2026-11-23t05-34-32-960z-tiny-voca-ar-halabi-cpu-cached-823d438d/summary.md) | [1328.26](results/2026-11-23t05-36-20-697z-tiny-voca-ar-halabi-webgpu-cached-4ad40656/summary.md) |

**RAM 42** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`cf9b05a4`](https://github.com/ngelik/tts-bench/commit/cf9b05a408ecce9e0ed7ecc1ea8a8504a545bbc9).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Arabic M2 (FP32) | 21.39 | [2034.88](results/2026-11-23t06-32-47-973z-tiny-voca-ar-cpu-cached-988588bc/summary.md) | [1802.94](results/2026-11-23t06-35-23-186z-tiny-voca-ar-webgpu-cached-248f99e1/summary.md) |

**RAM 43** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`16bdd280`](https://github.com/ngelik/tts-bench/commit/16bdd280e2fa8296f6e9ecfcfd062bf0ec66a765).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Arabic CATT a000 (FP32) | 114.11 | [1241.12](results/2026-11-23t08-18-16-758z-tiny-voca-arabic-cpu-cached-5205f2aa/summary.md) | [1432.88](results/2026-11-23t08-27-26-546z-tiny-voca-arabic-webgpu-cached-1ffa362a/summary.md) |

**RAM 44** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2388.65](results/2026-11-23t23-23-56-988z-supertonic-3-webgpu-cached-93defc80/summary.md) |

**RAM 45** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1297.24](results/2026-11-26t02-20-36-863z-supertonic-3-cpu-cached-5fa91cd6/summary.md) | — |

**RAM 46** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`310121b1`](https://github.com/ngelik/tts-bench/commit/310121b1ea11077f04b75271199c03a350051fb8).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1036.68](results/2026-11-28t09-08-22-357z-lfm3-audio-2b-gguf-webgpu-warm-d931a687/summary.md) |

**RAM 47** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [2996.05](results/2026-11-28t12-57-55-262z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-45189d85/summary.md) | — |

**RAM 48** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3268.97](results/2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1345.19](results/2026-11-28t23-49-55-041z-lfm3-omni-2b-gguf-webgpu-warm-a72a6b3b/summary.md) |

**RAM 49** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1206.78](results/2026-12-01t14-07-22-056z-zonos3-mini-webgpu-warm-5eb1b07c/summary.md) |

**RAM 50** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Arabic q8 | 74.55 | [1055.66](results/2026-12-10t21-36-06-355z-phonon-40m-ar-cpu-warm-c9277177/summary.md) | — |

**RAM 51** · Arabic (ar) · fixture `ar-article-v1` · 28275 characters / 129 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS arabic (1,566,124 parameters) | 3.13 | [475.15](results/2026-12-16t01-09-58-166z-sano-web-arabic-cpu-warm-507b8226/summary.md) | — |

**RAM 52** · Bulgarian (bg) · fixture `bg-article-v1` · 20655 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2393.05](results/2026-11-24t00-48-37-310z-supertonic-3-webgpu-cached-d2fdd996/summary.md) |

**RAM 53** · Bulgarian (bg) · fixture `bg-article-v1` · 20655 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1470.23](results/2026-11-26t07-41-16-172z-supertonic-3-cpu-cached-7300ec22/summary.md) | — |

**RAM 54** · Bulgarian (bg) · fixture `bg-article-v1` · 20655 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1273.33](results/2026-12-01t13-39-27-660z-zonos3-mini-webgpu-warm-a649c358/summary.md) |

**RAM 55** · Bangla (Latin) (bn-Latn) · fixture `bn-latn-article-v1` · 22055 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`0919d332`](https://github.com/ngelik/tts-bench/commit/0919d332331f48b438dbb2c03bb46a7dbd0aaa27).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Hansda Bengali Voice Compact INT8 (Jahnavi) | 2.76 | [1287.19](results/2026-11-23t12-36-17-584z-bengali-voice-cpu-cached-4ce3926d/summary.md) | — |

**RAM 56** · Bangla (bn) · fixture `bn-article-v1` · 19455 characters / 89 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`0919d332`](https://github.com/ngelik/tts-bench/commit/0919d332331f48b438dbb2c03bb46a7dbd0aaa27).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Hansda Bengali Voice Compact INT8 (Jahnavi) | 2.76 | [1323.76](results/2026-11-23t12-28-36-269z-bengali-voice-cpu-cached-bfe96b97/summary.md) | — |

**RAM 57** · Bangla (bn) · fixture `bn-article-v1` · 19455 characters / 89 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`680bbce8`](https://github.com/ngelik/tts-bench/commit/680bbce8b9fe50c383ba4c86ea2997c9b749d77c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Swara Bengali BF (INT8) | 8.64 | [1313.78](results/2026-11-23t13-38-07-074z-tiny-swara-cpu-cached-ba279a6a/summary.md) | [1249.60](results/2026-11-23t13-39-39-667z-tiny-swara-webgpu-cached-ddc04ead/summary.md) |

**RAM 58** · Bangla (bn) · fixture `bn-article-v1` · 19455 characters / 89 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1179.09](results/2026-12-01t14-44-48-758z-zonos3-mini-webgpu-warm-e26135ad/summary.md) |

**RAM 59** · Czech (cs) · fixture `cs-article-v1` · 18724 characters / 85 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2473.82](results/2026-11-24t00-56-15-952z-supertonic-3-webgpu-cached-d68d9acd/summary.md) |

**RAM 60** · Czech (cs) · fixture `cs-article-v1` · 18724 characters / 85 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1579.80](results/2026-11-26t10-19-28-716z-supertonic-3-cpu-cached-d79bdd73/summary.md) | — |

**RAM 61** · Czech (cs) · fixture `cs-article-v1` · 18724 characters / 85 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1399.83](results/2026-12-01t12-48-24-428z-zonos3-mini-webgpu-warm-6d42e6bf/summary.md) |

**RAM 62** · Czech (cs) · fixture `cs-article-v1` · 18724 characters / 85 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS czech (1,568,044 parameters) | 3.14 | [461.49](results/2026-12-16t00-06-44-582z-sano-web-czech-cpu-warm-69c183e6/summary.md) | — |
| SanoTTS czech-tiny (512,971 parameters) | 1.03 | [736.50](results/2026-12-15t22-30-10-497z-sano-web-czech-tiny-cpu-warm-03fc9620/summary.md) | — |

**RAM 63** · Danish (da) · fixture `da-article-v1` · 20226 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2432.30](results/2026-11-24t01-03-21-130z-supertonic-3-webgpu-cached-4033fb6e/summary.md) |

**RAM 64** · Danish (da) · fixture `da-article-v1` · 20226 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1380.68](results/2026-11-26t12-37-58-267z-supertonic-3-cpu-cached-e2683ea4/summary.md) | — |

**RAM 65** · Danish (da) · fixture `da-article-v1` · 20226 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`310121b1`](https://github.com/ngelik/tts-bench/commit/310121b1ea11077f04b75271199c03a350051fb8).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1355.96](results/2026-11-28t09-44-21-417z-lfm3-audio-2b-gguf-webgpu-warm-cdaa63d0/summary.md) |

**RAM 66** · Danish (da) · fixture `da-article-v1` · 20226 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3040.71](results/2026-11-28t13-28-06-011z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-cbd12c95/summary.md) | — |

**RAM 67** · Danish (da) · fixture `da-article-v1` · 20226 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3308.64](results/2026-11-29t00-11-11-998z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-fcfe045c/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1628.80](results/2026-11-29t00-28-10-927z-lfm3-omni-2b-gguf-webgpu-warm-42d352a9/summary.md) |

**RAM 68** · Danish (da) · fixture `da-article-v1` · 20226 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1207.18](results/2026-12-01t12-55-16-080z-zonos3-mini-webgpu-warm-3045820d/summary.md) |

**RAM 69** · Austrian German (de-AT) · fixture `de-at-article-v1` · 23898 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`e49d51e6`](https://github.com/ngelik/tts-bench/commit/e49d51e6aaa9ee77d700285ca17b02003dda5f00).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Apptor Tiny TTS 4.5M (Austrian German) | 38.04 | [1105.30](results/2026-11-22t06-05-39-761z-apptor-tiny-tts-at-cpu-cached-903191c8/summary.md) | [1491.75](results/2026-11-22t06-09-40-697z-apptor-tiny-tts-at-webgpu-cached-d43f6809/summary.md) |

**RAM 70** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`4786ead9`](https://github.com/ngelik/tts-bench/commit/4786ead9110d21ee878e1fc4bee70d594cfe4a4d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Apptor Tiny TTS 4.5M (Standard German) | 38.03 | [1192.76](results/2026-11-22t01-40-25-874z-apptor-tiny-tts-cpu-cached-f7c1946a/summary.md) | [1760.56](results/2026-11-22t01-43-52-365z-apptor-tiny-tts-webgpu-cached-04dcbe0e/summary.md) |

**RAM 71** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro 18,3 / Apple M1 Pro 8-core / 16 GB / arm64 · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`fc901126`](https://github.com/ngelik/tts-bench/commit/fc90112669fe6fff8663a853d17d06cfaf4d6ce7).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca DE/EN 4.6M (Voca64) | 21.49 | [1094.16](results/2026-11-22t07-06-16-939z-tiny-voca-de-en-cpu-cached-6982d19e/summary.md) | [1437.48](results/2026-11-22t07-07-40-234z-tiny-voca-de-en-webgpu-cached-78525d07/summary.md) |

**RAM 72** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`3bf35848`](https://github.com/ngelik/tts-bench/commit/3bf3584889e6e8dc0c57d4101d09a91c223a7c8c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [1916.14](results/2026-11-23t22-34-54-121z-supertonic-3-webgpu-cached-94546dea/summary.md) |

**RAM 73** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1187.48](results/2026-11-24t08-56-37-753z-supertonic-3-cpu-cached-7101687e/summary.md) | — |

**RAM 74** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`310121b1`](https://github.com/ngelik/tts-bench/commit/310121b1ea11077f04b75271199c03a350051fb8).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1204.71](results/2026-11-28t10-20-07-560z-lfm3-audio-2b-gguf-webgpu-warm-be129577/summary.md) |

**RAM 75** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3540.14](results/2026-11-28t14-17-45-421z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-88248a07/summary.md) | — |

**RAM 76** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [2813.45](results/2026-11-29t00-41-03-644z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1e68249e/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1428.10](results/2026-11-29t01-06-42-395z-lfm3-omni-2b-gguf-webgpu-warm-b1bd761f/summary.md) |

**RAM 77** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`659d2c9d`](https://github.com/ngelik/tts-bench/commit/659d2c9d0d744f6aa7fb2333e7598f6973a3cab9).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Sopro v2 Turbo | 509.82 | [1649.04](results/2026-11-29t12-21-17-382z-sopro-v2-turbo-cpu-warm-78ec105a/summary.md) | [1706.20](results/2026-11-29t12-47-54-863z-sopro-v2-turbo-webgpu-warm-6f8d96b0/summary.md) |

**RAM 78** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`90826352`](https://github.com/ngelik/tts-bench/commit/90826352b01e0e870877c953c2280e357828f770).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | 838.60 | [1977.11](results/2026-11-30t05-17-42-786z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-97353aba/summary.md) | — |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | 1742.28 | — | [886.00](results/2026-11-30t06-00-05-866z-ming-3.0-tts-0.5b-gguf-webgpu-warm-2553e069/summary.md) |

**RAM 79** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1341.68](results/2026-12-01t11-41-23-735z-zonos3-mini-webgpu-warm-a89efc9c/summary.md) |

**RAM 80** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`3acd7c72`](https://github.com/ngelik/tts-bench/commit/3acd7c72815052d7906084b7a3e8ddde9d72d089).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | 905.67 | — | [1053.24](results/2026-12-01t20-46-36-094z-fun-cosyvoice3-0.5b-2512-webgpu-warm-979c2c2f/summary.md) |

**RAM 81** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS german-nano (110,143 parameters) | 0.20 | [886.27](results/2026-12-15t21-50-47-944z-sano-web-german-nano-cpu-warm-221163cb/summary.md) | — |

**RAM 82** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS german (1,565,324 parameters) | 3.13 | [693.62](results/2026-12-15t23-35-59-056z-sano-web-german-cpu-warm-ccbaca72/summary.md) | — |
| SanoTTS german-tiny (511,611 parameters) | 1.02 | [664.32](results/2026-12-15t22-37-20-270z-sano-web-german-tiny-cpu-warm-df3e64ce/summary.md) | — |

**RAM 83** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`e1da29ce`](https://github.com/ngelik/tts-bench/commit/e1da29ceb3acddbacd4601fd7ed5647f03ef6c68).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Nano German Q8_0 + NeuCodec INT8 | 565.04 | [2007.47](results/2026-12-23t07-24-03-864z-neutts-nano-german-q8-cpu-warm-70574a66/summary.md) | — |

**RAM 84** · German (de) · fixture `de-article-v1` · 23885 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`d1041541`](https://github.com/ngelik/tts-bench/commit/d1041541f252a594af71e25adc275d2e52c9d7d2).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Mini 1 Q8_0 | 78.54 | [805.47](results/2026-12-23t18-38-10-675z-neutts-mini-1-cpu-warm-e0b880e0/summary.md) | — |

**RAM 85** · Greek (el) · fixture `el-article-v1` · 23928 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`979a76f1`](https://github.com/ngelik/tts-bench/commit/979a76f1d0346fe72a04389a0a70fc64be992963).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Greek M (FP32) | 21.36 | [1262.24](results/2026-11-22t20-03-12-417z-tiny-voca-gr-cpu-cached-70ec2885/summary.md) | [2172.01](results/2026-11-22t20-04-52-385z-tiny-voca-gr-webgpu-cached-5124dd63/summary.md) |

**RAM 86** · Greek (el) · fixture `el-article-v1` · 23928 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2322.69](results/2026-11-23t23-32-49-480z-supertonic-3-webgpu-cached-3f47065a/summary.md) |

**RAM 87** · Greek (el) · fixture `el-article-v1` · 23928 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1214.63](results/2026-11-25t11-47-20-704z-supertonic-3-cpu-cached-a34ab32d/summary.md) | — |

**RAM 88** · Greek (el) · fixture `el-article-v1` · 23928 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`310121b1`](https://github.com/ngelik/tts-bench/commit/310121b1ea11077f04b75271199c03a350051fb8).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [910.64](results/2026-11-28t11-01-33-005z-lfm3-audio-2b-gguf-webgpu-warm-25d4196f/summary.md) |

**RAM 89** · Greek (el) · fixture `el-article-v1` · 23928 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3288.46](results/2026-11-28t14-40-25-182z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-4b15a66a/summary.md) | — |

**RAM 90** · Greek (el) · fixture `el-article-v1` · 23928 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [2988.70](results/2026-11-29t01-24-01-716z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-51c16b69/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1591.70](results/2026-11-29t01-48-26-907z-lfm3-omni-2b-gguf-webgpu-warm-dd13909d/summary.md) |

**RAM 91** · Greek (el) · fixture `el-article-v1` · 23928 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1201.95](results/2026-12-01t13-08-50-357z-zonos3-mini-webgpu-warm-81a0a354/summary.md) |

**RAM 92** · Spanish (Argentina) (es-AR) · fixture `es-ar-article-v1` · 22749 characters / 104 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`bef91023`](https://github.com/ngelik/tts-bench/commit/bef91023f0a625c03eecc7d0dcf1391f012d535a).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Alpa Spanish female (FP32) | 22.53 | [1252.10](results/2026-11-22t23-10-24-697z-alpa-es-cpu-cached-152cb2be/summary.md) | [1902.70](results/2026-11-22t23-12-09-189z-alpa-es-webgpu-cached-dee19f60/summary.md) |

**RAM 93** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`34c829ee`](https://github.com/ngelik/tts-bench/commit/34c829ee99d1ddd7ec45a1f4ea1793c610c6a36a).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Mini Voz 4.5M FP32 (F1) | 21.37 | [1667.10](results/2026-11-22t21-08-19-258z-mini-voz-cpu-cached-df708414/summary.md) | [1380.98](results/2026-11-22t21-09-39-011z-mini-voz-webgpu-cached-f4cdb2a2/summary.md) |

**RAM 94** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`fafe7d9c`](https://github.com/ngelik/tts-bench/commit/fafe7d9cbe032012ed7702f683d721a6c6b7c46c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Spanish F2 (FP32) | 21.38 | [1194.73](results/2026-11-22t22-02-37-182z-tiny-voca-es-cpu-cached-000a0b96/summary.md) | [1682.82](results/2026-11-22t22-04-14-320z-tiny-voca-es-webgpu-cached-e25ba3ea/summary.md) |

**RAM 95** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [1463.94](results/2026-11-23t22-51-02-260z-supertonic-3-webgpu-cached-e1da4e33/summary.md) |

**RAM 96** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1273.68](results/2026-11-25t16-51-47-723z-supertonic-3-cpu-cached-e55564ef/summary.md) | — |

**RAM 97** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`4d44a9a6`](https://github.com/ngelik/tts-bench/commit/4d44a9a632462fbfb2958e1619904988c616287e).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Klein-TTS X1.5 Pro FP32 | 52.88 | [1199.11](results/2026-11-28t07-31-42-234z-klein-tts-x1.5-pro-cpu-warm-0577a232/summary.md) | [1910.10](results/2026-11-28t07-41-14-651z-klein-tts-x1.5-pro-webgpu-warm-141709fb/summary.md) |

**RAM 98** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3100.92](results/2026-11-28t20-12-18-273z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-5c2a0f60/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1002.05](results/2026-11-28t20-35-28-199z-lfm3-audio-2b-gguf-webgpu-warm-52e303e3/summary.md) |

**RAM 99** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3556.85](results/2026-11-29t07-12-22-346z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-6a1ce05c/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1935.92](results/2026-11-29t07-32-34-253z-lfm3-omni-2b-gguf-webgpu-warm-906b424b/summary.md) |

**RAM 100** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`7d3b2cca`](https://github.com/ngelik/tts-bench/commit/7d3b2cca9d331c0df0ab123436e579d13741f019).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | 838.60 | [2055.52](results/2026-11-30t14-52-40-692z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-e44eddf7/summary.md) | — |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | 1742.28 | — | [822.84](results/2026-11-30t15-34-55-294z-ming-3.0-tts-0.5b-gguf-webgpu-warm-c66dc5da/summary.md) |

**RAM 101** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`08d34353`](https://github.com/ngelik/tts-bench/commit/08d3435333dfbd03cc69c96cf706a2cd183abf4d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Kokoro 82M FP32 | 325.53 | [2137.56](results/2026-11-30t21-10-11-636z-kokoro-82m-cpu-warm-9c48f162/summary.md) | [500.85](results/2026-11-30t22-42-04-828z-kokoro-82m-webgpu-warm-b7ad55a4/summary.md) |

**RAM 102** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1233.50](results/2026-12-01t11-33-37-519z-zonos3-mini-webgpu-warm-93b3c8ef/summary.md) |

**RAM 103** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`3acd7c72`](https://github.com/ngelik/tts-bench/commit/3acd7c72815052d7906084b7a3e8ddde9d72d089).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | 905.67 | — | [1302.25](results/2026-12-01t21-57-54-651z-fun-cosyvoice3-0.5b-2512-webgpu-warm-50f80f32/summary.md) |

**RAM 104** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS spanish-nano (110,143 parameters) | 0.20 | [949.60](results/2026-12-15t22-00-38-236z-sano-web-spanish-nano-cpu-warm-e06ae174/summary.md) | — |

**RAM 105** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS spanish (1,562,924 parameters) | 3.13 | [667.57](results/2026-12-15t23-21-48-331z-sano-web-spanish-cpu-warm-ba1d9568/summary.md) | — |
| SanoTTS spanish-tiny (510,411 parameters) | 1.02 | [819.59](results/2026-12-15t22-20-11-547z-sano-web-spanish-tiny-cpu-warm-41de72fe/summary.md) | — |

**RAM 106** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`e1da29ce`](https://github.com/ngelik/tts-bench/commit/e1da29ceb3acddbacd4601fd7ed5647f03ef6c68).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Nano Spanish Q8_0 + NeuCodec INT8 | 565.04 | [error](results/2026-12-23t08-00-49-483z-neutts-nano-spanish-q8-cpu-warm-2b2d228b/summary.md) | — |

**RAM 107** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`6366f1e0`](https://github.com/ngelik/tts-bench/commit/6366f1e0fd16d79743d167fdaaa5c7346cabeb3a).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Nano Spanish Q8_0 + NeuCodec INT8 | 565.04 | [1971.85](results/2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667/summary.md) | — |

**RAM 108** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`d1041541`](https://github.com/ngelik/tts-bench/commit/d1041541f252a594af71e25adc275d2e52c9d7d2).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Mini 1 Q8_0 | 78.54 | [825.46](results/2026-12-23t19-10-01-770z-neutts-mini-1-cpu-warm-5da2cfd8/summary.md) | — |

**RAM 109** · European Spanish (es-ES) · fixture `es-es-article-v1` · 22965 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`a7796373`](https://github.com/ngelik/tts-bench/commit/a7796373066b08100752449f8437157f9d52a84c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| MeloTTS ONNX Spanish (BERT disabled) | 170.61 | [1321.37](results/2026-12-26t04-23-27-598z-melotts-onnx-es-cpu-warm-ed70273f/summary.md) | [2032.78](results/2026-12-26t04-45-49-416z-melotts-onnx-es-webgpu-warm-3240639b/summary.md) |

**RAM 110** · Estonian (et) · fixture `et-article-v1` · 19156 characters / 87 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2077.88](results/2026-11-24t01-10-54-279z-supertonic-3-webgpu-cached-b1f5136f/summary.md) |

**RAM 111** · Estonian (et) · fixture `et-article-v1` · 19156 characters / 87 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1087.11](results/2026-11-26t15-14-58-848z-supertonic-3-cpu-cached-c1be756f/summary.md) | — |

**RAM 112** · Persian (fa) · fixture `fa-article-v1` · 18805 characters / 86 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`02e06ca8`](https://github.com/ngelik/tts-bench/commit/02e06ca8b35a8e0bc3833822350935acec166c75).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Ava Persian Parisa (FP32) | 30.13 | [1231.20](results/2026-11-25t02-36-59-581z-tiny-voca-fa-cpu-cached-5c1cf4d6/summary.md) | [1074.31](results/2026-11-25t02-44-04-633z-tiny-voca-fa-webgpu-cached-3318b625/summary.md) |

**RAM 113** · Finnish (fi) · fixture `fi-article-v1` · 20790 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2425.84](results/2026-11-24t01-26-31-123z-supertonic-3-webgpu-cached-d35dbc5a/summary.md) |

**RAM 114** · Finnish (fi) · fixture `fi-article-v1` · 20790 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1179.78](results/2026-11-26t17-59-29-672z-supertonic-3-cpu-cached-89ee0379/summary.md) | — |

**RAM 115** · Finnish (fi) · fixture `fi-article-v1` · 20790 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`310121b1`](https://github.com/ngelik/tts-bench/commit/310121b1ea11077f04b75271199c03a350051fb8).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1167.02](results/2026-11-28t12-05-14-248z-lfm3-audio-2b-gguf-webgpu-warm-5591c669/summary.md) |

**RAM 116** · Finnish (fi) · fixture `fi-article-v1` · 20790 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3427.72](results/2026-11-28t15-04-02-692z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-01299a4c/summary.md) | — |

**RAM 117** · Finnish (fi) · fixture `fi-article-v1` · 20790 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3849.46](results/2026-11-29t02-05-22-568z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-d8624f57/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [2127.68](results/2026-11-29t02-24-31-261z-lfm3-omni-2b-gguf-webgpu-warm-e8d74770/summary.md) |

**RAM 118** · Finnish (fi) · fixture `fi-article-v1` · 20790 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1178.53](results/2026-12-01t13-01-31-410z-zonos3-mini-webgpu-warm-ef45ac4d/summary.md) |

**RAM 119** · Finnish (fi) · fixture `fi-article-v1` · 20790 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Finnish q8 | 74.55 | [991.24](results/2026-12-10t21-57-32-889z-phonon-40m-fi-cpu-warm-507bdb04/summary.md) | — |

**RAM 120** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`8c5c2147`](https://github.com/ngelik/tts-bench/commit/8c5c2147261d43b373c711334409f62857065e4d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca French FR_F1 (FP32) | 21.37 | [1822.92](results/2026-11-23t00-16-48-230z-tiny-voca-fr-cpu-cached-fb0abc9f/summary.md) | [1992.41](results/2026-11-23t00-18-24-402z-tiny-voca-fr-webgpu-cached-2d12d0c6/summary.md) |

**RAM 121** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [1921.83](results/2026-11-23t23-40-43-811z-supertonic-3-webgpu-cached-c10684e1/summary.md) |

**RAM 122** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`e3f16709`](https://github.com/ngelik/tts-bench/commit/e3f1670996ee35c33c1bab0e120fdac68e7d98ac).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Ymelka Tiny Voca French F1 (FP32) | 21.35 | [1433.35](results/2026-11-25t18-24-26-920z-tiny-voca-french-cpu-cached-31cdb2cf/summary.md) | — |

**RAM 123** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1115.95](results/2026-11-25t20-26-29-289z-supertonic-3-cpu-cached-7074de76/summary.md) | — |

**RAM 124** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`4d44a9a6`](https://github.com/ngelik/tts-bench/commit/4d44a9a632462fbfb2958e1619904988c616287e).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Klein-TTS X1.5 Pro FP32 | 52.88 | [1287.70](results/2026-11-28t07-42-20-253z-klein-tts-x1.5-pro-cpu-warm-78d45f3f/summary.md) | [1873.79](results/2026-11-28t07-51-38-463z-klein-tts-x1.5-pro-webgpu-warm-3fb6077d/summary.md) |

**RAM 125** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3515.85](results/2026-11-28t15-24-05-840z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-250f1c94/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1448.43](results/2026-11-28t15-41-09-457z-lfm3-audio-2b-gguf-webgpu-warm-1a414088/summary.md) |

**RAM 126** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3946.22](results/2026-11-29t02-38-59-710z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-305bfc9c/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [2094.11](results/2026-11-29t02-56-17-333z-lfm3-omni-2b-gguf-webgpu-warm-35485dbf/summary.md) |

**RAM 127** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`659d2c9d`](https://github.com/ngelik/tts-bench/commit/659d2c9d0d744f6aa7fb2333e7598f6973a3cab9).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Sopro v2 Turbo | 509.82 | [1627.95](results/2026-11-29t11-39-33-276z-sopro-v2-turbo-cpu-warm-2be8a70f/summary.md) | [1668.63](results/2026-11-29t12-02-15-939z-sopro-v2-turbo-webgpu-warm-cea29069/summary.md) |

**RAM 128** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`7d3b2cca`](https://github.com/ngelik/tts-bench/commit/7d3b2cca9d331c0df0ab123436e579d13741f019).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | 838.60 | [1991.34](results/2026-11-30t10-16-31-230z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-9db15a8f/summary.md) | — |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | 1742.28 | — | [933.45](results/2026-11-30t11-08-49-990z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d041eeb4/summary.md) |

**RAM 129** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`08d34353`](https://github.com/ngelik/tts-bench/commit/08d3435333dfbd03cc69c96cf706a2cd183abf4d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Kokoro 82M FP32 | 325.53 | [2337.04](results/2026-11-30t22-52-51-755z-kokoro-82m-cpu-warm-7386c157/summary.md) | [633.81](results/2026-12-01t00-24-57-739z-kokoro-82m-webgpu-warm-118a1e99/summary.md) |

**RAM 130** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1170.74](results/2026-12-01t11-25-44-405z-zonos3-mini-webgpu-warm-67701b0f/summary.md) |

**RAM 131** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.89 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`3acd7c72`](https://github.com/ngelik/tts-bench/commit/3acd7c72815052d7906084b7a3e8ddde9d72d089).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | 905.67 | — | [1336.79](results/2026-12-01t23-08-17-491z-fun-cosyvoice3-0.5b-2512-webgpu-warm-11637fa0/summary.md) |

**RAM 132** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS french-nano (110,143 parameters) | 0.20 | [943.46](results/2026-12-15t21-49-30-580z-sano-web-french-nano-cpu-warm-5018bfff/summary.md) | — |

**RAM 133** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS french (1,565,324 parameters) | 3.13 | [701.00](results/2026-12-16t00-25-01-026z-sano-web-french-cpu-warm-7b5098aa/summary.md) | — |

**RAM 134** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`e1da29ce`](https://github.com/ngelik/tts-bench/commit/e1da29ceb3acddbacd4601fd7ed5647f03ef6c68).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Nano French Q8_0 + NeuCodec INT8 | 565.04 | [1907.96](results/2026-12-23t06-48-30-491z-neutts-nano-french-q8-cpu-warm-4f4de598/summary.md) | — |

**RAM 135** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`d1041541`](https://github.com/ngelik/tts-bench/commit/d1041541f252a594af71e25adc275d2e52c9d7d2).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Mini 1 Q8_0 | 78.54 | [1044.26](results/2026-12-23t18-02-31-681z-neutts-mini-1-cpu-warm-51030eae/summary.md) | — |

**RAM 136** · French (fr) · fixture `fr-article-v1` · 23757 characters / 108 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`a7796373`](https://github.com/ngelik/tts-bench/commit/a7796373066b08100752449f8437157f9d52a84c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| MeloTTS ONNX French (BERT disabled) | 170.61 | [1483.79](results/2026-12-26t04-50-13-455z-melotts-onnx-fr-cpu-warm-4177de81/summary.md) | [2071.64](results/2026-12-26t05-08-56-509z-melotts-onnx-fr-webgpu-warm-935309f2/summary.md) |

**RAM 137** · Gujarati (Latin) (gu-Latn) · fixture `gu-latn-article-v1` · 24553 characters / 112 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`16f21ef7`](https://github.com/ngelik/tts-bench/commit/16f21ef76aab881b34900cd9ed1044dfc00e25bf).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Gujarati INT6 (Jahnavi) | 2.64 | [1263.26](results/2026-11-25t09-02-50-546z-browser-voice-gu-int6-cpu-cached-c4b20952/summary.md) | — |

**RAM 138** · Gujarati (gu) · fixture `gu-article-v1` · 19600 characters / 89 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`e8c32454`](https://github.com/ngelik/tts-bench/commit/e8c324546f1ca848ccf39067d239a37717117df3).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Gujarati INT6 (Jahnavi) | 2.64 | [1216.90](results/2026-11-24t15-45-45-316z-browser-voice-gu-int6-cpu-cached-a8c23118/summary.md) | — |

**RAM 139** · Gujarati (gu) · fixture `gu-article-v1` · 19600 characters / 89 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1180.59](results/2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc/summary.md) |

**RAM 140** · Hebrew (he) · fixture `he-article-v1` · 15513 characters / 71 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`a1aee048`](https://github.com/ngelik/tts-bench/commit/a1aee0484c7096728d9512c1203a9d26123f7247).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Hebrew AH (FP32) | 332.97 | [1787.42](results/2026-11-23t10-51-27-655z-tiny-voca-he-cpu-cached-8423b493/summary.md) | [1639.21](results/2026-11-23t10-59-03-499z-tiny-voca-he-webgpu-cached-0c79c107/summary.md) |

**RAM 141** · Hebrew (he) · fixture `he-article-v1` · 15513 characters / 71 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3431.30](results/2026-11-28t15-54-01-951z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3440557c/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1127.65](results/2026-11-28t16-13-23-579z-lfm3-audio-2b-gguf-webgpu-warm-7193b241/summary.md) |

**RAM 142** · Hebrew (he) · fixture `he-article-v1` · 15513 characters / 71 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3735.57](results/2026-11-29t03-09-51-584z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4b8b740d/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1447.79](results/2026-11-29t03-29-06-303z-lfm3-omni-2b-gguf-webgpu-warm-9924e995/summary.md) |

**RAM 143** · Hebrew (he) · fixture `he-article-v1` · 15513 characters / 71 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1384.91](results/2026-12-01t14-16-32-290z-zonos3-mini-webgpu-warm-e90ad3e0/summary.md) |

**RAM 144** · Hebrew (he) · fixture `he-article-v1` · 15513 characters / 71 spans · M1 Pro (MacBook Pro) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`241961f7`](https://github.com/ngelik/tts-bench/commit/241961f7f52487f6f6bf79cfdb7f46b836a6d069).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Pitput (Hebrew, default style) | 22.84 | [1330.91](results/2026-12-08t00-01-16-895z-pitput-cpu-warm-37a7e4f0/summary.md) | — |

**RAM 145** · Hindi (Latin) (hi-Latn) · fixture `hi-latn-article-v1` · 23420 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`f10e2b58`](https://github.com/ngelik/tts-bench/commit/f10e2b58e6564c90d59631b375e8bcea0751d398).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Hindi INT6 (Ishwari) | 2.63 | [1139.48](results/2026-11-25t09-19-45-650z-browser-voice-hi-int6-cpu-cached-ac2a98a5/summary.md) | — |

**RAM 146** · Hindi (Latin) (hi-Latn) · fixture `hi-latn-article-v1` · 23420 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`e3ad67be`](https://github.com/ngelik/tts-bench/commit/e3ad67be16d0c62700c2b1fe38c70b3443492335).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Hindi INT7 (Ishwari) | 2.72 | [1045.89](results/2026-11-25t13-22-50-814z-browser-voice-hi-int7-cpu-cached-5fa986d9/summary.md) | — |

**RAM 147** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`a66c124f`](https://github.com/ngelik/tts-bench/commit/a66c124f6c100b246510469c4a6af0fb302c13d3).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Hindi Rasa Q8_0 | 11.14 | [902.36](results/2026-11-23t14-42-40-520z-tiny-voca-hindi-cpu-cached-9e823ef0/summary.md) | — |

**RAM 148** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2456.49](results/2026-11-23t23-55-42-620z-supertonic-3-webgpu-cached-99b794e4/summary.md) |

**RAM 149** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`5de138f9`](https://github.com/ngelik/tts-bench/commit/5de138f983475dc3af7f53ad691d43aeadcadbaf).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Hindi INT6 (Ishwari) | 2.63 | [1151.91](results/2026-11-24t22-38-51-135z-browser-voice-hi-int6-cpu-cached-6a5bbc54/summary.md) | — |

**RAM 150** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`3aee337c`](https://github.com/ngelik/tts-bench/commit/3aee337ce12dc3d7f941c174653a51bf4cc5f6df).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Hindi INT7 (Ishwari) | 2.72 | [1032.11](results/2026-11-25t03-06-15-648z-browser-voice-hi-int7-cpu-cached-d69eac8c/summary.md) | — |

**RAM 151** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1166.22](results/2026-11-26t04-57-06-238z-supertonic-3-cpu-cached-65bcaf7b/summary.md) | — |

**RAM 152** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`08d34353`](https://github.com/ngelik/tts-bench/commit/08d3435333dfbd03cc69c96cf706a2cd183abf4d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Kokoro 82M FP32 | 325.53 | [2444.84](results/2026-12-01t00-35-21-118z-kokoro-82m-cpu-warm-aca09dc2/summary.md) | [307.32](results/2026-12-01t02-21-56-402z-kokoro-82m-webgpu-warm-658fe511/summary.md) |

**RAM 153** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1120.69](results/2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369/summary.md) |

**RAM 154** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · Apple M1 Pro / 16 GiB · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`5f90c310`](https://github.com/ngelik/tts-bench/commit/5f90c310b5394c106e57312e99792d5552fc8f11).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Indic 30M Q8_0 | 39.33 | [1199.66](results/2026-12-07t15-26-08-706z-tiny-voca-indic-30m-cpu-warm-65fbbe79/summary.md) | — |

**RAM 155** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Hindi q8 | 74.55 | [825.27](results/2026-12-10t22-08-15-217z-phonon-40m-hi-cpu-warm-d522b95b/summary.md) | — |

**RAM 156** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS hindi-nano (109,630 parameters) | 0.20 | [948.03](results/2026-12-15t22-02-50-981z-sano-web-hindi-nano-cpu-warm-c1d527e1/summary.md) | — |

**RAM 157** · Hindi (hi) · fixture `hi-article-v1` · 19885 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS hindi (1,499,407 parameters) | 6.00 | [708.79](results/2026-12-16t02-07-47-309z-sano-web-hindi-cpu-warm-75595797/summary.md) | — |

**RAM 158** · Croatian (hr) · fixture `hr-article-v1` · 20119 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2211.87](results/2026-11-24t01-34-23-036z-supertonic-3-webgpu-cached-6ad90f02/summary.md) |

**RAM 159** · Croatian (hr) · fixture `hr-article-v1` · 20119 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1154.46](results/2026-11-26t20-42-25-520z-supertonic-3-cpu-cached-16c6f836/summary.md) | — |

**RAM 160** · Hungarian (hu) · fixture `hu-article-v1` · 21046 characters / 96 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2522.98](results/2026-11-24t01-42-13-590z-supertonic-3-webgpu-cached-66e11c48/summary.md) |

**RAM 161** · Hungarian (hu) · fixture `hu-article-v1` · 21046 characters / 96 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1304.03](results/2026-11-26t23-22-10-265z-supertonic-3-cpu-cached-6bf23da1/summary.md) | — |

**RAM 162** · Hungarian (hu) · fixture `hu-article-v1` · 21046 characters / 96 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1168.28](results/2026-12-01t13-17-48-217z-zonos3-mini-webgpu-warm-4d02170e/summary.md) |

**RAM 163** · Indonesian (id) · fixture `id-article-v1` · 22169 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2044.20](results/2026-11-24t01-49-49-723z-supertonic-3-webgpu-cached-24b9b3a3/summary.md) |

**RAM 164** · Indonesian (id) · fixture `id-article-v1` · 22169 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1401.49](results/2026-11-27t02-33-53-620z-supertonic-3-cpu-cached-32fae9ee/summary.md) | — |

**RAM 165** · Indonesian (id) · fixture `id-article-v1` · 22169 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1228.37](results/2026-12-01t14-29-17-518z-zonos3-mini-webgpu-warm-21c057f0/summary.md) |

**RAM 166** · Indonesian (id) · fixture `id-article-v1` · 22169 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS indonesian-nano (109,858 parameters) | 0.20 | [807.47](results/2026-12-15t21-53-15-001z-sano-web-indonesian-nano-cpu-warm-9a4c0408/summary.md) | — |

**RAM 167** · Indonesian (id) · fixture `id-article-v1` · 22169 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS indonesian (1,562,124 parameters) | 6.25 | [683.07](results/2026-12-15t23-48-22-761z-sano-web-indonesian-cpu-warm-fe6e9017/summary.md) | — |

**RAM 168** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`2f1f236b`](https://github.com/ngelik/tts-bench/commit/2f1f236b34a3baf9c5a442e87468809a38b335d0).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Italian 6.77M (Lorenzo) | 27.98 | [1386.86](results/2026-11-22t08-51-36-536z-tiny-voca-it-cpu-cached-a3d6a522/summary.md) | [1315.70](results/2026-11-22t08-54-27-327z-tiny-voca-it-webgpu-cached-bbcd5e49/summary.md) |

**RAM 169** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · Apple M1 Pro / 16 GiB · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`adeea4ac`](https://github.com/ngelik/tts-bench/commit/adeea4ac056330319f95e078066ba06501f0c7db).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Vocina Italian v1.0 INT8 | 8.54 | [1157.49](results/2026-11-22t10-04-36-379z-vocina-it-cpu-cached-9dff0e67/summary.md) | [1109.85](results/2026-11-22t10-05-53-145z-vocina-it-webgpu-cached-e0289f54/summary.md) |

**RAM 170** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [1653.63](results/2026-11-24t00-03-50-543z-supertonic-3-webgpu-cached-c8fc4aa9/summary.md) |

**RAM 171** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1207.10](results/2026-11-24t14-57-57-998z-supertonic-3-cpu-cached-1e189a1d/summary.md) | — |

**RAM 172** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`4d44a9a6`](https://github.com/ngelik/tts-bench/commit/4d44a9a632462fbfb2958e1619904988c616287e).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Klein-TTS X1.5 Pro FP32 | 52.88 | [1232.56](results/2026-11-28t07-52-43-749z-klein-tts-x1.5-pro-cpu-warm-a4a4c704/summary.md) | [1976.49](results/2026-11-28t08-02-26-332z-klein-tts-x1.5-pro-webgpu-warm-e751eab4/summary.md) |

**RAM 173** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3308.10](results/2026-11-28t16-26-22-012z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-46ab6916/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1270.60](results/2026-11-28t16-44-56-894z-lfm3-audio-2b-gguf-webgpu-warm-03b5f3a7/summary.md) |

**RAM 174** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3921.76](results/2026-11-29t03-43-11-396z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-0ad86077/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1998.10](results/2026-11-29t04-05-08-243z-lfm3-omni-2b-gguf-webgpu-warm-bbbe3f22/summary.md) |

**RAM 175** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`08d34353`](https://github.com/ngelik/tts-bench/commit/08d3435333dfbd03cc69c96cf706a2cd183abf4d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Kokoro 82M FP32 | 325.53 | [2074.35](results/2026-12-01t02-34-45-713z-kokoro-82m-cpu-warm-b23ce6a6/summary.md) | [545.39](results/2026-12-01t04-08-55-264z-kokoro-82m-webgpu-warm-c9b9cc6d/summary.md) |

**RAM 176** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1002.99](results/2026-12-01t11-48-52-576z-zonos3-mini-webgpu-warm-97ed6bc2/summary.md) |

**RAM 177** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.89 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`3acd7c72`](https://github.com/ngelik/tts-bench/commit/3acd7c72815052d7906084b7a3e8ddde9d72d089).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | 905.67 | — | [1807.02](results/2026-12-02t00-15-01-302z-fun-cosyvoice3-0.5b-2512-webgpu-warm-0fd1631c/summary.md) |

**RAM 178** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · M1 Pro (MacBook Pro) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`241961f7`](https://github.com/ngelik/tts-bench/commit/241961f7f52487f6f6bf79cfdb7f46b836a6d069).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Aria (Italian) | 7.10 | [1207.56](results/2026-12-07t23-35-31-294z-aria-it-cpu-warm-220a7759/summary.md) | — |

**RAM 179** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Italian q8 | 74.55 | [941.16](results/2026-12-10t22-18-32-908z-phonon-40m-it-cpu-warm-d83b6e17/summary.md) | — |

**RAM 180** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS italian-nano (110,143 parameters) | 0.20 | [954.64](results/2026-12-15t21-58-10-060z-sano-web-italian-nano-cpu-warm-4310a3a8/summary.md) | — |

**RAM 181** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS italian (1,565,484 parameters) | 3.13 | [701.61](results/2026-12-16t02-33-33-637z-sano-web-italian-cpu-warm-2263c4ef/summary.md) | — |
| SanoTTS italian-tiny (511,691 parameters) | 1.02 | [696.18](results/2026-12-15t22-42-34-224z-sano-web-italian-tiny-cpu-warm-eba097d4/summary.md) | — |

**RAM 182** · Italian (it) · fixture `it-article-v1` · 23584 characters / 107 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`d1041541`](https://github.com/ngelik/tts-bench/commit/d1041541f252a594af71e25adc275d2e52c9d7d2).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Mini 1 Q8_0 | 78.54 | [854.76](results/2026-12-23t20-20-57-417z-neutts-mini-1-cpu-warm-a042030a/summary.md) | — |

**RAM 183** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`a4f4eb67`](https://github.com/ngelik/tts-bench/commit/a4f4eb675cb3e1b64983438e80e3f565b1c7e3e1).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Japanese Tsukuyomi-chan P1 4.59M FP32 | 21.88 | [2213.53](results/2026-11-22t15-08-37-325z-tiny-voca-ja-tsukuyomi-chan-cpu-cached-06b65a15/summary.md) | — |

**RAM 184** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`a96392aa`](https://github.com/ngelik/tts-bench/commit/a96392aac7a5e80686a3b5507e5d4532da5d7bd9).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Japanese v3 F2 4.54M FP32 | 21.39 | [2256.86](results/2026-11-22t16-24-25-697z-tiny-voca-ja-v3-cpu-cached-b421da27/summary.md) | [2680.03](results/2026-11-22t16-26-03-040z-tiny-voca-ja-v3-webgpu-cached-b5525f44/summary.md) |

**RAM 185** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [1749.71](results/2026-11-23t23-14-59-200z-supertonic-3-webgpu-cached-1bfb447e/summary.md) |

**RAM 186** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1294.17](results/2026-11-25t01-10-09-848z-supertonic-3-cpu-cached-27b32a4c/summary.md) | — |

**RAM 187** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3385.18](results/2026-11-28t16-58-58-539z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-f3589b95/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1321.13](results/2026-11-28t17-13-47-337z-lfm3-audio-2b-gguf-webgpu-warm-9217333a/summary.md) |

**RAM 188** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [4150.05](results/2026-11-29t04-20-29-933z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-9ceda9e2/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1419.04](results/2026-11-29t04-36-57-665z-lfm3-omni-2b-gguf-webgpu-warm-4f2bfa77/summary.md) |

**RAM 189** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`90826352`](https://github.com/ngelik/tts-bench/commit/90826352b01e0e870877c953c2280e357828f770).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | 838.60 | [1947.22](results/2026-11-29t19-04-14-597z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-29320081/summary.md) | — |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | 1742.28 | — | [817.37](results/2026-11-29t19-54-20-150z-ming-3.0-tts-0.5b-gguf-webgpu-warm-eaa6f5de/summary.md) |

**RAM 190** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`08d34353`](https://github.com/ngelik/tts-bench/commit/08d3435333dfbd03cc69c96cf706a2cd183abf4d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Kokoro 82M FP32 | 325.53 | [1945.87](results/2026-12-01t04-19-52-922z-kokoro-82m-cpu-warm-c26aefb6/summary.md) | [808.08](results/2026-12-01t06-15-23-904z-kokoro-82m-webgpu-warm-2002f583/summary.md) |

**RAM 191** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1324.00](results/2026-12-01t13-53-37-463z-zonos3-mini-webgpu-warm-850f006a/summary.md) |

**RAM 192** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`3acd7c72`](https://github.com/ngelik/tts-bench/commit/3acd7c72815052d7906084b7a3e8ddde9d72d089).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | 905.67 | — | [1047.65](results/2026-12-01t17-42-27-798z-fun-cosyvoice3-0.5b-2512-webgpu-warm-e8827e95/summary.md) |

**RAM 193** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Japanese q8 | 74.55 | [1051.32](results/2026-12-10t22-27-48-881z-phonon-40m-ja-cpu-warm-cdf6be71/summary.md) | — |

**RAM 194** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`d1041541`](https://github.com/ngelik/tts-bench/commit/d1041541f252a594af71e25adc275d2e52c9d7d2).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Mini 1 Q8_0 | 78.54 | [1114.36](results/2026-12-23t21-54-59-123z-neutts-mini-1-cpu-warm-1bcb0acd/summary.md) | — |

**RAM 195** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`64d407d4`](https://github.com/ngelik/tts-bench/commit/64d407d4deeb202d49d2b9b6c226b88dde3e51c9).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| chibi-tts INT4 (yamato) | 9.87 | [873.90](results/2026-12-26t00-36-41-837z-chibi-tts-int4-cpu-warm-98e15605/summary.md) | — |
| Koyori-TTS Nano 2.0 (Koyori) | 1.64 | [871.33](results/2026-12-26t00-36-10-870z-koyori-tts-nano-cpu-warm-b290b2ee/summary.md) | — |

**RAM 196** · Japanese (ja) · fixture `ja-article-v1` · 8399 characters / 38 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`a7796373`](https://github.com/ngelik/tts-bench/commit/a7796373066b08100752449f8437157f9d52a84c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| MeloTTS ONNX Japanese (BERT disabled) | 177.37 | [1818.93](results/2026-12-26t03-30-23-402z-melotts-onnx-ja-cpu-warm-0059d096/summary.md) | [2279.00](results/2026-12-26t03-52-08-078z-melotts-onnx-ja-webgpu-warm-9b371507/summary.md) |

**RAM 197** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`fff67d3b`](https://github.com/ngelik/tts-bench/commit/fff67d3bc4d836adcb1e87671d8a91c18c7f886c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Korean TTS (KSS / Dizione F2) | 21.44 | [1404.27](results/2026-11-22t13-29-25-009z-korean-tts-cpu-cached-220ed6ed/summary.md) | [1560.08](results/2026-11-22t13-31-07-961z-korean-tts-webgpu-cached-664fbb39/summary.md) |

**RAM 198** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [1507.63](results/2026-11-23t23-09-01-964z-supertonic-3-webgpu-cached-fe1f93cf/summary.md) |

**RAM 199** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1335.34](results/2026-11-24t21-33-09-638z-supertonic-3-cpu-cached-acf859f4/summary.md) | — |

**RAM 200** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3214.19](results/2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1312.18](results/2026-11-28t17-37-25-141z-lfm3-audio-2b-gguf-webgpu-warm-df997bd9/summary.md) |

**RAM 201** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3880.05](results/2026-11-29t04-47-12-916z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3dfc7d34/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1702.69](results/2026-11-29t05-05-07-409z-lfm3-omni-2b-gguf-webgpu-warm-0e69feb3/summary.md) |

**RAM 202** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`90826352`](https://github.com/ngelik/tts-bench/commit/90826352b01e0e870877c953c2280e357828f770).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | 838.60 | [1974.86](results/2026-11-29t23-50-37-250z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-361f3690/summary.md) | — |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | 1742.28 | — | [940.06](results/2026-11-30t00-23-22-179z-ming-3.0-tts-0.5b-gguf-webgpu-warm-51f919ce/summary.md) |

**RAM 203** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1063.52](results/2026-12-01t14-00-59-930z-zonos3-mini-webgpu-warm-ac5c1c28/summary.md) |

**RAM 204** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`3acd7c72`](https://github.com/ngelik/tts-bench/commit/3acd7c72815052d7906084b7a3e8ddde9d72d089).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | 905.67 | — | [721.46](results/2026-12-01t19-30-45-881z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d8edd7ac/summary.md) |

**RAM 205** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Korean q8 | 74.55 | [1127.81](results/2026-12-10t22-37-35-030z-phonon-40m-ko-cpu-warm-2ff836e6/summary.md) | — |

**RAM 206** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`d1041541`](https://github.com/ngelik/tts-bench/commit/d1041541f252a594af71e25adc275d2e52c9d7d2).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Mini 1 Q8_0 | 78.54 | [925.45](results/2026-12-23t20-57-07-194z-neutts-mini-1-cpu-warm-964c0ac1/summary.md) | — |

**RAM 207** · Korean (ko) · fixture `ko-article-v1` · 10196 characters / 47 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`a7796373`](https://github.com/ngelik/tts-bench/commit/a7796373066b08100752449f8437157f9d52a84c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| MeloTTS ONNX Korean (BERT disabled) | 170.61 | [1834.12](results/2026-12-26t03-56-24-649z-melotts-onnx-ko-cpu-warm-f4b4918b/summary.md) | [1336.08](results/2026-12-26t04-19-07-266z-melotts-onnx-ko-webgpu-warm-11491ba6/summary.md) |

**RAM 208** · Ganda (lg) · fixture `lg-article-v1` · 25641 characters / 117 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`abf55cec`](https://github.com/ngelik/tts-bench/commit/abf55cecbaff617762d6bfdd4a3b47ad231fc414).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Luganda F2 | 21.39 | [1331.39](results/2026-11-24t12-31-43-246z-tiny-voca-lg-cpu-cached-16b52b0e/summary.md) | [1960.43](results/2026-11-24t12-33-35-723z-tiny-voca-lg-webgpu-cached-c370a27e/summary.md) |

**RAM 209** · Lithuanian (lt) · fixture `lt-article-v1` · 19776 characters / 90 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [1961.64](results/2026-11-24t02-05-42-097z-supertonic-3-webgpu-cached-25f28ae1/summary.md) |

**RAM 210** · Lithuanian (lt) · fixture `lt-article-v1` · 19776 characters / 90 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1281.22](results/2026-11-27t05-17-11-789z-supertonic-3-cpu-cached-6c2d341e/summary.md) | — |

**RAM 211** · Latvian (lv) · fixture `lv-article-v1` · 20096 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2326.39](results/2026-11-24t02-13-39-552z-supertonic-3-webgpu-cached-8d3b137f/summary.md) |

**RAM 212** · Latvian (lv) · fixture `lv-article-v1` · 20096 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1239.61](results/2026-11-27t10-12-12-701z-supertonic-3-cpu-cached-8ccb70c1/summary.md) | — |

**RAM 213** · Malayalam (Latin) (ml-Latn) · fixture `ml-latn-article-v1` · 25594 characters / 116 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`81226177`](https://github.com/ngelik/tts-bench/commit/8122617761575975dca03057140e7c33481d5b98).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Malayalam INT6 (Jahnavi) | 2.62 | [1256.22](results/2026-11-25t17-50-52-466z-browser-voice-ml-int6-cpu-cached-b903df88/summary.md) | — |

**RAM 214** · Malayalam (ml) · fixture `ml-article-v1` · 23011 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`0c5a1a00`](https://github.com/ngelik/tts-bench/commit/0c5a1a00e43aaa0976a98425a3f82f5fe0a4c4ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tui Voice Mini Malayalam F2 (FP32) | 21.39 | [1256.27](results/2026-11-23t15-46-19-544z-tui-voice-mini-ml-cpu-cached-457bf385/summary.md) | [2068.65](results/2026-11-23t15-47-58-087z-tui-voice-mini-ml-webgpu-cached-1aa0b577/summary.md) |

**RAM 215** · Malayalam (ml) · fixture `ml-article-v1` · 23011 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`b5f7429e`](https://github.com/ngelik/tts-bench/commit/b5f7429ea828f0be1a16b194edbbddbffb9f77ab).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Malayalam INT6 (Jahnavi) | 2.62 | [1055.20](results/2026-11-25t06-05-14-820z-browser-voice-ml-int6-cpu-cached-5ff5cd42/summary.md) | — |

**RAM 216** · Malayalam (ml) · fixture `ml-article-v1` · 23011 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1251.88](results/2026-12-01t15-07-42-857z-zonos3-mini-webgpu-warm-605e49e2/summary.md) |

**RAM 217** · Norwegian Bokmål (nb) · fixture `nb-article-v1` · 20596 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Norwegian q8 | 74.55 | [1104.82](results/2026-12-10t22-45-58-649z-phonon-40m-no-cpu-warm-d52439ff/summary.md) | — |

**RAM 218** · Nepali (ne) · fixture `ne-article-v1` · 18492 characters / 84 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS nepali-nano (110,143 parameters) | 0.20 | [940.09](results/2026-12-15t22-01-42-570z-sano-web-nepali-nano-cpu-warm-e4752351/summary.md) | — |

**RAM 219** · Nepali (ne) · fixture `ne-article-v1` · 18492 characters / 84 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS nepali (1,474,771 parameters) | 5.90 | [699.33](results/2026-12-16t01-44-19-279z-sano-web-nepali-cpu-warm-3bf34a8d/summary.md) | — |

**RAM 220** · Dutch (nl) · fixture `nl-article-v1` · 22195 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2155.48](results/2026-11-24t02-21-07-913z-supertonic-3-webgpu-cached-d34102e6/summary.md) |

**RAM 221** · Dutch (nl) · fixture `nl-article-v1` · 22195 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`3475b20a`](https://github.com/ngelik/tts-bench/commit/3475b20aa29d57a51c84c81ae8a04a9f3a7bd31a).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Dutch Alex (calibrated FP32) | 22.47 | [error](results/2026-11-25t12-44-47-589z-tiny-voca-nl-cpu-cached-056508b8/summary.md) | — |

**RAM 222** · Dutch (nl) · fixture `nl-article-v1` · 22195 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1316.74](results/2026-11-27t12-40-23-454z-supertonic-3-cpu-cached-2df0f0f2/summary.md) | — |

**RAM 223** · Dutch (nl) · fixture `nl-article-v1` · 22195 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3031.88](results/2026-11-28t17-47-42-540z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-9e3846bb/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1251.09](results/2026-11-28t18-30-39-918z-lfm3-audio-2b-gguf-webgpu-warm-719e682c/summary.md) |

**RAM 224** · Dutch (nl) · fixture `nl-article-v1` · 22195 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [4092.02](results/2026-11-29t05-16-55-977z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-66a62a7a/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1773.29](results/2026-11-29t05-40-00-632z-lfm3-omni-2b-gguf-webgpu-warm-65cc2056/summary.md) |

**RAM 225** · Dutch (nl) · fixture `nl-article-v1` · 22195 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [972.46](results/2026-12-01t12-04-38-311z-zonos3-mini-webgpu-warm-2361edc6/summary.md) |

**RAM 226** · Dutch (nl) · fixture `nl-article-v1` · 22195 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Dutch q8 | 74.55 | [860.76](results/2026-12-10t21-47-31-664z-phonon-40m-nl-cpu-warm-b9350f22/summary.md) | — |

**RAM 227** · Polish (pl) · fixture `pl-article-v1` · 21375 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`5e0212f8`](https://github.com/ngelik/tts-bench/commit/5e0212f8277c154901925f9d13d5306ecc976039).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Słyszę Głosy V1 (Polish F) | 21.37 | [1775.70](results/2026-11-22t17-39-35-755z-slyszeglosy-v1-cpu-cached-b5986119/summary.md) | [1637.74](results/2026-11-22t17-40-49-290z-slyszeglosy-v1-webgpu-cached-4bba2e66/summary.md) |

**RAM 228** · Polish (pl) · fixture `pl-article-v1` · 21375 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2503.45](results/2026-11-24t00-11-51-193z-supertonic-3-webgpu-cached-6da1f956/summary.md) |

**RAM 229** · Polish (pl) · fixture `pl-article-v1` · 21375 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1317.51](results/2026-11-25t05-16-42-498z-supertonic-3-cpu-cached-5ebb0893/summary.md) | — |

**RAM 230** · Polish (pl) · fixture `pl-article-v1` · 21375 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3138.14](results/2026-11-28t18-45-37-341z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-de662814/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1259.61](results/2026-11-28t19-22-23-696z-lfm3-audio-2b-gguf-webgpu-warm-79cfc00a/summary.md) |

**RAM 231** · Polish (pl) · fixture `pl-article-v1` · 21375 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [2874.86](results/2026-11-29t05-55-41-641z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-f7cea098/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1371.40](results/2026-11-29t06-18-00-957z-lfm3-omni-2b-gguf-webgpu-warm-03877523/summary.md) |

**RAM 232** · Polish (pl) · fixture `pl-article-v1` · 21375 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1239.70](results/2026-12-01t12-11-34-461z-zonos3-mini-webgpu-warm-49a5be30/summary.md) |

**RAM 233** · Polish (pl) · fixture `pl-article-v1` · 21375 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Polish q8 | 74.55 | [1099.79](results/2026-12-10t22-54-23-287z-phonon-40m-pl-cpu-warm-51f32fce/summary.md) | — |

**RAM 234** · Polish (pl) · fixture `pl-article-v1` · 21375 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS polish (1,565,324 parameters) | 3.13 | [579.37](results/2026-12-15t23-04-58-554z-sano-web-polish-cpu-warm-f5e63814/summary.md) | — |

**RAM 235** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`a1f52276`](https://github.com/ngelik/tts-bench/commit/a1f52276803d69fde8e4d77456066d2ebd04da07).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Brazilian Portuguese F_s4 (FP32) | 21.37 | [1399.84](results/2026-11-23t02-17-55-289z-tiny-voca-ptbr-cpu-cached-0493d237/summary.md) | [1541.30](results/2026-11-23t02-19-38-670z-tiny-voca-ptbr-webgpu-cached-198bbe62/summary.md) |

**RAM 236** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`5576650c`](https://github.com/ngelik/tts-bench/commit/5576650cfde71cb70cea0f3bc8766c7094e767de).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Brazilian Portuguese F (Haple Kokoro, FP32) | 21.37 | [1216.17](results/2026-11-23t03-25-43-217z-tiny-voca-ptbr-kokoro-cpu-cached-95ba9870/summary.md) | [1846.59](results/2026-11-23t03-27-04-807z-tiny-voca-ptbr-kokoro-webgpu-cached-469b132c/summary.md) |

**RAM 237** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`5bbac603`](https://github.com/ngelik/tts-bench/commit/5bbac603e361df0789e4a1a72f30d5fc9f1c7143).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Broca Brazilian Portuguese F1 (FP32) | 21.37 | [1784.97](results/2026-11-23t04-19-09-670z-tiny-broca-cpu-cached-f872e621/summary.md) | [1661.23](results/2026-11-23t04-20-40-410z-tiny-broca-webgpu-cached-44cca439/summary.md) |

**RAM 238** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [1984.03](results/2026-11-23t22-58-56-802z-supertonic-3-webgpu-cached-6fb7e7d0/summary.md) |

**RAM 239** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1093.26](results/2026-11-25t23-08-47-178z-supertonic-3-cpu-cached-be329ea4/summary.md) | — |

**RAM 240** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [2974.58](results/2026-11-28t19-36-47-058z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-6c589a2b/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1118.73](results/2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e/summary.md) |

**RAM 241** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3268.47](results/2026-11-29t06-33-37-828z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-a6e5c627/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1949.97](results/2026-11-29t06-56-51-923z-lfm3-omni-2b-gguf-webgpu-warm-45d80892/summary.md) |

**RAM 242** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`659d2c9d`](https://github.com/ngelik/tts-bench/commit/659d2c9d0d744f6aa7fb2333e7598f6973a3cab9).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Sopro v2 Turbo | 509.82 | [1644.23](results/2026-11-29t10-53-12-515z-sopro-v2-turbo-cpu-warm-f51b1afa/summary.md) | [1858.45](results/2026-11-29t11-18-28-218z-sopro-v2-turbo-webgpu-warm-77a8b331/summary.md) |

**RAM 243** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`08d34353`](https://github.com/ngelik/tts-bench/commit/08d3435333dfbd03cc69c96cf706a2cd183abf4d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Kokoro 82M FP32 | 325.53 | [2450.70](results/2026-12-01t06-29-13-862z-kokoro-82m-cpu-warm-03dbedb8/summary.md) | [556.80](results/2026-12-01t07-58-26-031z-kokoro-82m-webgpu-warm-b1e1ae26/summary.md) |

**RAM 244** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1042.08](results/2026-12-01t11-56-48-112z-zonos3-mini-webgpu-warm-1b09c89a/summary.md) |

**RAM 245** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS portuguese (1,565,324 parameters) | 3.13 | [428.34](results/2026-12-16t00-54-24-078z-sano-web-portuguese-cpu-warm-ef88ed66/summary.md) | — |
| SanoTTS portuguese-tiny (511,611 parameters) | 1.02 | [866.50](results/2026-12-15t22-09-29-127z-sano-web-portuguese-tiny-cpu-warm-cd27e84c/summary.md) | — |

**RAM 246** · Brazilian Portuguese (pt-BR) · fixture `pt-br-article-v1` · 22164 characters / 101 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`d1041541`](https://github.com/ngelik/tts-bench/commit/d1041541f252a594af71e25adc275d2e52c9d7d2).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Mini 1 Q8_0 | 78.54 | [913.54](results/2026-12-23t19-44-38-747z-neutts-mini-1-cpu-warm-140f1a64/summary.md) | — |

**RAM 247** · European Portuguese (pt-PT) · fixture `pt-pt-article-v1` · 23265 characters / 106 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`2581937c`](https://github.com/ngelik/tts-bench/commit/2581937c17b500bda80cb158cd86a0c804149026).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca European Portuguese F3 (FP32) | 21.37 | [1086.49](results/2026-11-24t12-05-03-409z-tiny-voca-ptpt-cpu-cached-fab0d37b/summary.md) | [1450.63](results/2026-11-24t12-06-19-233z-tiny-voca-ptpt-webgpu-cached-639c3866/summary.md) |

**RAM 248** · Romanian (ro) · fixture `ro-article-v1` · 21543 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2330.51](results/2026-11-24t02-28-55-526z-supertonic-3-webgpu-cached-1184377d/summary.md) |

**RAM 249** · Romanian (ro) · fixture `ro-article-v1` · 21543 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1146.32](results/2026-11-27t15-26-54-039z-supertonic-3-cpu-cached-dc944114/summary.md) | — |

**RAM 250** · Romanian (ro) · fixture `ro-article-v1` · 21543 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1215.93](results/2026-12-01t13-24-51-689z-zonos3-mini-webgpu-warm-af2acd0c/summary.md) |

**RAM 251** · Romanian (ro) · fixture `ro-article-v1` · 21543 characters / 98 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS romanian (1,565,164 parameters) | 3.13 | [650.20](results/2026-12-15t22-48-19-975z-sano-web-romanian-cpu-warm-ece94f79/summary.md) | — |
| SanoTTS romanian-tiny (511,531 parameters) | 1.02 | [737.41](results/2026-12-15t22-14-51-926z-sano-web-romanian-tiny-cpu-warm-8ca5de24/summary.md) | — |

**RAM 252** · Russian (ru) · fixture `ru-article-v1` · 20732 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`b61a139d`](https://github.com/ngelik/tts-bench/commit/b61a139d470464f8bbbd0e9088242122f0a21d80).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Russian M | 21.37 | [1892.80](results/2026-11-22t18-41-07-258z-tiny-voca-ru-cpu-cached-fa5685ae/summary.md) | [1696.58](results/2026-11-22t18-42-27-395z-tiny-voca-ru-webgpu-cached-58ba502e/summary.md) |

**RAM 253** · Russian (ru) · fixture `ru-article-v1` · 20732 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2631.20](results/2026-11-24t00-19-18-776z-supertonic-3-webgpu-cached-3c6fd771/summary.md) |

**RAM 254** · Russian (ru) · fixture `ru-article-v1` · 20732 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1253.87](results/2026-11-25t08-20-22-125z-supertonic-3-cpu-cached-f21f0255/summary.md) | — |

**RAM 255** · Russian (ru) · fixture `ru-article-v1` · 20732 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1173.46](results/2026-12-01t12-18-58-253z-zonos3-mini-webgpu-warm-1fbeb04c/summary.md) |

**RAM 256** · Russian (ru) · fixture `ru-article-v1` · 20732 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.89 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`3acd7c72`](https://github.com/ngelik/tts-bench/commit/3acd7c72815052d7906084b7a3e8ddde9d72d089).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | 905.67 | — | [1147.85](results/2026-12-02t01-24-55-358z-fun-cosyvoice3-0.5b-2512-webgpu-warm-5935d36b/summary.md) |

**RAM 257** · Russian (ru) · fixture `ru-article-v1` · 20732 characters / 95 spans · M1 Pro (MacBook Pro) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`241961f7`](https://github.com/ngelik/tts-bench/commit/241961f7f52487f6f6bf79cfdb7f46b836a6d069).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Vanya v0.4.14 (M1) | 43.79 | [1462.97](results/2026-12-07t23-46-45-617z-tiny-vanya-cpu-warm-579eff17/summary.md) | — |

**RAM 258** · Russian (ru) · fixture `ru-article-v1` · 20732 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS russian-nano (109,288 parameters) | 0.20 | [792.23](results/2026-12-15t21-54-46-876z-sano-web-russian-nano-cpu-warm-54bc1b44/summary.md) | — |
| SanoTTS russian-tiny (512,331 parameters) | 1.03 | [983.02](results/2026-12-15t22-04-11-927z-sano-web-russian-tiny-cpu-warm-5da120ac/summary.md) | — |

**RAM 259** · Russian (ru) · fixture `ru-article-v1` · 20732 characters / 95 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS russian (1,566,764 parameters) | 3.13 | [789.53](results/2026-12-16t02-19-02-736z-sano-web-russian-cpu-warm-9543c2a2/summary.md) | — |

**RAM 260** · Sanskrit (sa) · fixture `sa-article-v1` · 19801 characters / 90 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`7f6c1496`](https://github.com/ngelik/tts-bench/commit/7f6c1496053453747bbb47b4f6af6ac041ecc6eb).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Alpa (Sanskrit) | 22.55 | [1151.19](results/2026-11-23t18-31-41-474z-alpa-sanskrit-cpu-cached-9318014f/summary.md) | [2207.11](results/2026-11-23t18-34-23-366z-alpa-sanskrit-webgpu-cached-3b277786/summary.md) |

**RAM 261** · Sinhala (si) · fixture `si-article-v1` · 19752 characters / 90 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`65036acb`](https://github.com/ngelik/tts-bench/commit/65036acbd399d20db9dbea6c4ce74254f5a26d54).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Sinhala M1 / F1 | 21.38 | [1106.62](results/2026-11-24t16-33-56-405z-tiny-voca-sinhala-cpu-cached-8c41cc9f/summary.md) | — |

**RAM 262** · Slovak (sk) · fixture `sk-article-v1` · 19232 characters / 88 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [1690.69](results/2026-11-24t02-44-06-587z-supertonic-3-webgpu-cached-c38e2e15/summary.md) |

**RAM 263** · Slovak (sk) · fixture `sk-article-v1` · 19232 characters / 88 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1154.18](results/2026-11-27t18-04-34-610z-supertonic-3-cpu-cached-6900a9ff/summary.md) | — |

**RAM 264** · Slovak (sk) · fixture `sk-article-v1` · 19232 characters / 88 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1238.33](results/2026-12-01t13-32-29-159z-zonos3-mini-webgpu-warm-9c94c161/summary.md) |

**RAM 265** · Slovenian (sl) · fixture `sl-article-v1` · 20301 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2347.30](results/2026-11-24t02-51-56-223z-supertonic-3-webgpu-cached-40cab55c/summary.md) |

**RAM 266** · Slovenian (sl) · fixture `sl-article-v1` · 20301 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1222.05](results/2026-11-27t20-46-35-183z-supertonic-3-cpu-cached-fb134bfa/summary.md) | — |

**RAM 267** · Swedish (sv) · fixture `sv-article-v1` · 20264 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2351.43](results/2026-11-24t02-59-31-506z-supertonic-3-webgpu-cached-1aa9ed2c/summary.md) |

**RAM 268** · Swedish (sv) · fixture `sv-article-v1` · 20264 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1307.15](results/2026-11-27t23-17-02-312z-supertonic-3-cpu-cached-12c0c089/summary.md) | — |

**RAM 269** · Swedish (sv) · fixture `sv-article-v1` · 20264 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3059.36](results/2026-11-28t20-49-36-777z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3fe5db25/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [762.97](results/2026-11-28t21-08-20-368z-lfm3-audio-2b-gguf-webgpu-warm-4a6c79a6/summary.md) |

**RAM 270** · Swedish (sv) · fixture `sv-article-v1` · 20264 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3999.04](results/2026-11-29t07-47-43-759z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3fc0400c/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1510.72](results/2026-11-29t08-09-10-314z-lfm3-omni-2b-gguf-webgpu-warm-692f7ce7/summary.md) |

**RAM 271** · Swedish (sv) · fixture `sv-article-v1` · 20264 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1200.42](results/2026-12-01t12-26-51-969z-zonos3-mini-webgpu-warm-d6e64539/summary.md) |

**RAM 272** · Swedish (sv) · fixture `sv-article-v1` · 20264 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`dd47bd2c`](https://github.com/ngelik/tts-bench/commit/dd47bd2c5e66b49ccec3cfc37ad17a65da275326).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Phonon 40M Swedish q8 | 74.55 | [1131.82](results/2026-12-10t23-04-38-750z-phonon-40m-sv-cpu-warm-9958526a/summary.md) | — |

**RAM 273** · Swahili (sw) · fixture `sw-article-v1` · 23917 characters / 109 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`ac0cebd5`](https://github.com/ngelik/tts-bench/commit/ac0cebd561863f8bb27411b6d01453fe99c842a1).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Kiswahili | 21.39 | [1273.60](results/2026-11-23t17-25-31-201z-tiny-voca-swahili-cpu-cached-3675422b/summary.md) | [2314.90](results/2026-11-23t17-27-46-135z-tiny-voca-swahili-webgpu-cached-3e15b3f0/summary.md) |

**RAM 274** · Telugu (Latin) (te-Latn) · fixture `te-latn-article-v1` · 24747 characters / 113 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`8ee165d1`](https://github.com/ngelik/tts-bench/commit/8ee165d13083d9f6fa75bcf731421c2fb6dac98f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Telugu preview INT8 (Sreekar) | 2.77 | [1231.75](results/2026-11-25t18-08-12-521z-browser-voice-te-preview-int8-cpu-cached-91e47a8f/summary.md) | — |

**RAM 275** · Telugu (te) · fixture `te-article-v1` · 20486 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`4166ea62`](https://github.com/ngelik/tts-bench/commit/4166ea62b50b3f7a0e4234ecb2a667f6b3a78edd).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Browser Voice Telugu preview INT8 (Sreekar) | 2.77 | [1141.23](results/2026-11-24t19-44-02-537z-browser-voice-te-preview-int8-cpu-cached-07d62f5a/summary.md) | — |

**RAM 276** · Telugu (te) · fixture `te-article-v1` · 20486 characters / 93 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1178.71](results/2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8/summary.md) |

**RAM 277** · Turkish (tr) · fixture `tr-article-v1` · 20679 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`fe8f6690`](https://github.com/ngelik/tts-bench/commit/fe8f66909ca808473dac4ceb56dc36e23ec44943).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Zerre TTS ~4.5M INT8 (Turkish, SES-A) | 8.55 | [1322.87](results/2026-11-22t11-14-02-780z-zerre-tts-cpu-cached-4c204eed/summary.md) | [1221.60](results/2026-11-22t11-15-27-394z-zerre-tts-webgpu-cached-2baa29d6/summary.md) |

**RAM 278** · Turkish (tr) · fixture `tr-article-v1` · 20679 characters / 94 spans · Apple M1 Pro / 16 GiB · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`2c2716b5`](https://github.com/ngelik/tts-bench/commit/2c2716b5482c5bcbe094fa7a11a0c30ce0fca318).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Clarvia TTS Tiny 4.54M FP32 (Turkish, female_1) | 21.38 | [1096.66](results/2026-11-22t12-07-05-151z-clarvia-tts-tiny-cpu-cached-0255b0f5/summary.md) | [1067.00](results/2026-11-22t12-08-18-105z-clarvia-tts-tiny-webgpu-cached-d6879c29/summary.md) |

**RAM 279** · Turkish (tr) · fixture `tr-article-v1` · 20679 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2362.78](results/2026-11-24t00-26-32-809z-supertonic-3-webgpu-cached-9dcec036/summary.md) |

**RAM 280** · Turkish (tr) · fixture `tr-article-v1` · 20679 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1161.73](results/2026-11-24t18-37-52-142z-supertonic-3-cpu-cached-cfe5706d/summary.md) | — |

**RAM 281** · Turkish (tr) · fixture `tr-article-v1` · 20679 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [2978.52](results/2026-11-28t21-22-02-497z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-fa132616/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [997.35](results/2026-11-28t21-41-24-826z-lfm3-audio-2b-gguf-webgpu-warm-c46cd259/summary.md) |

**RAM 282** · Turkish (tr) · fixture `tr-article-v1` · 20679 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`8c03b274`](https://github.com/ngelik/tts-bench/commit/8c03b2741652997461b42deec26cd0e07c894d69).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3642.80](results/2026-11-29t08-23-41-962z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-ce76476f/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1803.35](results/2026-11-29t08-42-33-981z-lfm3-omni-2b-gguf-webgpu-warm-06012f57/summary.md) |

**RAM 283** · Turkish (tr) · fixture `tr-article-v1` · 20679 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1251.13](results/2026-12-01t12-33-28-111z-zonos3-mini-webgpu-warm-0316d76c/summary.md) |

**RAM 284** · Turkish (tr) · fixture `tr-article-v1` · 20679 characters / 94 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS turkish (1,562,284 parameters) | 3.13 | [708.85](results/2026-12-16t01-53-48-309z-sano-web-turkish-cpu-warm-cbb633b8/summary.md) | — |
| SanoTTS turkish-tiny (510,091 parameters) | 1.02 | [741.90](results/2026-12-15t22-24-55-975z-sano-web-turkish-tiny-cpu-warm-40444408/summary.md) | — |

**RAM 285** · Ukrainian (uk) · fixture `uk-article-v1` · 19980 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB, native arm64; macOS 26.6.2) · Google Chrome 157.0.8103.40 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`9870c198`](https://github.com/ngelik/tts-bench/commit/9870c198651481dfed69ece7dc7bb88d870edabd).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Serhiy 0.58M (Ukrainian) | 2.34 | [1085.64](results/2026-11-20t23-20-52-422z-ua-serhiy-0p58m-cpu-cached-54c94956/summary.md) | [1964.76](results/2026-11-20t23-22-14-572z-ua-serhiy-0p58m-webgpu-cached-ac55e923/summary.md) |

**RAM 286** · Ukrainian (uk) · fixture `uk-article-v1` · 19980 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`c5ef9de0`](https://github.com/ngelik/tts-bench/commit/c5ef9de02620c7c5ec3c04d5f2aea101957939ae).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2380.50](results/2026-11-24t00-33-30-480z-supertonic-3-webgpu-cached-b59ecd55/summary.md) |

**RAM 287** · Ukrainian (uk) · fixture `uk-article-v1` · 19980 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1206.82](results/2026-11-24t11-23-00-524z-supertonic-3-cpu-cached-d26260ba/summary.md) | — |

**RAM 288** · Ukrainian (uk) · fixture `uk-article-v1` · 19980 characters / 92 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1419.92](results/2026-12-01t12-40-15-798z-zonos3-mini-webgpu-warm-a1bf790a/summary.md) |

**RAM 289** · Urdu (Latin) (ur-Latn) · fixture `ur-latn-article-v1` · 22486 characters / 103 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`54408783`](https://github.com/ngelik/tts-bench/commit/54408783d9ba80b002a90ebb8106bb03ba43176f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Urdu M2 (FP32) | 21.42 | [1162.48](results/2026-11-23t16-32-52-620z-tiny-urdu-cpu-cached-fe4688d8/summary.md) | [2062.64](results/2026-11-23t16-34-15-251z-tiny-urdu-webgpu-cached-faf31c2f/summary.md) |

**RAM 290** · Uzbek (uz) · fixture `uz-article-v1` · 23088 characters / 105 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`007f6ae5`](https://github.com/ngelik/tts-bench/commit/007f6ae5d51aa27b8f9323a862bd56eed152a0eb).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Uzbek Navoiy M2 | 21.36 | [1156.10](results/2026-11-24t19-26-33-960z-tiny-voca-uz-navoiy-cpu-cached-ac44d22a/summary.md) | [1810.60](results/2026-11-24t19-27-57-522z-tiny-voca-uz-navoiy-webgpu-cached-6d4c9180/summary.md) |

**RAM 291** · Vietnamese (vi) · fixture `vi-article-v1` · 19900 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 157.0.8103.79 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`448eba53`](https://github.com/ngelik/tts-bench/commit/448eba5382c28247e98d389e151a1983a109d8ce).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | — | [2080.95](results/2026-11-24t03-08-08-828z-supertonic-3-webgpu-cached-9f90ae40/summary.md) |

**RAM 292** · Vietnamese (vi) · fixture `vi-article-v1` · 19900 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`42f5d466`](https://github.com/ngelik/tts-bench/commit/42f5d466737d91eb9a524ab1b01171e761740b2f).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Supertonic 3 FP32 (M3) | 398.08 | [1260.30](results/2026-11-28t02-19-02-602z-supertonic-3-cpu-cached-c61025d3/summary.md) | — |

**RAM 293** · Vietnamese (vi) · fixture `vi-article-v1` · 19900 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1149.88](results/2026-12-01t14-23-09-408z-zonos3-mini-webgpu-warm-863929dc/summary.md) |

**RAM 294** · Vietnamese (vi) · fixture `vi-article-v1` · 19900 characters / 91 spans · M1 Pro (MacBook Pro) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`241961f7`](https://github.com/ngelik/tts-bench/commit/241961f7f52487f6f6bf79cfdb7f46b836a6d069).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| TinyVoca-Vi v0.2.2 (Quỳnh Anh) | 14.33 | [1136.43](results/2026-12-07t23-43-27-638z-tiny-voca-vi-cpu-warm-05dd7828/summary.md) | — |

**RAM 295** · Vietnamese (vi) · fixture `vi-article-v1` · 19900 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.59 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS vietnamese-nano (110,143 parameters) | 0.20 | [760.43](results/2026-12-15t21-48-25-354z-sano-web-vietnamese-nano-cpu-warm-2a758b02/summary.md) | — |

**RAM 296** · Vietnamese (vi) · fixture `vi-article-v1` · 19900 characters / 91 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS vietnamese (1,565,484 parameters) | 6.26 | [800.93](results/2026-12-16t01-33-41-690z-sano-web-vietnamese-cpu-warm-0b8b7238/summary.md) | — |

**RAM 297** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-cached-v1-resources · 1 full article(s) per measured cell · source [`939917ac`](https://github.com/ngelik/tts-bench/commit/939917ac5bc6b4e310a5ad6a49b485120d929a5a).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Blue-Buff Tiny Voca Mandarin F | 21.41 | [1543.39](results/2026-11-24t23-18-48-694z-tiny-voca-zh-blue-buff-cpu-cached-b6713c39/summary.md) | [1883.41](results/2026-11-24t23-20-26-972z-tiny-voca-zh-blue-buff-webgpu-cached-287ac381/summary.md) |

**RAM 298** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f0f5a867`](https://github.com/ngelik/tts-bench/commit/f0f5a8675310c397270139af4a238636da4af896).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | 2276.67 | [3193.22](results/2026-11-28t21-55-02-429z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-bc28e697/summary.md) | — |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | 1403.44 | — | [1233.18](results/2026-11-28t22-10-31-884z-lfm3-audio-2b-gguf-webgpu-warm-69b7f37a/summary.md) |

**RAM 299** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`5c5c3831`](https://github.com/ngelik/tts-bench/commit/5c5c383120f09607c460c34a0c52f743d3129f3e).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | 2494.57 | [3604.90](results/2026-11-29t09-35-09-027z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1a96fc66/summary.md) | — |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | 1606.47 | — | [1371.62](results/2026-11-29t09-58-46-886z-lfm3-omni-2b-gguf-webgpu-warm-99a5a6de/summary.md) |

**RAM 300** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`f1d0d139`](https://github.com/ngelik/tts-bench/commit/f1d0d139c841b533173312c41ab0fb8ce3c35be7).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | 838.60 | [1942.55](results/2026-11-29t14-45-53-885z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-df33cbd7/summary.md) | — |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | 1742.28 | — | [887.81](results/2026-11-29t15-19-17-730z-ming-3.0-tts-0.5b-gguf-webgpu-warm-78b06889/summary.md) |

**RAM 301** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`08d34353`](https://github.com/ngelik/tts-bench/commit/08d3435333dfbd03cc69c96cf706a2cd183abf4d).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Kokoro 82M FP32 | 325.53 | [2321.07](results/2026-12-01t08-10-18-659z-kokoro-82m-cpu-warm-ee6ba505/summary.md) | [714.21](results/2026-12-01t10-08-58-583z-kokoro-82m-webgpu-warm-09b6fa1a/summary.md) |

**RAM 302** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`909cd7f6`](https://github.com/ngelik/tts-bench/commit/909cd7f61f316380f5cefbcb12dedb9d05448534).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ZONOS3-Mini (Imogen) | Unknown | — | [1374.76](results/2026-12-01t13-47-39-416z-zonos3-mini-webgpu-warm-5ee980d7/summary.md) |

**RAM 303** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 158.0.8127.37 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`3acd7c72`](https://github.com/ngelik/tts-bench/commit/3acd7c72815052d7906084b7a3e8ddde9d72d089).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | 905.67 | — | [885.09](results/2026-12-01t16-27-40-482z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d9e83abd/summary.md) |

**RAM 304** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · M1 Pro (MacBook Pro) · Google Chrome 158.0.8127.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`241961f7`](https://github.com/ngelik/tts-bench/commit/241961f7f52487f6f6bf79cfdb7f46b836a6d069).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Tiny Voca Mandarin (Xiaoliukuailiu ZH_F1) | 21.51 | [1261.60](results/2026-12-07t23-44-58-544z-tiny-voca-zh-xiaoliukuailiu-cpu-warm-f7f707ec/summary.md) | — |

**RAM 305** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.108 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`14499b04`](https://github.com/ngelik/tts-bench/commit/14499b047321d43ff072bb257ba81934bdf63f25).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| SanoTTS chinese-xiaoya (1,554,284 parameters) | 3.11 | [759.42](results/2026-12-16t00-37-25-640z-sano-web-chinese-xiaoya-cpu-warm-e0645d25/summary.md) | — |

**RAM 306** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`d1041541`](https://github.com/ngelik/tts-bench/commit/d1041541f252a594af71e25adc275d2e52c9d7d2).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| NeuTTS Mini 1 Q8_0 | 78.54 | [986.90](results/2026-12-23t21-26-15-533z-neutts-mini-1-cpu-warm-44302a68/summary.md) | — |

**RAM 307** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`a7796373`](https://github.com/ngelik/tts-bench/commit/a7796373066b08100752449f8437157f9d52a84c).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| MeloTTS ONNX Mandarin (BERT disabled) | 170.52 | [1822.10](results/2026-12-26t03-11-10-396z-melotts-onnx-zh-cpu-warm-71bb5cdd/summary.md) | [1827.49](results/2026-12-26t03-27-17-652z-melotts-onnx-zh-webgpu-warm-c3a3e685/summary.md) |

**RAM 308** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`27e899b8`](https://github.com/ngelik/tts-bench/commit/27e899b8024c48addb9b9039aa07b9475a7729a3).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| ChatTTS INT8 (LiveBabel) | 491.81 | [1438.62](results/2026-12-26t06-31-26-190z-chattts-int8-cpu-warm-87d85880/summary.md) | [797.82](results/2026-12-26t21-45-49-529z-chattts-int8-webgpu-warm-dbfb3629/summary.md) |
| F5-TTS ONNX (CreativeHub008) | 1453.08 | — | [1068.19](results/2026-12-27t20-28-56-106z-f5-tts-onnx-webgpu-warm-7a5c8a79/summary.md) |

**RAM 309** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`9533f6f7`](https://github.com/ngelik/tts-bench/commit/9533f6f746eda939754fc915f32b5fd751cd73eb).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Chatterbox Multilingual V3 Q4 (greedy) | Unknown | — | [3841.33](results/2026-12-29t02-54-59-987z-chatterbox-v3-q4-webgpu-warm-72a92dc7/summary.md) |

**RAM 310** · Simplified Chinese (zh-Hans) · fixture `zh-hans-article-v1` · 6570 characters / 30 spans · MacBook Pro (Apple M1 Pro, 16 GB) · Google Chrome 159.0.8154.113 · Darwin 25.6.0 · browser-tts-warm-v3 · 1 full article(s) per measured cell · source [`905aeaad`](https://github.com/ngelik/tts-bench/commit/905aeaad5e2985fce3e4e3e4b32b5159ce76fb50).

| Model | Model weights (MB) | CPU avg Chrome RAM (MB) | WebGPU avg Chrome RAM (MB) |
|---|---:|---:|---:|
| Chatterbox Multilingual V3 Q4 (greedy) | Unknown | [3696.13](results/2026-12-29t07-45-47-615z-chatterbox-v3-q4-cpu-warm-bb694b27/summary.md) | — |
| F5-TTS ONNX (CreativeHub008) | 1453.08 | [2044.55](results/2026-12-29t18-07-27-824z-f5-tts-onnx-cpu-warm-1dfd9de7/summary.md) | — |

![Average Chrome RAM during generation — English](docs/reference-memory.svg)

![Average Chrome RAM during generation — Arabic](docs/reference-memory-ar.svg)

![Average Chrome RAM during generation — Bulgarian](docs/reference-memory-bg.svg)

![Average Chrome RAM during generation — Bangla (Latin)](docs/reference-memory-bn-Latn.svg)

![Average Chrome RAM during generation — Bangla](docs/reference-memory-bn.svg)

![Average Chrome RAM during generation — Czech](docs/reference-memory-cs.svg)

![Average Chrome RAM during generation — Danish](docs/reference-memory-da.svg)

![Average Chrome RAM during generation — Austrian German](docs/reference-memory-de-AT.svg)

![Average Chrome RAM during generation — German](docs/reference-memory-de.svg)

![Average Chrome RAM during generation — Greek](docs/reference-memory-el.svg)

![Average Chrome RAM during generation — Spanish (Argentina)](docs/reference-memory-es-AR.svg)

![Average Chrome RAM during generation — European Spanish](docs/reference-memory-es-ES.svg)

![Average Chrome RAM during generation — Estonian](docs/reference-memory-et.svg)

![Average Chrome RAM during generation — Persian](docs/reference-memory-fa.svg)

![Average Chrome RAM during generation — Finnish](docs/reference-memory-fi.svg)

![Average Chrome RAM during generation — French](docs/reference-memory-fr.svg)

![Average Chrome RAM during generation — Gujarati (Latin)](docs/reference-memory-gu-Latn.svg)

![Average Chrome RAM during generation — Gujarati](docs/reference-memory-gu.svg)

![Average Chrome RAM during generation — Hebrew](docs/reference-memory-he.svg)

![Average Chrome RAM during generation — Hindi (Latin)](docs/reference-memory-hi-Latn.svg)

![Average Chrome RAM during generation — Hindi](docs/reference-memory-hi.svg)

![Average Chrome RAM during generation — Croatian](docs/reference-memory-hr.svg)

![Average Chrome RAM during generation — Hungarian](docs/reference-memory-hu.svg)

![Average Chrome RAM during generation — Indonesian](docs/reference-memory-id.svg)

![Average Chrome RAM during generation — Italian](docs/reference-memory-it.svg)

![Average Chrome RAM during generation — Japanese](docs/reference-memory-ja.svg)

![Average Chrome RAM during generation — Korean](docs/reference-memory-ko.svg)

![Average Chrome RAM during generation — Ganda](docs/reference-memory-lg.svg)

![Average Chrome RAM during generation — Lithuanian](docs/reference-memory-lt.svg)

![Average Chrome RAM during generation — Latvian](docs/reference-memory-lv.svg)

![Average Chrome RAM during generation — Malayalam (Latin)](docs/reference-memory-ml-Latn.svg)

![Average Chrome RAM during generation — Malayalam](docs/reference-memory-ml.svg)

![Average Chrome RAM during generation — Norwegian Bokmål](docs/reference-memory-nb.svg)

![Average Chrome RAM during generation — Nepali](docs/reference-memory-ne.svg)

![Average Chrome RAM during generation — Dutch](docs/reference-memory-nl.svg)

![Average Chrome RAM during generation — Polish](docs/reference-memory-pl.svg)

![Average Chrome RAM during generation — Brazilian Portuguese](docs/reference-memory-pt-BR.svg)

![Average Chrome RAM during generation — European Portuguese](docs/reference-memory-pt-PT.svg)

![Average Chrome RAM during generation — Romanian](docs/reference-memory-ro.svg)

![Average Chrome RAM during generation — Russian](docs/reference-memory-ru.svg)

![Average Chrome RAM during generation — Sanskrit](docs/reference-memory-sa.svg)

![Average Chrome RAM during generation — Sinhala](docs/reference-memory-si.svg)

![Average Chrome RAM during generation — Slovak](docs/reference-memory-sk.svg)

![Average Chrome RAM during generation — Slovenian](docs/reference-memory-sl.svg)

![Average Chrome RAM during generation — Swedish](docs/reference-memory-sv.svg)

![Average Chrome RAM during generation — Swahili](docs/reference-memory-sw.svg)

![Average Chrome RAM during generation — Telugu (Latin)](docs/reference-memory-te-Latn.svg)

![Average Chrome RAM during generation — Telugu](docs/reference-memory-te.svg)

![Average Chrome RAM during generation — Turkish](docs/reference-memory-tr.svg)

![Average Chrome RAM during generation — Ukrainian](docs/reference-memory-uk.svg)

![Average Chrome RAM during generation — Urdu (Latin)](docs/reference-memory-ur-Latn.svg)

![Average Chrome RAM during generation — Uzbek](docs/reference-memory-uz.svg)

![Average Chrome RAM during generation — Vietnamese](docs/reference-memory-vi.svg)

![Average Chrome RAM during generation — Simplified Chinese](docs/reference-memory-zh-Hans.svg)

### Voice and language support

Counts describe the pinned model/catalog, not the number of voices or languages benchmarked. Measured languages come from each receipt’s fixture and are separated above; catalog language support does not establish which language was measured. Other checkpoints in a family are excluded.

| Model | Supported voices | Bundled voices | Supported languages | Scope / source |
|---|---:|---:|---|---|
| Paradee 8M INT8 | 4 | 4 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#paradee) |
| Phonon 31M q8 | 102 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#phonon) |
| Leokani 7M INT8 | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#leokani-7m) |
| Leokani 4.5M INT8 | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#leokani-4.5m) |
| PiVo 1.4M curated (Pi voice) | 2 | 2 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#pivo-curated) |
| Underdog Woof one-voice (Isla) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#woof) |
| Piper en-GB Southern English Female low | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#piper-en-gb-southern-english-female-low) |
| Supertonic 3 FP32 (M3) | 10 | 1 | 31 | [Details](docs/MODEL_SUPPORT.md#supertonic-3) |
| Kokoro 82M FP32 | 54 | 8 | 8 | [Details](docs/MODEL_SUPPORT.md#kokoro-82m) |
| MMS English FP32 | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#mms-english) |
| Kitten Nano 0.8 FP32 | 8 | 8 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#kitten-nano-0.8) |
| Sano Amy 1.46M (English) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-amy) |
| Inflect Micro v2 FP32 | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#inflect-micro-v2) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | Unknown | Unknown | 18 | [Details](docs/MODEL_SUPPORT.md#lfm3-audio-2b-gguf) |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | Unknown | Unknown | 18 | [Details](docs/MODEL_SUPPORT.md#lfm3-omni-2b-gguf) |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | Unknown | Unknown | 18 | [Details](docs/MODEL_SUPPORT.md#lfm3-audio-2b-fusor-q7-cpu) |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | Unknown | Unknown | 18 | [Details](docs/MODEL_SUPPORT.md#lfm3-omni-2b-fusor-q7-cpu) |
| Mach Boom 3.5-bit (browser WASM port) | 4 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#mach-boom) |
| Pocket TTS 100M English (INT8/FP32) | 8 | 8 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#pocket-tts-100m-english-int8) |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | Unknown | 1 | 9 | [Details](docs/MODEL_SUPPORT.md#fun-cosyvoice3-0.5b-2512) |
| Audio8 TTS Realistic 0.6B INT4 | Unknown | 0 | 23 | [Details](docs/MODEL_SUPPORT.md#audio8-realistic-0.6b-int4) |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | 117 | 1 | 7 | [Details](docs/MODEL_SUPPORT.md#ming-3.0-tts-0.5b-gguf) |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | 117 | 7 | 7 | [Details](docs/MODEL_SUPPORT.md#ming-3.0-tts-0.5b-fusor-mix-cpu) |
| Tiny Voca English 4.54M (oddadmix) | 8 | 8 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-english) |
| Wilga English 5.95M | 3 | 3 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#wilga-en) |
| Tiny Voca 4.5M | 2 | 2 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#tiny-voca) |
| Korean TTS (KSS / Dizione F2) | 3 | 3 | 2 (ko, en) | [Details](docs/MODEL_SUPPORT.md#korean-tts) |
| Słyszę Głosy V1 (Polish F) | 2 | 2 | 1 (pl) | [Details](docs/MODEL_SUPPORT.md#slyszeglosy-v1) |
| Tiny Voca DE/EN 4.6M (Voca64) | 64 | 64 | 2 (de, en) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-de-en) |
| Apptor Tiny TTS 4.5M (Standard German) | 2 | 2 | 1 (de) | [Details](docs/MODEL_SUPPORT.md#apptor-tiny-tts) |
| Sopro v2 Turbo | Unknown | 0 | 4 (en, pt, fr, de) | [Details](docs/MODEL_SUPPORT.md#sopro-v2-turbo) |
| SupraTTS 1.0 Preview FP32 | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#supratts-1.0-preview) |
| Klein-TTS X1.5 Pro FP32 | 17 | 17 | 4 (en, es, fr, it) | [Details](docs/MODEL_SUPPORT.md#klein-tts-x1.5-pro) |
| Linnet en-35m (f1) | 2 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#linnet-en-35m) |
| Silencio-2 28M FP32 | 8 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#silencio-2) |
| ZONOS3-Mini (Imogen) | 27 | 1 | 43 | [Details](docs/MODEL_SUPPORT.md#zonos3-mini) |
| sanoTTS heart-nano 294k (Kokopop F32) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-heart-nano-gguf-f32) |
| SanoTTS Robot MCU INT8 (English, US) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-robot-mcu) |
| SanoTTS Trellis experimental FP32 (English, US) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-trellis) |
| Inflect Atom v3 157K FP32 | 6 | 6 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#inflect-atom-v3) |
| sanoTTS Heart (Kokopop F32) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-heart-gguf) |
| sanoTTS Amy 1.45M (Kokopop F16/F32) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-amy-gguf) |
| sanoTTS Amy small (Kokopop F16/F32) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-amy-small-gguf) |
| sanoTTS Amy 1.83M (Kokopop F16/F32) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-amy-1p8m-gguf) |
| sanoTTS HFC (Kokopop F16/F32) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-hfc-gguf) |
| sanoTTS Kristin (Kokopop F16/F32) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-kristin-gguf) |
| Inflect Micro v3 FP32 | 6 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#inflect-micro-v3) |
| Inflect Mini v3 Browser Port | 6 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#inflect-mini-v3-browser-port) |
| Serhiy 0.58M (Ukrainian) | 1 | 1 | 1 (uk) | [Details](docs/MODEL_SUPPORT.md#ua-serhiy-0p58m) |
| Kale TTS 1 Nano 7.5M (INT8 CPU) | 10 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#kale-tts-1-nano-int8) |
| Kale TTS 1 Nano 7.5M (FP32 WebGPU) | 10 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#kale-tts-1-nano-fp32) |
| Apptor Tiny TTS 4.5M (Austrian German) | 2 | 2 | 1 (de-AT) | [Details](docs/MODEL_SUPPORT.md#apptor-tiny-tts-at) |
| Tiny Voca Italian 6.77M (Lorenzo) | 2 | 2 | 1 (it) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-it) |
| Zerre TTS ~4.5M INT8 (Turkish, SES-A) | 2 | 2 | 1 (tr) | [Details](docs/MODEL_SUPPORT.md#zerre-tts) |
| Vocina Italian v1.0 INT8 | 2 | 2 | 1 (it) | [Details](docs/MODEL_SUPPORT.md#vocina-it) |
| Clarvia TTS Tiny 4.54M FP32 (Turkish, female_1) | 10 | 10 | 1 (tr) | [Details](docs/MODEL_SUPPORT.md#clarvia-tts-tiny) |
| Tiny Voca Japanese v3 F2 4.54M FP32 | 2 | 2 | 2 (ja, en) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-ja-v3) |
| Tiny Voca Japanese Tsukuyomi-chan P1 4.59M FP32 | 1 | 1 | 1 (ja) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-ja-tsukuyomi-chan) |
| Tiny Voca Russian M | 2 | 2 | 1 (ru) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-ru) |
| Tiny Voca Dutch Alex (calibrated FP32) | 1 | 1 | 1 (nl) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-nl) |
| Tiny Voca Greek M (FP32) | 2 | 2 | 1 (el) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-gr) |
| Mini Voz 4.5M FP32 (F1) | 4 | 4 | 1 (es-ES) | [Details](docs/MODEL_SUPPORT.md#mini-voz) |
| Tiny Voca Spanish F2 (FP32) | 2 | 2 | 1 (es-ES) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-es) |
| Tiny Swara Bengali BF (INT8) | 2 | 2 | 1 (bn) | [Details](docs/MODEL_SUPPORT.md#tiny-swara) |
| Ymelka Tiny Voca French F1 (FP32) | 5 | 5 | 1 (fr) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-french) |
| Tiny Voca French FR_F1 (FP32) | 2 | 2 | 1 (fr) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-fr) |
| Alpa Spanish female (FP32) | 2 | 2 | 1 (es-AR) | [Details](docs/MODEL_SUPPORT.md#alpa-es) |
| Tiny Voca European Portuguese F3 (FP32) | 2 | 2 | 1 (pt-PT) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-ptpt) |
| Tiny Voca Brazilian Portuguese F_s4 (FP32) | 2 | 2 | 1 (pt-BR) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-ptbr) |
| Tiny Voca Brazilian Portuguese F (Haple Kokoro, FP32) | 2 | 2 | 1 (pt-BR) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-ptbr-kokoro) |
| Tui Voice Mini Malayalam F2 (FP32) | 1 | 1 | 1 (ml) | [Details](docs/MODEL_SUPPORT.md#tui-voice-mini-ml) |
| Tiny Broca Brazilian Portuguese F1 (FP32) | 2 | 2 | 1 (pt-BR) | [Details](docs/MODEL_SUPPORT.md#tiny-broca) |
| Tiny Voca Arabic Halabi F2 (FP32) | 1 | 1 | 1 (ar) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-ar-halabi) |
| Tiny Voca Hebrew AH (FP32) | 1 | 1 | 1 (he) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-he) |
| Tiny Voca Arabic CATT a000 (FP32) | 1 | 1 | 1 (ar) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-arabic) |
| Tiny Voca Arabic M2 (FP32) | 1 | 1 | 1 (ar) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-ar) |
| Hansda Bengali Voice Compact INT8 (Jahnavi) | 1 | 1 | 1 (bn) | [Details](docs/MODEL_SUPPORT.md#bengali-voice) |
| Tiny Voca Hindi Rasa Q8_0 | 1 | 1 | 1 (hi) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-hindi) |
| Tiny Urdu M2 (FP32) | 1 | 1 | 1 (ur) | [Details](docs/MODEL_SUPPORT.md#tiny-urdu) |
| Tiny Voca Kiswahili | 7 | 7 | 1 (sw) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-swahili) |
| SobbieTTS | 2 | 2 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sobbie-tts) |
| Alpa (Sanskrit) | 2 | 2 | 1 (sa) | [Details](docs/MODEL_SUPPORT.md#alpa-sanskrit) |
| Fiato | 2 | 2 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#fiato) |
| Tiny Voca Luganda F2 | 2 | 2 | 1 (lg) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-lg) |
| Browser Voice Gujarati INT6 (Jahnavi) | 1 | 1 | 1 (gu) | [Details](docs/MODEL_SUPPORT.md#browser-voice-gu-int6) |
| Tiny Voca Sinhala M1 / F1 | 2 | 2 | 1 (si) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-sinhala) |
| Browser Voice Telugu preview INT8 (Sreekar) | 1 | 1 | 1 (te) | [Details](docs/MODEL_SUPPORT.md#browser-voice-te-preview-int8) |
| Browser Voice Hindi INT6 (Ishwari) | 1 | 1 | 1 (hi) | [Details](docs/MODEL_SUPPORT.md#browser-voice-hi-int6) |
| Browser Voice Hindi INT7 (Ishwari) | 1 | 1 | 1 (hi) | [Details](docs/MODEL_SUPPORT.md#browser-voice-hi-int7) |
| Browser Voice Malayalam INT6 (Jahnavi) | 1 | 1 | 1 (ml) | [Details](docs/MODEL_SUPPORT.md#browser-voice-ml-int6) |
| Browser Voice English INT6 (Nivedita) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#browser-voice-en-int6) |
| Tiny Voca Uzbek Navoiy M2 | 1 | 1 | 1 (uz) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-uz-navoiy) |
| Blue-Buff Tiny Voca Mandarin F | 2 | 2 | 1 (zh-Hans) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-zh-blue-buff) |
| Tiny Ava Persian Parisa (FP32) | 1 | 1 | 1 (fa) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-fa) |
| SmollerTTS 2.81M | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#smollertts) |
| Kale TTS 1 Tiny 45.7M (INT8) | 10 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#kale-tts-1-tiny-int8) |
| PAWP-TTS 1.5M English | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#pawp-tts-1p5m) |
| Nano Edge TTS Standalone 3.27M v2.3 | 28 | 28 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#nano-edge-tts-standalone-v23) |
| Paradee 8M v1.3 (INT8) | 8 | 8 | 4 (en, hi, fr, es) | [Details](docs/MODEL_SUPPORT.md#paradee-8m-v13-int8) |
| Nano Edge TTS (Kokoro) | 28 | 28 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#nano-edge-tts-kokoro-v1) |
| Tiny Voca Indic 30M Q8_0 | 14 | 14 | 14 | [Details](docs/MODEL_SUPPORT.md#tiny-voca-indic-30m) |
| LuxTTS INT8 / 48 kHz | Unknown | 0 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#lux-tts-int8) |
| Aria (Italian) | 1 | 1 | 1 (it) | [Details](docs/MODEL_SUPPORT.md#aria-it) |
| TinyVoca-Vi v0.2.2 (Quỳnh Anh) | 3 | 3 | 1 (vi) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-vi) |
| Tiny Voca Mandarin (Xiaoliukuailiu ZH_F1) | 2 | 2 | 1 (zh-Hans) | [Details](docs/MODEL_SUPPORT.md#tiny-voca-zh-xiaoliukuailiu) |
| Tiny Vanya v0.4.14 (M1) | 2 | 1 | 2 (ru, en) | [Details](docs/MODEL_SUPPORT.md#tiny-vanya) |
| Pitput (Hebrew, default style) | 1 | 1 | 1 (he) | [Details](docs/MODEL_SUPPORT.md#pitput) |
| Phonon 40M Arabic q8 | 1 | 1 | 1 (ar) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-ar) |
| Phonon 40M Dutch q8 | 1 | 1 | 1 (nl) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-nl) |
| Phonon 40M Finnish q8 | 1 | 1 | 1 (fi) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-fi) |
| Phonon 40M Hindi q8 | 1 | 1 | 1 (hi) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-hi) |
| Phonon 40M Italian q8 | 1 | 1 | 1 (it) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-it) |
| Phonon 40M Japanese q8 | 1 | 1 | 1 (ja) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-ja) |
| Phonon 40M Korean q8 | 1 | 1 | 1 (ko) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-ko) |
| Phonon 40M Norwegian q8 | 1 | 1 | 1 (no) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-no) |
| Phonon 40M Polish q8 | 1 | 1 | 1 (pl) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-pl) |
| Phonon 40M Swedish q8 | 1 | 1 | 1 (sv) | [Details](docs/MODEL_SUPPORT.md#phonon-40m-sv) |
| SanoTTS amy-nano (110,143 parameters) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-web-amy-nano) |
| SanoTTS hfc-nano (110,143 parameters) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-web-hfc-nano) |
| SanoTTS kristin-nano (109,630 parameters) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-web-kristin-nano) |
| SanoTTS german-nano (110,143 parameters) | 1 | 1 | 1 (de) | [Details](docs/MODEL_SUPPORT.md#sano-web-german-nano) |
| SanoTTS french-nano (110,143 parameters) | 1 | 1 | 1 (fr) | [Details](docs/MODEL_SUPPORT.md#sano-web-french-nano) |
| SanoTTS spanish-nano (110,143 parameters) | 1 | 1 | 1 (es-ES) | [Details](docs/MODEL_SUPPORT.md#sano-web-spanish-nano) |
| SanoTTS italian-nano (110,143 parameters) | 1 | 1 | 1 (it) | [Details](docs/MODEL_SUPPORT.md#sano-web-italian-nano) |
| SanoTTS vietnamese-nano (110,143 parameters) | 1 | 1 | 1 (vi) | [Details](docs/MODEL_SUPPORT.md#sano-web-vietnamese-nano) |
| SanoTTS russian-nano (109,288 parameters) | 1 | 1 | 1 (ru) | [Details](docs/MODEL_SUPPORT.md#sano-web-russian-nano) |
| SanoTTS hindi-nano (109,630 parameters) | 1 | 1 | 1 (hi) | [Details](docs/MODEL_SUPPORT.md#sano-web-hindi-nano) |
| SanoTTS indonesian-nano (109,858 parameters) | 1 | 1 | 1 (id) | [Details](docs/MODEL_SUPPORT.md#sano-web-indonesian-nano) |
| SanoTTS nepali-nano (110,143 parameters) | 1 | 1 | 1 (ne) | [Details](docs/MODEL_SUPPORT.md#sano-web-nepali-nano) |
| SanoTTS vietnamese (1,565,484 parameters) | 1 | 1 | 1 (vi) | [Details](docs/MODEL_SUPPORT.md#sano-web-vietnamese) |
| SanoTTS indonesian (1,562,124 parameters) | 1 | 1 | 1 (id) | [Details](docs/MODEL_SUPPORT.md#sano-web-indonesian) |
| SanoTTS nepali (1,474,771 parameters) | 1 | 1 | 1 (ne) | [Details](docs/MODEL_SUPPORT.md#sano-web-nepali) |
| SanoTTS hindi (1,499,407 parameters) | 1 | 1 | 1 (hi) | [Details](docs/MODEL_SUPPORT.md#sano-web-hindi) |
| SanoTTS chinese-xiaoya (1,554,284 parameters) | 1 | 1 | 1 (zh-Hans) | [Details](docs/MODEL_SUPPORT.md#sano-web-chinese-xiaoya) |
| SanoTTS german (1,565,324 parameters) | 1 | 1 | 1 (de) | [Details](docs/MODEL_SUPPORT.md#sano-web-german) |
| SanoTTS german-tiny (511,611 parameters) | 1 | 1 | 1 (de) | [Details](docs/MODEL_SUPPORT.md#sano-web-german-tiny) |
| SanoTTS french (1,565,324 parameters) | 1 | 1 | 1 (fr) | [Details](docs/MODEL_SUPPORT.md#sano-web-french) |
| SanoTTS spanish (1,562,924 parameters) | 1 | 1 | 1 (es-ES) | [Details](docs/MODEL_SUPPORT.md#sano-web-spanish) |
| SanoTTS spanish-tiny (510,411 parameters) | 1 | 1 | 1 (es-ES) | [Details](docs/MODEL_SUPPORT.md#sano-web-spanish-tiny) |
| SanoTTS italian (1,565,484 parameters) | 1 | 1 | 1 (it) | [Details](docs/MODEL_SUPPORT.md#sano-web-italian) |
| SanoTTS italian-tiny (511,691 parameters) | 1 | 1 | 1 (it) | [Details](docs/MODEL_SUPPORT.md#sano-web-italian-tiny) |
| SanoTTS portuguese (1,565,324 parameters) | 1 | 1 | 1 (pt-BR) | [Details](docs/MODEL_SUPPORT.md#sano-web-portuguese) |
| SanoTTS portuguese-tiny (511,611 parameters) | 1 | 1 | 1 (pt-BR) | [Details](docs/MODEL_SUPPORT.md#sano-web-portuguese-tiny) |
| SanoTTS russian (1,566,764 parameters) | 1 | 1 | 1 (ru) | [Details](docs/MODEL_SUPPORT.md#sano-web-russian) |
| SanoTTS russian-tiny (512,331 parameters) | 1 | 1 | 1 (ru) | [Details](docs/MODEL_SUPPORT.md#sano-web-russian-tiny) |
| SanoTTS czech (1,568,044 parameters) | 1 | 1 | 1 (cs) | [Details](docs/MODEL_SUPPORT.md#sano-web-czech) |
| SanoTTS czech-tiny (512,971 parameters) | 1 | 1 | 1 (cs) | [Details](docs/MODEL_SUPPORT.md#sano-web-czech-tiny) |
| SanoTTS romanian (1,565,164 parameters) | 1 | 1 | 1 (ro) | [Details](docs/MODEL_SUPPORT.md#sano-web-romanian) |
| SanoTTS romanian-tiny (511,531 parameters) | 1 | 1 | 1 (ro) | [Details](docs/MODEL_SUPPORT.md#sano-web-romanian-tiny) |
| SanoTTS turkish (1,562,284 parameters) | 1 | 1 | 1 (tr) | [Details](docs/MODEL_SUPPORT.md#sano-web-turkish) |
| SanoTTS turkish-tiny (510,091 parameters) | 1 | 1 | 1 (tr) | [Details](docs/MODEL_SUPPORT.md#sano-web-turkish-tiny) |
| SanoTTS arabic (1,566,124 parameters) | 1 | 1 | 1 (ar) | [Details](docs/MODEL_SUPPORT.md#sano-web-arabic) |
| SanoTTS polish (1,565,324 parameters) | 1 | 1 | 1 (pl) | [Details](docs/MODEL_SUPPORT.md#sano-web-polish) |
| SanoTTS en-hfc-26k (26,435 parameters) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-web-en-hfc-26k) |
| SanoTTS heartnano-dsp (104,215 parameters) | 1 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#sano-web-heartnano-dsp) |
| Reverb-TTS INT4 (ruNNtime) | 16 | 7 | 7 | [Details](docs/MODEL_SUPPORT.md#reverb-tts-int4) |
| NeuTTS Nano Q4_0 + NeuCodec INT8 | Unknown | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#neutts-nano-q4) |
| NeuTTS Air Q4_0 + NeuCodec INT8 | Unknown | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#neutts-air-q4) |
| NeuTTS 2E local Q8_0 + NeuCodec INT8 | 4 | 1 | 1 (en) | [Details](docs/MODEL_SUPPORT.md#neutts-2e-local-q8) |
| NeuTTS Nano French Q8_0 + NeuCodec INT8 | Unknown | 1 | 1 (fr) | [Details](docs/MODEL_SUPPORT.md#neutts-nano-french-q8) |
| NeuTTS Nano German Q8_0 + NeuCodec INT8 | Unknown | 1 | 1 (de) | [Details](docs/MODEL_SUPPORT.md#neutts-nano-german-q8) |
| NeuTTS Nano Spanish Q8_0 + NeuCodec INT8 | Unknown | 1 | 1 (es-ES) | [Details](docs/MODEL_SUPPORT.md#neutts-nano-spanish-q8) |
| NeuTTS Mini 1 Q8_0 | 22 | 9 | 9 | [Details](docs/MODEL_SUPPORT.md#neutts-mini-1) |
| Koyori-TTS Nano 2.0 (Koyori) | 1 | 1 | 1 (ja) | [Details](docs/MODEL_SUPPORT.md#koyori-tts-nano) |
| chibi-tts INT4 (yamato) | 2 | 2 | 1 (ja) | [Details](docs/MODEL_SUPPORT.md#chibi-tts-int4) |
| MeloTTS ONNX English v2 (BERT disabled) | Unknown | Unknown | 1 (en) | [Details](docs/MODEL_SUPPORT.md#melotts-onnx-en) |
| MeloTTS ONNX Mandarin (BERT disabled) | 1 | 1 | 1 (zh-Hans) | [Details](docs/MODEL_SUPPORT.md#melotts-onnx-zh) |
| MeloTTS ONNX Japanese (BERT disabled) | 1 | 1 | 1 (ja) | [Details](docs/MODEL_SUPPORT.md#melotts-onnx-ja) |
| MeloTTS ONNX Korean (BERT disabled) | 1 | 1 | 1 (ko) | [Details](docs/MODEL_SUPPORT.md#melotts-onnx-ko) |
| MeloTTS ONNX Spanish (BERT disabled) | 1 | 1 | 1 (es-ES) | [Details](docs/MODEL_SUPPORT.md#melotts-onnx-es) |
| MeloTTS ONNX French (BERT disabled) | 1 | 1 | 1 (fr) | [Details](docs/MODEL_SUPPORT.md#melotts-onnx-fr) |
| ChatTTS INT8 (LiveBabel) | Unknown | 1 | 2 (en, zh-Hans) | [Details](docs/MODEL_SUPPORT.md#chattts-int8) |
| F5-TTS ONNX (CreativeHub008) | Unknown | 0 | 2 (en, zh-Hans) | [Details](docs/MODEL_SUPPORT.md#f5-tts-onnx) |
| Chatterbox Multilingual V3 Q4 (greedy) | Unknown | 1 | 23 | [Details](docs/MODEL_SUPPORT.md#chatterbox-v3-q4) |

### Controlled native comparisons

Only compatible receipts enter these comparisons; source, settings, fixture and environment checks must pass.

[five-tiny-models — table and input receipts](comparisons/five-tiny-models/summary.md)

![five-tiny-models](comparisons/five-tiny-models/chart.svg)

[inflect-micro-v3 — table and input receipts](comparisons/inflect-micro-v3/summary.md)

![inflect-micro-v3](comparisons/inflect-micro-v3/chart.svg)

[m1-pro-lfm3-webgpu — table and input receipts](comparisons/m1-pro-lfm3-webgpu/summary.md)

![m1-pro-lfm3-webgpu](comparisons/m1-pro-lfm3-webgpu/chart.svg)

[m1-pro-paradee-native — table and input receipts](comparisons/m1-pro-paradee-native/summary.md)

![m1-pro-paradee-native](comparisons/m1-pro-paradee-native/chart.svg)

[m1-pro-piper-native — table and input receipts](comparisons/m1-pro-piper-native/summary.md)

![m1-pro-piper-native](comparisons/m1-pro-piper-native/chart.svg)

[m1-pro-supertonic3-native — table and input receipts](comparisons/m1-pro-supertonic3-native/summary.md)

![m1-pro-supertonic3-native](comparisons/m1-pro-supertonic3-native/chart.svg)

[mach-pocket — table and input receipts](comparisons/mach-pocket/summary.md)

![mach-pocket](comparisons/mach-pocket/chart.svg)

[neutts-english-cpu-v3 — table and input receipts](comparisons/neutts-english-cpu-v3/summary.md)

![neutts-english-cpu-v3](comparisons/neutts-english-cpu-v3/chart.svg)

[nov17-ming-v3-warm-single — table and input receipts](comparisons/nov17-ming-v3-warm-single/summary.md)

![nov17-ming-v3-warm-single](comparisons/nov17-ming-v3-warm-single/chart.svg)

[oddadmix-tiny-voca-wilga-english-cpu — table and input receipts](comparisons/oddadmix-tiny-voca-wilga-english-cpu/summary.md)

![oddadmix-tiny-voca-wilga-english-cpu](comparisons/oddadmix-tiny-voca-wilga-english-cpu/chart.svg)

[pawp-nano-edge-paradee-english-cpu — table and input receipts](comparisons/pawp-nano-edge-paradee-english-cpu/summary.md)

![pawp-nano-edge-paradee-english-cpu](comparisons/pawp-nano-edge-paradee-english-cpu/chart.svg)

[sano-heartnano-f32-m1 — table and input receipts](comparisons/sano-heartnano-f32-m1/summary.md)

![sano-heartnano-f32-m1](comparisons/sano-heartnano-f32-m1/chart.svg)

[sano-kokopop-sizes-m1 — table and input receipts](comparisons/sano-kokopop-sizes-m1/summary.md)

![sano-kokopop-sizes-m1](comparisons/sano-kokopop-sizes-m1/chart.svg)

[smoller-kale-tiny-english-cpu — table and input receipts](comparisons/smoller-kale-tiny-english-cpu/summary.md)

![smoller-kale-tiny-english-cpu](comparisons/smoller-kale-tiny-english-cpu/chart.svg)

[tiny-voca-english — table and input receipts](comparisons/tiny-voca-english/summary.md)

![tiny-voca-english](comparisons/tiny-voca-english/chart.svg)

### Campaign overviews

Each report states its selected scenarios and keeps their measurement boundaries separate.

[alpa-es — all-metrics table and source receipts](reports/alpa-es/overview.md)

![alpa-es — campaign metrics](reports/alpa-es/overview.svg)

[alpa-sanskrit-cpu — all-metrics table and source receipts](reports/alpa-sanskrit-cpu/overview.md)

![alpa-sanskrit-cpu — campaign metrics](reports/alpa-sanskrit-cpu/overview.svg)

[alpa-sanskrit-webgpu — all-metrics table and source receipts](reports/alpa-sanskrit-webgpu/overview.md)

![alpa-sanskrit-webgpu — campaign metrics](reports/alpa-sanskrit-webgpu/overview.svg)

[apptor-tiny-tts-at-de-at — all-metrics table and source receipts](reports/apptor-tiny-tts-at-de-at/overview.md)

![apptor-tiny-tts-at-de-at — campaign metrics](reports/apptor-tiny-tts-at-de-at/overview.svg)

[apptor-tiny-tts-de — all-metrics table and source receipts](reports/apptor-tiny-tts-de/overview.md)

![apptor-tiny-tts-de — campaign metrics](reports/apptor-tiny-tts-de/overview.svg)

[audio8-codec-repair — all-metrics table and source receipts](reports/audio8-codec-repair/overview.md)

![audio8-codec-repair — campaign metrics](reports/audio8-codec-repair/overview.svg)

[bengali-voice-bn — all-metrics table and source receipts](reports/bengali-voice-bn/overview.md)

![bengali-voice-bn — campaign metrics](reports/bengali-voice-bn/overview.svg)

[bengali-voice-bn-latn — all-metrics table and source receipts](reports/bengali-voice-bn-latn/overview.md)

![bengali-voice-bn-latn — campaign metrics](reports/bengali-voice-bn-latn/overview.svg)

[browser-voice-en-int6-cpu — all-metrics table and source receipts](reports/browser-voice-en-int6-cpu/overview.md)

![browser-voice-en-int6-cpu — campaign metrics](reports/browser-voice-en-int6-cpu/overview.svg)

[browser-voice-gu-int6-cpu — all-metrics table and source receipts](reports/browser-voice-gu-int6-cpu/overview.md)

![browser-voice-gu-int6-cpu — campaign metrics](reports/browser-voice-gu-int6-cpu/overview.svg)

[browser-voice-gu-int6-gu-latn-cpu — all-metrics table and source receipts](reports/browser-voice-gu-int6-gu-latn-cpu/overview.md)

![browser-voice-gu-int6-gu-latn-cpu — campaign metrics](reports/browser-voice-gu-int6-gu-latn-cpu/overview.svg)

[browser-voice-hi-int6-cpu — all-metrics table and source receipts](reports/browser-voice-hi-int6-cpu/overview.md)

![browser-voice-hi-int6-cpu — campaign metrics](reports/browser-voice-hi-int6-cpu/overview.svg)

[browser-voice-hi-int6-hi-latn-cpu — all-metrics table and source receipts](reports/browser-voice-hi-int6-hi-latn-cpu/overview.md)

![browser-voice-hi-int6-hi-latn-cpu — campaign metrics](reports/browser-voice-hi-int6-hi-latn-cpu/overview.svg)

[browser-voice-hi-int7-cpu — all-metrics table and source receipts](reports/browser-voice-hi-int7-cpu/overview.md)

![browser-voice-hi-int7-cpu — campaign metrics](reports/browser-voice-hi-int7-cpu/overview.svg)

[browser-voice-hi-int7-hi-latn-cpu — all-metrics table and source receipts](reports/browser-voice-hi-int7-hi-latn-cpu/overview.md)

![browser-voice-hi-int7-hi-latn-cpu — campaign metrics](reports/browser-voice-hi-int7-hi-latn-cpu/overview.svg)

[browser-voice-ml-int6-cpu — all-metrics table and source receipts](reports/browser-voice-ml-int6-cpu/overview.md)

![browser-voice-ml-int6-cpu — campaign metrics](reports/browser-voice-ml-int6-cpu/overview.svg)

[browser-voice-ml-int6-ml-latn-cpu — all-metrics table and source receipts](reports/browser-voice-ml-int6-ml-latn-cpu/overview.md)

![browser-voice-ml-int6-ml-latn-cpu — campaign metrics](reports/browser-voice-ml-int6-ml-latn-cpu/overview.svg)

[browser-voice-te-preview-int8-cpu — all-metrics table and source receipts](reports/browser-voice-te-preview-int8-cpu/overview.md)

![browser-voice-te-preview-int8-cpu — campaign metrics](reports/browser-voice-te-preview-int8-cpu/overview.svg)

[browser-voice-te-preview-int8-te-latn-cpu — all-metrics table and source receipts](reports/browser-voice-te-preview-int8-te-latn-cpu/overview.md)

![browser-voice-te-preview-int8-te-latn-cpu — campaign metrics](reports/browser-voice-te-preview-int8-te-latn-cpu/overview.svg)

[clarvia-tts-tiny-tr — all-metrics table and source receipts](reports/clarvia-tts-tiny-tr/overview.md)

![clarvia-tts-tiny-tr — campaign metrics](reports/clarvia-tts-tiny-tr/overview.svg)

[erogol-sopro — all-metrics table and source receipts](reports/erogol-sopro/overview.md)

![erogol-sopro — campaign metrics](reports/erogol-sopro/overview.svg)

[erogol-sopro-cpu — all-metrics table and source receipts](reports/erogol-sopro-cpu/overview.md)

![erogol-sopro-cpu — campaign metrics](reports/erogol-sopro-cpu/overview.svg)

[fiato-cpu — all-metrics table and source receipts](reports/fiato-cpu/overview.md)

![fiato-cpu — campaign metrics](reports/fiato-cpu/overview.svg)

[fiato-webgpu — all-metrics table and source receipts](reports/fiato-webgpu/overview.md)

![fiato-webgpu — campaign metrics](reports/fiato-webgpu/overview.svg)

[five-tiny-models — all-metrics table and source receipts](reports/five-tiny-models/overview.md)

![five-tiny-models — campaign metrics](reports/five-tiny-models/overview.svg)

[inflect-atom-v3 — all-metrics table and source receipts](reports/inflect-atom-v3/overview.md)

![inflect-atom-v3 — campaign metrics](reports/inflect-atom-v3/overview.svg)

[inflect-micro-v3 — all-metrics table and source receipts](reports/inflect-micro-v3/overview.md)

![inflect-micro-v3 — campaign metrics](reports/inflect-micro-v3/overview.svg)

[inflect-mini-v3-cpu-native — all-metrics table and source receipts](reports/inflect-mini-v3-cpu-native/overview.md)

![inflect-mini-v3-cpu-native — campaign metrics](reports/inflect-mini-v3-cpu-native/overview.svg)

[inflect-mini-v3-webgpu-hybrid — all-metrics table and source receipts](reports/inflect-mini-v3-webgpu-hybrid/overview.md)

![inflect-mini-v3-webgpu-hybrid — campaign metrics](reports/inflect-mini-v3-webgpu-hybrid/overview.svg)

[klein-x1-5-pro — all-metrics table and source receipts](reports/klein-x1-5-pro/overview.md)

![klein-x1-5-pro — campaign metrics](reports/klein-x1-5-pro/overview.svg)

[korean-tts-en — all-metrics table and source receipts](reports/korean-tts-en/overview.md)

![korean-tts-en — campaign metrics](reports/korean-tts-en/overview.svg)

[korean-tts-ko — all-metrics table and source receipts](reports/korean-tts-ko/overview.md)

![korean-tts-ko — campaign metrics](reports/korean-tts-ko/overview.svg)

[lfm3-audio-cpu — all-metrics table and source receipts](reports/lfm3-audio-cpu/overview.md)

![lfm3-audio-cpu — campaign metrics](reports/lfm3-audio-cpu/overview.svg)

[lfm3-omni-cpu — all-metrics table and source receipts](reports/lfm3-omni-cpu/overview.md)

![lfm3-omni-cpu — campaign metrics](reports/lfm3-omni-cpu/overview.svg)

[lfm3-webgpu — all-metrics table and source receipts](reports/lfm3-webgpu/overview.md)

![lfm3-webgpu — campaign metrics](reports/lfm3-webgpu/overview.svg)

[linnet-en-35m-cpu-m1pro — all-metrics table and source receipts](reports/linnet-en-35m-cpu-m1pro/overview.md)

![linnet-en-35m-cpu-m1pro — campaign metrics](reports/linnet-en-35m-cpu-m1pro/overview.svg)

[linnet-en-35m-webgpu-m1pro — all-metrics table and source receipts](reports/linnet-en-35m-webgpu-m1pro/overview.md)

![linnet-en-35m-webgpu-m1pro — campaign metrics](reports/linnet-en-35m-webgpu-m1pro/overview.svg)

[mach-pocket — all-metrics table and source receipts](reports/mach-pocket/overview.md)

![mach-pocket — campaign metrics](reports/mach-pocket/overview.svg)

[mini-voz — all-metrics table and source receipts](reports/mini-voz/overview.md)

![mini-voz — campaign metrics](reports/mini-voz/overview.svg)

[nov14-ming-v3 — all-metrics table and source receipts](reports/nov14-ming-v3/overview.md)

![nov14-ming-v3 — campaign metrics](reports/nov14-ming-v3/overview.svg)

[nov14-multilingual-english — all-metrics table and source receipts](reports/nov14-multilingual-english/overview.md)

![nov14-multilingual-english — campaign metrics](reports/nov14-multilingual-english/overview.svg)

[nov17-ming-v3-warm-single — all-metrics table and source receipts](reports/nov17-ming-v3-warm-single/overview.md)

![nov17-ming-v3-warm-single — campaign metrics](reports/nov17-ming-v3-warm-single/overview.svg)

[sano-heartnano-f32-m1 — all-metrics table and source receipts](reports/sano-heartnano-f32-m1/overview.md)

![sano-heartnano-f32-m1 — campaign metrics](reports/sano-heartnano-f32-m1/overview.svg)

[sano-kokopop-sizes-m1 — all-metrics table and source receipts](reports/sano-kokopop-sizes-m1/overview.md)

![sano-kokopop-sizes-m1 — campaign metrics](reports/sano-kokopop-sizes-m1/overview.svg)

[sano-robot-mcu-m1 — all-metrics table and source receipts](reports/sano-robot-mcu-m1/overview.md)

![sano-robot-mcu-m1 — campaign metrics](reports/sano-robot-mcu-m1/overview.svg)

[sano-trellis-m1 — all-metrics table and source receipts](reports/sano-trellis-m1/overview.md)

![sano-trellis-m1 — campaign metrics](reports/sano-trellis-m1/overview.svg)

[silencio2-m1-2026-11-18 — all-metrics table and source receipts](reports/silencio2-m1-2026-11-18/overview.md)

![silencio2-m1-2026-11-18 — campaign metrics](reports/silencio2-m1-2026-11-18/overview.svg)

[slyszeglosy-v1-pl — all-metrics table and source receipts](reports/slyszeglosy-v1-pl/overview.md)

![slyszeglosy-v1-pl — campaign metrics](reports/slyszeglosy-v1-pl/overview.svg)

[sobbie-tts-cpu — all-metrics table and source receipts](reports/sobbie-tts-cpu/overview.md)

![sobbie-tts-cpu — campaign metrics](reports/sobbie-tts-cpu/overview.svg)

[sobbie-tts-webgpu — all-metrics table and source receipts](reports/sobbie-tts-webgpu/overview.md)

![sobbie-tts-webgpu — campaign metrics](reports/sobbie-tts-webgpu/overview.svg)

[supertonic-3-ar-cpu — all-metrics table and source receipts](reports/supertonic-3-ar-cpu/overview.md)

![supertonic-3-ar-cpu — campaign metrics](reports/supertonic-3-ar-cpu/overview.svg)

[supertonic-3-ar-webgpu — all-metrics table and source receipts](reports/supertonic-3-ar-webgpu/overview.md)

![supertonic-3-ar-webgpu — campaign metrics](reports/supertonic-3-ar-webgpu/overview.svg)

[supertonic-3-bg-cpu — all-metrics table and source receipts](reports/supertonic-3-bg-cpu/overview.md)

![supertonic-3-bg-cpu — campaign metrics](reports/supertonic-3-bg-cpu/overview.svg)

[supertonic-3-bg-webgpu — all-metrics table and source receipts](reports/supertonic-3-bg-webgpu/overview.md)

![supertonic-3-bg-webgpu — campaign metrics](reports/supertonic-3-bg-webgpu/overview.svg)

[supertonic-3-cs-cpu — all-metrics table and source receipts](reports/supertonic-3-cs-cpu/overview.md)

![supertonic-3-cs-cpu — campaign metrics](reports/supertonic-3-cs-cpu/overview.svg)

[supertonic-3-cs-webgpu — all-metrics table and source receipts](reports/supertonic-3-cs-webgpu/overview.md)

![supertonic-3-cs-webgpu — campaign metrics](reports/supertonic-3-cs-webgpu/overview.svg)

[supertonic-3-da-cpu — all-metrics table and source receipts](reports/supertonic-3-da-cpu/overview.md)

![supertonic-3-da-cpu — campaign metrics](reports/supertonic-3-da-cpu/overview.svg)

[supertonic-3-da-webgpu — all-metrics table and source receipts](reports/supertonic-3-da-webgpu/overview.md)

![supertonic-3-da-webgpu — campaign metrics](reports/supertonic-3-da-webgpu/overview.svg)

[supertonic-3-de-cpu — all-metrics table and source receipts](reports/supertonic-3-de-cpu/overview.md)

![supertonic-3-de-cpu — campaign metrics](reports/supertonic-3-de-cpu/overview.svg)

[supertonic-3-de-webgpu — all-metrics table and source receipts](reports/supertonic-3-de-webgpu/overview.md)

![supertonic-3-de-webgpu — campaign metrics](reports/supertonic-3-de-webgpu/overview.svg)

[supertonic-3-el-cpu — all-metrics table and source receipts](reports/supertonic-3-el-cpu/overview.md)

![supertonic-3-el-cpu — campaign metrics](reports/supertonic-3-el-cpu/overview.svg)

[supertonic-3-el-webgpu — all-metrics table and source receipts](reports/supertonic-3-el-webgpu/overview.md)

![supertonic-3-el-webgpu — campaign metrics](reports/supertonic-3-el-webgpu/overview.svg)

[supertonic-3-es-es-cpu — all-metrics table and source receipts](reports/supertonic-3-es-es-cpu/overview.md)

![supertonic-3-es-es-cpu — campaign metrics](reports/supertonic-3-es-es-cpu/overview.svg)

[supertonic-3-es-es-webgpu — all-metrics table and source receipts](reports/supertonic-3-es-es-webgpu/overview.md)

![supertonic-3-es-es-webgpu — campaign metrics](reports/supertonic-3-es-es-webgpu/overview.svg)

[supertonic-3-et-cpu — all-metrics table and source receipts](reports/supertonic-3-et-cpu/overview.md)

![supertonic-3-et-cpu — campaign metrics](reports/supertonic-3-et-cpu/overview.svg)

[supertonic-3-et-webgpu — all-metrics table and source receipts](reports/supertonic-3-et-webgpu/overview.md)

![supertonic-3-et-webgpu — campaign metrics](reports/supertonic-3-et-webgpu/overview.svg)

[supertonic-3-fi-cpu — all-metrics table and source receipts](reports/supertonic-3-fi-cpu/overview.md)

![supertonic-3-fi-cpu — campaign metrics](reports/supertonic-3-fi-cpu/overview.svg)

[supertonic-3-fi-webgpu — all-metrics table and source receipts](reports/supertonic-3-fi-webgpu/overview.md)

![supertonic-3-fi-webgpu — campaign metrics](reports/supertonic-3-fi-webgpu/overview.svg)

[supertonic-3-fr-cpu — all-metrics table and source receipts](reports/supertonic-3-fr-cpu/overview.md)

![supertonic-3-fr-cpu — campaign metrics](reports/supertonic-3-fr-cpu/overview.svg)

[supertonic-3-fr-webgpu — all-metrics table and source receipts](reports/supertonic-3-fr-webgpu/overview.md)

![supertonic-3-fr-webgpu — campaign metrics](reports/supertonic-3-fr-webgpu/overview.svg)

[supertonic-3-hi-cpu — all-metrics table and source receipts](reports/supertonic-3-hi-cpu/overview.md)

![supertonic-3-hi-cpu — campaign metrics](reports/supertonic-3-hi-cpu/overview.svg)

[supertonic-3-hi-webgpu — all-metrics table and source receipts](reports/supertonic-3-hi-webgpu/overview.md)

![supertonic-3-hi-webgpu — campaign metrics](reports/supertonic-3-hi-webgpu/overview.svg)

[supertonic-3-hr-cpu — all-metrics table and source receipts](reports/supertonic-3-hr-cpu/overview.md)

![supertonic-3-hr-cpu — campaign metrics](reports/supertonic-3-hr-cpu/overview.svg)

[supertonic-3-hr-webgpu — all-metrics table and source receipts](reports/supertonic-3-hr-webgpu/overview.md)

![supertonic-3-hr-webgpu — campaign metrics](reports/supertonic-3-hr-webgpu/overview.svg)

[supertonic-3-hu-cpu — all-metrics table and source receipts](reports/supertonic-3-hu-cpu/overview.md)

![supertonic-3-hu-cpu — campaign metrics](reports/supertonic-3-hu-cpu/overview.svg)

[supertonic-3-hu-webgpu — all-metrics table and source receipts](reports/supertonic-3-hu-webgpu/overview.md)

![supertonic-3-hu-webgpu — campaign metrics](reports/supertonic-3-hu-webgpu/overview.svg)

[supertonic-3-id-cpu — all-metrics table and source receipts](reports/supertonic-3-id-cpu/overview.md)

![supertonic-3-id-cpu — campaign metrics](reports/supertonic-3-id-cpu/overview.svg)

[supertonic-3-id-webgpu — all-metrics table and source receipts](reports/supertonic-3-id-webgpu/overview.md)

![supertonic-3-id-webgpu — campaign metrics](reports/supertonic-3-id-webgpu/overview.svg)

[supertonic-3-it-cpu — all-metrics table and source receipts](reports/supertonic-3-it-cpu/overview.md)

![supertonic-3-it-cpu — campaign metrics](reports/supertonic-3-it-cpu/overview.svg)

[supertonic-3-it-webgpu — all-metrics table and source receipts](reports/supertonic-3-it-webgpu/overview.md)

![supertonic-3-it-webgpu — campaign metrics](reports/supertonic-3-it-webgpu/overview.svg)

[supertonic-3-ja-cpu — all-metrics table and source receipts](reports/supertonic-3-ja-cpu/overview.md)

![supertonic-3-ja-cpu — campaign metrics](reports/supertonic-3-ja-cpu/overview.svg)

[supertonic-3-ja-webgpu — all-metrics table and source receipts](reports/supertonic-3-ja-webgpu/overview.md)

![supertonic-3-ja-webgpu — campaign metrics](reports/supertonic-3-ja-webgpu/overview.svg)

[supertonic-3-ko-cpu — all-metrics table and source receipts](reports/supertonic-3-ko-cpu/overview.md)

![supertonic-3-ko-cpu — campaign metrics](reports/supertonic-3-ko-cpu/overview.svg)

[supertonic-3-ko-webgpu — all-metrics table and source receipts](reports/supertonic-3-ko-webgpu/overview.md)

![supertonic-3-ko-webgpu — campaign metrics](reports/supertonic-3-ko-webgpu/overview.svg)

[supertonic-3-lt-cpu — all-metrics table and source receipts](reports/supertonic-3-lt-cpu/overview.md)

![supertonic-3-lt-cpu — campaign metrics](reports/supertonic-3-lt-cpu/overview.svg)

[supertonic-3-lt-webgpu — all-metrics table and source receipts](reports/supertonic-3-lt-webgpu/overview.md)

![supertonic-3-lt-webgpu — campaign metrics](reports/supertonic-3-lt-webgpu/overview.svg)

[supertonic-3-lv-cpu — all-metrics table and source receipts](reports/supertonic-3-lv-cpu/overview.md)

![supertonic-3-lv-cpu — campaign metrics](reports/supertonic-3-lv-cpu/overview.svg)

[supertonic-3-lv-webgpu — all-metrics table and source receipts](reports/supertonic-3-lv-webgpu/overview.md)

![supertonic-3-lv-webgpu — campaign metrics](reports/supertonic-3-lv-webgpu/overview.svg)

[supertonic-3-nl-cpu — all-metrics table and source receipts](reports/supertonic-3-nl-cpu/overview.md)

![supertonic-3-nl-cpu — campaign metrics](reports/supertonic-3-nl-cpu/overview.svg)

[supertonic-3-nl-webgpu — all-metrics table and source receipts](reports/supertonic-3-nl-webgpu/overview.md)

![supertonic-3-nl-webgpu — campaign metrics](reports/supertonic-3-nl-webgpu/overview.svg)

[supertonic-3-pl-cpu — all-metrics table and source receipts](reports/supertonic-3-pl-cpu/overview.md)

![supertonic-3-pl-cpu — campaign metrics](reports/supertonic-3-pl-cpu/overview.svg)

[supertonic-3-pl-webgpu — all-metrics table and source receipts](reports/supertonic-3-pl-webgpu/overview.md)

![supertonic-3-pl-webgpu — campaign metrics](reports/supertonic-3-pl-webgpu/overview.svg)

[supertonic-3-pt-br-cpu — all-metrics table and source receipts](reports/supertonic-3-pt-br-cpu/overview.md)

![supertonic-3-pt-br-cpu — campaign metrics](reports/supertonic-3-pt-br-cpu/overview.svg)

[supertonic-3-pt-br-webgpu — all-metrics table and source receipts](reports/supertonic-3-pt-br-webgpu/overview.md)

![supertonic-3-pt-br-webgpu — campaign metrics](reports/supertonic-3-pt-br-webgpu/overview.svg)

[supertonic-3-ro-cpu — all-metrics table and source receipts](reports/supertonic-3-ro-cpu/overview.md)

![supertonic-3-ro-cpu — campaign metrics](reports/supertonic-3-ro-cpu/overview.svg)

[supertonic-3-ro-webgpu — all-metrics table and source receipts](reports/supertonic-3-ro-webgpu/overview.md)

![supertonic-3-ro-webgpu — campaign metrics](reports/supertonic-3-ro-webgpu/overview.svg)

[supertonic-3-ru-cpu — all-metrics table and source receipts](reports/supertonic-3-ru-cpu/overview.md)

![supertonic-3-ru-cpu — campaign metrics](reports/supertonic-3-ru-cpu/overview.svg)

[supertonic-3-ru-webgpu — all-metrics table and source receipts](reports/supertonic-3-ru-webgpu/overview.md)

![supertonic-3-ru-webgpu — campaign metrics](reports/supertonic-3-ru-webgpu/overview.svg)

[supertonic-3-sk-cpu — all-metrics table and source receipts](reports/supertonic-3-sk-cpu/overview.md)

![supertonic-3-sk-cpu — campaign metrics](reports/supertonic-3-sk-cpu/overview.svg)

[supertonic-3-sk-webgpu — all-metrics table and source receipts](reports/supertonic-3-sk-webgpu/overview.md)

![supertonic-3-sk-webgpu — campaign metrics](reports/supertonic-3-sk-webgpu/overview.svg)

[supertonic-3-sl-cpu — all-metrics table and source receipts](reports/supertonic-3-sl-cpu/overview.md)

![supertonic-3-sl-cpu — campaign metrics](reports/supertonic-3-sl-cpu/overview.svg)

[supertonic-3-sl-webgpu — all-metrics table and source receipts](reports/supertonic-3-sl-webgpu/overview.md)

![supertonic-3-sl-webgpu — campaign metrics](reports/supertonic-3-sl-webgpu/overview.svg)

[supertonic-3-sv-cpu — all-metrics table and source receipts](reports/supertonic-3-sv-cpu/overview.md)

![supertonic-3-sv-cpu — campaign metrics](reports/supertonic-3-sv-cpu/overview.svg)

[supertonic-3-sv-webgpu — all-metrics table and source receipts](reports/supertonic-3-sv-webgpu/overview.md)

![supertonic-3-sv-webgpu — campaign metrics](reports/supertonic-3-sv-webgpu/overview.svg)

[supertonic-3-tr-cpu — all-metrics table and source receipts](reports/supertonic-3-tr-cpu/overview.md)

![supertonic-3-tr-cpu — campaign metrics](reports/supertonic-3-tr-cpu/overview.svg)

[supertonic-3-tr-webgpu — all-metrics table and source receipts](reports/supertonic-3-tr-webgpu/overview.md)

![supertonic-3-tr-webgpu — campaign metrics](reports/supertonic-3-tr-webgpu/overview.svg)

[supertonic-3-uk-cpu-memory — all-metrics table and source receipts](reports/supertonic-3-uk-cpu-memory/overview.md)

![supertonic-3-uk-cpu-memory — campaign metrics](reports/supertonic-3-uk-cpu-memory/overview.svg)

[supertonic-3-uk-cpu-warm — all-metrics table and source receipts](reports/supertonic-3-uk-cpu-warm/overview.md)

![supertonic-3-uk-cpu-warm — campaign metrics](reports/supertonic-3-uk-cpu-warm/overview.svg)

[supertonic-3-uk-webgpu — all-metrics table and source receipts](reports/supertonic-3-uk-webgpu/overview.md)

![supertonic-3-uk-webgpu — campaign metrics](reports/supertonic-3-uk-webgpu/overview.svg)

[supertonic-3-vi-cpu — all-metrics table and source receipts](reports/supertonic-3-vi-cpu/overview.md)

![supertonic-3-vi-cpu — campaign metrics](reports/supertonic-3-vi-cpu/overview.svg)

[supertonic-3-vi-webgpu — all-metrics table and source receipts](reports/supertonic-3-vi-webgpu/overview.md)

![supertonic-3-vi-webgpu — campaign metrics](reports/supertonic-3-vi-webgpu/overview.svg)

[supratts-1.0-preview-m1pro — all-metrics table and source receipts](reports/supratts-1.0-preview-m1pro/overview.md)

![supratts-1.0-preview-m1pro — campaign metrics](reports/supratts-1.0-preview-m1pro/overview.svg)

[tiny-broca — all-metrics table and source receipts](reports/tiny-broca/overview.md)

![tiny-broca — campaign metrics](reports/tiny-broca/overview.svg)

[tiny-swara — all-metrics table and source receipts](reports/tiny-swara/overview.md)

![tiny-swara — campaign metrics](reports/tiny-swara/overview.svg)

[tiny-urdu-cpu — all-metrics table and source receipts](reports/tiny-urdu-cpu/overview.md)

![tiny-urdu-cpu — campaign metrics](reports/tiny-urdu-cpu/overview.svg)

[tiny-urdu-webgpu — all-metrics table and source receipts](reports/tiny-urdu-webgpu/overview.md)

![tiny-urdu-webgpu — campaign metrics](reports/tiny-urdu-webgpu/overview.svg)

[tiny-voca-ar — all-metrics table and source receipts](reports/tiny-voca-ar/overview.md)

![tiny-voca-ar — campaign metrics](reports/tiny-voca-ar/overview.svg)

[tiny-voca-ar-halabi — all-metrics table and source receipts](reports/tiny-voca-ar-halabi/overview.md)

![tiny-voca-ar-halabi — campaign metrics](reports/tiny-voca-ar-halabi/overview.svg)

[tiny-voca-arabic — all-metrics table and source receipts](reports/tiny-voca-arabic/overview.md)

![tiny-voca-arabic — campaign metrics](reports/tiny-voca-arabic/overview.svg)

[tiny-voca-de-en-de — all-metrics table and source receipts](reports/tiny-voca-de-en-de/overview.md)

![tiny-voca-de-en-de — campaign metrics](reports/tiny-voca-de-en-de/overview.svg)

[tiny-voca-de-en-en — all-metrics table and source receipts](reports/tiny-voca-de-en-en/overview.md)

![tiny-voca-de-en-en — campaign metrics](reports/tiny-voca-de-en-en/overview.svg)

[tiny-voca-english — all-metrics table and source receipts](reports/tiny-voca-english/overview.md)

![tiny-voca-english — campaign metrics](reports/tiny-voca-english/overview.svg)

[tiny-voca-es — all-metrics table and source receipts](reports/tiny-voca-es/overview.md)

![tiny-voca-es — campaign metrics](reports/tiny-voca-es/overview.svg)

[tiny-voca-fa-cpu — all-metrics table and source receipts](reports/tiny-voca-fa-cpu/overview.md)

![tiny-voca-fa-cpu — campaign metrics](reports/tiny-voca-fa-cpu/overview.svg)

[tiny-voca-fa-webgpu — all-metrics table and source receipts](reports/tiny-voca-fa-webgpu/overview.md)

![tiny-voca-fa-webgpu — campaign metrics](reports/tiny-voca-fa-webgpu/overview.svg)

[tiny-voca-fr-cpu — all-metrics table and source receipts](reports/tiny-voca-fr-cpu/overview.md)

![tiny-voca-fr-cpu — campaign metrics](reports/tiny-voca-fr-cpu/overview.svg)

[tiny-voca-fr-webgpu — all-metrics table and source receipts](reports/tiny-voca-fr-webgpu/overview.md)

![tiny-voca-fr-webgpu — campaign metrics](reports/tiny-voca-fr-webgpu/overview.svg)

[tiny-voca-french-cpu — all-metrics table and source receipts](reports/tiny-voca-french-cpu/overview.md)

![tiny-voca-french-cpu — campaign metrics](reports/tiny-voca-french-cpu/overview.svg)

[tiny-voca-gr — all-metrics table and source receipts](reports/tiny-voca-gr/overview.md)

![tiny-voca-gr — campaign metrics](reports/tiny-voca-gr/overview.svg)

[tiny-voca-he — all-metrics table and source receipts](reports/tiny-voca-he/overview.md)

![tiny-voca-he — campaign metrics](reports/tiny-voca-he/overview.svg)

[tiny-voca-hindi — all-metrics table and source receipts](reports/tiny-voca-hindi/overview.md)

![tiny-voca-hindi — campaign metrics](reports/tiny-voca-hindi/overview.svg)

[tiny-voca-it-it — all-metrics table and source receipts](reports/tiny-voca-it-it/overview.md)

![tiny-voca-it-it — campaign metrics](reports/tiny-voca-it-it/overview.svg)

[tiny-voca-ja-tsukuyomi-chan-ja — all-metrics table and source receipts](reports/tiny-voca-ja-tsukuyomi-chan-ja/overview.md)

![tiny-voca-ja-tsukuyomi-chan-ja — campaign metrics](reports/tiny-voca-ja-tsukuyomi-chan-ja/overview.svg)

[tiny-voca-ja-v3-en — all-metrics table and source receipts](reports/tiny-voca-ja-v3-en/overview.md)

![tiny-voca-ja-v3-en — campaign metrics](reports/tiny-voca-ja-v3-en/overview.svg)

[tiny-voca-ja-v3-ja — all-metrics table and source receipts](reports/tiny-voca-ja-v3-ja/overview.md)

![tiny-voca-ja-v3-ja — campaign metrics](reports/tiny-voca-ja-v3-ja/overview.svg)

[tiny-voca-lg-cpu — all-metrics table and source receipts](reports/tiny-voca-lg-cpu/overview.md)

![tiny-voca-lg-cpu — campaign metrics](reports/tiny-voca-lg-cpu/overview.svg)

[tiny-voca-lg-webgpu — all-metrics table and source receipts](reports/tiny-voca-lg-webgpu/overview.md)

![tiny-voca-lg-webgpu — campaign metrics](reports/tiny-voca-lg-webgpu/overview.svg)

[tiny-voca-ptbr — all-metrics table and source receipts](reports/tiny-voca-ptbr/overview.md)

![tiny-voca-ptbr — campaign metrics](reports/tiny-voca-ptbr/overview.svg)

[tiny-voca-ptbr-kokoro — all-metrics table and source receipts](reports/tiny-voca-ptbr-kokoro/overview.md)

![tiny-voca-ptbr-kokoro — campaign metrics](reports/tiny-voca-ptbr-kokoro/overview.svg)

[tiny-voca-ptpt-cpu — all-metrics table and source receipts](reports/tiny-voca-ptpt-cpu/overview.md)

![tiny-voca-ptpt-cpu — campaign metrics](reports/tiny-voca-ptpt-cpu/overview.svg)

[tiny-voca-ptpt-webgpu — all-metrics table and source receipts](reports/tiny-voca-ptpt-webgpu/overview.md)

![tiny-voca-ptpt-webgpu — campaign metrics](reports/tiny-voca-ptpt-webgpu/overview.svg)

[tiny-voca-ru — all-metrics table and source receipts](reports/tiny-voca-ru/overview.md)

![tiny-voca-ru — campaign metrics](reports/tiny-voca-ru/overview.svg)

[tiny-voca-sinhala-cpu — all-metrics table and source receipts](reports/tiny-voca-sinhala-cpu/overview.md)

![tiny-voca-sinhala-cpu — campaign metrics](reports/tiny-voca-sinhala-cpu/overview.svg)

[tiny-voca-swahili-cpu — all-metrics table and source receipts](reports/tiny-voca-swahili-cpu/overview.md)

![tiny-voca-swahili-cpu — campaign metrics](reports/tiny-voca-swahili-cpu/overview.svg)

[tiny-voca-swahili-webgpu — all-metrics table and source receipts](reports/tiny-voca-swahili-webgpu/overview.md)

![tiny-voca-swahili-webgpu — campaign metrics](reports/tiny-voca-swahili-webgpu/overview.svg)

[tiny-voca-uz-navoiy-cpu — all-metrics table and source receipts](reports/tiny-voca-uz-navoiy-cpu/overview.md)

![tiny-voca-uz-navoiy-cpu — campaign metrics](reports/tiny-voca-uz-navoiy-cpu/overview.svg)

[tiny-voca-uz-navoiy-webgpu — all-metrics table and source receipts](reports/tiny-voca-uz-navoiy-webgpu/overview.md)

![tiny-voca-uz-navoiy-webgpu — campaign metrics](reports/tiny-voca-uz-navoiy-webgpu/overview.svg)

[tiny-voca-zh-blue-buff-cpu — all-metrics table and source receipts](reports/tiny-voca-zh-blue-buff-cpu/overview.md)

![tiny-voca-zh-blue-buff-cpu — campaign metrics](reports/tiny-voca-zh-blue-buff-cpu/overview.svg)

[tiny-voca-zh-blue-buff-webgpu — all-metrics table and source receipts](reports/tiny-voca-zh-blue-buff-webgpu/overview.md)

![tiny-voca-zh-blue-buff-webgpu — campaign metrics](reports/tiny-voca-zh-blue-buff-webgpu/overview.svg)

[tui-voice-mini-ml — all-metrics table and source receipts](reports/tui-voice-mini-ml/overview.md)

![tui-voice-mini-ml — campaign metrics](reports/tui-voice-mini-ml/overview.svg)

[ua-serhiy-uk-cpu — all-metrics table and source receipts](reports/ua-serhiy-uk-cpu/overview.md)

![ua-serhiy-uk-cpu — campaign metrics](reports/ua-serhiy-uk-cpu/overview.svg)

[ua-serhiy-uk-webgpu — all-metrics table and source receipts](reports/ua-serhiy-uk-webgpu/overview.md)

![ua-serhiy-uk-webgpu — campaign metrics](reports/ua-serhiy-uk-webgpu/overview.svg)

[vocina-it-it — all-metrics table and source receipts](reports/vocina-it-it/overview.md)

![vocina-it-it — campaign metrics](reports/vocina-it-it/overview.svg)

[zerre-tts-tr — all-metrics table and source receipts](reports/zerre-tts-tr/overview.md)

![zerre-tts-tr — campaign metrics](reports/zerre-tts-tr/overview.svg)

[zonos3-mini-webgpu — all-metrics table and source receipts](reports/zonos3-mini-webgpu/overview.md)

![zonos3-mini-webgpu — campaign metrics](reports/zonos3-mini-webgpu/overview.svg)

### Historical resource measurements

Startup, memory and download figures below belong to the original English campaign. They were not remeasured in subsequent warm-only runs. CPU and later GPU timer boundaries differ; do not calculate a speedup ratio across them.

![Historical generation, startup, memory and transfer](docs/reference-overview.svg)

### Listening samples

[▶ Open the listening room](https://ngelik.github.io/tts-bench/audio/) — play and compare recordings in your browser, without cloning. GitHub README previews do not embed audio controls; each Listen link opens the matching player.

Synthetic speech from the actual recorded runs. [Listening instructions and attribution](audio/README.md). Compact clips stay in Git. When a full recording is published, its download link appears beside the clip. The manifest retains each source WAV digest and size either way.

| Model | Backend | Language | Source run | 30-second clip | Full article WAV |
|---|---|---|---|---|---|
| Alpa Spanish female (FP32) | cpu | es-AR | [Receipt](results/2026-11-22t23-02-41-155z-alpa-es-cpu-warm-574587f7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t23-02-41-155z-alpa-es-cpu-warm-574587f7--alpa-es--cpu.wav) | Not published |
| Alpa Spanish female (FP32) | webgpu | es-AR | [Receipt](results/2026-11-22t23-09-13-541z-alpa-es-webgpu-warm-8e4418d0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t23-09-13-541z-alpa-es-webgpu-warm-8e4418d0--alpa-es--webgpu.wav) | Not published |
| Alpa (Sanskrit) | cpu | sa | [Receipt](results/2026-11-23t18-19-03-145z-alpa-sanskrit-cpu-warm-3efb94fb/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t18-19-03-145z-alpa-sanskrit-cpu-warm-3efb94fb--alpa-sanskrit--cpu.wav) | Not published |
| Alpa (Sanskrit) | webgpu | sa | [Receipt](results/2026-11-23t18-29-11-752z-alpa-sanskrit-webgpu-warm-2a7a248f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t18-29-11-752z-alpa-sanskrit-webgpu-warm-2a7a248f--alpa-sanskrit--webgpu.wav) | Not published |
| Apptor Tiny TTS 4.5M (Austrian German) | cpu | de-AT | [Receipt](results/2026-11-22t05-39-38-969z-apptor-tiny-tts-at-cpu-warm-106ec536/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t05-39-38-969z-apptor-tiny-tts-at-cpu-warm-106ec536--apptor-tiny-tts-at--cpu.wav) | Not published |
| Apptor Tiny TTS 4.5M (Austrian German) | webgpu | de-AT | [Receipt](results/2026-11-22t05-54-50-412z-apptor-tiny-tts-at-webgpu-warm-6c488d22/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t05-54-50-412z-apptor-tiny-tts-at-webgpu-warm-6c488d22--apptor-tiny-tts-at--webgpu.wav) | Not published |
| Apptor Tiny TTS 4.5M (Standard German) | cpu | de | [Receipt](results/2026-11-22t01-18-02-717z-apptor-tiny-tts-cpu-warm-1107507d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t01-18-02-717z-apptor-tiny-tts-cpu-warm-1107507d--apptor-tiny-tts--cpu.wav) | Not published |
| Apptor Tiny TTS 4.5M (Standard German) | webgpu | de | [Receipt](results/2026-11-22t01-30-59-189z-apptor-tiny-tts-webgpu-warm-050c577c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t01-30-59-189z-apptor-tiny-tts-webgpu-warm-050c577c--apptor-tiny-tts--webgpu.wav) | Not published |
| Aria (Italian) | cpu | it | [Receipt](results/2026-12-07t23-35-31-294z-aria-it-cpu-warm-220a7759/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t23-35-31-294z-aria-it-cpu-warm-220a7759--aria-it--cpu.wav) | Not published |
| Audio8 TTS Realistic 0.6B INT4 | cpu | en | [Receipt](results/2026-11-15t00-00-04-032z-audio8-realistic-0.6b-int4-cpu-cached-b259df93/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-15t00-00-04-032z-audio8-realistic-0.6b-int4-cpu-cached-b259df93--audio8-realistic-0.6b-int4--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-15t00-00-04-032z-audio8-realistic-0.6b-int4-cpu-cached-b259df93--audio8-realistic-0.6b-int4--cpu-full.wav) |
| Audio8 TTS Realistic 0.6B INT4 | cpu | en | [Receipt](results/2026-11-17t21-08-29-351z-audio8-realistic-0.6b-int4-cpu-cached-026c8c6a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-17t21-08-29-351z-audio8-realistic-0.6b-int4-cpu-cached-026c8c6a--audio8-realistic-0.6b-int4--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-17t21-08-29-351z-audio8-realistic-0.6b-int4-cpu-cached-026c8c6a--audio8-realistic-0.6b-int4--cpu-full.wav) |
| Audio8 TTS Realistic 0.6B INT4 | webgpu | en | [Receipt](results/2026-11-14t17-07-22-490z-audio8-realistic-0.6b-int4-webgpu-cached-5ffbf694/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-14t17-07-22-490z-audio8-realistic-0.6b-int4-webgpu-cached-5ffbf694--audio8-realistic-0.6b-int4--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-14t17-07-22-490z-audio8-realistic-0.6b-int4-webgpu-cached-5ffbf694--audio8-realistic-0.6b-int4--webgpu-full.wav) |
| Audio8 TTS Realistic 0.6B INT4 | webgpu | en | [Receipt](results/2026-11-16t15-01-49-165z-audio8-realistic-0.6b-int4-webgpu-cached-d5ca5718/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-16t15-01-49-165z-audio8-realistic-0.6b-int4-webgpu-cached-d5ca5718--audio8-realistic-0.6b-int4--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-16t15-01-49-165z-audio8-realistic-0.6b-int4-webgpu-cached-d5ca5718--audio8-realistic-0.6b-int4--webgpu-full.wav) |
| Audio8 TTS Realistic 0.6B INT4 | webgpu | en | [Receipt](results/2026-11-16t21-11-13-259z-audio8-realistic-0.6b-int4-webgpu-warm-ad53a67c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-16t21-11-13-259z-audio8-realistic-0.6b-int4-webgpu-warm-ad53a67c--audio8-realistic-0.6b-int4--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-16t21-11-13-259z-audio8-realistic-0.6b-int4-webgpu-warm-ad53a67c--audio8-realistic-0.6b-int4--webgpu-full.wav) |
| Hansda Bengali Voice Compact INT8 (Jahnavi) | cpu | bn | [Receipt](results/2026-11-23t12-22-44-499z-bengali-voice-cpu-warm-96cad45e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t12-22-44-499z-bengali-voice-cpu-warm-96cad45e--bengali-voice--cpu.wav) | Not published |
| Hansda Bengali Voice Compact INT8 (Jahnavi) | cpu | bn-Latn | [Receipt](results/2026-11-23t12-30-20-932z-bengali-voice-cpu-warm-22000b7b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t12-30-20-932z-bengali-voice-cpu-warm-22000b7b--bengali-voice--cpu.wav) | Not published |
| Browser Voice English INT6 (Nivedita) | cpu | en | [Receipt](results/2026-11-25t06-15-45-084z-browser-voice-en-int6-cpu-warm-c5fd3db2/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t06-15-45-084z-browser-voice-en-int6-cpu-warm-c5fd3db2--browser-voice-en-int6--cpu.wav) | Not published |
| Browser Voice Gujarati INT6 (Jahnavi) | cpu | gu | [Receipt](results/2026-11-24t15-39-38-328z-browser-voice-gu-int6-cpu-warm-740d1bed/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t15-39-38-328z-browser-voice-gu-int6-cpu-warm-740d1bed--browser-voice-gu-int6--cpu.wav) | Not published |
| Browser Voice Gujarati INT6 (Jahnavi) | cpu | gu-Latn | [Receipt](results/2026-11-25t08-56-40-353z-browser-voice-gu-int6-cpu-warm-256432af/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t08-56-40-353z-browser-voice-gu-int6-cpu-warm-256432af--browser-voice-gu-int6--cpu.wav) | Not published |
| Browser Voice Hindi INT6 (Ishwari) | cpu | hi | [Receipt](results/2026-11-24t22-32-39-750z-browser-voice-hi-int6-cpu-warm-adafb947/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t22-32-39-750z-browser-voice-hi-int6-cpu-warm-adafb947--browser-voice-hi-int6--cpu.wav) | Not published |
| Browser Voice Hindi INT6 (Ishwari) | cpu | hi-Latn | [Receipt](results/2026-11-25t09-13-42-269z-browser-voice-hi-int6-cpu-warm-61c98a93/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t09-13-42-269z-browser-voice-hi-int6-cpu-warm-61c98a93--browser-voice-hi-int6--cpu.wav) | Not published |
| Browser Voice Hindi INT7 (Ishwari) | cpu | hi | [Receipt](results/2026-11-25t03-00-08-613z-browser-voice-hi-int7-cpu-warm-5161c073/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t03-00-08-613z-browser-voice-hi-int7-cpu-warm-5161c073--browser-voice-hi-int7--cpu.wav) | Not published |
| Browser Voice Hindi INT7 (Ishwari) | cpu | hi-Latn | [Receipt](results/2026-11-25t13-16-47-193z-browser-voice-hi-int7-cpu-warm-2d2ffbe1/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t13-16-47-193z-browser-voice-hi-int7-cpu-warm-2d2ffbe1--browser-voice-hi-int7--cpu.wav) | Not published |
| Browser Voice Malayalam INT6 (Jahnavi) | cpu | ml | [Receipt](results/2026-11-25t05-59-02-774z-browser-voice-ml-int6-cpu-warm-8cb3ef76/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t05-59-02-774z-browser-voice-ml-int6-cpu-warm-8cb3ef76--browser-voice-ml-int6--cpu.wav) | Not published |
| Browser Voice Malayalam INT6 (Jahnavi) | cpu | ml-Latn | [Receipt](results/2026-11-25t17-44-39-430z-browser-voice-ml-int6-cpu-warm-2dbfba92/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t17-44-39-430z-browser-voice-ml-int6-cpu-warm-2dbfba92--browser-voice-ml-int6--cpu.wav) | Not published |
| Browser Voice Telugu preview INT8 (Sreekar) | cpu | te | [Receipt](results/2026-11-24t19-38-00-411z-browser-voice-te-preview-int8-cpu-warm-f5174d41/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t19-38-00-411z-browser-voice-te-preview-int8-cpu-warm-f5174d41--browser-voice-te-preview-int8--cpu.wav) | Not published |
| Browser Voice Telugu preview INT8 (Sreekar) | cpu | te-Latn | [Receipt](results/2026-11-25t18-02-15-937z-browser-voice-te-preview-int8-cpu-warm-8daf84bd/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t18-02-15-937z-browser-voice-te-preview-int8-cpu-warm-8daf84bd--browser-voice-te-preview-int8--cpu.wav) | Not published |
| Chatterbox Multilingual V3 Q4 (greedy) | cpu | en | [Receipt](results/2026-12-27t11-09-46-829z-chatterbox-v3-q4-cpu-warm-834176b1/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-27t11-09-46-829z-chatterbox-v3-q4-cpu-warm-834176b1--chatterbox-v3-q4--cpu.wav) | Not published |
| Chatterbox Multilingual V3 Q4 (greedy) | cpu | zh-Hans | [Receipt](results/2026-12-29t07-45-47-615z-chatterbox-v3-q4-cpu-warm-bb694b27/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-29t07-45-47-615z-chatterbox-v3-q4-cpu-warm-bb694b27--chatterbox-v3-q4--cpu.wav) | Not published |
| Chatterbox Multilingual V3 Q4 (greedy) | webgpu | en | [Receipt](results/2026-12-26t12-34-37-994z-chatterbox-v3-q4-webgpu-warm-2b6a1216/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t12-34-37-994z-chatterbox-v3-q4-webgpu-warm-2b6a1216--chatterbox-v3-q4--webgpu.wav) | Not published |
| Chatterbox Multilingual V3 Q4 (greedy) | webgpu | zh-Hans | [Receipt](results/2026-12-29t02-54-59-987z-chatterbox-v3-q4-webgpu-warm-72a92dc7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-29t02-54-59-987z-chatterbox-v3-q4-webgpu-warm-72a92dc7--chatterbox-v3-q4--webgpu.wav) | Not published |
| ChatTTS INT8 (LiveBabel) | cpu | en | [Receipt](results/2026-12-26t05-46-19-299z-chattts-int8-cpu-warm-85a3ff1e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t05-46-19-299z-chattts-int8-cpu-warm-85a3ff1e--chattts-int8--cpu.wav) | Not published |
| ChatTTS INT8 (LiveBabel) | cpu | zh-Hans | [Receipt](results/2026-12-26t06-31-26-190z-chattts-int8-cpu-warm-87d85880/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t06-31-26-190z-chattts-int8-cpu-warm-87d85880--chattts-int8--cpu.wav) | Not published |
| ChatTTS INT8 (LiveBabel) | webgpu | en | [Receipt](results/2026-12-26t17-01-20-150z-chattts-int8-webgpu-warm-1e83d5d3/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t17-01-20-150z-chattts-int8-webgpu-warm-1e83d5d3--chattts-int8--webgpu.wav) | Not published |
| ChatTTS INT8 (LiveBabel) | webgpu | zh-Hans | [Receipt](results/2026-12-26t21-45-49-529z-chattts-int8-webgpu-warm-dbfb3629/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t21-45-49-529z-chattts-int8-webgpu-warm-dbfb3629--chattts-int8--webgpu.wav) | Not published |
| chibi-tts INT4 (yamato) | cpu | ja | [Receipt](results/2026-12-26t00-36-41-837z-chibi-tts-int4-cpu-warm-98e15605/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t00-36-41-837z-chibi-tts-int4-cpu-warm-98e15605--chibi-tts-int4--cpu.wav) | Not published |
| Clarvia TTS Tiny 4.54M FP32 (Turkish, female_1) | cpu | tr | [Receipt](results/2026-11-22t11-59-32-801z-clarvia-tts-tiny-cpu-warm-9d9cd530/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t11-59-32-801z-clarvia-tts-tiny-cpu-warm-9d9cd530--clarvia-tts-tiny--cpu.wav) | Not published |
| Clarvia TTS Tiny 4.54M FP32 (Turkish, female_1) | webgpu | tr | [Receipt](results/2026-11-22t12-03-52-132z-clarvia-tts-tiny-webgpu-warm-cf22e07f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t12-03-52-132z-clarvia-tts-tiny-webgpu-warm-cf22e07f--clarvia-tts-tiny--webgpu.wav) | Not published |
| F5-TTS ONNX (CreativeHub008) | cpu | en | [Receipt](results/2026-12-28t02-03-34-369z-f5-tts-onnx-cpu-warm-27a8e2fa/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-28t02-03-34-369z-f5-tts-onnx-cpu-warm-27a8e2fa--f5-tts-onnx--cpu.wav) | Not published |
| F5-TTS ONNX (CreativeHub008) | cpu | zh-Hans | [Receipt](results/2026-12-29t18-07-27-824z-f5-tts-onnx-cpu-warm-1dfd9de7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-29t18-07-27-824z-f5-tts-onnx-cpu-warm-1dfd9de7--f5-tts-onnx--cpu.wav) | Not published |
| F5-TTS ONNX (CreativeHub008) | webgpu | en | [Receipt](results/2026-12-26t07-32-43-159z-f5-tts-onnx-webgpu-warm-d6aa1d29/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t07-32-43-159z-f5-tts-onnx-webgpu-warm-d6aa1d29--f5-tts-onnx--webgpu.wav) | Not published |
| F5-TTS ONNX (CreativeHub008) | webgpu | zh-Hans | [Receipt](results/2026-12-27t20-28-56-106z-f5-tts-onnx-webgpu-warm-7a5c8a79/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-27t20-28-56-106z-f5-tts-onnx-webgpu-warm-7a5c8a79--f5-tts-onnx--webgpu.wav) | Not published |
| Fiato | cpu | en | [Receipt](results/2026-11-23t18-46-00-439z-fiato-cpu-warm-a60b486c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t18-46-00-439z-fiato-cpu-warm-a60b486c--fiato--cpu.wav) | Not published |
| Fiato | webgpu | en | [Receipt](results/2026-11-23t18-50-18-324z-fiato-webgpu-warm-6841c1a0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t18-50-18-324z-fiato-webgpu-warm-6841c1a0--fiato--webgpu.wav) | Not published |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | cpu | en | [Receipt](results/2026-11-14t19-46-27-024z-fun-cosyvoice3-0.5b-2512-cpu-cached-7c12aec4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-14t19-46-27-024z-fun-cosyvoice3-0.5b-2512-cpu-cached-7c12aec4--fun-cosyvoice3-0.5b-2512--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-14t19-46-27-024z-fun-cosyvoice3-0.5b-2512-cpu-cached-7c12aec4--fun-cosyvoice3-0.5b-2512--cpu-full.wav) |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | en | [Receipt](results/2026-11-14t15-12-11-363z-fun-cosyvoice3-0.5b-2512-webgpu-cached-168c91d4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-14t15-12-11-363z-fun-cosyvoice3-0.5b-2512-webgpu-cached-168c91d4--fun-cosyvoice3-0.5b-2512--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-14t15-12-11-363z-fun-cosyvoice3-0.5b-2512-webgpu-cached-168c91d4--fun-cosyvoice3-0.5b-2512--webgpu-full.wav) |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | en | [Receipt](results/2026-11-15t10-50-20-682z-fun-cosyvoice3-0.5b-2512-webgpu-warm-fb791de6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-15t10-50-20-682z-fun-cosyvoice3-0.5b-2512-webgpu-warm-fb791de6--fun-cosyvoice3-0.5b-2512--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-15t10-50-20-682z-fun-cosyvoice3-0.5b-2512-webgpu-warm-fb791de6--fun-cosyvoice3-0.5b-2512--webgpu-full.wav) |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | zh-Hans | [Receipt](results/2026-12-01t16-27-40-482z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d9e83abd/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t16-27-40-482z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d9e83abd--fun-cosyvoice3-0.5b-2512--webgpu.wav) | Not published |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | ja | [Receipt](results/2026-12-01t17-42-27-798z-fun-cosyvoice3-0.5b-2512-webgpu-warm-e8827e95/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t17-42-27-798z-fun-cosyvoice3-0.5b-2512-webgpu-warm-e8827e95--fun-cosyvoice3-0.5b-2512--webgpu.wav) | Not published |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | ko | [Receipt](results/2026-12-01t19-30-45-881z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d8edd7ac/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t19-30-45-881z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d8edd7ac--fun-cosyvoice3-0.5b-2512--webgpu.wav) | Not published |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | de | [Receipt](results/2026-12-01t20-46-36-094z-fun-cosyvoice3-0.5b-2512-webgpu-warm-979c2c2f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t20-46-36-094z-fun-cosyvoice3-0.5b-2512-webgpu-warm-979c2c2f--fun-cosyvoice3-0.5b-2512--webgpu.wav) | Not published |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | es-ES | [Receipt](results/2026-12-01t21-57-54-651z-fun-cosyvoice3-0.5b-2512-webgpu-warm-50f80f32/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t21-57-54-651z-fun-cosyvoice3-0.5b-2512-webgpu-warm-50f80f32--fun-cosyvoice3-0.5b-2512--webgpu.wav) | Not published |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | fr | [Receipt](results/2026-12-01t23-08-17-491z-fun-cosyvoice3-0.5b-2512-webgpu-warm-11637fa0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t23-08-17-491z-fun-cosyvoice3-0.5b-2512-webgpu-warm-11637fa0--fun-cosyvoice3-0.5b-2512--webgpu.wav) | Not published |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | it | [Receipt](results/2026-12-02t00-15-01-302z-fun-cosyvoice3-0.5b-2512-webgpu-warm-0fd1631c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-02t00-15-01-302z-fun-cosyvoice3-0.5b-2512-webgpu-warm-0fd1631c--fun-cosyvoice3-0.5b-2512--webgpu.wav) | Not published |
| Fun-CosyVoice3 0.5B (Q8/Q4 ONNX) | webgpu | ru | [Receipt](results/2026-12-02t01-24-55-358z-fun-cosyvoice3-0.5b-2512-webgpu-warm-5935d36b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-02t01-24-55-358z-fun-cosyvoice3-0.5b-2512-webgpu-warm-5935d36b--fun-cosyvoice3-0.5b-2512--webgpu.wav) | Not published |
| Inflect Atom v3 157K FP32 | cpu | en | [Receipt](results/2026-11-19t07-16-09-709z-inflect-atom-v3-cpu-cached-41e2ea1c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t07-16-09-709z-inflect-atom-v3-cpu-cached-41e2ea1c--inflect-atom-v3--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t07-16-09-709z-inflect-atom-v3-cpu-cached-41e2ea1c--inflect-atom-v3--cpu-full.wav) |
| Inflect Atom v3 157K FP32 | cpu | en | [Receipt](results/2026-11-19t09-17-11-130z-inflect-atom-v3-cpu-warm-9a4a58db/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t09-17-11-130z-inflect-atom-v3-cpu-warm-9a4a58db--inflect-atom-v3--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t09-17-11-130z-inflect-atom-v3-cpu-warm-9a4a58db--inflect-atom-v3--cpu-full.wav) |
| Inflect Atom v3 157K FP32 | webgpu | en | [Receipt](results/2026-11-19t07-19-24-698z-inflect-atom-v3-webgpu-cached-6cca4c3a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t07-19-24-698z-inflect-atom-v3-webgpu-cached-6cca4c3a--inflect-atom-v3--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t07-19-24-698z-inflect-atom-v3-webgpu-cached-6cca4c3a--inflect-atom-v3--webgpu-full.wav) |
| Inflect Atom v3 157K FP32 | webgpu | en | [Receipt](results/2026-11-19t09-55-07-605z-inflect-atom-v3-webgpu-warm-f29e7b60/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t09-55-07-605z-inflect-atom-v3-webgpu-warm-f29e7b60--inflect-atom-v3--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t09-55-07-605z-inflect-atom-v3-webgpu-warm-f29e7b60--inflect-atom-v3--webgpu-full.wav) |
| Inflect Micro v2 FP32 | cpu | en | [Receipt](results/2026-11-10t17-52-21-838z-inflect-micro-v2-cpu-warm-c57a83a6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t17-52-21-838z-inflect-micro-v2-cpu-warm-c57a83a6--inflect-micro-v2--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t17-52-21-838z-inflect-micro-v2-cpu-warm-c57a83a6--inflect-micro-v2--cpu-full.wav) |
| Inflect Micro v2 FP32 | webgpu | en | [Receipt](results/2026-11-11t02-50-06-191z-inflect-micro-v2-webgpu-warm-e21ef201/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-11t02-50-06-191z-inflect-micro-v2-webgpu-warm-e21ef201--inflect-micro-v2--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-11t02-50-06-191z-inflect-micro-v2-webgpu-warm-e21ef201--inflect-micro-v2--webgpu-full.wav) |
| Inflect Micro v3 FP32 | cpu | en | [Receipt](results/2026-11-19t15-32-05-910z-inflect-micro-v3-cpu-warm-eeb09326/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t15-32-05-910z-inflect-micro-v3-cpu-warm-eeb09326--inflect-micro-v3--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t15-32-05-910z-inflect-micro-v3-cpu-warm-eeb09326--inflect-micro-v3--cpu-full.wav) |
| Inflect Micro v3 FP32 | webgpu | en | [Receipt](results/2026-11-19t21-04-48-801z-inflect-micro-v3-webgpu-warm-28aa8bb1/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t21-04-48-801z-inflect-micro-v3-webgpu-warm-28aa8bb1--inflect-micro-v3--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t21-04-48-801z-inflect-micro-v3-webgpu-warm-28aa8bb1--inflect-micro-v3--webgpu-full.wav) |
| Inflect Mini v3 Browser Port | cpu | en | [Receipt](results/2026-11-19t16-23-50-621z-inflect-mini-v3-browser-port-cpu-warm-2bdd861d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t16-23-50-621z-inflect-mini-v3-browser-port-cpu-warm-2bdd861d--inflect-mini-v3-browser-port--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t16-23-50-621z-inflect-mini-v3-browser-port-cpu-warm-2bdd861d--inflect-mini-v3-browser-port--cpu-full.wav) |
| Inflect Mini v3 Browser Port | webgpu | en | [Receipt](results/2026-11-20t01-14-02-658z-inflect-mini-v3-browser-port-webgpu-warm-aa3f07b4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-20t01-14-02-658z-inflect-mini-v3-browser-port-webgpu-warm-aa3f07b4--inflect-mini-v3-browser-port--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-20t01-14-02-658z-inflect-mini-v3-browser-port-webgpu-warm-aa3f07b4--inflect-mini-v3-browser-port--webgpu-full.wav) |
| Kale TTS 1 Nano 7.5M (FP32 WebGPU) | webgpu | en | [Receipt](results/2026-11-21t00-58-31-330z-kale-tts-1-nano-fp32-webgpu-warm-fa99fd76/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-21t00-58-31-330z-kale-tts-1-nano-fp32-webgpu-warm-fa99fd76--kale-tts-1-nano-fp32--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-21t00-58-31-330z-kale-tts-1-nano-fp32-webgpu-warm-fa99fd76--kale-tts-1-nano-fp32--webgpu-full.wav) |
| Kale TTS 1 Nano 7.5M (INT8 CPU) | cpu | en | [Receipt](results/2026-11-21t00-53-06-603z-kale-tts-1-nano-int8-cpu-warm-1537bbc8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-21t00-53-06-603z-kale-tts-1-nano-int8-cpu-warm-1537bbc8--kale-tts-1-nano-int8--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-21t00-53-06-603z-kale-tts-1-nano-int8-cpu-warm-1537bbc8--kale-tts-1-nano-int8--cpu-full.wav) |
| Kale TTS 1 Tiny 45.7M (INT8) | cpu | en | [Receipt](results/2026-12-07t13-58-52-265z-kale-tts-1-tiny-int8-cpu-warm-85556f1c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t13-58-52-265z-kale-tts-1-tiny-int8-cpu-warm-85556f1c--kale-tts-1-tiny-int8--cpu.wav) | Not published |
| Kitten Nano 0.8 FP32 | cpu | en | [Receipt](results/2026-11-10t15-16-09-599z-kitten-nano-0.8-cpu-warm-624ea636/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t15-16-09-599z-kitten-nano-0.8-cpu-warm-624ea636--kitten-nano-0.8--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t15-16-09-599z-kitten-nano-0.8-cpu-warm-624ea636--kitten-nano-0.8--cpu-full.wav) |
| Kitten Nano 0.8 FP32 | webgpu | en | [Receipt](results/2026-11-10t19-24-19-116z-kitten-nano-0.8-webgpu-warm-cef85ae4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t19-24-19-116z-kitten-nano-0.8-webgpu-warm-cef85ae4--kitten-nano-0.8--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t19-24-19-116z-kitten-nano-0.8-webgpu-warm-cef85ae4--kitten-nano-0.8--webgpu-full.wav) |
| Klein-TTS X1.5 Pro FP32 | cpu | en | [Receipt](results/2026-11-18t11-25-32-056z-klein-tts-x1.5-pro-cpu-warm-9ca9d2ee/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t11-25-32-056z-klein-tts-x1.5-pro-cpu-warm-9ca9d2ee--klein-tts-x1.5-pro--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t11-25-32-056z-klein-tts-x1.5-pro-cpu-warm-9ca9d2ee--klein-tts-x1.5-pro--cpu-full.wav) |
| Klein-TTS X1.5 Pro FP32 | cpu | es-ES | [Receipt](results/2026-11-28t07-31-42-234z-klein-tts-x1.5-pro-cpu-warm-0577a232/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t07-31-42-234z-klein-tts-x1.5-pro-cpu-warm-0577a232--klein-tts-x1.5-pro--cpu.wav) | Not published |
| Klein-TTS X1.5 Pro FP32 | cpu | fr | [Receipt](results/2026-11-28t07-42-20-253z-klein-tts-x1.5-pro-cpu-warm-78d45f3f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t07-42-20-253z-klein-tts-x1.5-pro-cpu-warm-78d45f3f--klein-tts-x1.5-pro--cpu.wav) | Not published |
| Klein-TTS X1.5 Pro FP32 | cpu | it | [Receipt](results/2026-11-28t07-52-43-749z-klein-tts-x1.5-pro-cpu-warm-a4a4c704/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t07-52-43-749z-klein-tts-x1.5-pro-cpu-warm-a4a4c704--klein-tts-x1.5-pro--cpu.wav) | Not published |
| Klein-TTS X1.5 Pro FP32 | webgpu | en | [Receipt](results/2026-11-18t10-25-17-102z-klein-tts-x1.5-pro-webgpu-warm-47eae0fb/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t10-25-17-102z-klein-tts-x1.5-pro-webgpu-warm-47eae0fb--klein-tts-x1.5-pro--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t10-25-17-102z-klein-tts-x1.5-pro-webgpu-warm-47eae0fb--klein-tts-x1.5-pro--webgpu-full.wav) |
| Klein-TTS X1.5 Pro FP32 | webgpu | es-ES | [Receipt](results/2026-11-28t07-41-14-651z-klein-tts-x1.5-pro-webgpu-warm-141709fb/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t07-41-14-651z-klein-tts-x1.5-pro-webgpu-warm-141709fb--klein-tts-x1.5-pro--webgpu.wav) | Not published |
| Klein-TTS X1.5 Pro FP32 | webgpu | fr | [Receipt](results/2026-11-28t07-51-38-463z-klein-tts-x1.5-pro-webgpu-warm-3fb6077d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t07-51-38-463z-klein-tts-x1.5-pro-webgpu-warm-3fb6077d--klein-tts-x1.5-pro--webgpu.wav) | Not published |
| Klein-TTS X1.5 Pro FP32 | webgpu | it | [Receipt](results/2026-11-28t08-02-26-332z-klein-tts-x1.5-pro-webgpu-warm-e751eab4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t08-02-26-332z-klein-tts-x1.5-pro-webgpu-warm-e751eab4--klein-tts-x1.5-pro--webgpu.wav) | Not published |
| Kokoro 82M FP32 | cpu | en | [Receipt](results/2026-11-10t22-06-51-166z-kokoro-82m-cpu-warm-a9cc8d21/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t22-06-51-166z-kokoro-82m-cpu-warm-a9cc8d21--kokoro-82m--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t22-06-51-166z-kokoro-82m-cpu-warm-a9cc8d21--kokoro-82m--cpu-full.wav) |
| Kokoro 82M FP32 | cpu | es-ES | [Receipt](results/2026-11-30t21-10-11-636z-kokoro-82m-cpu-warm-9c48f162/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t21-10-11-636z-kokoro-82m-cpu-warm-9c48f162--kokoro-82m--cpu.wav) | Not published |
| Kokoro 82M FP32 | cpu | fr | [Receipt](results/2026-11-30t22-52-51-755z-kokoro-82m-cpu-warm-7386c157/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t22-52-51-755z-kokoro-82m-cpu-warm-7386c157--kokoro-82m--cpu.wav) | Not published |
| Kokoro 82M FP32 | cpu | hi | [Receipt](results/2026-12-01t00-35-21-118z-kokoro-82m-cpu-warm-aca09dc2/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t00-35-21-118z-kokoro-82m-cpu-warm-aca09dc2--kokoro-82m--cpu.wav) | Not published |
| Kokoro 82M FP32 | cpu | it | [Receipt](results/2026-12-01t02-34-45-713z-kokoro-82m-cpu-warm-b23ce6a6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t02-34-45-713z-kokoro-82m-cpu-warm-b23ce6a6--kokoro-82m--cpu.wav) | Not published |
| Kokoro 82M FP32 | cpu | ja | [Receipt](results/2026-12-01t04-19-52-922z-kokoro-82m-cpu-warm-c26aefb6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t04-19-52-922z-kokoro-82m-cpu-warm-c26aefb6--kokoro-82m--cpu.wav) | Not published |
| Kokoro 82M FP32 | cpu | pt-BR | [Receipt](results/2026-12-01t06-29-13-862z-kokoro-82m-cpu-warm-03dbedb8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t06-29-13-862z-kokoro-82m-cpu-warm-03dbedb8--kokoro-82m--cpu.wav) | Not published |
| Kokoro 82M FP32 | cpu | zh-Hans | [Receipt](results/2026-12-01t08-10-18-659z-kokoro-82m-cpu-warm-ee6ba505/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t08-10-18-659z-kokoro-82m-cpu-warm-ee6ba505--kokoro-82m--cpu.wav) | Not published |
| Kokoro 82M FP32 | webgpu | en | [Receipt](results/2026-11-11t02-22-33-290z-kokoro-82m-webgpu-warm-58b6b9b7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-11t02-22-33-290z-kokoro-82m-webgpu-warm-58b6b9b7--kokoro-82m--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-11t02-22-33-290z-kokoro-82m-webgpu-warm-58b6b9b7--kokoro-82m--webgpu-full.wav) |
| Kokoro 82M FP32 | webgpu | es-ES | [Receipt](results/2026-11-30t22-42-04-828z-kokoro-82m-webgpu-warm-b7ad55a4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t22-42-04-828z-kokoro-82m-webgpu-warm-b7ad55a4--kokoro-82m--webgpu.wav) | Not published |
| Kokoro 82M FP32 | webgpu | fr | [Receipt](results/2026-12-01t00-24-57-739z-kokoro-82m-webgpu-warm-118a1e99/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t00-24-57-739z-kokoro-82m-webgpu-warm-118a1e99--kokoro-82m--webgpu.wav) | Not published |
| Kokoro 82M FP32 | webgpu | hi | [Receipt](results/2026-12-01t02-21-56-402z-kokoro-82m-webgpu-warm-658fe511/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t02-21-56-402z-kokoro-82m-webgpu-warm-658fe511--kokoro-82m--webgpu.wav) | Not published |
| Kokoro 82M FP32 | webgpu | it | [Receipt](results/2026-12-01t04-08-55-264z-kokoro-82m-webgpu-warm-c9b9cc6d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t04-08-55-264z-kokoro-82m-webgpu-warm-c9b9cc6d--kokoro-82m--webgpu.wav) | Not published |
| Kokoro 82M FP32 | webgpu | ja | [Receipt](results/2026-12-01t06-15-23-904z-kokoro-82m-webgpu-warm-2002f583/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t06-15-23-904z-kokoro-82m-webgpu-warm-2002f583--kokoro-82m--webgpu.wav) | Not published |
| Kokoro 82M FP32 | webgpu | pt-BR | [Receipt](results/2026-12-01t07-58-26-031z-kokoro-82m-webgpu-warm-b1e1ae26/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t07-58-26-031z-kokoro-82m-webgpu-warm-b1e1ae26--kokoro-82m--webgpu.wav) | Not published |
| Kokoro 82M FP32 | webgpu | zh-Hans | [Receipt](results/2026-12-01t10-08-58-583z-kokoro-82m-webgpu-warm-09b6fa1a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t10-08-58-583z-kokoro-82m-webgpu-warm-09b6fa1a--kokoro-82m--webgpu.wav) | Not published |
| Korean TTS (KSS / Dizione F2) | cpu | ko | [Receipt](results/2026-11-22t13-18-40-602z-korean-tts-cpu-warm-bd3a1d82/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t13-18-40-602z-korean-tts-cpu-warm-bd3a1d82--korean-tts--cpu.wav) | Not published |
| Korean TTS (KSS / Dizione F2) | cpu | en | [Receipt](results/2026-11-22t13-32-43-659z-korean-tts-cpu-warm-a7ba0fa1/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t13-32-43-659z-korean-tts-cpu-warm-a7ba0fa1--korean-tts--cpu.wav) | Not published |
| Korean TTS (KSS / Dizione F2) | webgpu | ko | [Receipt](results/2026-11-22t13-24-42-985z-korean-tts-webgpu-warm-7ceb0e99/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t13-24-42-985z-korean-tts-webgpu-warm-7ceb0e99--korean-tts--webgpu.wav) | Not published |
| Korean TTS (KSS / Dizione F2) | webgpu | en | [Receipt](results/2026-11-22t13-36-48-173z-korean-tts-webgpu-warm-f7086089/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t13-36-48-173z-korean-tts-webgpu-warm-f7086089--korean-tts--webgpu.wav) | Not published |
| Koyori-TTS Nano 2.0 (Koyori) | cpu | ja | [Receipt](results/2026-12-26t00-36-10-870z-koyori-tts-nano-cpu-warm-b290b2ee/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t00-36-10-870z-koyori-tts-nano-cpu-warm-b290b2ee--koyori-tts-nano--cpu.wav) | Not published |
| Leokani 4.5M INT8 | cpu | en | [Receipt](results/2026-11-10t12-19-17-960z-leokani-4.5m-cpu-cached-31b8534b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-19-17-960z-leokani-4.5m-cpu-cached-31b8534b--leokani-4.5m--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-19-17-960z-leokani-4.5m-cpu-cached-31b8534b--leokani-4.5m--cpu-full.wav) |
| Leokani 4.5M INT8 | cpu | en | [Receipt](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=historical-2026-11-08-m1pro-primary-warm--leokani-4.5m--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/historical-2026-11-08-m1pro-primary-warm--leokani-4.5m--cpu-full.wav) |
| Leokani 4.5M INT8 | webgpu | en | [Receipt](results/2026-11-10t12-20-20-070z-leokani-4.5m-webgpu-cached-2527e2cc/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-20-20-070z-leokani-4.5m-webgpu-cached-2527e2cc--leokani-4.5m--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-20-20-070z-leokani-4.5m-webgpu-cached-2527e2cc--leokani-4.5m--webgpu-full.wav) |
| Leokani 4.5M INT8 | webgpu | en | [Receipt](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=historical-2026-11-08-m1pro-gpu-warm--leokani-4.5m--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/historical-2026-11-08-m1pro-gpu-warm--leokani-4.5m--webgpu-full.wav) |
| Leokani 7M INT8 | cpu | en | [Receipt](results/2026-11-10t12-21-33-736z-leokani-7m-cpu-cached-05654530/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-21-33-736z-leokani-7m-cpu-cached-05654530--leokani-7m--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-21-33-736z-leokani-7m-cpu-cached-05654530--leokani-7m--cpu-full.wav) |
| Leokani 7M INT8 | cpu | en | [Receipt](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=historical-2026-11-08-m1pro-primary-warm--leokani-7m--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/historical-2026-11-08-m1pro-primary-warm--leokani-7m--cpu-full.wav) |
| Leokani 7M INT8 | webgpu | en | [Receipt](results/2026-11-10t12-22-54-319z-leokani-7m-webgpu-cached-fd1cde50/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-22-54-319z-leokani-7m-webgpu-cached-fd1cde50--leokani-7m--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-22-54-319z-leokani-7m-webgpu-cached-fd1cde50--leokani-7m--webgpu-full.wav) |
| Leokani 7M INT8 | webgpu | en | [Receipt](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=historical-2026-11-08-m1pro-gpu-warm--leokani-7m--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/historical-2026-11-08-m1pro-gpu-warm--leokani-7m--webgpu-full.wav) |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | en | [Receipt](results/2026-11-11t09-27-11-391z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-174f10d4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-11t09-27-11-391z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-174f10d4--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-11t09-27-11-391z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-174f10d4--lfm3-audio-2b-fusor-q7-cpu--cpu-full.wav) |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | ar | [Receipt](results/2026-11-28t12-57-55-262z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-45189d85/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t12-57-55-262z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-45189d85--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | da | [Receipt](results/2026-11-28t13-28-06-011z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-cbd12c95/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t13-28-06-011z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-cbd12c95--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | de | [Receipt](results/2026-11-28t14-17-45-421z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-88248a07/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t14-17-45-421z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-88248a07--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | el | [Receipt](results/2026-11-28t14-40-25-182z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-4b15a66a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t14-40-25-182z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-4b15a66a--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | fi | [Receipt](results/2026-11-28t15-04-02-692z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-01299a4c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t15-04-02-692z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-01299a4c--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | fr | [Receipt](results/2026-11-28t15-24-05-840z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-250f1c94/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t15-24-05-840z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-250f1c94--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | he | [Receipt](results/2026-11-28t15-54-01-951z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3440557c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t15-54-01-951z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3440557c--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | it | [Receipt](results/2026-11-28t16-26-22-012z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-46ab6916/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t16-26-22-012z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-46ab6916--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | ja | [Receipt](results/2026-11-28t16-58-58-539z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-f3589b95/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t16-58-58-539z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-f3589b95--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | ko | [Receipt](results/2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | nl | [Receipt](results/2026-11-28t17-47-42-540z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-9e3846bb/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t17-47-42-540z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-9e3846bb--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | pl | [Receipt](results/2026-11-28t18-45-37-341z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-de662814/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t18-45-37-341z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-de662814--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | pt-BR | [Receipt](results/2026-11-28t19-36-47-058z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-6c589a2b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t19-36-47-058z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-6c589a2b--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | es-ES | [Receipt](results/2026-11-28t20-12-18-273z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-5c2a0f60/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t20-12-18-273z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-5c2a0f60--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | sv | [Receipt](results/2026-11-28t20-49-36-777z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3fe5db25/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t20-49-36-777z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3fe5db25--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | tr | [Receipt](results/2026-11-28t21-22-02-497z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-fa132616/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t21-22-02-497z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-fa132616--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (Fusor q7 / CPU 6 threads) | cpu | zh-Hans | [Receipt](results/2026-11-28t21-55-02-429z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-bc28e697/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t21-55-02-429z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-bc28e697--lfm3-audio-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | en | [Receipt](results/2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073--lfm3-audio-2b-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073--lfm3-audio-2b-gguf--webgpu-full.wav) |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | ar | [Receipt](results/2026-11-28t09-08-22-357z-lfm3-audio-2b-gguf-webgpu-warm-d931a687/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t09-08-22-357z-lfm3-audio-2b-gguf-webgpu-warm-d931a687--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | da | [Receipt](results/2026-11-28t09-44-21-417z-lfm3-audio-2b-gguf-webgpu-warm-cdaa63d0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t09-44-21-417z-lfm3-audio-2b-gguf-webgpu-warm-cdaa63d0--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | de | [Receipt](results/2026-11-28t10-20-07-560z-lfm3-audio-2b-gguf-webgpu-warm-be129577/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t10-20-07-560z-lfm3-audio-2b-gguf-webgpu-warm-be129577--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | el | [Receipt](results/2026-11-28t11-01-33-005z-lfm3-audio-2b-gguf-webgpu-warm-25d4196f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t11-01-33-005z-lfm3-audio-2b-gguf-webgpu-warm-25d4196f--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | fi | [Receipt](results/2026-11-28t12-05-14-248z-lfm3-audio-2b-gguf-webgpu-warm-5591c669/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t12-05-14-248z-lfm3-audio-2b-gguf-webgpu-warm-5591c669--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | fr | [Receipt](results/2026-11-28t15-41-09-457z-lfm3-audio-2b-gguf-webgpu-warm-1a414088/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t15-41-09-457z-lfm3-audio-2b-gguf-webgpu-warm-1a414088--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | he | [Receipt](results/2026-11-28t16-13-23-579z-lfm3-audio-2b-gguf-webgpu-warm-7193b241/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t16-13-23-579z-lfm3-audio-2b-gguf-webgpu-warm-7193b241--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | it | [Receipt](results/2026-11-28t16-44-56-894z-lfm3-audio-2b-gguf-webgpu-warm-03b5f3a7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t16-44-56-894z-lfm3-audio-2b-gguf-webgpu-warm-03b5f3a7--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | ja | [Receipt](results/2026-11-28t17-13-47-337z-lfm3-audio-2b-gguf-webgpu-warm-9217333a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t17-13-47-337z-lfm3-audio-2b-gguf-webgpu-warm-9217333a--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | ko | [Receipt](results/2026-11-28t17-37-25-141z-lfm3-audio-2b-gguf-webgpu-warm-df997bd9/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t17-37-25-141z-lfm3-audio-2b-gguf-webgpu-warm-df997bd9--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | nl | [Receipt](results/2026-11-28t18-30-39-918z-lfm3-audio-2b-gguf-webgpu-warm-719e682c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t18-30-39-918z-lfm3-audio-2b-gguf-webgpu-warm-719e682c--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | pl | [Receipt](results/2026-11-28t19-22-23-696z-lfm3-audio-2b-gguf-webgpu-warm-79cfc00a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t19-22-23-696z-lfm3-audio-2b-gguf-webgpu-warm-79cfc00a--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | pt-BR | [Receipt](results/2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | es-ES | [Receipt](results/2026-11-28t20-35-28-199z-lfm3-audio-2b-gguf-webgpu-warm-52e303e3/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t20-35-28-199z-lfm3-audio-2b-gguf-webgpu-warm-52e303e3--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | sv | [Receipt](results/2026-11-28t21-08-20-368z-lfm3-audio-2b-gguf-webgpu-warm-4a6c79a6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t21-08-20-368z-lfm3-audio-2b-gguf-webgpu-warm-4a6c79a6--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | tr | [Receipt](results/2026-11-28t21-41-24-826z-lfm3-audio-2b-gguf-webgpu-warm-c46cd259/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t21-41-24-826z-lfm3-audio-2b-gguf-webgpu-warm-c46cd259--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Audio-2B (GGUF Q4_K_M / Q8_0) | webgpu | zh-Hans | [Receipt](results/2026-11-28t22-10-31-884z-lfm3-audio-2b-gguf-webgpu-warm-69b7f37a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t22-10-31-884z-lfm3-audio-2b-gguf-webgpu-warm-69b7f37a--lfm3-audio-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | en | [Receipt](results/2026-11-11t11-02-51-665z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4378e428/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-11t11-02-51-665z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4378e428--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-11t11-02-51-665z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4378e428--lfm3-omni-2b-fusor-q7-cpu--cpu-full.wav) |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | ar | [Receipt](results/2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | da | [Receipt](results/2026-11-29t00-11-11-998z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-fcfe045c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t00-11-11-998z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-fcfe045c--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | de | [Receipt](results/2026-11-29t00-41-03-644z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1e68249e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t00-41-03-644z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1e68249e--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | el | [Receipt](results/2026-11-29t01-24-01-716z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-51c16b69/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t01-24-01-716z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-51c16b69--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | fi | [Receipt](results/2026-11-29t02-05-22-568z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-d8624f57/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t02-05-22-568z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-d8624f57--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | fr | [Receipt](results/2026-11-29t02-38-59-710z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-305bfc9c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t02-38-59-710z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-305bfc9c--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | he | [Receipt](results/2026-11-29t03-09-51-584z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4b8b740d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t03-09-51-584z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4b8b740d--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | it | [Receipt](results/2026-11-29t03-43-11-396z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-0ad86077/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t03-43-11-396z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-0ad86077--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | ja | [Receipt](results/2026-11-29t04-20-29-933z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-9ceda9e2/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t04-20-29-933z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-9ceda9e2--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | ko | [Receipt](results/2026-11-29t04-47-12-916z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3dfc7d34/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t04-47-12-916z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3dfc7d34--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | nl | [Receipt](results/2026-11-29t05-16-55-977z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-66a62a7a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t05-16-55-977z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-66a62a7a--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | pl | [Receipt](results/2026-11-29t05-55-41-641z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-f7cea098/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t05-55-41-641z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-f7cea098--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | pt-BR | [Receipt](results/2026-11-29t06-33-37-828z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-a6e5c627/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t06-33-37-828z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-a6e5c627--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | es-ES | [Receipt](results/2026-11-29t07-12-22-346z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-6a1ce05c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t07-12-22-346z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-6a1ce05c--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | sv | [Receipt](results/2026-11-29t07-47-43-759z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3fc0400c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t07-47-43-759z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3fc0400c--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | tr | [Receipt](results/2026-11-29t08-23-41-962z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-ce76476f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t08-23-41-962z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-ce76476f--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (Fusor q7 / CPU 6 threads) | cpu | zh-Hans | [Receipt](results/2026-11-29t09-35-09-027z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1a96fc66/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t09-35-09-027z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1a96fc66--lfm3-omni-2b-fusor-q7-cpu--cpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | en | [Receipt](results/2026-11-11t08-11-31-864z-lfm3-omni-2b-gguf-webgpu-warm-0e07e4f7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-11t08-11-31-864z-lfm3-omni-2b-gguf-webgpu-warm-0e07e4f7--lfm3-omni-2b-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-11t08-11-31-864z-lfm3-omni-2b-gguf-webgpu-warm-0e07e4f7--lfm3-omni-2b-gguf--webgpu-full.wav) |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | ar | [Receipt](results/2026-11-28t23-49-55-041z-lfm3-omni-2b-gguf-webgpu-warm-a72a6b3b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-28t23-49-55-041z-lfm3-omni-2b-gguf-webgpu-warm-a72a6b3b--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | da | [Receipt](results/2026-11-29t00-28-10-927z-lfm3-omni-2b-gguf-webgpu-warm-42d352a9/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t00-28-10-927z-lfm3-omni-2b-gguf-webgpu-warm-42d352a9--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | de | [Receipt](results/2026-11-29t01-06-42-395z-lfm3-omni-2b-gguf-webgpu-warm-b1bd761f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t01-06-42-395z-lfm3-omni-2b-gguf-webgpu-warm-b1bd761f--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | el | [Receipt](results/2026-11-29t01-48-26-907z-lfm3-omni-2b-gguf-webgpu-warm-dd13909d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t01-48-26-907z-lfm3-omni-2b-gguf-webgpu-warm-dd13909d--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | fi | [Receipt](results/2026-11-29t02-24-31-261z-lfm3-omni-2b-gguf-webgpu-warm-e8d74770/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t02-24-31-261z-lfm3-omni-2b-gguf-webgpu-warm-e8d74770--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | fr | [Receipt](results/2026-11-29t02-56-17-333z-lfm3-omni-2b-gguf-webgpu-warm-35485dbf/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t02-56-17-333z-lfm3-omni-2b-gguf-webgpu-warm-35485dbf--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | he | [Receipt](results/2026-11-29t03-29-06-303z-lfm3-omni-2b-gguf-webgpu-warm-9924e995/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t03-29-06-303z-lfm3-omni-2b-gguf-webgpu-warm-9924e995--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | it | [Receipt](results/2026-11-29t04-05-08-243z-lfm3-omni-2b-gguf-webgpu-warm-bbbe3f22/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t04-05-08-243z-lfm3-omni-2b-gguf-webgpu-warm-bbbe3f22--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | ja | [Receipt](results/2026-11-29t04-36-57-665z-lfm3-omni-2b-gguf-webgpu-warm-4f2bfa77/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t04-36-57-665z-lfm3-omni-2b-gguf-webgpu-warm-4f2bfa77--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | ko | [Receipt](results/2026-11-29t05-05-07-409z-lfm3-omni-2b-gguf-webgpu-warm-0e69feb3/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t05-05-07-409z-lfm3-omni-2b-gguf-webgpu-warm-0e69feb3--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | nl | [Receipt](results/2026-11-29t05-40-00-632z-lfm3-omni-2b-gguf-webgpu-warm-65cc2056/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t05-40-00-632z-lfm3-omni-2b-gguf-webgpu-warm-65cc2056--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | pl | [Receipt](results/2026-11-29t06-18-00-957z-lfm3-omni-2b-gguf-webgpu-warm-03877523/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t06-18-00-957z-lfm3-omni-2b-gguf-webgpu-warm-03877523--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | pt-BR | [Receipt](results/2026-11-29t06-56-51-923z-lfm3-omni-2b-gguf-webgpu-warm-45d80892/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t06-56-51-923z-lfm3-omni-2b-gguf-webgpu-warm-45d80892--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | es-ES | [Receipt](results/2026-11-29t07-32-34-253z-lfm3-omni-2b-gguf-webgpu-warm-906b424b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t07-32-34-253z-lfm3-omni-2b-gguf-webgpu-warm-906b424b--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | sv | [Receipt](results/2026-11-29t08-09-10-314z-lfm3-omni-2b-gguf-webgpu-warm-692f7ce7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t08-09-10-314z-lfm3-omni-2b-gguf-webgpu-warm-692f7ce7--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | tr | [Receipt](results/2026-11-29t08-42-33-981z-lfm3-omni-2b-gguf-webgpu-warm-06012f57/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t08-42-33-981z-lfm3-omni-2b-gguf-webgpu-warm-06012f57--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| LFM3-Omni-2B (GGUF Q4_K_M / Q8_0) | webgpu | zh-Hans | [Receipt](results/2026-11-29t09-58-46-886z-lfm3-omni-2b-gguf-webgpu-warm-99a5a6de/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t09-58-46-886z-lfm3-omni-2b-gguf-webgpu-warm-99a5a6de--lfm3-omni-2b-gguf--webgpu.wav) | Not published |
| Linnet en-35m (f1) | cpu | en | [Receipt](results/2026-11-18t12-05-28-956z-linnet-en-35m-cpu-warm-f59450f4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t12-05-28-956z-linnet-en-35m-cpu-warm-f59450f4--linnet-en-35m--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t12-05-28-956z-linnet-en-35m-cpu-warm-f59450f4--linnet-en-35m--cpu-full.wav) |
| Linnet en-35m (f1) | webgpu | en | [Receipt](results/2026-11-18t12-28-45-296z-linnet-en-35m-webgpu-warm-6ac9ec30/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t12-28-45-296z-linnet-en-35m-webgpu-warm-6ac9ec30--linnet-en-35m--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t12-28-45-296z-linnet-en-35m-webgpu-warm-6ac9ec30--linnet-en-35m--webgpu-full.wav) |
| LuxTTS INT8 / 48 kHz | cpu | en | [Receipt](results/2026-12-07t15-54-50-834z-lux-tts-int8-cpu-warm-3cce8b0c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t15-54-50-834z-lux-tts-int8-cpu-warm-3cce8b0c--lux-tts-int8--cpu.wav) | Not published |
| Mach Boom 3.5-bit (browser WASM port) | cpu | en | [Receipt](results/2026-11-11t23-29-37-690z-mach-boom-cpu-warm-3e5836ed/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-11t23-29-37-690z-mach-boom-cpu-warm-3e5836ed--mach-boom--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-11t23-29-37-690z-mach-boom-cpu-warm-3e5836ed--mach-boom--cpu-full.wav) |
| MeloTTS ONNX English v2 (BERT disabled) | cpu | en | [Receipt](results/2026-12-26t02-31-41-479z-melotts-onnx-en-cpu-warm-7556d5ec/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t02-31-41-479z-melotts-onnx-en-cpu-warm-7556d5ec--melotts-onnx-en--cpu.wav) | Not published |
| MeloTTS ONNX English v2 (BERT disabled) | webgpu | en | [Receipt](results/2026-12-26t02-48-58-681z-melotts-onnx-en-webgpu-warm-41f7b80d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t02-48-58-681z-melotts-onnx-en-webgpu-warm-41f7b80d--melotts-onnx-en--webgpu.wav) | Not published |
| MeloTTS ONNX Spanish (BERT disabled) | cpu | es-ES | [Receipt](results/2026-12-26t04-23-27-598z-melotts-onnx-es-cpu-warm-ed70273f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t04-23-27-598z-melotts-onnx-es-cpu-warm-ed70273f--melotts-onnx-es--cpu.wav) | Not published |
| MeloTTS ONNX Spanish (BERT disabled) | webgpu | es-ES | [Receipt](results/2026-12-26t04-45-49-416z-melotts-onnx-es-webgpu-warm-3240639b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t04-45-49-416z-melotts-onnx-es-webgpu-warm-3240639b--melotts-onnx-es--webgpu.wav) | Not published |
| MeloTTS ONNX French (BERT disabled) | cpu | fr | [Receipt](results/2026-12-26t04-50-13-455z-melotts-onnx-fr-cpu-warm-4177de81/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t04-50-13-455z-melotts-onnx-fr-cpu-warm-4177de81--melotts-onnx-fr--cpu.wav) | Not published |
| MeloTTS ONNX French (BERT disabled) | webgpu | fr | [Receipt](results/2026-12-26t05-08-56-509z-melotts-onnx-fr-webgpu-warm-935309f2/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t05-08-56-509z-melotts-onnx-fr-webgpu-warm-935309f2--melotts-onnx-fr--webgpu.wav) | Not published |
| MeloTTS ONNX Japanese (BERT disabled) | cpu | ja | [Receipt](results/2026-12-26t03-30-23-402z-melotts-onnx-ja-cpu-warm-0059d096/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t03-30-23-402z-melotts-onnx-ja-cpu-warm-0059d096--melotts-onnx-ja--cpu.wav) | Not published |
| MeloTTS ONNX Japanese (BERT disabled) | webgpu | ja | [Receipt](results/2026-12-26t03-52-08-078z-melotts-onnx-ja-webgpu-warm-9b371507/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t03-52-08-078z-melotts-onnx-ja-webgpu-warm-9b371507--melotts-onnx-ja--webgpu.wav) | Not published |
| MeloTTS ONNX Korean (BERT disabled) | cpu | ko | [Receipt](results/2026-12-26t03-56-24-649z-melotts-onnx-ko-cpu-warm-f4b4918b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t03-56-24-649z-melotts-onnx-ko-cpu-warm-f4b4918b--melotts-onnx-ko--cpu.wav) | Not published |
| MeloTTS ONNX Korean (BERT disabled) | webgpu | ko | [Receipt](results/2026-12-26t04-19-07-266z-melotts-onnx-ko-webgpu-warm-11491ba6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t04-19-07-266z-melotts-onnx-ko-webgpu-warm-11491ba6--melotts-onnx-ko--webgpu.wav) | Not published |
| MeloTTS ONNX Mandarin (BERT disabled) | cpu | zh-Hans | [Receipt](results/2026-12-26t03-11-10-396z-melotts-onnx-zh-cpu-warm-71bb5cdd/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t03-11-10-396z-melotts-onnx-zh-cpu-warm-71bb5cdd--melotts-onnx-zh--cpu.wav) | Not published |
| MeloTTS ONNX Mandarin (BERT disabled) | webgpu | zh-Hans | [Receipt](results/2026-12-26t03-27-17-652z-melotts-onnx-zh-webgpu-warm-c3a3e685/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-26t03-27-17-652z-melotts-onnx-zh-webgpu-warm-c3a3e685--melotts-onnx-zh--webgpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | cpu | en | [Receipt](results/2026-11-14t19-30-24-576z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-cached-40143301/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-14t19-30-24-576z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-cached-40143301--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-14t19-30-24-576z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-cached-40143301--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu-full.wav) |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | cpu | en | [Receipt](results/2026-11-16t18-03-47-233z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-5b9985a7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-16t18-03-47-233z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-5b9985a7--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-16t18-03-47-233z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-5b9985a7--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu-full.wav) |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | cpu | zh-Hans | [Receipt](results/2026-11-29t14-45-53-885z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-df33cbd7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t14-45-53-885z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-df33cbd7--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | cpu | ja | [Receipt](results/2026-11-29t19-04-14-597z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-29320081/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t19-04-14-597z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-29320081--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | cpu | ko | [Receipt](results/2026-11-29t23-50-37-250z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-361f3690/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t23-50-37-250z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-361f3690--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | cpu | de | [Receipt](results/2026-11-30t05-17-42-786z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-97353aba/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t05-17-42-786z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-97353aba--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | cpu | fr | [Receipt](results/2026-11-30t10-16-31-230z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-9db15a8f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t10-16-31-230z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-9db15a8f--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Fusor mixed quantization / CPU) | cpu | es-ES | [Receipt](results/2026-11-30t14-52-40-692z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-e44eddf7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t14-52-40-692z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-e44eddf7--ming-3.0-tts-0.5b-fusor-mix-cpu--cpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | cpu | en | [Receipt](results/2026-11-16t12-55-40-269z-ming-3.0-tts-0.5b-gguf-cpu-cached-f62b1742/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-16t12-55-40-269z-ming-3.0-tts-0.5b-gguf-cpu-cached-f62b1742--ming-3.0-tts-0.5b-gguf--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-16t12-55-40-269z-ming-3.0-tts-0.5b-gguf-cpu-cached-f62b1742--ming-3.0-tts-0.5b-gguf--cpu-full.wav) |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | cpu | en | [Receipt](results/2026-11-17t13-41-42-641z-ming-3.0-tts-0.5b-gguf-cpu-warm-7d9eb112/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-17t13-41-42-641z-ming-3.0-tts-0.5b-gguf-cpu-warm-7d9eb112--ming-3.0-tts-0.5b-gguf--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-17t13-41-42-641z-ming-3.0-tts-0.5b-gguf-cpu-warm-7d9eb112--ming-3.0-tts-0.5b-gguf--cpu-full.wav) |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | en | [Receipt](results/2026-11-14t15-39-16-252z-ming-3.0-tts-0.5b-gguf-webgpu-cached-680f3a63/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-14t15-39-16-252z-ming-3.0-tts-0.5b-gguf-webgpu-cached-680f3a63--ming-3.0-tts-0.5b-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-14t15-39-16-252z-ming-3.0-tts-0.5b-gguf-webgpu-cached-680f3a63--ming-3.0-tts-0.5b-gguf--webgpu-full.wav) |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | en | [Receipt](results/2026-11-15t13-38-24-837z-ming-3.0-tts-0.5b-gguf-webgpu-warm-7e5f10e1/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-15t13-38-24-837z-ming-3.0-tts-0.5b-gguf-webgpu-warm-7e5f10e1--ming-3.0-tts-0.5b-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-15t13-38-24-837z-ming-3.0-tts-0.5b-gguf-webgpu-warm-7e5f10e1--ming-3.0-tts-0.5b-gguf--webgpu-full.wav) |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | en | [Receipt](results/2026-11-16t19-35-49-962z-ming-3.0-tts-0.5b-gguf-webgpu-cached-069b2bf8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-16t19-35-49-962z-ming-3.0-tts-0.5b-gguf-webgpu-cached-069b2bf8--ming-3.0-tts-0.5b-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-16t19-35-49-962z-ming-3.0-tts-0.5b-gguf-webgpu-cached-069b2bf8--ming-3.0-tts-0.5b-gguf--webgpu-full.wav) |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | en | [Receipt](results/2026-11-17t18-11-26-404z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d6f2bd29/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-17t18-11-26-404z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d6f2bd29--ming-3.0-tts-0.5b-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-17t18-11-26-404z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d6f2bd29--ming-3.0-tts-0.5b-gguf--webgpu-full.wav) |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | zh-Hans | [Receipt](results/2026-11-29t15-19-17-730z-ming-3.0-tts-0.5b-gguf-webgpu-warm-78b06889/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t15-19-17-730z-ming-3.0-tts-0.5b-gguf-webgpu-warm-78b06889--ming-3.0-tts-0.5b-gguf--webgpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | ja | [Receipt](results/2026-11-29t19-54-20-150z-ming-3.0-tts-0.5b-gguf-webgpu-warm-eaa6f5de/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t19-54-20-150z-ming-3.0-tts-0.5b-gguf-webgpu-warm-eaa6f5de--ming-3.0-tts-0.5b-gguf--webgpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | ko | [Receipt](results/2026-11-30t00-23-22-179z-ming-3.0-tts-0.5b-gguf-webgpu-warm-51f919ce/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t00-23-22-179z-ming-3.0-tts-0.5b-gguf-webgpu-warm-51f919ce--ming-3.0-tts-0.5b-gguf--webgpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | de | [Receipt](results/2026-11-30t06-00-05-866z-ming-3.0-tts-0.5b-gguf-webgpu-warm-2553e069/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t06-00-05-866z-ming-3.0-tts-0.5b-gguf-webgpu-warm-2553e069--ming-3.0-tts-0.5b-gguf--webgpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | fr | [Receipt](results/2026-11-30t11-08-49-990z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d041eeb4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t11-08-49-990z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d041eeb4--ming-3.0-tts-0.5b-gguf--webgpu.wav) | Not published |
| Ming 3.0 TTS 0.5B (Q8_0 GGUF) | webgpu | es-ES | [Receipt](results/2026-11-30t15-34-55-294z-ming-3.0-tts-0.5b-gguf-webgpu-warm-c66dc5da/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-30t15-34-55-294z-ming-3.0-tts-0.5b-gguf-webgpu-warm-c66dc5da--ming-3.0-tts-0.5b-gguf--webgpu.wav) | Not published |
| Mini Voz 4.5M FP32 (F1) | cpu | es-ES | [Receipt](results/2026-11-22t20-59-44-485z-mini-voz-cpu-warm-fdccf2be/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t20-59-44-485z-mini-voz-cpu-warm-fdccf2be--mini-voz--cpu.wav) | Not published |
| Mini Voz 4.5M FP32 (F1) | webgpu | es-ES | [Receipt](results/2026-11-22t21-04-39-744z-mini-voz-webgpu-warm-6b3c9f74/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t21-04-39-744z-mini-voz-webgpu-warm-6b3c9f74--mini-voz--webgpu.wav) | Not published |
| MMS English FP32 | cpu | en | [Receipt](results/2026-11-10t19-31-08-081z-mms-english-cpu-warm-b81daec2/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t19-31-08-081z-mms-english-cpu-warm-b81daec2--mms-english--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t19-31-08-081z-mms-english-cpu-warm-b81daec2--mms-english--cpu-full.wav) |
| MMS English FP32 | webgpu | en | [Receipt](results/2026-11-10t17-46-17-830z-mms-english-webgpu-warm-3eb8b06a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t17-46-17-830z-mms-english-webgpu-warm-3eb8b06a--mms-english--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t17-46-17-830z-mms-english-webgpu-warm-3eb8b06a--mms-english--webgpu-full.wav) |
| Nano Edge TTS (Kokoro) | cpu | en | [Receipt](results/2026-12-07t14-28-54-935z-nano-edge-tts-kokoro-v1-cpu-warm-cd28ff37/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t14-28-54-935z-nano-edge-tts-kokoro-v1-cpu-warm-cd28ff37--nano-edge-tts-kokoro-v1--cpu.wav) | Not published |
| Nano Edge TTS Standalone 3.27M v2.3 | cpu | en | [Receipt](results/2026-12-07t14-16-14-548z-nano-edge-tts-standalone-v23-cpu-warm-3f6cec60/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t14-16-14-548z-nano-edge-tts-standalone-v23-cpu-warm-3f6cec60--nano-edge-tts-standalone-v23--cpu.wav) | Not published |
| NeuTTS 2E local Q8_0 + NeuCodec INT8 | cpu | en | [Receipt](results/2026-12-23t02-54-39-963z-neutts-2e-local-q8-cpu-warm-77cb7146/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t02-54-39-963z-neutts-2e-local-q8-cpu-warm-77cb7146--neutts-2e-local-q8--cpu.wav) | Not published |
| NeuTTS Air Q4_0 + NeuCodec INT8 | cpu | en | [Receipt](results/2026-12-23t03-31-57-464z-neutts-air-q4-cpu-warm-0823569c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t03-31-57-464z-neutts-air-q4-cpu-warm-0823569c--neutts-air-q4--cpu.wav) | Not published |
| NeuTTS Mini 1 Q8_0 | cpu | en | [Receipt](results/2026-12-23t17-34-28-236z-neutts-mini-1-cpu-warm-9802469c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t17-34-28-236z-neutts-mini-1-cpu-warm-9802469c--neutts-mini-1--cpu.wav) | Not published |
| NeuTTS Mini 1 Q8_0 | cpu | fr | [Receipt](results/2026-12-23t18-02-31-681z-neutts-mini-1-cpu-warm-51030eae/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t18-02-31-681z-neutts-mini-1-cpu-warm-51030eae--neutts-mini-1--cpu.wav) | Not published |
| NeuTTS Mini 1 Q8_0 | cpu | de | [Receipt](results/2026-12-23t18-38-10-675z-neutts-mini-1-cpu-warm-e0b880e0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t18-38-10-675z-neutts-mini-1-cpu-warm-e0b880e0--neutts-mini-1--cpu.wav) | Not published |
| NeuTTS Mini 1 Q8_0 | cpu | es-ES | [Receipt](results/2026-12-23t19-10-01-770z-neutts-mini-1-cpu-warm-5da2cfd8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t19-10-01-770z-neutts-mini-1-cpu-warm-5da2cfd8--neutts-mini-1--cpu.wav) | Not published |
| NeuTTS Mini 1 Q8_0 | cpu | pt-BR | [Receipt](results/2026-12-23t19-44-38-747z-neutts-mini-1-cpu-warm-140f1a64/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t19-44-38-747z-neutts-mini-1-cpu-warm-140f1a64--neutts-mini-1--cpu.wav) | Not published |
| NeuTTS Mini 1 Q8_0 | cpu | it | [Receipt](results/2026-12-23t20-20-57-417z-neutts-mini-1-cpu-warm-a042030a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t20-20-57-417z-neutts-mini-1-cpu-warm-a042030a--neutts-mini-1--cpu.wav) | Not published |
| NeuTTS Mini 1 Q8_0 | cpu | ko | [Receipt](results/2026-12-23t20-57-07-194z-neutts-mini-1-cpu-warm-964c0ac1/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t20-57-07-194z-neutts-mini-1-cpu-warm-964c0ac1--neutts-mini-1--cpu.wav) | Not published |
| NeuTTS Mini 1 Q8_0 | cpu | zh-Hans | [Receipt](results/2026-12-23t21-26-15-533z-neutts-mini-1-cpu-warm-44302a68/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t21-26-15-533z-neutts-mini-1-cpu-warm-44302a68--neutts-mini-1--cpu.wav) | Not published |
| NeuTTS Mini 1 Q8_0 | cpu | ja | [Receipt](results/2026-12-23t21-54-59-123z-neutts-mini-1-cpu-warm-1bcb0acd/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t21-54-59-123z-neutts-mini-1-cpu-warm-1bcb0acd--neutts-mini-1--cpu.wav) | Not published |
| NeuTTS Nano French Q8_0 + NeuCodec INT8 | cpu | fr | [Receipt](results/2026-12-23t06-48-30-491z-neutts-nano-french-q8-cpu-warm-4f4de598/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t06-48-30-491z-neutts-nano-french-q8-cpu-warm-4f4de598--neutts-nano-french-q8--cpu.wav) | Not published |
| NeuTTS Nano German Q8_0 + NeuCodec INT8 | cpu | de | [Receipt](results/2026-12-23t07-24-03-864z-neutts-nano-german-q8-cpu-warm-70574a66/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t07-24-03-864z-neutts-nano-german-q8-cpu-warm-70574a66--neutts-nano-german-q8--cpu.wav) | Not published |
| NeuTTS Nano Q4_0 + NeuCodec INT8 | cpu | en | [Receipt](results/2026-12-23t04-16-42-947z-neutts-nano-q4-cpu-warm-70eaf40c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t04-16-42-947z-neutts-nano-q4-cpu-warm-70eaf40c--neutts-nano-q4--cpu.wav) | Not published |
| NeuTTS Nano Spanish Q8_0 + NeuCodec INT8 | cpu | es-ES | [Receipt](results/2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667--neutts-nano-spanish-q8--cpu.wav) | Not published |
| Paradee 8M v1.3 (INT8) | cpu | en | [Receipt](results/2026-12-07t14-20-29-041z-paradee-8m-v13-int8-cpu-warm-0a53c5f0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t14-20-29-041z-paradee-8m-v13-int8-cpu-warm-0a53c5f0--paradee-8m-v13-int8--cpu.wav) | Not published |
| Paradee 8M INT8 | cpu | en | [Receipt](results/2026-11-09t04-55-36-509z-paradee-cpu-warm-244b2a2f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-09t04-55-36-509z-paradee-cpu-warm-244b2a2f--paradee--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-09t04-55-36-509z-paradee-cpu-warm-244b2a2f--paradee--cpu-full.wav) |
| Paradee 8M INT8 | cpu | en | [Receipt](results/2026-11-10t12-13-43-130z-paradee-cpu-cached-becd1b05/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-13-43-130z-paradee-cpu-cached-becd1b05--paradee--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-13-43-130z-paradee-cpu-cached-becd1b05--paradee--cpu-full.wav) |
| Paradee 8M INT8 | webgpu | en | [Receipt](results/2026-11-09t05-06-08-477z-paradee-webgpu-warm-c3836dc0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-09t05-06-08-477z-paradee-webgpu-warm-c3836dc0--paradee--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-09t05-06-08-477z-paradee-webgpu-warm-c3836dc0--paradee--webgpu-full.wav) |
| Paradee 8M INT8 | webgpu | en | [Receipt](results/2026-11-10t12-18-50-239z-paradee-webgpu-cached-66f2f822/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-18-50-239z-paradee-webgpu-cached-66f2f822--paradee--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-18-50-239z-paradee-webgpu-cached-66f2f822--paradee--webgpu-full.wav) |
| PAWP-TTS 1.5M English | cpu | en | [Receipt](results/2026-12-07t14-12-42-295z-pawp-tts-1p5m-cpu-warm-a4fea1ae/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t14-12-42-295z-pawp-tts-1p5m-cpu-warm-a4fea1ae--pawp-tts-1p5m--cpu.wav) | Not published |
| Phonon 40M Arabic q8 | cpu | ar | [Receipt](results/2026-12-10t21-36-06-355z-phonon-40m-ar-cpu-warm-c9277177/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t21-36-06-355z-phonon-40m-ar-cpu-warm-c9277177--phonon-40m-ar--cpu.wav) | Not published |
| Phonon 40M Finnish q8 | cpu | fi | [Receipt](results/2026-12-10t21-57-32-889z-phonon-40m-fi-cpu-warm-507bdb04/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t21-57-32-889z-phonon-40m-fi-cpu-warm-507bdb04--phonon-40m-fi--cpu.wav) | Not published |
| Phonon 40M Hindi q8 | cpu | hi | [Receipt](results/2026-12-10t22-08-15-217z-phonon-40m-hi-cpu-warm-d522b95b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t22-08-15-217z-phonon-40m-hi-cpu-warm-d522b95b--phonon-40m-hi--cpu.wav) | Not published |
| Phonon 40M Italian q8 | cpu | it | [Receipt](results/2026-12-10t22-18-32-908z-phonon-40m-it-cpu-warm-d83b6e17/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t22-18-32-908z-phonon-40m-it-cpu-warm-d83b6e17--phonon-40m-it--cpu.wav) | Not published |
| Phonon 40M Japanese q8 | cpu | ja | [Receipt](results/2026-12-10t22-27-48-881z-phonon-40m-ja-cpu-warm-cdf6be71/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t22-27-48-881z-phonon-40m-ja-cpu-warm-cdf6be71--phonon-40m-ja--cpu.wav) | Not published |
| Phonon 40M Korean q8 | cpu | ko | [Receipt](results/2026-12-10t22-37-35-030z-phonon-40m-ko-cpu-warm-2ff836e6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t22-37-35-030z-phonon-40m-ko-cpu-warm-2ff836e6--phonon-40m-ko--cpu.wav) | Not published |
| Phonon 40M Dutch q8 | cpu | nl | [Receipt](results/2026-12-10t21-47-31-664z-phonon-40m-nl-cpu-warm-b9350f22/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t21-47-31-664z-phonon-40m-nl-cpu-warm-b9350f22--phonon-40m-nl--cpu.wav) | Not published |
| Phonon 40M Norwegian q8 | cpu | nb | [Receipt](results/2026-12-10t22-45-58-649z-phonon-40m-no-cpu-warm-d52439ff/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t22-45-58-649z-phonon-40m-no-cpu-warm-d52439ff--phonon-40m-no--cpu.wav) | Not published |
| Phonon 40M Polish q8 | cpu | pl | [Receipt](results/2026-12-10t22-54-23-287z-phonon-40m-pl-cpu-warm-51f32fce/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t22-54-23-287z-phonon-40m-pl-cpu-warm-51f32fce--phonon-40m-pl--cpu.wav) | Not published |
| Phonon 40M Swedish q8 | cpu | sv | [Receipt](results/2026-12-10t23-04-38-750z-phonon-40m-sv-cpu-warm-9958526a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-10t23-04-38-750z-phonon-40m-sv-cpu-warm-9958526a--phonon-40m-sv--cpu.wav) | Not published |
| Phonon 31M q8 | cpu | en | [Receipt](results/2026-11-10t12-24-03-928z-phonon-cpu-cached-26724b34/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-24-03-928z-phonon-cpu-cached-26724b34--phonon--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-24-03-928z-phonon-cpu-cached-26724b34--phonon--cpu-full.wav) |
| Phonon 31M q8 | cpu | en | [Receipt](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=historical-2026-11-08-m1pro-primary-warm--phonon--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/historical-2026-11-08-m1pro-primary-warm--phonon--cpu-full.wav) |
| Phonon 31M q8 | webgpu | en | [Receipt](results/2026-11-10t12-28-29-585z-phonon-webgpu-cached-4f21d78e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-28-29-585z-phonon-webgpu-cached-4f21d78e--phonon--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-28-29-585z-phonon-webgpu-cached-4f21d78e--phonon--webgpu-full.wav) |
| Phonon 31M q8 | webgpu | en | [Receipt](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=historical-2026-11-08-m1pro-gpu-warm--phonon--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/historical-2026-11-08-m1pro-gpu-warm--phonon--webgpu-full.wav) |
| Piper en-GB Southern English Female low | cpu | en | [Receipt](results/2026-11-09t20-33-26-966z-piper-en-gb-southern-english-female-low-cpu-warm-9a0ba981/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-09t20-33-26-966z-piper-en-gb-southern-english-female-low-cpu-warm-9a0ba981--piper-en-gb-southern-english-female-low--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-09t20-33-26-966z-piper-en-gb-southern-english-female-low-cpu-warm-9a0ba981--piper-en-gb-southern-english-female-low--cpu-full.wav) |
| Piper en-GB Southern English Female low | cpu | en | [Receipt](results/2026-11-10t12-32-39-591z-piper-en-gb-southern-english-female-low-cpu-cached-fff0c4ea/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-32-39-591z-piper-en-gb-southern-english-female-low-cpu-cached-fff0c4ea--piper-en-gb-southern-english-female-low--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-32-39-591z-piper-en-gb-southern-english-female-low-cpu-cached-fff0c4ea--piper-en-gb-southern-english-female-low--cpu-full.wav) |
| Piper en-GB Southern English Female low | webgpu | en | [Receipt](results/2026-11-09t20-52-18-629z-piper-en-gb-southern-english-female-low-webgpu-warm-d8fb8392/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-09t20-52-18-629z-piper-en-gb-southern-english-female-low-webgpu-warm-d8fb8392--piper-en-gb-southern-english-female-low--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-09t20-52-18-629z-piper-en-gb-southern-english-female-low-webgpu-warm-d8fb8392--piper-en-gb-southern-english-female-low--webgpu-full.wav) |
| Piper en-GB Southern English Female low | webgpu | en | [Receipt](results/2026-11-10t12-35-36-473z-piper-en-gb-southern-english-female-low-webgpu-cached-b3f670b8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-35-36-473z-piper-en-gb-southern-english-female-low-webgpu-cached-b3f670b8--piper-en-gb-southern-english-female-low--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-35-36-473z-piper-en-gb-southern-english-female-low-webgpu-cached-b3f670b8--piper-en-gb-southern-english-female-low--webgpu-full.wav) |
| PiVo 1.4M curated (Pi voice) | cpu | en | [Receipt](results/2026-11-10t12-59-54-018z-pivo-curated-cpu-cached-60e6cfd6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-59-54-018z-pivo-curated-cpu-cached-60e6cfd6--pivo-curated--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-59-54-018z-pivo-curated-cpu-cached-60e6cfd6--pivo-curated--cpu-full.wav) |
| PiVo 1.4M curated (Pi voice) | cpu | en | [Receipt](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=historical-2026-11-08-m1pro-primary-warm--pivo-curated--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/historical-2026-11-08-m1pro-primary-warm--pivo-curated--cpu-full.wav) |
| PiVo 1.4M curated (Pi voice) | webgpu | en | [Receipt](results/2026-11-10t13-01-23-404z-pivo-curated-webgpu-cached-d9ffb3e4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t13-01-23-404z-pivo-curated-webgpu-cached-d9ffb3e4--pivo-curated--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t13-01-23-404z-pivo-curated-webgpu-cached-d9ffb3e4--pivo-curated--webgpu-full.wav) |
| PiVo 1.4M curated (Pi voice) | webgpu | en | [Receipt](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=historical-2026-11-08-m1pro-gpu-warm--pivo-curated--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/historical-2026-11-08-m1pro-gpu-warm--pivo-curated--webgpu-full.wav) |
| Pocket TTS 100M English (INT8/FP32) | cpu | en | [Receipt](results/2026-11-12t05-28-59-020z-pocket-tts-100m-english-int8-cpu-warm-72714412/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-12t05-28-59-020z-pocket-tts-100m-english-int8-cpu-warm-72714412--pocket-tts-100m-english-int8--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-12t05-28-59-020z-pocket-tts-100m-english-int8-cpu-warm-72714412--pocket-tts-100m-english-int8--cpu-full.wav) |
| Pocket TTS 100M English (INT8/FP32) | webgpu | en | [Receipt](results/2026-11-12t01-52-33-830z-pocket-tts-100m-english-int8-webgpu-warm-69de3d93/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-12t01-52-33-830z-pocket-tts-100m-english-int8-webgpu-warm-69de3d93--pocket-tts-100m-english-int8--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-12t01-52-33-830z-pocket-tts-100m-english-int8-webgpu-warm-69de3d93--pocket-tts-100m-english-int8--webgpu-full.wav) |
| sanoTTS Amy 1.83M (Kokopop F16/F32) | cpu | en | [Receipt](results/2026-11-19t23-21-13-639z-sano-amy-1p8m-gguf-cpu-warm-a61a04eb/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t23-21-13-639z-sano-amy-1p8m-gguf-cpu-warm-a61a04eb--sano-amy-1p8m-gguf--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t23-21-13-639z-sano-amy-1p8m-gguf-cpu-warm-a61a04eb--sano-amy-1p8m-gguf--cpu-full.wav) |
| sanoTTS Amy 1.83M (Kokopop F16/F32) | webgpu | en | [Receipt](results/2026-11-19t14-02-37-802z-sano-amy-1p8m-gguf-webgpu-warm-5aeea5f0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t14-02-37-802z-sano-amy-1p8m-gguf-webgpu-warm-5aeea5f0--sano-amy-1p8m-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t14-02-37-802z-sano-amy-1p8m-gguf-webgpu-warm-5aeea5f0--sano-amy-1p8m-gguf--webgpu-full.wav) |
| sanoTTS Amy 1.45M (Kokopop F16/F32) | cpu | en | [Receipt](results/2026-11-19t07-24-52-683z-sano-amy-gguf-cpu-warm-aa4c26dc/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t07-24-52-683z-sano-amy-gguf-cpu-warm-aa4c26dc--sano-amy-gguf--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t07-24-52-683z-sano-amy-gguf-cpu-warm-aa4c26dc--sano-amy-gguf--cpu-full.wav) |
| sanoTTS Amy 1.45M (Kokopop F16/F32) | webgpu | en | [Receipt](results/2026-11-19t09-37-32-733z-sano-amy-gguf-webgpu-warm-fde5a665/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t09-37-32-733z-sano-amy-gguf-webgpu-warm-fde5a665--sano-amy-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t09-37-32-733z-sano-amy-gguf-webgpu-warm-fde5a665--sano-amy-gguf--webgpu-full.wav) |
| sanoTTS Amy small (Kokopop F16/F32) | cpu | en | [Receipt](results/2026-11-19t21-45-39-297z-sano-amy-small-gguf-cpu-warm-e28a866a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t21-45-39-297z-sano-amy-small-gguf-cpu-warm-e28a866a--sano-amy-small-gguf--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t21-45-39-297z-sano-amy-small-gguf-cpu-warm-e28a866a--sano-amy-small-gguf--cpu-full.wav) |
| sanoTTS Amy small (Kokopop F16/F32) | webgpu | en | [Receipt](results/2026-11-19t11-19-23-941z-sano-amy-small-gguf-webgpu-warm-8ed449ce/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t11-19-23-941z-sano-amy-small-gguf-webgpu-warm-8ed449ce--sano-amy-small-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t11-19-23-941z-sano-amy-small-gguf-webgpu-warm-8ed449ce--sano-amy-small-gguf--webgpu-full.wav) |
| Sano Amy 1.46M (English) | cpu | en | [Receipt](results/2026-11-10t16-32-03-827z-sano-amy-cpu-warm-0a4ec2a0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t16-32-03-827z-sano-amy-cpu-warm-0a4ec2a0--sano-amy--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t16-32-03-827z-sano-amy-cpu-warm-0a4ec2a0--sano-amy--cpu-full.wav) |
| sanoTTS Heart (Kokopop F32) | cpu | en | [Receipt](results/2026-11-19t07-11-20-724z-sano-heart-gguf-cpu-warm-34c4fdc0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t07-11-20-724z-sano-heart-gguf-cpu-warm-34c4fdc0--sano-heart-gguf--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t07-11-20-724z-sano-heart-gguf-cpu-warm-34c4fdc0--sano-heart-gguf--cpu-full.wav) |
| sanoTTS Heart (Kokopop F32) | webgpu | en | [Receipt](results/2026-11-19t07-18-37-488z-sano-heart-gguf-webgpu-warm-52fc27d6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t07-18-37-488z-sano-heart-gguf-webgpu-warm-52fc27d6--sano-heart-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t07-18-37-488z-sano-heart-gguf-webgpu-warm-52fc27d6--sano-heart-gguf--webgpu-full.wav) |
| sanoTTS heart-nano 294k (Kokopop F32) | cpu | en | [Receipt](results/2026-11-19t04-36-30-063z-sano-heart-nano-gguf-f32-cpu-warm-c56188aa/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t04-36-30-063z-sano-heart-nano-gguf-f32-cpu-warm-c56188aa--sano-heart-nano-gguf-f32--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t04-36-30-063z-sano-heart-nano-gguf-f32-cpu-warm-c56188aa--sano-heart-nano-gguf-f32--cpu-full.wav) |
| sanoTTS heart-nano 294k (Kokopop F32) | webgpu | en | [Receipt](results/2026-11-19t04-37-47-792z-sano-heart-nano-gguf-f32-webgpu-warm-29da3d57/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t04-37-47-792z-sano-heart-nano-gguf-f32-webgpu-warm-29da3d57--sano-heart-nano-gguf-f32--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t04-37-47-792z-sano-heart-nano-gguf-f32-webgpu-warm-29da3d57--sano-heart-nano-gguf-f32--webgpu-full.wav) |
| sanoTTS HFC (Kokopop F16/F32) | cpu | en | [Receipt](results/2026-11-20t05-11-12-260z-sano-hfc-gguf-cpu-warm-8c06ca10/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-20t05-11-12-260z-sano-hfc-gguf-cpu-warm-8c06ca10--sano-hfc-gguf--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-20t05-11-12-260z-sano-hfc-gguf-cpu-warm-8c06ca10--sano-hfc-gguf--cpu-full.wav) |
| sanoTTS HFC (Kokopop F16/F32) | webgpu | en | [Receipt](results/2026-11-19t15-58-25-950z-sano-hfc-gguf-webgpu-warm-b6511d1f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t15-58-25-950z-sano-hfc-gguf-webgpu-warm-b6511d1f--sano-hfc-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t15-58-25-950z-sano-hfc-gguf-webgpu-warm-b6511d1f--sano-hfc-gguf--webgpu-full.wav) |
| sanoTTS Kristin (Kokopop F16/F32) | cpu | en | [Receipt](results/2026-11-20t09-14-31-938z-sano-kristin-gguf-cpu-warm-59801e20/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-20t09-14-31-938z-sano-kristin-gguf-cpu-warm-59801e20--sano-kristin-gguf--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-20t09-14-31-938z-sano-kristin-gguf-cpu-warm-59801e20--sano-kristin-gguf--cpu-full.wav) |
| sanoTTS Kristin (Kokopop F16/F32) | webgpu | en | [Receipt](results/2026-11-19t21-27-07-061z-sano-kristin-gguf-webgpu-warm-a89b3f8b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t21-27-07-061z-sano-kristin-gguf-webgpu-warm-a89b3f8b--sano-kristin-gguf--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t21-27-07-061z-sano-kristin-gguf-webgpu-warm-a89b3f8b--sano-kristin-gguf--webgpu-full.wav) |
| SanoTTS Robot MCU INT8 (English, US) | cpu | en | [Receipt](results/2026-11-19t14-27-42-754z-sano-robot-mcu-cpu-warm-e90bd1a8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t14-27-42-754z-sano-robot-mcu-cpu-warm-e90bd1a8--sano-robot-mcu--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t14-27-42-754z-sano-robot-mcu-cpu-warm-e90bd1a8--sano-robot-mcu--cpu-full.wav) |
| SanoTTS Trellis experimental FP32 (English, US) | cpu | en | [Receipt](results/2026-11-19t14-30-39-998z-sano-trellis-cpu-warm-e51e98cc/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t14-30-39-998z-sano-trellis-cpu-warm-e51e98cc--sano-trellis--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t14-30-39-998z-sano-trellis-cpu-warm-e51e98cc--sano-trellis--cpu-full.wav) |
| SanoTTS amy-nano (110,143 parameters) | cpu | en | [Receipt](results/2026-12-15t21-56-03-720z-sano-web-amy-nano-cpu-warm-95783452/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-56-03-720z-sano-web-amy-nano-cpu-warm-95783452--sano-web-amy-nano--cpu.wav) | Not published |
| SanoTTS arabic (1,566,124 parameters) | cpu | ar | [Receipt](results/2026-12-16t01-09-58-166z-sano-web-arabic-cpu-warm-507b8226/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t01-09-58-166z-sano-web-arabic-cpu-warm-507b8226--sano-web-arabic--cpu.wav) | Not published |
| SanoTTS chinese-xiaoya (1,554,284 parameters) | cpu | zh-Hans | [Receipt](results/2026-12-16t00-37-25-640z-sano-web-chinese-xiaoya-cpu-warm-e0645d25/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t00-37-25-640z-sano-web-chinese-xiaoya-cpu-warm-e0645d25--sano-web-chinese-xiaoya--cpu.wav) | Not published |
| SanoTTS czech-tiny (512,971 parameters) | cpu | cs | [Receipt](results/2026-12-15t22-30-10-497z-sano-web-czech-tiny-cpu-warm-03fc9620/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-30-10-497z-sano-web-czech-tiny-cpu-warm-03fc9620--sano-web-czech-tiny--cpu.wav) | Not published |
| SanoTTS czech (1,568,044 parameters) | cpu | cs | [Receipt](results/2026-12-16t00-06-44-582z-sano-web-czech-cpu-warm-69c183e6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t00-06-44-582z-sano-web-czech-cpu-warm-69c183e6--sano-web-czech--cpu.wav) | Not published |
| SanoTTS en-hfc-26k (26,435 parameters) | cpu | en | [Receipt](results/2026-12-15t22-00-11-280z-sano-web-en-hfc-26k-cpu-warm-fb93ca6c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-00-11-280z-sano-web-en-hfc-26k-cpu-warm-fb93ca6c--sano-web-en-hfc-26k--cpu.wav) | Not published |
| SanoTTS french-nano (110,143 parameters) | cpu | fr | [Receipt](results/2026-12-15t21-49-30-580z-sano-web-french-nano-cpu-warm-5018bfff/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-49-30-580z-sano-web-french-nano-cpu-warm-5018bfff--sano-web-french-nano--cpu.wav) | Not published |
| SanoTTS french (1,565,324 parameters) | cpu | fr | [Receipt](results/2026-12-16t00-25-01-026z-sano-web-french-cpu-warm-7b5098aa/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t00-25-01-026z-sano-web-french-cpu-warm-7b5098aa--sano-web-french--cpu.wav) | Not published |
| SanoTTS german-nano (110,143 parameters) | cpu | de | [Receipt](results/2026-12-15t21-50-47-944z-sano-web-german-nano-cpu-warm-221163cb/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-50-47-944z-sano-web-german-nano-cpu-warm-221163cb--sano-web-german-nano--cpu.wav) | Not published |
| SanoTTS german-tiny (511,611 parameters) | cpu | de | [Receipt](results/2026-12-15t22-37-20-270z-sano-web-german-tiny-cpu-warm-df3e64ce/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-37-20-270z-sano-web-german-tiny-cpu-warm-df3e64ce--sano-web-german-tiny--cpu.wav) | Not published |
| SanoTTS german (1,565,324 parameters) | cpu | de | [Receipt](results/2026-12-15t23-35-59-056z-sano-web-german-cpu-warm-ccbaca72/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t23-35-59-056z-sano-web-german-cpu-warm-ccbaca72--sano-web-german--cpu.wav) | Not published |
| SanoTTS heartnano-dsp (104,215 parameters) | cpu | en | [Receipt](results/2026-12-15t21-57-09-691z-sano-web-heartnano-dsp-cpu-warm-f4955716/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-57-09-691z-sano-web-heartnano-dsp-cpu-warm-f4955716--sano-web-heartnano-dsp--cpu.wav) | Not published |
| SanoTTS hfc-nano (110,143 parameters) | cpu | en | [Receipt](results/2026-12-15t21-52-12-324z-sano-web-hfc-nano-cpu-warm-5bdaf41f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-52-12-324z-sano-web-hfc-nano-cpu-warm-5bdaf41f--sano-web-hfc-nano--cpu.wav) | Not published |
| SanoTTS hindi-nano (109,630 parameters) | cpu | hi | [Receipt](results/2026-12-15t22-02-50-981z-sano-web-hindi-nano-cpu-warm-c1d527e1/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-02-50-981z-sano-web-hindi-nano-cpu-warm-c1d527e1--sano-web-hindi-nano--cpu.wav) | Not published |
| SanoTTS hindi (1,499,407 parameters) | cpu | hi | [Receipt](results/2026-12-16t02-07-47-309z-sano-web-hindi-cpu-warm-75595797/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t02-07-47-309z-sano-web-hindi-cpu-warm-75595797--sano-web-hindi--cpu.wav) | Not published |
| SanoTTS indonesian-nano (109,858 parameters) | cpu | id | [Receipt](results/2026-12-15t21-53-15-001z-sano-web-indonesian-nano-cpu-warm-9a4c0408/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-53-15-001z-sano-web-indonesian-nano-cpu-warm-9a4c0408--sano-web-indonesian-nano--cpu.wav) | Not published |
| SanoTTS indonesian (1,562,124 parameters) | cpu | id | [Receipt](results/2026-12-15t23-48-22-761z-sano-web-indonesian-cpu-warm-fe6e9017/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t23-48-22-761z-sano-web-indonesian-cpu-warm-fe6e9017--sano-web-indonesian--cpu.wav) | Not published |
| SanoTTS italian-nano (110,143 parameters) | cpu | it | [Receipt](results/2026-12-15t21-58-10-060z-sano-web-italian-nano-cpu-warm-4310a3a8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-58-10-060z-sano-web-italian-nano-cpu-warm-4310a3a8--sano-web-italian-nano--cpu.wav) | Not published |
| SanoTTS italian-tiny (511,691 parameters) | cpu | it | [Receipt](results/2026-12-15t22-42-34-224z-sano-web-italian-tiny-cpu-warm-eba097d4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-42-34-224z-sano-web-italian-tiny-cpu-warm-eba097d4--sano-web-italian-tiny--cpu.wav) | Not published |
| SanoTTS italian (1,565,484 parameters) | cpu | it | [Receipt](results/2026-12-16t02-33-33-637z-sano-web-italian-cpu-warm-2263c4ef/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t02-33-33-637z-sano-web-italian-cpu-warm-2263c4ef--sano-web-italian--cpu.wav) | Not published |
| SanoTTS kristin-nano (109,630 parameters) | cpu | en | [Receipt](results/2026-12-15t21-59-11-884z-sano-web-kristin-nano-cpu-warm-001dc08e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-59-11-884z-sano-web-kristin-nano-cpu-warm-001dc08e--sano-web-kristin-nano--cpu.wav) | Not published |
| SanoTTS nepali-nano (110,143 parameters) | cpu | ne | [Receipt](results/2026-12-15t22-01-42-570z-sano-web-nepali-nano-cpu-warm-e4752351/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-01-42-570z-sano-web-nepali-nano-cpu-warm-e4752351--sano-web-nepali-nano--cpu.wav) | Not published |
| SanoTTS nepali (1,474,771 parameters) | cpu | ne | [Receipt](results/2026-12-16t01-44-19-279z-sano-web-nepali-cpu-warm-3bf34a8d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t01-44-19-279z-sano-web-nepali-cpu-warm-3bf34a8d--sano-web-nepali--cpu.wav) | Not published |
| SanoTTS polish (1,565,324 parameters) | cpu | pl | [Receipt](results/2026-12-15t23-04-58-554z-sano-web-polish-cpu-warm-f5e63814/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t23-04-58-554z-sano-web-polish-cpu-warm-f5e63814--sano-web-polish--cpu.wav) | Not published |
| SanoTTS portuguese-tiny (511,611 parameters) | cpu | pt-BR | [Receipt](results/2026-12-15t22-09-29-127z-sano-web-portuguese-tiny-cpu-warm-cd27e84c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-09-29-127z-sano-web-portuguese-tiny-cpu-warm-cd27e84c--sano-web-portuguese-tiny--cpu.wav) | Not published |
| SanoTTS portuguese (1,565,324 parameters) | cpu | pt-BR | [Receipt](results/2026-12-16t00-54-24-078z-sano-web-portuguese-cpu-warm-ef88ed66/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t00-54-24-078z-sano-web-portuguese-cpu-warm-ef88ed66--sano-web-portuguese--cpu.wav) | Not published |
| SanoTTS romanian-tiny (511,531 parameters) | cpu | ro | [Receipt](results/2026-12-15t22-14-51-926z-sano-web-romanian-tiny-cpu-warm-8ca5de24/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-14-51-926z-sano-web-romanian-tiny-cpu-warm-8ca5de24--sano-web-romanian-tiny--cpu.wav) | Not published |
| SanoTTS romanian (1,565,164 parameters) | cpu | ro | [Receipt](results/2026-12-15t22-48-19-975z-sano-web-romanian-cpu-warm-ece94f79/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-48-19-975z-sano-web-romanian-cpu-warm-ece94f79--sano-web-romanian--cpu.wav) | Not published |
| SanoTTS russian-nano (109,288 parameters) | cpu | ru | [Receipt](results/2026-12-15t21-54-46-876z-sano-web-russian-nano-cpu-warm-54bc1b44/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-54-46-876z-sano-web-russian-nano-cpu-warm-54bc1b44--sano-web-russian-nano--cpu.wav) | Not published |
| SanoTTS russian-tiny (512,331 parameters) | cpu | ru | [Receipt](results/2026-12-15t22-04-11-927z-sano-web-russian-tiny-cpu-warm-5da120ac/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-04-11-927z-sano-web-russian-tiny-cpu-warm-5da120ac--sano-web-russian-tiny--cpu.wav) | Not published |
| SanoTTS russian (1,566,764 parameters) | cpu | ru | [Receipt](results/2026-12-16t02-19-02-736z-sano-web-russian-cpu-warm-9543c2a2/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t02-19-02-736z-sano-web-russian-cpu-warm-9543c2a2--sano-web-russian--cpu.wav) | Not published |
| SanoTTS spanish-nano (110,143 parameters) | cpu | es-ES | [Receipt](results/2026-12-15t22-00-38-236z-sano-web-spanish-nano-cpu-warm-e06ae174/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-00-38-236z-sano-web-spanish-nano-cpu-warm-e06ae174--sano-web-spanish-nano--cpu.wav) | Not published |
| SanoTTS spanish-tiny (510,411 parameters) | cpu | es-ES | [Receipt](results/2026-12-15t22-20-11-547z-sano-web-spanish-tiny-cpu-warm-41de72fe/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-20-11-547z-sano-web-spanish-tiny-cpu-warm-41de72fe--sano-web-spanish-tiny--cpu.wav) | Not published |
| SanoTTS spanish (1,562,924 parameters) | cpu | es-ES | [Receipt](results/2026-12-15t23-21-48-331z-sano-web-spanish-cpu-warm-ba1d9568/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t23-21-48-331z-sano-web-spanish-cpu-warm-ba1d9568--sano-web-spanish--cpu.wav) | Not published |
| SanoTTS turkish-tiny (510,091 parameters) | cpu | tr | [Receipt](results/2026-12-15t22-24-55-975z-sano-web-turkish-tiny-cpu-warm-40444408/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-24-55-975z-sano-web-turkish-tiny-cpu-warm-40444408--sano-web-turkish-tiny--cpu.wav) | Not published |
| SanoTTS turkish (1,562,284 parameters) | cpu | tr | [Receipt](results/2026-12-16t01-53-48-309z-sano-web-turkish-cpu-warm-cbb633b8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t01-53-48-309z-sano-web-turkish-cpu-warm-cbb633b8--sano-web-turkish--cpu.wav) | Not published |
| SanoTTS vietnamese-nano (110,143 parameters) | cpu | vi | [Receipt](results/2026-12-15t21-48-25-354z-sano-web-vietnamese-nano-cpu-warm-2a758b02/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-48-25-354z-sano-web-vietnamese-nano-cpu-warm-2a758b02--sano-web-vietnamese-nano--cpu.wav) | Not published |
| SanoTTS vietnamese (1,565,484 parameters) | cpu | vi | [Receipt](results/2026-12-16t01-33-41-690z-sano-web-vietnamese-cpu-warm-0b8b7238/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t01-33-41-690z-sano-web-vietnamese-cpu-warm-0b8b7238--sano-web-vietnamese--cpu.wav) | Not published |
| Silencio-2 28M FP32 | cpu | en | [Receipt](results/2026-11-18t03-09-55-956z-silencio-2-cpu-warm-df3b96bf/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t03-09-55-956z-silencio-2-cpu-warm-df3b96bf--silencio-2--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t03-09-55-956z-silencio-2-cpu-warm-df3b96bf--silencio-2--cpu-full.wav) |
| Silencio-2 28M FP32 | webgpu | en | [Receipt](results/2026-11-18t04-11-04-421z-silencio-2-webgpu-warm-a22e3d55/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t04-11-04-421z-silencio-2-webgpu-warm-a22e3d55--silencio-2--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t04-11-04-421z-silencio-2-webgpu-warm-a22e3d55--silencio-2--webgpu-full.wav) |
| Słyszę Głosy V1 (Polish F) | cpu | pl | [Receipt](results/2026-11-22t17-31-57-568z-slyszeglosy-v1-cpu-warm-06032682/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t17-31-57-568z-slyszeglosy-v1-cpu-warm-06032682--slyszeglosy-v1--cpu.wav) | Not published |
| Słyszę Głosy V1 (Polish F) | webgpu | pl | [Receipt](results/2026-11-22t17-36-20-153z-slyszeglosy-v1-webgpu-warm-3baa8b76/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t17-36-20-153z-slyszeglosy-v1-webgpu-warm-3baa8b76--slyszeglosy-v1--webgpu.wav) | Not published |
| SmollerTTS 2.81M | cpu | en | [Receipt](results/2026-12-07t13-45-30-682z-smollertts-cpu-warm-03c0ab83/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t13-45-30-682z-smollertts-cpu-warm-03c0ab83--smollertts--cpu.wav) | Not published |
| SobbieTTS | cpu | en | [Receipt](results/2026-11-23t17-43-44-593z-sobbie-tts-cpu-warm-2e30d714/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t17-43-44-593z-sobbie-tts-cpu-warm-2e30d714--sobbie-tts--cpu.wav) | Not published |
| SobbieTTS | webgpu | en | [Receipt](results/2026-11-23t17-47-58-036z-sobbie-tts-webgpu-warm-1150b096/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t17-47-58-036z-sobbie-tts-webgpu-warm-1150b096--sobbie-tts--webgpu.wav) | Not published |
| Sopro v2 Turbo | cpu | en | [Receipt](results/2026-11-18t08-39-21-266z-sopro-v2-turbo-cpu-cached-371daf7e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t08-39-21-266z-sopro-v2-turbo-cpu-cached-371daf7e--sopro-v2-turbo--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t08-39-21-266z-sopro-v2-turbo-cpu-cached-371daf7e--sopro-v2-turbo--cpu-full.wav) |
| Sopro v2 Turbo | cpu | en | [Receipt](results/2026-11-18t09-23-18-739z-sopro-v2-turbo-cpu-warm-db42548c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t09-23-18-739z-sopro-v2-turbo-cpu-warm-db42548c--sopro-v2-turbo--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t09-23-18-739z-sopro-v2-turbo-cpu-warm-db42548c--sopro-v2-turbo--cpu-full.wav) |
| Sopro v2 Turbo | cpu | pt-BR | [Receipt](results/2026-11-29t10-53-12-515z-sopro-v2-turbo-cpu-warm-f51b1afa/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t10-53-12-515z-sopro-v2-turbo-cpu-warm-f51b1afa--sopro-v2-turbo--cpu.wav) | Not published |
| Sopro v2 Turbo | cpu | fr | [Receipt](results/2026-11-29t11-39-33-276z-sopro-v2-turbo-cpu-warm-2be8a70f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t11-39-33-276z-sopro-v2-turbo-cpu-warm-2be8a70f--sopro-v2-turbo--cpu.wav) | Not published |
| Sopro v2 Turbo | cpu | de | [Receipt](results/2026-11-29t12-21-17-382z-sopro-v2-turbo-cpu-warm-78ec105a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t12-21-17-382z-sopro-v2-turbo-cpu-warm-78ec105a--sopro-v2-turbo--cpu.wav) | Not published |
| Sopro v2 Turbo | webgpu | en | [Receipt](results/2026-11-18t08-29-56-036z-sopro-v2-turbo-webgpu-cached-548c984a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t08-29-56-036z-sopro-v2-turbo-webgpu-cached-548c984a--sopro-v2-turbo--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t08-29-56-036z-sopro-v2-turbo-webgpu-cached-548c984a--sopro-v2-turbo--webgpu-full.wav) |
| Sopro v2 Turbo | webgpu | en | [Receipt](results/2026-11-18t10-34-26-402z-sopro-v2-turbo-webgpu-warm-d6dbad7d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t10-34-26-402z-sopro-v2-turbo-webgpu-warm-d6dbad7d--sopro-v2-turbo--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t10-34-26-402z-sopro-v2-turbo-webgpu-warm-d6dbad7d--sopro-v2-turbo--webgpu-full.wav) |
| Sopro v2 Turbo | webgpu | pt-BR | [Receipt](results/2026-11-29t11-18-28-218z-sopro-v2-turbo-webgpu-warm-77a8b331/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t11-18-28-218z-sopro-v2-turbo-webgpu-warm-77a8b331--sopro-v2-turbo--webgpu.wav) | Not published |
| Sopro v2 Turbo | webgpu | fr | [Receipt](results/2026-11-29t12-02-15-939z-sopro-v2-turbo-webgpu-warm-cea29069/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t12-02-15-939z-sopro-v2-turbo-webgpu-warm-cea29069--sopro-v2-turbo--webgpu.wav) | Not published |
| Sopro v2 Turbo | webgpu | de | [Receipt](results/2026-11-29t12-47-54-863z-sopro-v2-turbo-webgpu-warm-6f8d96b0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-29t12-47-54-863z-sopro-v2-turbo-webgpu-warm-6f8d96b0--sopro-v2-turbo--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | en | [Receipt](results/2026-11-10t07-43-34-755z-supertonic-3-cpu-warm-a07fded0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t07-43-34-755z-supertonic-3-cpu-warm-a07fded0--supertonic-3--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t07-43-34-755z-supertonic-3-cpu-warm-a07fded0--supertonic-3--cpu-full.wav) |
| Supertonic 3 FP32 (M3) | cpu | en | [Receipt](results/2026-11-10t12-37-17-447z-supertonic-3-cpu-cached-9f32062c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-37-17-447z-supertonic-3-cpu-cached-9f32062c--supertonic-3--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-37-17-447z-supertonic-3-cpu-cached-9f32062c--supertonic-3--cpu-full.wav) |
| Supertonic 3 FP32 (M3) | cpu | de | [Receipt](results/2026-11-24t07-08-56-949z-supertonic-3-cpu-warm-26d00f33/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t07-08-56-949z-supertonic-3-cpu-warm-26d00f33--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | uk | [Receipt](results/2026-11-24t09-41-28-236z-supertonic-3-cpu-warm-6baf9686/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t09-41-28-236z-supertonic-3-cpu-warm-6baf9686--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | it | [Receipt](results/2026-11-24t12-50-55-910z-supertonic-3-cpu-warm-6fb947fe/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t12-50-55-910z-supertonic-3-cpu-warm-6fb947fe--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | tr | [Receipt](results/2026-11-24t16-53-36-044z-supertonic-3-cpu-warm-b7636d51/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t16-53-36-044z-supertonic-3-cpu-warm-b7636d51--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | ko | [Receipt](results/2026-11-24t19-56-31-253z-supertonic-3-cpu-warm-3b860d0b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t19-56-31-253z-supertonic-3-cpu-warm-3b860d0b--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | ja | [Receipt](results/2026-11-24t23-39-18-504z-supertonic-3-cpu-warm-0dcebb02/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t23-39-18-504z-supertonic-3-cpu-warm-0dcebb02--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | pl | [Receipt](results/2026-11-25t03-17-26-772z-supertonic-3-cpu-warm-1e8e4144/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t03-17-26-772z-supertonic-3-cpu-warm-1e8e4144--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | ru | [Receipt](results/2026-11-25t06-34-47-366z-supertonic-3-cpu-warm-fbcbeac0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t06-34-47-366z-supertonic-3-cpu-warm-fbcbeac0--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | el | [Receipt](results/2026-11-25t09-40-18-343z-supertonic-3-cpu-warm-c32d155a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t09-40-18-343z-supertonic-3-cpu-warm-c32d155a--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | es-ES | [Receipt](results/2026-11-25t14-59-38-261z-supertonic-3-cpu-warm-57df870e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t14-59-38-261z-supertonic-3-cpu-warm-57df870e--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | fr | [Receipt](results/2026-11-25t18-37-57-097z-supertonic-3-cpu-warm-711f89d4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t18-37-57-097z-supertonic-3-cpu-warm-711f89d4--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | pt-BR | [Receipt](results/2026-11-25t21-11-49-343z-supertonic-3-cpu-warm-d3adb34e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t21-11-49-343z-supertonic-3-cpu-warm-d3adb34e--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | ar | [Receipt](results/2026-11-25t23-50-31-348z-supertonic-3-cpu-warm-134c73c1/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t23-50-31-348z-supertonic-3-cpu-warm-134c73c1--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | hi | [Receipt](results/2026-11-26t03-10-17-800z-supertonic-3-cpu-warm-881874f4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-26t03-10-17-800z-supertonic-3-cpu-warm-881874f4--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | bg | [Receipt](results/2026-11-26t05-36-29-201z-supertonic-3-cpu-warm-fcb75170/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-26t05-36-29-201z-supertonic-3-cpu-warm-fcb75170--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | cs | [Receipt](results/2026-11-26t08-25-19-099z-supertonic-3-cpu-warm-8c3ee7e0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-26t08-25-19-099z-supertonic-3-cpu-warm-8c3ee7e0--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | da | [Receipt](results/2026-11-26t10-59-56-242z-supertonic-3-cpu-warm-ae15f7ca/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-26t10-59-56-242z-supertonic-3-cpu-warm-ae15f7ca--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | et | [Receipt](results/2026-11-26t13-16-44-525z-supertonic-3-cpu-warm-c081eaa1/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-26t13-16-44-525z-supertonic-3-cpu-warm-c081eaa1--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | fi | [Receipt](results/2026-11-26t15-57-08-878z-supertonic-3-cpu-warm-0bb2b470/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-26t15-57-08-878z-supertonic-3-cpu-warm-0bb2b470--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | hr | [Receipt](results/2026-11-26t18-43-02-101z-supertonic-3-cpu-warm-5c07e859/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-26t18-43-02-101z-supertonic-3-cpu-warm-5c07e859--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | hu | [Receipt](results/2026-11-26t21-25-26-096z-supertonic-3-cpu-warm-b7214b5f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-26t21-25-26-096z-supertonic-3-cpu-warm-b7214b5f--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | id | [Receipt](results/2026-11-27t00-46-18-271z-supertonic-3-cpu-warm-8332b936/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-27t00-46-18-271z-supertonic-3-cpu-warm-8332b936--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | lt | [Receipt](results/2026-11-27t03-13-19-610z-supertonic-3-cpu-warm-3d9c0257/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-27t03-13-19-610z-supertonic-3-cpu-warm-3d9c0257--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | lv | [Receipt](results/2026-11-27t08-11-01-674z-supertonic-3-cpu-warm-e33f3873/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-27t08-11-01-674z-supertonic-3-cpu-warm-e33f3873--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | nl | [Receipt](results/2026-11-27t10-56-35-815z-supertonic-3-cpu-warm-ed39e2a8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-27t10-56-35-815z-supertonic-3-cpu-warm-ed39e2a8--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | ro | [Receipt](results/2026-11-27t13-30-38-119z-supertonic-3-cpu-warm-e60d6acb/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-27t13-30-38-119z-supertonic-3-cpu-warm-e60d6acb--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | sk | [Receipt](results/2026-11-27t16-09-36-677z-supertonic-3-cpu-warm-90b2d7b2/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-27t16-09-36-677z-supertonic-3-cpu-warm-90b2d7b2--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | sl | [Receipt](results/2026-11-27t18-47-22-709z-supertonic-3-cpu-warm-8936f7a4/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-27t18-47-22-709z-supertonic-3-cpu-warm-8936f7a4--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | sv | [Receipt](results/2026-11-27t21-28-50-220z-supertonic-3-cpu-warm-0d365c60/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-27t21-28-50-220z-supertonic-3-cpu-warm-0d365c60--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | cpu | vi | [Receipt](results/2026-11-27t23-57-10-227z-supertonic-3-cpu-warm-b5d7ece0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-27t23-57-10-227z-supertonic-3-cpu-warm-b5d7ece0--supertonic-3--cpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | en | [Receipt](results/2026-11-10t09-58-29-882z-supertonic-3-webgpu-warm-97865808/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t09-58-29-882z-supertonic-3-webgpu-warm-97865808--supertonic-3--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t09-58-29-882z-supertonic-3-webgpu-warm-97865808--supertonic-3--webgpu-full.wav) |
| Supertonic 3 FP32 (M3) | webgpu | en | [Receipt](results/2026-11-10t12-35-56-902z-supertonic-3-webgpu-cached-3af494cf/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-35-56-902z-supertonic-3-webgpu-cached-3af494cf--supertonic-3--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-35-56-902z-supertonic-3-webgpu-cached-3af494cf--supertonic-3--webgpu-full.wav) |
| Supertonic 3 FP32 (M3) | webgpu | de | [Receipt](results/2026-11-23t22-29-10-473z-supertonic-3-webgpu-warm-84344e8e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t22-29-10-473z-supertonic-3-webgpu-warm-84344e8e--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | es-ES | [Receipt](results/2026-11-23t22-45-15-318z-supertonic-3-webgpu-warm-80c9a3e3/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t22-45-15-318z-supertonic-3-webgpu-warm-80c9a3e3--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | pt-BR | [Receipt](results/2026-11-23t22-53-02-370z-supertonic-3-webgpu-warm-356f1e9d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t22-53-02-370z-supertonic-3-webgpu-warm-356f1e9d--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | ko | [Receipt](results/2026-11-23t23-03-51-223z-supertonic-3-webgpu-warm-f115e856/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t23-03-51-223z-supertonic-3-webgpu-warm-f115e856--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | ja | [Receipt](results/2026-11-23t23-10-56-158z-supertonic-3-webgpu-warm-debf00ee/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t23-10-56-158z-supertonic-3-webgpu-warm-debf00ee--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | ar | [Receipt](results/2026-11-23t23-16-32-940z-supertonic-3-webgpu-warm-4e4a6876/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t23-16-32-940z-supertonic-3-webgpu-warm-4e4a6876--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | el | [Receipt](results/2026-11-23t23-26-24-329z-supertonic-3-webgpu-warm-7637dd4f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t23-26-24-329z-supertonic-3-webgpu-warm-7637dd4f--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | fr | [Receipt](results/2026-11-23t23-35-01-075z-supertonic-3-webgpu-warm-4b9e8423/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t23-35-01-075z-supertonic-3-webgpu-warm-4b9e8423--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | hi | [Receipt](results/2026-11-23t23-50-23-187z-supertonic-3-webgpu-warm-503c3b12/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t23-50-23-187z-supertonic-3-webgpu-warm-503c3b12--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | it | [Receipt](results/2026-11-23t23-57-33-640z-supertonic-3-webgpu-warm-7b38cdf9/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t23-57-33-640z-supertonic-3-webgpu-warm-7b38cdf9--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | pl | [Receipt](results/2026-11-24t00-05-58-599z-supertonic-3-webgpu-warm-7a8024e3/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t00-05-58-599z-supertonic-3-webgpu-warm-7a8024e3--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | ru | [Receipt](results/2026-11-24t00-13-51-506z-supertonic-3-webgpu-warm-51d9742f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t00-13-51-506z-supertonic-3-webgpu-warm-51d9742f--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | tr | [Receipt](results/2026-11-24t00-21-12-578z-supertonic-3-webgpu-warm-e72e1f5e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t00-21-12-578z-supertonic-3-webgpu-warm-e72e1f5e--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | uk | [Receipt](results/2026-11-24t00-28-23-475z-supertonic-3-webgpu-warm-461123cd/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t00-28-23-475z-supertonic-3-webgpu-warm-461123cd--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | bg | [Receipt](results/2026-11-24t00-42-36-400z-supertonic-3-webgpu-warm-65be7871/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t00-42-36-400z-supertonic-3-webgpu-warm-65be7871--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | cs | [Receipt](results/2026-11-24t00-50-41-940z-supertonic-3-webgpu-warm-acc4de87/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t00-50-41-940z-supertonic-3-webgpu-warm-acc4de87--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | da | [Receipt](results/2026-11-24t00-58-15-992z-supertonic-3-webgpu-warm-8c099e5e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t00-58-15-992z-supertonic-3-webgpu-warm-8c099e5e--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | et | [Receipt](results/2026-11-24t01-05-10-543z-supertonic-3-webgpu-warm-05d7e3b7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t01-05-10-543z-supertonic-3-webgpu-warm-05d7e3b7--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | fi | [Receipt](results/2026-11-24t01-20-37-643z-supertonic-3-webgpu-warm-27b92eee/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t01-20-37-643z-supertonic-3-webgpu-warm-27b92eee--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | hr | [Receipt](results/2026-11-24t01-28-34-019z-supertonic-3-webgpu-warm-cea89ac8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t01-28-34-019z-supertonic-3-webgpu-warm-cea89ac8--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | hu | [Receipt](results/2026-11-24t01-36-25-499z-supertonic-3-webgpu-warm-b3757251/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t01-36-25-499z-supertonic-3-webgpu-warm-b3757251--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | id | [Receipt](results/2026-11-24t01-44-14-085z-supertonic-3-webgpu-warm-4c086165/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t01-44-14-085z-supertonic-3-webgpu-warm-4c086165--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | lt | [Receipt](results/2026-11-24t01-59-41-700z-supertonic-3-webgpu-warm-2346e7b0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t01-59-41-700z-supertonic-3-webgpu-warm-2346e7b0--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | lv | [Receipt](results/2026-11-24t02-07-48-297z-supertonic-3-webgpu-warm-47fbc3f5/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t02-07-48-297z-supertonic-3-webgpu-warm-47fbc3f5--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | nl | [Receipt](results/2026-11-24t02-15-41-746z-supertonic-3-webgpu-warm-8af6b4d5/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t02-15-41-746z-supertonic-3-webgpu-warm-8af6b4d5--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | ro | [Receipt](results/2026-11-24t02-23-02-425z-supertonic-3-webgpu-warm-41b3a0bf/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t02-23-02-425z-supertonic-3-webgpu-warm-41b3a0bf--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | sk | [Receipt](results/2026-11-24t02-38-27-998z-supertonic-3-webgpu-warm-f2da48d6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t02-38-27-998z-supertonic-3-webgpu-warm-f2da48d6--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | sl | [Receipt](results/2026-11-24t02-46-07-255z-supertonic-3-webgpu-warm-3e136f5c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t02-46-07-255z-supertonic-3-webgpu-warm-3e136f5c--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | sv | [Receipt](results/2026-11-24t02-53-58-371z-supertonic-3-webgpu-warm-a8445715/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t02-53-58-371z-supertonic-3-webgpu-warm-a8445715--supertonic-3--webgpu.wav) | Not published |
| Supertonic 3 FP32 (M3) | webgpu | vi | [Receipt](results/2026-11-24t03-01-28-790z-supertonic-3-webgpu-warm-2098f995/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t03-01-28-790z-supertonic-3-webgpu-warm-2098f995--supertonic-3--webgpu.wav) | Not published |
| SupraTTS 1.0 Preview FP32 | cpu | en | [Receipt](results/2026-11-18t08-13-28-317z-supratts-1.0-preview-cpu-warm-9a02ca76/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t08-13-28-317z-supratts-1.0-preview-cpu-warm-9a02ca76--supratts-1.0-preview--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t08-13-28-317z-supratts-1.0-preview-cpu-warm-9a02ca76--supratts-1.0-preview--cpu-full.wav) |
| SupraTTS 1.0 Preview FP32 | webgpu | en | [Receipt](results/2026-11-18t08-27-58-590z-supratts-1.0-preview-webgpu-warm-c60a14d6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-18t08-27-58-590z-supratts-1.0-preview-webgpu-warm-c60a14d6--supratts-1.0-preview--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-18t08-27-58-590z-supratts-1.0-preview-webgpu-warm-c60a14d6--supratts-1.0-preview--webgpu-full.wav) |
| Tiny Broca Brazilian Portuguese F1 (FP32) | cpu | pt-BR | [Receipt](results/2026-11-23t04-09-39-454z-tiny-broca-cpu-warm-738f8a1a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t04-09-39-454z-tiny-broca-cpu-warm-738f8a1a--tiny-broca--cpu.wav) | Not published |
| Tiny Broca Brazilian Portuguese F1 (FP32) | webgpu | pt-BR | [Receipt](results/2026-11-23t04-15-08-824z-tiny-broca-webgpu-warm-7c717bac/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t04-15-08-824z-tiny-broca-webgpu-warm-7c717bac--tiny-broca--webgpu.wav) | Not published |
| Tiny Swara Bengali BF (INT8) | cpu | bn | [Receipt](results/2026-11-23t13-27-16-548z-tiny-swara-cpu-warm-2c97e097/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t13-27-16-548z-tiny-swara-cpu-warm-2c97e097--tiny-swara--cpu.wav) | Not published |
| Tiny Swara Bengali BF (INT8) | webgpu | bn | [Receipt](results/2026-11-23t13-32-59-104z-tiny-swara-webgpu-warm-1ae9d42b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t13-32-59-104z-tiny-swara-webgpu-warm-1ae9d42b--tiny-swara--webgpu.wav) | Not published |
| Tiny Urdu M2 (FP32) | cpu | ur-Latn | [Receipt](results/2026-11-23t16-25-32-930z-tiny-urdu-cpu-warm-0f649d25/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t16-25-32-930z-tiny-urdu-cpu-warm-0f649d25--tiny-urdu--cpu.wav) | Not published |
| Tiny Urdu M2 (FP32) | webgpu | ur-Latn | [Receipt](results/2026-11-23t16-30-36-555z-tiny-urdu-webgpu-warm-eab2a71b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t16-30-36-555z-tiny-urdu-webgpu-warm-eab2a71b--tiny-urdu--webgpu.wav) | Not published |
| Tiny Vanya v0.4.14 (M1) | cpu | ru | [Receipt](results/2026-12-07t23-46-45-617z-tiny-vanya-cpu-warm-579eff17/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t23-46-45-617z-tiny-vanya-cpu-warm-579eff17--tiny-vanya--cpu.wav) | Not published |
| Tiny Vanya v0.4.14 (M1) | cpu | en | [Receipt](results/2026-12-07t23-54-38-563z-tiny-vanya-cpu-warm-a257c1f6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t23-54-38-563z-tiny-vanya-cpu-warm-a257c1f6--tiny-vanya--cpu.wav) | Not published |
| Tiny Voca Arabic Halabi F2 (FP32) | cpu | ar | [Receipt](results/2026-11-23t05-22-26-884z-tiny-voca-ar-halabi-cpu-warm-f9178859/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t05-22-26-884z-tiny-voca-ar-halabi-cpu-warm-f9178859--tiny-voca-ar-halabi--cpu.wav) | Not published |
| Tiny Voca Arabic Halabi F2 (FP32) | webgpu | ar | [Receipt](results/2026-11-23t05-29-00-720z-tiny-voca-ar-halabi-webgpu-warm-82fdd147/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t05-29-00-720z-tiny-voca-ar-halabi-webgpu-warm-82fdd147--tiny-voca-ar-halabi--webgpu.wav) | Not published |
| Tiny Voca Arabic M2 (FP32) | cpu | ar | [Receipt](results/2026-11-23t06-16-48-416z-tiny-voca-ar-cpu-warm-cde348f7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t06-16-48-416z-tiny-voca-ar-cpu-warm-cde348f7--tiny-voca-ar--cpu.wav) | Not published |
| Tiny Voca Arabic M2 (FP32) | webgpu | ar | [Receipt](results/2026-11-23t06-26-27-304z-tiny-voca-ar-webgpu-warm-978a9a1e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t06-26-27-304z-tiny-voca-ar-webgpu-warm-978a9a1e--tiny-voca-ar--webgpu.wav) | Not published |
| Tiny Voca Arabic CATT a000 (FP32) | cpu | ar | [Receipt](results/2026-11-23t07-52-37-888z-tiny-voca-arabic-cpu-warm-60b19222/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t07-52-37-888z-tiny-voca-arabic-cpu-warm-60b19222--tiny-voca-arabic--cpu.wav) | Not published |
| Tiny Voca Arabic CATT a000 (FP32) | webgpu | ar | [Receipt](results/2026-11-23t08-06-09-230z-tiny-voca-arabic-webgpu-warm-4abbd0ea/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t08-06-09-230z-tiny-voca-arabic-webgpu-warm-4abbd0ea--tiny-voca-arabic--webgpu.wav) | Not published |
| Tiny Voca DE/EN 4.6M (Voca64) | cpu | de | [Receipt](results/2026-11-22t06-59-31-757z-tiny-voca-de-en-cpu-warm-9cd2b0be/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t06-59-31-757z-tiny-voca-de-en-cpu-warm-9cd2b0be--tiny-voca-de-en--cpu.wav) | Not published |
| Tiny Voca DE/EN 4.6M (Voca64) | cpu | en | [Receipt](results/2026-11-22t07-18-39-233z-tiny-voca-de-en-cpu-warm-f0321520/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t07-18-39-233z-tiny-voca-de-en-cpu-warm-f0321520--tiny-voca-de-en--cpu.wav) | Not published |
| Tiny Voca DE/EN 4.6M (Voca64) | webgpu | de | [Receipt](results/2026-11-22t07-04-33-937z-tiny-voca-de-en-webgpu-warm-18d91567/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t07-04-33-937z-tiny-voca-de-en-webgpu-warm-18d91567--tiny-voca-de-en--webgpu.wav) | Not published |
| Tiny Voca DE/EN 4.6M (Voca64) | webgpu | en | [Receipt](results/2026-11-22t07-22-17-062z-tiny-voca-de-en-webgpu-warm-94bbf192/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t07-22-17-062z-tiny-voca-de-en-webgpu-warm-94bbf192--tiny-voca-de-en--webgpu.wav) | Not published |
| Tiny Voca English 4.54M (oddadmix) | cpu | en | [Receipt](results/2026-12-07t12-58-01-698z-tiny-voca-english-cpu-warm-e03cae53/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t12-58-01-698z-tiny-voca-english-cpu-warm-e03cae53--tiny-voca-english--cpu.wav) | Not published |
| Tiny Voca Spanish F2 (FP32) | cpu | es-ES | [Receipt](results/2026-11-22t21-54-12-758z-tiny-voca-es-cpu-warm-b0e974be/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t21-54-12-758z-tiny-voca-es-cpu-warm-b0e974be--tiny-voca-es--cpu.wav) | Not published |
| Tiny Voca Spanish F2 (FP32) | webgpu | es-ES | [Receipt](results/2026-11-22t22-00-15-331z-tiny-voca-es-webgpu-warm-4e0436e6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t22-00-15-331z-tiny-voca-es-webgpu-warm-4e0436e6--tiny-voca-es--webgpu.wav) | Not published |
| Tiny Ava Persian Parisa (FP32) | cpu | fa | [Receipt](results/2026-11-25t01-41-43-438z-tiny-voca-fa-cpu-warm-5a8600fc/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t01-41-43-438z-tiny-voca-fa-cpu-warm-5a8600fc--tiny-voca-fa--cpu.wav) | Not published |
| Tiny Ava Persian Parisa (FP32) | webgpu | fa | [Receipt](results/2026-11-25t02-09-37-256z-tiny-voca-fa-webgpu-warm-494d790f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t02-09-37-256z-tiny-voca-fa-webgpu-warm-494d790f--tiny-voca-fa--webgpu.wav) | Not published |
| Tiny Voca French FR_F1 (FP32) | cpu | fr | [Receipt](results/2026-11-23t00-08-29-212z-tiny-voca-fr-cpu-warm-f9f7e9b0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t00-08-29-212z-tiny-voca-fr-cpu-warm-f9f7e9b0--tiny-voca-fr--cpu.wav) | Not published |
| Tiny Voca French FR_F1 (FP32) | webgpu | fr | [Receipt](results/2026-11-23t00-14-27-187z-tiny-voca-fr-webgpu-warm-19a53912/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t00-14-27-187z-tiny-voca-fr-webgpu-warm-19a53912--tiny-voca-fr--webgpu.wav) | Not published |
| Ymelka Tiny Voca French F1 (FP32) | cpu | fr | [Receipt](results/2026-11-25t18-20-16-118z-tiny-voca-french-cpu-warm-9d7f6396/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-25t18-20-16-118z-tiny-voca-french-cpu-warm-9d7f6396--tiny-voca-french--cpu.wav) | Not published |
| Tiny Voca Greek M (FP32) | cpu | el | [Receipt](results/2026-11-22t19-55-14-092z-tiny-voca-gr-cpu-warm-ed6d78b7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t19-55-14-092z-tiny-voca-gr-cpu-warm-ed6d78b7--tiny-voca-gr--cpu.wav) | Not published |
| Tiny Voca Greek M (FP32) | webgpu | el | [Receipt](results/2026-11-22t20-01-26-246z-tiny-voca-gr-webgpu-warm-00f2f8e6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t20-01-26-246z-tiny-voca-gr-webgpu-warm-00f2f8e6--tiny-voca-gr--webgpu.wav) | Not published |
| Tiny Voca Hebrew AH (FP32) | cpu | he | [Receipt](results/2026-11-23t09-51-57-690z-tiny-voca-he-cpu-warm-0889617d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t09-51-57-690z-tiny-voca-he-cpu-warm-0889617d--tiny-voca-he--cpu.wav) | Not published |
| Tiny Voca Hebrew AH (FP32) | webgpu | he | [Receipt](results/2026-11-23t10-21-45-420z-tiny-voca-he-webgpu-warm-a6ab48f0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t10-21-45-420z-tiny-voca-he-webgpu-warm-a6ab48f0--tiny-voca-he--webgpu.wav) | Not published |
| Tiny Voca Hindi Rasa Q8_0 | cpu | hi | [Receipt](results/2026-11-23t14-21-32-913z-tiny-voca-hindi-cpu-warm-2557ee89/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t14-21-32-913z-tiny-voca-hindi-cpu-warm-2557ee89--tiny-voca-hindi--cpu.wav) | Not published |
| Tiny Voca Indic 30M Q8_0 | cpu | hi | [Receipt](results/2026-12-07t15-26-08-706z-tiny-voca-indic-30m-cpu-warm-65fbbe79/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t15-26-08-706z-tiny-voca-indic-30m-cpu-warm-65fbbe79--tiny-voca-indic-30m--cpu.wav) | Not published |
| Tiny Voca Italian 6.77M (Lorenzo) | cpu | it | [Receipt](results/2026-11-22t08-31-21-521z-tiny-voca-it-cpu-warm-8ba15836/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t08-31-21-521z-tiny-voca-it-cpu-warm-8ba15836--tiny-voca-it--cpu.wav) | Not published |
| Tiny Voca Italian 6.77M (Lorenzo) | webgpu | it | [Receipt](results/2026-11-22t08-42-15-104z-tiny-voca-it-webgpu-warm-344ea226/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t08-42-15-104z-tiny-voca-it-webgpu-warm-344ea226--tiny-voca-it--webgpu.wav) | Not published |
| Tiny Voca Japanese Tsukuyomi-chan P1 4.59M FP32 | cpu | ja | [Receipt](results/2026-11-22t15-03-37-242z-tiny-voca-ja-tsukuyomi-chan-cpu-warm-054d2623/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t15-03-37-242z-tiny-voca-ja-tsukuyomi-chan-cpu-warm-054d2623--tiny-voca-ja-tsukuyomi-chan--cpu.wav) | Not published |
| Tiny Voca Japanese v3 F2 4.54M FP32 | cpu | ja | [Receipt](results/2026-11-22t16-16-42-975z-tiny-voca-ja-v3-cpu-warm-c733bdcf/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t16-16-42-975z-tiny-voca-ja-v3-cpu-warm-c733bdcf--tiny-voca-ja-v3--cpu.wav) | Not published |
| Tiny Voca Japanese v3 F2 4.54M FP32 | cpu | en | [Receipt](results/2026-11-22t16-35-31-457z-tiny-voca-ja-v3-cpu-warm-b71fc77a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t16-35-31-457z-tiny-voca-ja-v3-cpu-warm-b71fc77a--tiny-voca-ja-v3--cpu.wav) | Not published |
| Tiny Voca Japanese v3 F2 4.54M FP32 | webgpu | ja | [Receipt](results/2026-11-22t16-22-11-279z-tiny-voca-ja-v3-webgpu-warm-f806d007/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t16-22-11-279z-tiny-voca-ja-v3-webgpu-warm-f806d007--tiny-voca-ja-v3--webgpu.wav) | Not published |
| Tiny Voca Japanese v3 F2 4.54M FP32 | webgpu | en | [Receipt](results/2026-11-22t16-40-36-069z-tiny-voca-ja-v3-webgpu-warm-cd78835b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t16-40-36-069z-tiny-voca-ja-v3-webgpu-warm-cd78835b--tiny-voca-ja-v3--webgpu.wav) | Not published |
| Tiny Voca Luganda F2 | cpu | lg | [Receipt](results/2026-11-24t12-22-06-303z-tiny-voca-lg-cpu-warm-a29a6b42/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t12-22-06-303z-tiny-voca-lg-cpu-warm-a29a6b42--tiny-voca-lg--cpu.wav) | Not published |
| Tiny Voca Luganda F2 | webgpu | lg | [Receipt](results/2026-11-24t12-29-11-634z-tiny-voca-lg-webgpu-warm-a0885b1a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t12-29-11-634z-tiny-voca-lg-webgpu-warm-a0885b1a--tiny-voca-lg--webgpu.wav) | Not published |
| Tiny Voca Brazilian Portuguese F (Haple Kokoro, FP32) | cpu | pt-BR | [Receipt](results/2026-11-23t03-19-07-622z-tiny-voca-ptbr-kokoro-cpu-warm-f23b292d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t03-19-07-622z-tiny-voca-ptbr-kokoro-cpu-warm-f23b292d--tiny-voca-ptbr-kokoro--cpu.wav) | Not published |
| Tiny Voca Brazilian Portuguese F (Haple Kokoro, FP32) | webgpu | pt-BR | [Receipt](results/2026-11-23t03-24-08-743z-tiny-voca-ptbr-kokoro-webgpu-warm-197906d5/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t03-24-08-743z-tiny-voca-ptbr-kokoro-webgpu-warm-197906d5--tiny-voca-ptbr-kokoro--webgpu.wav) | Not published |
| Tiny Voca Brazilian Portuguese F_s4 (FP32) | cpu | pt-BR | [Receipt](results/2026-11-23t02-09-13-281z-tiny-voca-ptbr-cpu-warm-9ed2786e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t02-09-13-281z-tiny-voca-ptbr-cpu-warm-9ed2786e--tiny-voca-ptbr--cpu.wav) | Not published |
| Tiny Voca Brazilian Portuguese F_s4 (FP32) | webgpu | pt-BR | [Receipt](results/2026-11-23t02-15-37-064z-tiny-voca-ptbr-webgpu-warm-31911807/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t02-15-37-064z-tiny-voca-ptbr-webgpu-warm-31911807--tiny-voca-ptbr--webgpu.wav) | Not published |
| Tiny Voca European Portuguese F3 (FP32) | cpu | pt-PT | [Receipt](results/2026-11-24t11-58-36-394z-tiny-voca-ptpt-cpu-warm-a650579f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t11-58-36-394z-tiny-voca-ptpt-cpu-warm-a650579f--tiny-voca-ptpt--cpu.wav) | Not published |
| Tiny Voca European Portuguese F3 (FP32) | webgpu | pt-PT | [Receipt](results/2026-11-24t12-03-09-762z-tiny-voca-ptpt-webgpu-warm-0db4328b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t12-03-09-762z-tiny-voca-ptpt-webgpu-warm-0db4328b--tiny-voca-ptpt--webgpu.wav) | Not published |
| Tiny Voca Russian M | cpu | ru | [Receipt](results/2026-11-22t18-32-32-311z-tiny-voca-ru-cpu-warm-ec443147/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t18-32-32-311z-tiny-voca-ru-cpu-warm-ec443147--tiny-voca-ru--cpu.wav) | Not published |
| Tiny Voca Russian M | webgpu | ru | [Receipt](results/2026-11-22t18-37-17-189z-tiny-voca-ru-webgpu-warm-bc7a5c22/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t18-37-17-189z-tiny-voca-ru-webgpu-warm-bc7a5c22--tiny-voca-ru--webgpu.wav) | Not published |
| Tiny Voca Sinhala M1 / F1 | cpu | si | [Receipt](results/2026-11-24t16-27-10-198z-tiny-voca-sinhala-cpu-warm-5c7f1fe0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t16-27-10-198z-tiny-voca-sinhala-cpu-warm-5c7f1fe0--tiny-voca-sinhala--cpu.wav) | Not published |
| Tiny Voca Kiswahili | cpu | sw | [Receipt](results/2026-11-23t17-14-17-810z-tiny-voca-swahili-cpu-warm-5f0f319c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t17-14-17-810z-tiny-voca-swahili-cpu-warm-5f0f319c--tiny-voca-swahili--cpu.wav) | Not published |
| Tiny Voca Kiswahili | webgpu | sw | [Receipt](results/2026-11-23t17-22-45-151z-tiny-voca-swahili-webgpu-warm-322bcfcb/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t17-22-45-151z-tiny-voca-swahili-webgpu-warm-322bcfcb--tiny-voca-swahili--webgpu.wav) | Not published |
| Tiny Voca Uzbek Navoiy M2 | cpu | uz | [Receipt](results/2026-11-24t19-19-49-945z-tiny-voca-uz-navoiy-cpu-warm-6bc5b74b/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t19-19-49-945z-tiny-voca-uz-navoiy-cpu-warm-6bc5b74b--tiny-voca-uz-navoiy--cpu.wav) | Not published |
| Tiny Voca Uzbek Navoiy M2 | webgpu | uz | [Receipt](results/2026-11-24t19-25-00-128z-tiny-voca-uz-navoiy-webgpu-warm-9d35be1e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t19-25-00-128z-tiny-voca-uz-navoiy-webgpu-warm-9d35be1e--tiny-voca-uz-navoiy--webgpu.wav) | Not published |
| TinyVoca-Vi v0.2.2 (Quỳnh Anh) | cpu | vi | [Receipt](results/2026-12-07t23-43-27-638z-tiny-voca-vi-cpu-warm-05dd7828/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t23-43-27-638z-tiny-voca-vi-cpu-warm-05dd7828--tiny-voca-vi--cpu.wav) | Not published |
| Blue-Buff Tiny Voca Mandarin F | cpu | zh-Hans | [Receipt](results/2026-11-24t23-11-45-368z-tiny-voca-zh-blue-buff-cpu-warm-705edf6a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t23-11-45-368z-tiny-voca-zh-blue-buff-cpu-warm-705edf6a--tiny-voca-zh-blue-buff--cpu.wav) | Not published |
| Blue-Buff Tiny Voca Mandarin F | webgpu | zh-Hans | [Receipt](results/2026-11-24t23-17-36-306z-tiny-voca-zh-blue-buff-webgpu-warm-a816facc/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-24t23-17-36-306z-tiny-voca-zh-blue-buff-webgpu-warm-a816facc--tiny-voca-zh-blue-buff--webgpu.wav) | Not published |
| Tiny Voca Mandarin (Xiaoliukuailiu ZH_F1) | cpu | zh-Hans | [Receipt](results/2026-12-07t23-44-58-544z-tiny-voca-zh-xiaoliukuailiu-cpu-warm-f7f707ec/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t23-44-58-544z-tiny-voca-zh-xiaoliukuailiu-cpu-warm-f7f707ec--tiny-voca-zh-xiaoliukuailiu--cpu.wav) | Not published |
| Tiny Voca 4.5M | cpu | en | [Receipt](results/2026-11-15t22-52-41-928z-tiny-voca-cpu-cached-1379ab10/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-15t22-52-41-928z-tiny-voca-cpu-cached-1379ab10--tiny-voca--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-15t22-52-41-928z-tiny-voca-cpu-cached-1379ab10--tiny-voca--cpu-full.wav) |
| Tiny Voca 4.5M | cpu | en | [Receipt](results/2026-11-16t17-55-16-727z-tiny-voca-cpu-warm-be739c20/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-16t17-55-16-727z-tiny-voca-cpu-warm-be739c20--tiny-voca--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-16t17-55-16-727z-tiny-voca-cpu-warm-be739c20--tiny-voca--cpu-full.wav) |
| Tiny Voca 4.5M | webgpu | en | [Receipt](results/2026-11-15t22-55-04-428z-tiny-voca-webgpu-cached-4a50b4ec/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-15t22-55-04-428z-tiny-voca-webgpu-cached-4a50b4ec--tiny-voca--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-15t22-55-04-428z-tiny-voca-webgpu-cached-4a50b4ec--tiny-voca--webgpu-full.wav) |
| Tiny Voca 4.5M | webgpu | en | [Receipt](results/2026-11-17t13-36-15-139z-tiny-voca-webgpu-warm-4f28ad8d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-17t13-36-15-139z-tiny-voca-webgpu-warm-4f28ad8d--tiny-voca--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-17t13-36-15-139z-tiny-voca-webgpu-warm-4f28ad8d--tiny-voca--webgpu-full.wav) |
| Tui Voice Mini Malayalam F2 (FP32) | cpu | ml | [Receipt](results/2026-11-23t15-38-32-106z-tui-voice-mini-ml-cpu-warm-02e159f8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t15-38-32-106z-tui-voice-mini-ml-cpu-warm-02e159f8--tui-voice-mini-ml--cpu.wav) | Not published |
| Tui Voice Mini Malayalam F2 (FP32) | webgpu | ml | [Receipt](results/2026-11-23t15-44-39-263z-tui-voice-mini-ml-webgpu-warm-28be0755/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-23t15-44-39-263z-tui-voice-mini-ml-webgpu-warm-28be0755--tui-voice-mini-ml--webgpu.wav) | Not published |
| Serhiy 0.58M (Ukrainian) | cpu | uk | [Receipt](results/2026-11-20t23-21-10-743z-ua-serhiy-0p58m-cpu-warm-c5806285/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-20t23-21-10-743z-ua-serhiy-0p58m-cpu-warm-c5806285--ua-serhiy-0p58m--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-20t23-21-10-743z-ua-serhiy-0p58m-cpu-warm-c5806285--ua-serhiy-0p58m--cpu-full.wav) |
| Serhiy 0.58M (Ukrainian) | webgpu | uk | [Receipt](results/2026-11-20t23-22-31-529z-ua-serhiy-0p58m-webgpu-warm-f8a4d093/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-20t23-22-31-529z-ua-serhiy-0p58m-webgpu-warm-f8a4d093--ua-serhiy-0p58m--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-20t23-22-31-529z-ua-serhiy-0p58m-webgpu-warm-f8a4d093--ua-serhiy-0p58m--webgpu-full.wav) |
| Vocina Italian v1.0 INT8 | cpu | it | [Receipt](results/2026-11-22t09-55-34-149z-vocina-it-cpu-warm-f8480ae7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t09-55-34-149z-vocina-it-cpu-warm-f8480ae7--vocina-it--cpu.wav) | Not published |
| Vocina Italian v1.0 INT8 | webgpu | it | [Receipt](results/2026-11-22t10-00-16-545z-vocina-it-webgpu-warm-360c5624/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t10-00-16-545z-vocina-it-webgpu-warm-360c5624--vocina-it--webgpu.wav) | Not published |
| Wilga English 5.95M | cpu | en | [Receipt](results/2026-12-07t13-04-06-404z-wilga-en-cpu-warm-01521c67/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-07t13-04-06-404z-wilga-en-cpu-warm-01521c67--wilga-en--cpu.wav) | Not published |
| Underdog Woof one-voice (Isla) | webgpu | en | [Receipt](results/2026-11-10t12-29-29-399z-woof-webgpu-cached-14969663/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-10t12-29-29-399z-woof-webgpu-cached-14969663--woof--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-10t12-29-29-399z-woof-webgpu-cached-14969663--woof--webgpu-full.wav) |
| Underdog Woof one-voice (Isla) | webgpu | en | [Receipt](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=historical-2026-11-08-m1pro-gpu-warm--woof--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/historical-2026-11-08-m1pro-gpu-warm--woof--webgpu-full.wav) |
| Zerre TTS ~4.5M INT8 (Turkish, SES-A) | cpu | tr | [Receipt](results/2026-11-22t11-01-58-328z-zerre-tts-cpu-warm-215ee888/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t11-01-58-328z-zerre-tts-cpu-warm-215ee888--zerre-tts--cpu.wav) | Not published |
| Zerre TTS ~4.5M INT8 (Turkish, SES-A) | webgpu | tr | [Receipt](results/2026-11-22t11-07-11-650z-zerre-tts-webgpu-warm-a2baf431/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-22t11-07-11-650z-zerre-tts-webgpu-warm-a2baf431--zerre-tts--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | cpu | en | [Receipt](results/2026-11-20t14-37-16-739z-zonos3-mini-cpu-cached-4bf21700/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-20t14-37-16-739z-zonos3-mini-cpu-cached-4bf21700--zonos3-mini--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-20t14-37-16-739z-zonos3-mini-cpu-cached-4bf21700--zonos3-mini--cpu-full.wav) |
| ZONOS3-Mini (Imogen) | cpu | en | [Receipt](results/2026-11-20t15-39-21-013z-zonos3-mini-cpu-warm-8680490f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-20t15-39-21-013z-zonos3-mini-cpu-warm-8680490f--zonos3-mini--cpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-20t15-39-21-013z-zonos3-mini-cpu-warm-8680490f--zonos3-mini--cpu-full.wav) |
| ZONOS3-Mini (Imogen) | webgpu | en | [Receipt](results/2026-11-19t05-59-40-287z-zonos3-mini-webgpu-warm-091d4772/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t05-59-40-287z-zonos3-mini-webgpu-warm-091d4772--zonos3-mini--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t05-59-40-287z-zonos3-mini-webgpu-warm-091d4772--zonos3-mini--webgpu-full.wav) |
| ZONOS3-Mini (Imogen) | webgpu | en | [Receipt](results/2026-11-19t09-31-21-509z-zonos3-mini-webgpu-cached-b311ae76/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-11-19t09-31-21-509z-zonos3-mini-webgpu-cached-b311ae76--zonos3-mini--webgpu.wav) | [Download / listen](https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/2026-11-19t09-31-21-509z-zonos3-mini-webgpu-cached-b311ae76--zonos3-mini--webgpu-full.wav) |
| ZONOS3-Mini (Imogen) | webgpu | fr | [Receipt](results/2026-12-01t11-25-44-405z-zonos3-mini-webgpu-warm-67701b0f/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t11-25-44-405z-zonos3-mini-webgpu-warm-67701b0f--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | es-ES | [Receipt](results/2026-12-01t11-33-37-519z-zonos3-mini-webgpu-warm-93b3c8ef/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t11-33-37-519z-zonos3-mini-webgpu-warm-93b3c8ef--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | de | [Receipt](results/2026-12-01t11-41-23-735z-zonos3-mini-webgpu-warm-a89efc9c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t11-41-23-735z-zonos3-mini-webgpu-warm-a89efc9c--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | it | [Receipt](results/2026-12-01t11-48-52-576z-zonos3-mini-webgpu-warm-97ed6bc2/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t11-48-52-576z-zonos3-mini-webgpu-warm-97ed6bc2--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | pt-BR | [Receipt](results/2026-12-01t11-56-48-112z-zonos3-mini-webgpu-warm-1b09c89a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t11-56-48-112z-zonos3-mini-webgpu-warm-1b09c89a--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | nl | [Receipt](results/2026-12-01t12-04-38-311z-zonos3-mini-webgpu-warm-2361edc6/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t12-04-38-311z-zonos3-mini-webgpu-warm-2361edc6--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | pl | [Receipt](results/2026-12-01t12-11-34-461z-zonos3-mini-webgpu-warm-49a5be30/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t12-11-34-461z-zonos3-mini-webgpu-warm-49a5be30--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | ru | [Receipt](results/2026-12-01t12-18-58-253z-zonos3-mini-webgpu-warm-1fbeb04c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t12-18-58-253z-zonos3-mini-webgpu-warm-1fbeb04c--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | sv | [Receipt](results/2026-12-01t12-26-51-969z-zonos3-mini-webgpu-warm-d6e64539/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t12-26-51-969z-zonos3-mini-webgpu-warm-d6e64539--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | tr | [Receipt](results/2026-12-01t12-33-28-111z-zonos3-mini-webgpu-warm-0316d76c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t12-33-28-111z-zonos3-mini-webgpu-warm-0316d76c--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | uk | [Receipt](results/2026-12-01t12-40-15-798z-zonos3-mini-webgpu-warm-a1bf790a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t12-40-15-798z-zonos3-mini-webgpu-warm-a1bf790a--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | cs | [Receipt](results/2026-12-01t12-48-24-428z-zonos3-mini-webgpu-warm-6d42e6bf/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t12-48-24-428z-zonos3-mini-webgpu-warm-6d42e6bf--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | da | [Receipt](results/2026-12-01t12-55-16-080z-zonos3-mini-webgpu-warm-3045820d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t12-55-16-080z-zonos3-mini-webgpu-warm-3045820d--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | fi | [Receipt](results/2026-12-01t13-01-31-410z-zonos3-mini-webgpu-warm-ef45ac4d/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t13-01-31-410z-zonos3-mini-webgpu-warm-ef45ac4d--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | el | [Receipt](results/2026-12-01t13-08-50-357z-zonos3-mini-webgpu-warm-81a0a354/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t13-08-50-357z-zonos3-mini-webgpu-warm-81a0a354--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | hu | [Receipt](results/2026-12-01t13-17-48-217z-zonos3-mini-webgpu-warm-4d02170e/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t13-17-48-217z-zonos3-mini-webgpu-warm-4d02170e--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | ro | [Receipt](results/2026-12-01t13-24-51-689z-zonos3-mini-webgpu-warm-af2acd0c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t13-24-51-689z-zonos3-mini-webgpu-warm-af2acd0c--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | sk | [Receipt](results/2026-12-01t13-32-29-159z-zonos3-mini-webgpu-warm-9c94c161/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t13-32-29-159z-zonos3-mini-webgpu-warm-9c94c161--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | bg | [Receipt](results/2026-12-01t13-39-27-660z-zonos3-mini-webgpu-warm-a649c358/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t13-39-27-660z-zonos3-mini-webgpu-warm-a649c358--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | zh-Hans | [Receipt](results/2026-12-01t13-47-39-416z-zonos3-mini-webgpu-warm-5ee980d7/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t13-47-39-416z-zonos3-mini-webgpu-warm-5ee980d7--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | ja | [Receipt](results/2026-12-01t13-53-37-463z-zonos3-mini-webgpu-warm-850f006a/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t13-53-37-463z-zonos3-mini-webgpu-warm-850f006a--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | ko | [Receipt](results/2026-12-01t14-00-59-930z-zonos3-mini-webgpu-warm-ac5c1c28/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t14-00-59-930z-zonos3-mini-webgpu-warm-ac5c1c28--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | ar | [Receipt](results/2026-12-01t14-07-22-056z-zonos3-mini-webgpu-warm-5eb1b07c/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t14-07-22-056z-zonos3-mini-webgpu-warm-5eb1b07c--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | he | [Receipt](results/2026-12-01t14-16-32-290z-zonos3-mini-webgpu-warm-e90ad3e0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t14-16-32-290z-zonos3-mini-webgpu-warm-e90ad3e0--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | vi | [Receipt](results/2026-12-01t14-23-09-408z-zonos3-mini-webgpu-warm-863929dc/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t14-23-09-408z-zonos3-mini-webgpu-warm-863929dc--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | id | [Receipt](results/2026-12-01t14-29-17-518z-zonos3-mini-webgpu-warm-21c057f0/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t14-29-17-518z-zonos3-mini-webgpu-warm-21c057f0--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | hi | [Receipt](results/2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | bn | [Receipt](results/2026-12-01t14-44-48-758z-zonos3-mini-webgpu-warm-e26135ad/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t14-44-48-758z-zonos3-mini-webgpu-warm-e26135ad--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | te | [Receipt](results/2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | gu | [Receipt](results/2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc--zonos3-mini--webgpu.wav) | Not published |
| ZONOS3-Mini (Imogen) | webgpu | ml | [Receipt](results/2026-12-01t15-07-42-857z-zonos3-mini-webgpu-warm-605e49e2/summary.md) | [▶ Listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-01t15-07-42-857z-zonos3-mini-webgpu-warm-605e49e2--zonos3-mini--webgpu.wav) | Not published |

<details>
<summary>All submitted results — every scenario and earlier run</summary>

| Run | Models / backends | Language / fixture | Scenario / protocol | Status | Table | Chart |
|---|---|---|---|---|---|---|
| 1 · 2026-11-08 | phonon/cpu, paradee/cpu, leokani-7m/cpu, leokani-4.5m/cpu, pivo-curated/cpu, woof/webgpu | en / english-20k-v1 | cached / legacy-storage-v0-network-cached-return | measured | [Report](results/historical-2026-11-08-m1pro-network-cached-return/summary.md) | [SVG](results/historical-2026-11-08-m1pro-network-cached-return/chart.svg) |
| 2 · 2026-11-08 | phonon/cpu, paradee/cpu, leokani-7m/cpu, leokani-4.5m/cpu, pivo-curated/cpu, woof/webgpu | en / english-20k-v1 | network / legacy-storage-v0-network-cold | measured | [Report](results/historical-2026-11-08-m1pro-network-cold/summary.md) | [SVG](results/historical-2026-11-08-m1pro-network-cold/chart.svg) |
| 3 · 2026-11-08 | phonon/cpu, paradee/cpu, leokani-7m/cpu, leokani-4.5m/cpu, pivo-curated/cpu, woof/webgpu | en / english-20k-v1 | switch / legacy-storage-v0-network-switch | measured | [Report](results/historical-2026-11-08-m1pro-network-switch/summary.md) | [SVG](results/historical-2026-11-08-m1pro-network-switch/chart.svg) |
| 4 · 2026-11-08 | phonon/cpu, paradee/cpu, leokani-7m/cpu, leokani-4.5m/cpu, pivo-curated/cpu, woof/webgpu | en / english-20k-v1 | offline / legacy-storage-v0-offline-cache-verification | measured | [Report](results/historical-2026-11-08-m1pro-offline-cache-verification/summary.md) | [SVG](results/historical-2026-11-08-m1pro-offline-cache-verification/chart.svg) |
| 5 · 2026-11-08 | phonon/cpu, paradee/cpu, leokani-7m/cpu, leokani-4.5m/cpu, pivo-curated/cpu, woof/webgpu | en / english-20k-v1 | cached / legacy-storage-v0-primary-cached | measured | [Report](results/historical-2026-11-08-m1pro-primary-cached/summary.md) | [SVG](results/historical-2026-11-08-m1pro-primary-cached/chart.svg) |
| 6 · 2026-11-08 | phonon/cpu, paradee/cpu, leokani-7m/cpu, leokani-4.5m/cpu, pivo-curated/cpu, woof/webgpu | en / english-20k-v1 | cold / legacy-storage-v0-primary-cold | measured | [Report](results/historical-2026-11-08-m1pro-primary-cold/summary.md) | [SVG](results/historical-2026-11-08-m1pro-primary-cold/chart.svg) |
| 7 · 2026-11-08 | phonon/cpu, paradee/cpu, leokani-7m/cpu, leokani-4.5m/cpu, pivo-curated/cpu, woof/webgpu | en / english-20k-v1 | warm / legacy-storage-v0-primary-warm | measured | [Report](results/historical-2026-11-08-m1pro-primary-warm/summary.md) | [SVG](results/historical-2026-11-08-m1pro-primary-warm/chart.svg) |
| 8 · 2026-11-08 | woof/webgpu, phonon/webgpu, paradee/webgpu, leokani-7m/webgpu, pivo-curated/webgpu, leokani-4.5m/webgpu | en / english-20k-v1 | warm / legacy-gpu-pcm-v0 | measured | [Report](results/historical-2026-11-08-m1pro-gpu-warm/summary.md) | [SVG](results/historical-2026-11-08-m1pro-gpu-warm/chart.svg) |
| 9 · 2026-11-09 | paradee/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-09t04-55-36-509z-paradee-cpu-warm-244b2a2f/summary.md) | [SVG](results/2026-11-09t04-55-36-509z-paradee-cpu-warm-244b2a2f/chart.svg) |
| 10 · 2026-11-09 | paradee/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-09t05-06-08-477z-paradee-webgpu-warm-c3836dc0/summary.md) | [SVG](results/2026-11-09t05-06-08-477z-paradee-webgpu-warm-c3836dc0/chart.svg) |
| 11 · 2026-11-09 | piper-en-gb-southern-english-female-low/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-09t07-33-26-519z-piper-en-gb-southern-english-female-low-cpu-warm-810f85a3/summary.md) | [SVG](results/2026-11-09t07-33-26-519z-piper-en-gb-southern-english-female-low-cpu-warm-810f85a3/chart.svg) |
| 12 · 2026-11-09 | piper-en-gb-southern-english-female-low/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-09t20-33-26-966z-piper-en-gb-southern-english-female-low-cpu-warm-9a0ba981/summary.md) | [SVG](results/2026-11-09t20-33-26-966z-piper-en-gb-southern-english-female-low-cpu-warm-9a0ba981/chart.svg) |
| 13 · 2026-11-09 | piper-en-gb-southern-english-female-low/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-09t20-52-18-629z-piper-en-gb-southern-english-female-low-webgpu-warm-d8fb8392/summary.md) | [SVG](results/2026-11-09t20-52-18-629z-piper-en-gb-southern-english-female-low-webgpu-warm-d8fb8392/chart.svg) |
| 14 · 2026-11-10 | supertonic-3/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-10t07-43-34-755z-supertonic-3-cpu-warm-a07fded0/summary.md) | [SVG](results/2026-11-10t07-43-34-755z-supertonic-3-cpu-warm-a07fded0/chart.svg) |
| 15 · 2026-11-10 | supertonic-3/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-10t09-58-29-882z-supertonic-3-webgpu-warm-97865808/summary.md) | [SVG](results/2026-11-10t09-58-29-882z-supertonic-3-webgpu-warm-97865808/chart.svg) |
| 16 · 2026-11-10 | paradee/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | error | [Report](results/2026-11-10t12-11-42-908z-paradee-cpu-cached-f3fc560d/summary.md) | [SVG](results/2026-11-10t12-11-42-908z-paradee-cpu-cached-f3fc560d/chart.svg) |
| 17 · 2026-11-10 | paradee/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-13-43-130z-paradee-cpu-cached-becd1b05/summary.md) | [SVG](results/2026-11-10t12-13-43-130z-paradee-cpu-cached-becd1b05/chart.svg) |
| 18 · 2026-11-10 | paradee/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-18-50-239z-paradee-webgpu-cached-66f2f822/summary.md) | [SVG](results/2026-11-10t12-18-50-239z-paradee-webgpu-cached-66f2f822/chart.svg) |
| 19 · 2026-11-10 | leokani-4.5m/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-19-17-960z-leokani-4.5m-cpu-cached-31b8534b/summary.md) | [SVG](results/2026-11-10t12-19-17-960z-leokani-4.5m-cpu-cached-31b8534b/chart.svg) |
| 20 · 2026-11-10 | leokani-4.5m/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-20-20-070z-leokani-4.5m-webgpu-cached-2527e2cc/summary.md) | [SVG](results/2026-11-10t12-20-20-070z-leokani-4.5m-webgpu-cached-2527e2cc/chart.svg) |
| 21 · 2026-11-10 | leokani-7m/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-21-33-736z-leokani-7m-cpu-cached-05654530/summary.md) | [SVG](results/2026-11-10t12-21-33-736z-leokani-7m-cpu-cached-05654530/chart.svg) |
| 22 · 2026-11-10 | leokani-7m/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-22-54-319z-leokani-7m-webgpu-cached-fd1cde50/summary.md) | [SVG](results/2026-11-10t12-22-54-319z-leokani-7m-webgpu-cached-fd1cde50/chart.svg) |
| 23 · 2026-11-10 | phonon/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-24-03-928z-phonon-cpu-cached-26724b34/summary.md) | [SVG](results/2026-11-10t12-24-03-928z-phonon-cpu-cached-26724b34/chart.svg) |
| 24 · 2026-11-10 | phonon/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-28-29-585z-phonon-webgpu-cached-4f21d78e/summary.md) | [SVG](results/2026-11-10t12-28-29-585z-phonon-webgpu-cached-4f21d78e/chart.svg) |
| 25 · 2026-11-10 | woof/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | unsupported | [Report](results/2026-11-10t12-29-27-973z-woof-cpu-cached-0c9a58d8/summary.md) | [SVG](results/2026-11-10t12-29-27-973z-woof-cpu-cached-0c9a58d8/chart.svg) |
| 26 · 2026-11-10 | woof/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-29-29-399z-woof-webgpu-cached-14969663/summary.md) | [SVG](results/2026-11-10t12-29-29-399z-woof-webgpu-cached-14969663/chart.svg) |
| 27 · 2026-11-10 | piper-en-gb-southern-english-female-low/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-32-39-591z-piper-en-gb-southern-english-female-low-cpu-cached-fff0c4ea/summary.md) | [SVG](results/2026-11-10t12-32-39-591z-piper-en-gb-southern-english-female-low-cpu-cached-fff0c4ea/chart.svg) |
| 28 · 2026-11-10 | piper-en-gb-southern-english-female-low/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-35-36-473z-piper-en-gb-southern-english-female-low-webgpu-cached-b3f670b8/summary.md) | [SVG](results/2026-11-10t12-35-36-473z-piper-en-gb-southern-english-female-low-webgpu-cached-b3f670b8/chart.svg) |
| 29 · 2026-11-10 | supertonic-3/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-35-56-902z-supertonic-3-webgpu-cached-3af494cf/summary.md) | [SVG](results/2026-11-10t12-35-56-902z-supertonic-3-webgpu-cached-3af494cf/chart.svg) |
| 30 · 2026-11-10 | supertonic-3/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-37-17-447z-supertonic-3-cpu-cached-9f32062c/summary.md) | [SVG](results/2026-11-10t12-37-17-447z-supertonic-3-cpu-cached-9f32062c/chart.svg) |
| 31 · 2026-11-10 | pivo-curated/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t12-59-54-018z-pivo-curated-cpu-cached-60e6cfd6/summary.md) | [SVG](results/2026-11-10t12-59-54-018z-pivo-curated-cpu-cached-60e6cfd6/chart.svg) |
| 32 · 2026-11-10 | pivo-curated/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-10t13-01-23-404z-pivo-curated-webgpu-cached-d9ffb3e4/summary.md) | [SVG](results/2026-11-10t13-01-23-404z-pivo-curated-webgpu-cached-d9ffb3e4/chart.svg) |
| 33 · 2026-11-10 | kitten-nano-0.8/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-10t15-16-09-599z-kitten-nano-0.8-cpu-warm-624ea636/summary.md) | [SVG](results/2026-11-10t15-16-09-599z-kitten-nano-0.8-cpu-warm-624ea636/chart.svg) |
| 34 · 2026-11-10 | sano-amy/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | unsupported | [Report](results/2026-11-10t16-32-02-384z-sano-amy-webgpu-warm-24afcdc7/summary.md) | [SVG](results/2026-11-10t16-32-02-384z-sano-amy-webgpu-warm-24afcdc7/chart.svg) |
| 35 · 2026-11-10 | sano-amy/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-10t16-32-03-827z-sano-amy-cpu-warm-0a4ec2a0/summary.md) | [SVG](results/2026-11-10t16-32-03-827z-sano-amy-cpu-warm-0a4ec2a0/chart.svg) |
| 36 · 2026-11-10 | mms-english/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-10t17-46-17-830z-mms-english-webgpu-warm-3eb8b06a/summary.md) | [SVG](results/2026-11-10t17-46-17-830z-mms-english-webgpu-warm-3eb8b06a/chart.svg) |
| 37 · 2026-11-10 | inflect-micro-v2/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-10t17-52-21-838z-inflect-micro-v2-cpu-warm-c57a83a6/summary.md) | [SVG](results/2026-11-10t17-52-21-838z-inflect-micro-v2-cpu-warm-c57a83a6/chart.svg) |
| 38 · 2026-11-10 | kitten-nano-0.8/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-10t19-24-19-116z-kitten-nano-0.8-webgpu-warm-cef85ae4/summary.md) | [SVG](results/2026-11-10t19-24-19-116z-kitten-nano-0.8-webgpu-warm-cef85ae4/chart.svg) |
| 39 · 2026-11-10 | mms-english/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-10t19-31-08-081z-mms-english-cpu-warm-b81daec2/summary.md) | [SVG](results/2026-11-10t19-31-08-081z-mms-english-cpu-warm-b81daec2/chart.svg) |
| 40 · 2026-11-11 | kokoro-82m/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-10t22-06-51-166z-kokoro-82m-cpu-warm-a9cc8d21/summary.md) | [SVG](results/2026-11-10t22-06-51-166z-kokoro-82m-cpu-warm-a9cc8d21/chart.svg) |
| 41 · 2026-11-11 | kokoro-82m/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-11t02-22-33-290z-kokoro-82m-webgpu-warm-58b6b9b7/summary.md) | [SVG](results/2026-11-11t02-22-33-290z-kokoro-82m-webgpu-warm-58b6b9b7/chart.svg) |
| 42 · 2026-11-11 | inflect-micro-v2/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-11t02-50-06-191z-inflect-micro-v2-webgpu-warm-e21ef201/summary.md) | [SVG](results/2026-11-11t02-50-06-191z-inflect-micro-v2-webgpu-warm-e21ef201/chart.svg) |
| 43 · 2026-11-11 | inflect-micro-v2/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t02-55-05-893z-inflect-micro-v2-webgpu-cached-51e2acf0/summary.md) | [SVG](results/2026-11-11t02-55-05-893z-inflect-micro-v2-webgpu-cached-51e2acf0/chart.svg) |
| 44 · 2026-11-11 | kokoro-82m/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t02-56-02-596z-kokoro-82m-webgpu-cached-b4638a41/summary.md) | [SVG](results/2026-11-11t02-56-02-596z-kokoro-82m-webgpu-cached-b4638a41/chart.svg) |
| 45 · 2026-11-11 | kokoro-82m/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t03-00-52-961z-kokoro-82m-cpu-cached-9b2283f1/summary.md) | [SVG](results/2026-11-11t03-00-52-961z-kokoro-82m-cpu-cached-9b2283f1/chart.svg) |
| 46 · 2026-11-11 | mms-english/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t03-44-05-639z-mms-english-cpu-cached-446def8a/summary.md) | [SVG](results/2026-11-11t03-44-05-639z-mms-english-cpu-cached-446def8a/chart.svg) |
| 47 · 2026-11-11 | kitten-nano-0.8/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t04-10-31-407z-kitten-nano-0.8-webgpu-cached-25f950b4/summary.md) | [SVG](results/2026-11-11t04-10-31-407z-kitten-nano-0.8-webgpu-cached-25f950b4/chart.svg) |
| 48 · 2026-11-11 | inflect-micro-v2/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t04-11-48-039z-inflect-micro-v2-cpu-cached-d7106d59/summary.md) | [SVG](results/2026-11-11t04-11-48-039z-inflect-micro-v2-cpu-cached-d7106d59/chart.svg) |
| 49 · 2026-11-11 | mms-english/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t04-27-23-653z-mms-english-webgpu-cached-6aa1e983/summary.md) | [SVG](results/2026-11-11t04-27-23-653z-mms-english-webgpu-cached-6aa1e983/chart.svg) |
| 50 · 2026-11-11 | sano-amy/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t04-28-31-035z-sano-amy-cpu-cached-c0371d1a/summary.md) | [SVG](results/2026-11-11t04-28-31-035z-sano-amy-cpu-cached-c0371d1a/chart.svg) |
| 51 · 2026-11-11 | sano-amy/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | unsupported | [Report](results/2026-11-11t04-41-18-742z-sano-amy-webgpu-cached-78dfb9fa/summary.md) | [SVG](results/2026-11-11t04-41-18-742z-sano-amy-webgpu-cached-78dfb9fa/chart.svg) |
| 52 · 2026-11-11 | kitten-nano-0.8/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t04-41-26-026z-kitten-nano-0.8-cpu-cached-5dc541fc/summary.md) | [SVG](results/2026-11-11t04-41-26-026z-kitten-nano-0.8-cpu-cached-5dc541fc/chart.svg) |
| 53 · 2026-11-11 | lfm3-audio-2b-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073/summary.md) | [SVG](results/2026-11-11t07-33-16-967z-lfm3-audio-2b-gguf-webgpu-warm-b42e4073/chart.svg) |
| 54 · 2026-11-11 | lfm3-omni-2b-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-11t08-11-31-864z-lfm3-omni-2b-gguf-webgpu-warm-0e07e4f7/summary.md) | [SVG](results/2026-11-11t08-11-31-864z-lfm3-omni-2b-gguf-webgpu-warm-0e07e4f7/chart.svg) |
| 55 · 2026-11-11 | lfm3-audio-2b-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t08-50-49-901z-lfm3-audio-2b-gguf-webgpu-cached-ffbdd243/summary.md) | [SVG](results/2026-11-11t08-50-49-901z-lfm3-audio-2b-gguf-webgpu-cached-ffbdd243/chart.svg) |
| 56 · 2026-11-11 | lfm3-omni-2b-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t08-57-29-900z-lfm3-omni-2b-gguf-webgpu-cached-f692b3e2/summary.md) | [SVG](results/2026-11-11t08-57-29-900z-lfm3-omni-2b-gguf-webgpu-cached-f692b3e2/chart.svg) |
| 57 · 2026-11-11 | lfm3-audio-2b-fusor-q7-cpu/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-11t09-27-11-391z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-174f10d4/summary.md) | [SVG](results/2026-11-11t09-27-11-391z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-174f10d4/chart.svg) |
| 58 · 2026-11-11 | lfm3-omni-2b-fusor-q7-cpu/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-11-11t10-20-13-321z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-72b62949/summary.md) | [SVG](results/2026-11-11t10-20-13-321z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-72b62949/chart.svg) |
| 59 · 2026-11-11 | lfm3-audio-2b-fusor-q7-cpu/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t10-36-42-360z-lfm3-audio-2b-fusor-q7-cpu-cpu-cached-a50978d5/summary.md) | [SVG](results/2026-11-11t10-36-42-360z-lfm3-audio-2b-fusor-q7-cpu-cpu-cached-a50978d5/chart.svg) |
| 60 · 2026-11-11 | lfm3-audio-2b-fusor-q7-cpu/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t10-46-24-864z-lfm3-audio-2b-fusor-q7-cpu-cpu-cached-b8404098/summary.md) | [SVG](results/2026-11-11t10-46-24-864z-lfm3-audio-2b-fusor-q7-cpu-cpu-cached-b8404098/chart.svg) |
| 61 · 2026-11-11 | lfm3-omni-2b-fusor-q7-cpu/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-11t11-02-51-665z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4378e428/summary.md) | [SVG](results/2026-11-11t11-02-51-665z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4378e428/chart.svg) |
| 62 · 2026-11-11 | lfm3-omni-2b-fusor-q7-cpu/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-11t11-57-01-791z-lfm3-omni-2b-fusor-q7-cpu-cpu-cached-42d33e30/summary.md) | [SVG](results/2026-11-11t11-57-01-791z-lfm3-omni-2b-fusor-q7-cpu-cpu-cached-42d33e30/chart.svg) |
| 63 · 2026-11-12 | mach-boom/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-11t23-29-37-690z-mach-boom-cpu-warm-3e5836ed/summary.md) | [SVG](results/2026-11-11t23-29-37-690z-mach-boom-cpu-warm-3e5836ed/chart.svg) |
| 64 · 2026-11-12 | pocket-tts-100m-english-int8/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-12t01-52-33-830z-pocket-tts-100m-english-int8-webgpu-warm-69de3d93/summary.md) | [SVG](results/2026-11-12t01-52-33-830z-pocket-tts-100m-english-int8-webgpu-warm-69de3d93/chart.svg) |
| 65 · 2026-11-12 | pocket-tts-100m-english-int8/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-12t05-28-59-020z-pocket-tts-100m-english-int8-cpu-warm-72714412/summary.md) | [SVG](results/2026-11-12t05-28-59-020z-pocket-tts-100m-english-int8-cpu-warm-72714412/chart.svg) |
| 66 · 2026-11-12 | mach-boom/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | unsupported | [Report](results/2026-11-12t06-54-44-012z-mach-boom-webgpu-warm-50fcc07b/summary.md) | [SVG](results/2026-11-12t06-54-44-012z-mach-boom-webgpu-warm-50fcc07b/chart.svg) |
| 67 · 2026-11-12 | mach-boom/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-12t06-54-45-636z-mach-boom-cpu-cached-3e01ad4c/summary.md) | [SVG](results/2026-11-12t06-54-45-636z-mach-boom-cpu-cached-3e01ad4c/chart.svg) |
| 68 · 2026-11-12 | pocket-tts-100m-english-int8/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-12t07-18-18-704z-pocket-tts-100m-english-int8-webgpu-cached-1bbe1503/summary.md) | [SVG](results/2026-11-12t07-18-18-704z-pocket-tts-100m-english-int8-webgpu-cached-1bbe1503/chart.svg) |
| 69 · 2026-11-12 | pocket-tts-100m-english-int8/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-12t07-54-10-491z-pocket-tts-100m-english-int8-cpu-cached-b6c2a919/summary.md) | [SVG](results/2026-11-12t07-54-10-491z-pocket-tts-100m-english-int8-cpu-cached-b6c2a919/chart.svg) |
| 70 · 2026-11-12 | mach-boom/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | unsupported | [Report](results/2026-11-12t08-08-33-241z-mach-boom-webgpu-cached-0aeac0ab/summary.md) | [SVG](results/2026-11-12t08-08-33-241z-mach-boom-webgpu-cached-0aeac0ab/chart.svg) |
| 71 · 2026-11-14 | fun-cosyvoice3-0.5b-2512/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-14t15-12-11-363z-fun-cosyvoice3-0.5b-2512-webgpu-cached-168c91d4/summary.md) | [SVG](results/2026-11-14t15-12-11-363z-fun-cosyvoice3-0.5b-2512-webgpu-cached-168c91d4/chart.svg) |
| 72 · 2026-11-14 | ming-3.0-tts-0.5b-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-14t15-39-16-252z-ming-3.0-tts-0.5b-gguf-webgpu-cached-680f3a63/summary.md) | [SVG](results/2026-11-14t15-39-16-252z-ming-3.0-tts-0.5b-gguf-webgpu-cached-680f3a63/chart.svg) |
| 73 · 2026-11-14 | audio8-realistic-0.6b-int4/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-14t17-07-22-490z-audio8-realistic-0.6b-int4-webgpu-cached-5ffbf694/summary.md) | [SVG](results/2026-11-14t17-07-22-490z-audio8-realistic-0.6b-int4-webgpu-cached-5ffbf694/chart.svg) |
| 74 · 2026-11-14 | ming-3.0-tts-0.5b-fusor-mix-cpu/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-14t19-30-24-576z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-cached-40143301/summary.md) | [SVG](results/2026-11-14t19-30-24-576z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-cached-40143301/chart.svg) |
| 75 · 2026-11-14 | fun-cosyvoice3-0.5b-2512/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-14t19-46-27-024z-fun-cosyvoice3-0.5b-2512-cpu-cached-7c12aec4/summary.md) | [SVG](results/2026-11-14t19-46-27-024z-fun-cosyvoice3-0.5b-2512-cpu-cached-7c12aec4/chart.svg) |
| 76 · 2026-11-15 | ming-3.0-tts-0.5b-gguf/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | error | [Report](results/2026-11-14t23-56-30-288z-ming-3.0-tts-0.5b-gguf-cpu-cached-a590a0df/summary.md) | [SVG](results/2026-11-14t23-56-30-288z-ming-3.0-tts-0.5b-gguf-cpu-cached-a590a0df/chart.svg) |
| 77 · 2026-11-15 | audio8-realistic-0.6b-int4/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-15t00-00-04-032z-audio8-realistic-0.6b-int4-cpu-cached-b259df93/summary.md) | [SVG](results/2026-11-15t00-00-04-032z-audio8-realistic-0.6b-int4-cpu-cached-b259df93/chart.svg) |
| 78 · 2026-11-15 | audio8-realistic-0.6b-int4/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-11-15t06-00-59-478z-audio8-realistic-0.6b-int4-webgpu-warm-8a08bc92/summary.md) | [SVG](results/2026-11-15t06-00-59-478z-audio8-realistic-0.6b-int4-webgpu-warm-8a08bc92/chart.svg) |
| 79 · 2026-11-15 | fun-cosyvoice3-0.5b-2512/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-15t10-50-20-682z-fun-cosyvoice3-0.5b-2512-webgpu-warm-fb791de6/summary.md) | [SVG](results/2026-11-15t10-50-20-682z-fun-cosyvoice3-0.5b-2512-webgpu-warm-fb791de6/chart.svg) |
| 80 · 2026-11-15 | ming-3.0-tts-0.5b-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-15t13-38-24-837z-ming-3.0-tts-0.5b-gguf-webgpu-warm-7e5f10e1/summary.md) | [SVG](results/2026-11-15t13-38-24-837z-ming-3.0-tts-0.5b-gguf-webgpu-warm-7e5f10e1/chart.svg) |
| 81 · 2026-11-15 | tiny-voca/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-15t22-52-41-928z-tiny-voca-cpu-cached-1379ab10/summary.md) | [SVG](results/2026-11-15t22-52-41-928z-tiny-voca-cpu-cached-1379ab10/chart.svg) |
| 82 · 2026-11-15 | tiny-voca/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-15t22-55-04-428z-tiny-voca-webgpu-cached-4a50b4ec/summary.md) | [SVG](results/2026-11-15t22-55-04-428z-tiny-voca-webgpu-cached-4a50b4ec/chart.svg) |
| 83 · 2026-11-16 | fun-cosyvoice3-0.5b-2512/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-11-15t22-58-44-576z-fun-cosyvoice3-0.5b-2512-cpu-warm-de0f943e/summary.md) | [SVG](results/2026-11-15t22-58-44-576z-fun-cosyvoice3-0.5b-2512-cpu-warm-de0f943e/chart.svg) |
| 84 · 2026-11-16 | ming-3.0-tts-0.5b-gguf/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-16t12-55-40-269z-ming-3.0-tts-0.5b-gguf-cpu-cached-f62b1742/summary.md) | [SVG](results/2026-11-16t12-55-40-269z-ming-3.0-tts-0.5b-gguf-cpu-cached-f62b1742/chart.svg) |
| 85 · 2026-11-16 | audio8-realistic-0.6b-int4/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-16t15-01-49-165z-audio8-realistic-0.6b-int4-webgpu-cached-d5ca5718/summary.md) | [SVG](results/2026-11-16t15-01-49-165z-audio8-realistic-0.6b-int4-webgpu-cached-d5ca5718/chart.svg) |
| 86 · 2026-11-16 | tiny-voca/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-16t17-55-16-727z-tiny-voca-cpu-warm-be739c20/summary.md) | [SVG](results/2026-11-16t17-55-16-727z-tiny-voca-cpu-warm-be739c20/chart.svg) |
| 87 · 2026-11-16 | ming-3.0-tts-0.5b-fusor-mix-cpu/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-16t18-03-47-233z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-5b9985a7/summary.md) | [SVG](results/2026-11-16t18-03-47-233z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-5b9985a7/chart.svg) |
| 88 · 2026-11-16 | ming-3.0-tts-0.5b-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-16t19-35-49-962z-ming-3.0-tts-0.5b-gguf-webgpu-cached-069b2bf8/summary.md) | [SVG](results/2026-11-16t19-35-49-962z-ming-3.0-tts-0.5b-gguf-webgpu-cached-069b2bf8/chart.svg) |
| 89 · 2026-11-17 | audio8-realistic-0.6b-int4/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-16t21-11-13-259z-audio8-realistic-0.6b-int4-webgpu-warm-ad53a67c/summary.md) | [SVG](results/2026-11-16t21-11-13-259z-audio8-realistic-0.6b-int4-webgpu-warm-ad53a67c/chart.svg) |
| 90 · 2026-11-17 | tiny-voca/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-17t13-36-15-139z-tiny-voca-webgpu-warm-4f28ad8d/summary.md) | [SVG](results/2026-11-17t13-36-15-139z-tiny-voca-webgpu-warm-4f28ad8d/chart.svg) |
| 91 · 2026-11-17 | ming-3.0-tts-0.5b-gguf/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-17t13-41-42-641z-ming-3.0-tts-0.5b-gguf-cpu-warm-7d9eb112/summary.md) | [SVG](results/2026-11-17t13-41-42-641z-ming-3.0-tts-0.5b-gguf-cpu-warm-7d9eb112/chart.svg) |
| 92 · 2026-11-17 | ming-3.0-tts-0.5b-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-17t18-11-26-404z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d6f2bd29/summary.md) | [SVG](results/2026-11-17t18-11-26-404z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d6f2bd29/chart.svg) |
| 93 · 2026-11-18 | audio8-realistic-0.6b-int4/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-17t21-08-29-351z-audio8-realistic-0.6b-int4-cpu-cached-026c8c6a/summary.md) | [SVG](results/2026-11-17t21-08-29-351z-audio8-realistic-0.6b-int4-cpu-cached-026c8c6a/chart.svg) |
| 94 · 2026-11-18 | silencio-2/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t03-09-55-956z-silencio-2-cpu-warm-df3b96bf/summary.md) | [SVG](results/2026-11-18t03-09-55-956z-silencio-2-cpu-warm-df3b96bf/chart.svg) |
| 95 · 2026-11-18 | silencio-2/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t04-11-04-421z-silencio-2-webgpu-warm-a22e3d55/summary.md) | [SVG](results/2026-11-18t04-11-04-421z-silencio-2-webgpu-warm-a22e3d55/chart.svg) |
| 96 · 2026-11-18 | supratts-1.0-preview/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t07-30-36-660z-supratts-1.0-preview-cpu-warm-3c3a78a9/summary.md) | [SVG](results/2026-11-18t07-30-36-660z-supratts-1.0-preview-cpu-warm-3c3a78a9/chart.svg) |
| 97 · 2026-11-18 | supratts-1.0-preview/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t07-32-59-909z-supratts-1.0-preview-cpu-cached-976d892f/summary.md) | [SVG](results/2026-11-18t07-32-59-909z-supratts-1.0-preview-cpu-cached-976d892f/chart.svg) |
| 98 · 2026-11-18 | supratts-1.0-preview/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-11-18t07-33-33-066z-supratts-1.0-preview-webgpu-warm-dbe1775e/summary.md) | [SVG](results/2026-11-18t07-33-33-066z-supratts-1.0-preview-webgpu-warm-dbe1775e/chart.svg) |
| 99 · 2026-11-18 | linnet-en-35m/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-11-18t07-33-48-667z-linnet-en-35m-cpu-warm-1fa1636c/summary.md) | [SVG](results/2026-11-18t07-33-48-667z-linnet-en-35m-cpu-warm-1fa1636c/chart.svg) |
| 100 · 2026-11-18 | klein-tts-x1.5-pro/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t07-33-51-166z-klein-tts-x1.5-pro-cpu-warm-95c8a5c3/summary.md) | [SVG](results/2026-11-18t07-33-51-166z-klein-tts-x1.5-pro-cpu-warm-95c8a5c3/chart.svg) |
| 101 · 2026-11-18 | silencio-2/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t08-02-54-453z-silencio-2-cpu-cached-ef3f099f/summary.md) | [SVG](results/2026-11-18t08-02-54-453z-silencio-2-cpu-cached-ef3f099f/chart.svg) |
| 102 · 2026-11-18 | linnet-en-35m/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-11-18t08-13-25-604z-linnet-en-35m-cpu-warm-3b452224/summary.md) | [SVG](results/2026-11-18t08-13-25-604z-linnet-en-35m-cpu-warm-3b452224/chart.svg) |
| 103 · 2026-11-18 | supratts-1.0-preview/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t08-13-28-317z-supratts-1.0-preview-cpu-warm-9a02ca76/summary.md) | [SVG](results/2026-11-18t08-13-28-317z-supratts-1.0-preview-cpu-warm-9a02ca76/chart.svg) |
| 104 · 2026-11-18 | klein-tts-x1.5-pro/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-11-18t08-16-32-717z-klein-tts-x1.5-pro-webgpu-warm-94682c35/summary.md) | [SVG](results/2026-11-18t08-16-32-717z-klein-tts-x1.5-pro-webgpu-warm-94682c35/chart.svg) |
| 105 · 2026-11-18 | supratts-1.0-preview/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t08-16-35-187z-supratts-1.0-preview-cpu-cached-43089de0/summary.md) | [SVG](results/2026-11-18t08-16-35-187z-supratts-1.0-preview-cpu-cached-43089de0/chart.svg) |
| 106 · 2026-11-18 | sopro-v2-turbo/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t08-17-08-445z-sopro-v2-turbo-cpu-cached-519c04ea/summary.md) | [SVG](results/2026-11-18t08-17-08-445z-sopro-v2-turbo-cpu-cached-519c04ea/chart.svg) |
| 107 · 2026-11-18 | supratts-1.0-preview/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t08-27-58-590z-supratts-1.0-preview-webgpu-warm-c60a14d6/summary.md) | [SVG](results/2026-11-18t08-27-58-590z-supratts-1.0-preview-webgpu-warm-c60a14d6/chart.svg) |
| 108 · 2026-11-18 | sopro-v2-turbo/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t08-29-56-036z-sopro-v2-turbo-webgpu-cached-548c984a/summary.md) | [SVG](results/2026-11-18t08-29-56-036z-sopro-v2-turbo-webgpu-cached-548c984a/chart.svg) |
| 109 · 2026-11-18 | supratts-1.0-preview/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t08-38-52-443z-supratts-1.0-preview-webgpu-cached-58e39c47/summary.md) | [SVG](results/2026-11-18t08-38-52-443z-supratts-1.0-preview-webgpu-cached-58e39c47/chart.svg) |
| 110 · 2026-11-18 | sopro-v2-turbo/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t08-39-21-266z-sopro-v2-turbo-cpu-cached-371daf7e/summary.md) | [SVG](results/2026-11-18t08-39-21-266z-sopro-v2-turbo-cpu-cached-371daf7e/chart.svg) |
| 111 · 2026-11-18 | silencio-2/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t08-49-53-356z-silencio-2-webgpu-cached-d95444ac/summary.md) | [SVG](results/2026-11-18t08-49-53-356z-silencio-2-webgpu-cached-d95444ac/chart.svg) |
| 112 · 2026-11-18 | sopro-v2-turbo/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t09-23-18-739z-sopro-v2-turbo-cpu-warm-db42548c/summary.md) | [SVG](results/2026-11-18t09-23-18-739z-sopro-v2-turbo-cpu-warm-db42548c/chart.svg) |
| 113 · 2026-11-18 | klein-tts-x1.5-pro/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t10-25-17-102z-klein-tts-x1.5-pro-webgpu-warm-47eae0fb/summary.md) | [SVG](results/2026-11-18t10-25-17-102z-klein-tts-x1.5-pro-webgpu-warm-47eae0fb/chart.svg) |
| 114 · 2026-11-18 | sopro-v2-turbo/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t10-34-26-402z-sopro-v2-turbo-webgpu-warm-d6dbad7d/summary.md) | [SVG](results/2026-11-18t10-34-26-402z-sopro-v2-turbo-webgpu-warm-d6dbad7d/chart.svg) |
| 115 · 2026-11-18 | klein-tts-x1.5-pro/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t11-25-32-056z-klein-tts-x1.5-pro-cpu-warm-9ca9d2ee/summary.md) | [SVG](results/2026-11-18t11-25-32-056z-klein-tts-x1.5-pro-cpu-warm-9ca9d2ee/chart.svg) |
| 116 · 2026-11-18 | klein-tts-x1.5-pro/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t11-54-42-795z-klein-tts-x1.5-pro-cpu-cached-289eb3eb/summary.md) | [SVG](results/2026-11-18t11-54-42-795z-klein-tts-x1.5-pro-cpu-cached-289eb3eb/chart.svg) |
| 117 · 2026-11-18 | linnet-en-35m/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t12-05-28-956z-linnet-en-35m-cpu-warm-f59450f4/summary.md) | [SVG](results/2026-11-18t12-05-28-956z-linnet-en-35m-cpu-warm-f59450f4/chart.svg) |
| 118 · 2026-11-18 | klein-tts-x1.5-pro/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t12-26-55-316z-klein-tts-x1.5-pro-webgpu-cached-d9dafc80/summary.md) | [SVG](results/2026-11-18t12-26-55-316z-klein-tts-x1.5-pro-webgpu-cached-d9dafc80/chart.svg) |
| 119 · 2026-11-18 | linnet-en-35m/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-18t12-28-45-296z-linnet-en-35m-webgpu-warm-6ac9ec30/summary.md) | [SVG](results/2026-11-18t12-28-45-296z-linnet-en-35m-webgpu-warm-6ac9ec30/chart.svg) |
| 120 · 2026-11-18 | linnet-en-35m/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t13-57-01-943z-linnet-en-35m-cpu-cached-ba06fb4d/summary.md) | [SVG](results/2026-11-18t13-57-01-943z-linnet-en-35m-cpu-cached-ba06fb4d/chart.svg) |
| 121 · 2026-11-18 | linnet-en-35m/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-18t14-04-23-116z-linnet-en-35m-webgpu-cached-d77f90c2/summary.md) | [SVG](results/2026-11-18t14-04-23-116z-linnet-en-35m-webgpu-cached-d77f90c2/chart.svg) |
| 122 · 2026-11-18 | audio8-realistic-0.6b-int4/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-11-18t14-22-42-390z-audio8-realistic-0.6b-int4-cpu-warm-f13e8d18/summary.md) | [SVG](results/2026-11-18t14-22-42-390z-audio8-realistic-0.6b-int4-cpu-warm-f13e8d18/chart.svg) |
| 123 · 2026-11-19 | audio8-realistic-0.6b-int4/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-11-18t14-52-21-179z-audio8-realistic-0.6b-int4-cpu-warm-ed2138bb/summary.md) | [SVG](results/2026-11-18t14-52-21-179z-audio8-realistic-0.6b-int4-cpu-warm-ed2138bb/chart.svg) |
| 124 · 2026-11-19 | sano-heart-nano-gguf-f32/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t04-36-30-063z-sano-heart-nano-gguf-f32-cpu-warm-c56188aa/summary.md) | [SVG](results/2026-11-19t04-36-30-063z-sano-heart-nano-gguf-f32-cpu-warm-c56188aa/chart.svg) |
| 125 · 2026-11-19 | sano-heart-nano-gguf-f32/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t04-37-47-792z-sano-heart-nano-gguf-f32-webgpu-warm-29da3d57/summary.md) | [SVG](results/2026-11-19t04-37-47-792z-sano-heart-nano-gguf-f32-webgpu-warm-29da3d57/chart.svg) |
| 126 · 2026-11-19 | zonos3-mini/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t05-59-40-287z-zonos3-mini-webgpu-warm-091d4772/summary.md) | [SVG](results/2026-11-19t05-59-40-287z-zonos3-mini-webgpu-warm-091d4772/chart.svg) |
| 127 · 2026-11-19 | sano-heart-gguf/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t07-11-20-724z-sano-heart-gguf-cpu-warm-34c4fdc0/summary.md) | [SVG](results/2026-11-19t07-11-20-724z-sano-heart-gguf-cpu-warm-34c4fdc0/chart.svg) |
| 128 · 2026-11-19 | inflect-atom-v3/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-19t07-16-09-709z-inflect-atom-v3-cpu-cached-41e2ea1c/summary.md) | [SVG](results/2026-11-19t07-16-09-709z-inflect-atom-v3-cpu-cached-41e2ea1c/chart.svg) |
| 129 · 2026-11-19 | sano-heart-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t07-18-37-488z-sano-heart-gguf-webgpu-warm-52fc27d6/summary.md) | [SVG](results/2026-11-19t07-18-37-488z-sano-heart-gguf-webgpu-warm-52fc27d6/chart.svg) |
| 130 · 2026-11-19 | inflect-atom-v3/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-19t07-19-24-698z-inflect-atom-v3-webgpu-cached-6cca4c3a/summary.md) | [SVG](results/2026-11-19t07-19-24-698z-inflect-atom-v3-webgpu-cached-6cca4c3a/chart.svg) |
| 131 · 2026-11-19 | sano-amy-gguf/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t07-24-52-683z-sano-amy-gguf-cpu-warm-aa4c26dc/summary.md) | [SVG](results/2026-11-19t07-24-52-683z-sano-amy-gguf-cpu-warm-aa4c26dc/chart.svg) |
| 132 · 2026-11-19 | inflect-atom-v3/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t09-17-11-130z-inflect-atom-v3-cpu-warm-9a4a58db/summary.md) | [SVG](results/2026-11-19t09-17-11-130z-inflect-atom-v3-cpu-warm-9a4a58db/chart.svg) |
| 133 · 2026-11-19 | zonos3-mini/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-19t09-31-21-509z-zonos3-mini-webgpu-cached-b311ae76/summary.md) | [SVG](results/2026-11-19t09-31-21-509z-zonos3-mini-webgpu-cached-b311ae76/chart.svg) |
| 134 · 2026-11-19 | sano-robot-mcu/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-19t09-36-45-778z-sano-robot-mcu-cpu-cached-0c917edc/summary.md) | [SVG](results/2026-11-19t09-36-45-778z-sano-robot-mcu-cpu-cached-0c917edc/chart.svg) |
| 135 · 2026-11-19 | sano-amy-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t09-37-32-733z-sano-amy-gguf-webgpu-warm-fde5a665/summary.md) | [SVG](results/2026-11-19t09-37-32-733z-sano-amy-gguf-webgpu-warm-fde5a665/chart.svg) |
| 136 · 2026-11-19 | inflect-atom-v3/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t09-55-07-605z-inflect-atom-v3-webgpu-warm-f29e7b60/summary.md) | [SVG](results/2026-11-19t09-55-07-605z-inflect-atom-v3-webgpu-warm-f29e7b60/chart.svg) |
| 137 · 2026-11-19 | sano-trellis/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-19t11-12-09-964z-sano-trellis-cpu-cached-7b7a68cf/summary.md) | [SVG](results/2026-11-19t11-12-09-964z-sano-trellis-cpu-cached-7b7a68cf/chart.svg) |
| 138 · 2026-11-19 | inflect-micro-v3/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-19t11-14-33-448z-inflect-micro-v3-cpu-cached-2c490708/summary.md) | [SVG](results/2026-11-19t11-14-33-448z-inflect-micro-v3-cpu-cached-2c490708/chart.svg) |
| 139 · 2026-11-19 | sano-amy-small-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t11-19-23-941z-sano-amy-small-gguf-webgpu-warm-8ed449ce/summary.md) | [SVG](results/2026-11-19t11-19-23-941z-sano-amy-small-gguf-webgpu-warm-8ed449ce/chart.svg) |
| 140 · 2026-11-19 | sano-robot-mcu/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | unsupported | [Report](results/2026-11-19t13-50-07-505z-sano-robot-mcu-webgpu-warm-a9d88eaf/summary.md) | [SVG](results/2026-11-19t13-50-07-505z-sano-robot-mcu-webgpu-warm-a9d88eaf/chart.svg) |
| 141 · 2026-11-19 | inflect-micro-v3/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-19t13-58-17-329z-inflect-micro-v3-webgpu-cached-90200a0e/summary.md) | [SVG](results/2026-11-19t13-58-17-329z-inflect-micro-v3-webgpu-cached-90200a0e/chart.svg) |
| 142 · 2026-11-19 | sano-amy-1p8m-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t14-02-37-802z-sano-amy-1p8m-gguf-webgpu-warm-5aeea5f0/summary.md) | [SVG](results/2026-11-19t14-02-37-802z-sano-amy-1p8m-gguf-webgpu-warm-5aeea5f0/chart.svg) |
| 143 · 2026-11-19 | sano-robot-mcu/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t14-27-42-754z-sano-robot-mcu-cpu-warm-e90bd1a8/summary.md) | [SVG](results/2026-11-19t14-27-42-754z-sano-robot-mcu-cpu-warm-e90bd1a8/chart.svg) |
| 144 · 2026-11-19 | sano-trellis/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t14-30-39-998z-sano-trellis-cpu-warm-e51e98cc/summary.md) | [SVG](results/2026-11-19t14-30-39-998z-sano-trellis-cpu-warm-e51e98cc/chart.svg) |
| 145 · 2026-11-19 | inflect-mini-v3-browser-port/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-19t14-44-23-057z-inflect-mini-v3-browser-port-cpu-cached-fcce4af1/summary.md) | [SVG](results/2026-11-19t14-44-23-057z-inflect-mini-v3-browser-port-cpu-cached-fcce4af1/chart.svg) |
| 146 · 2026-11-19 | inflect-micro-v3/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t15-32-05-910z-inflect-micro-v3-cpu-warm-eeb09326/summary.md) | [SVG](results/2026-11-19t15-32-05-910z-inflect-micro-v3-cpu-warm-eeb09326/chart.svg) |
| 147 · 2026-11-19 | sano-hfc-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t15-58-25-950z-sano-hfc-gguf-webgpu-warm-b6511d1f/summary.md) | [SVG](results/2026-11-19t15-58-25-950z-sano-hfc-gguf-webgpu-warm-b6511d1f/chart.svg) |
| 148 · 2026-11-19 | sano-trellis/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | unsupported | [Report](results/2026-11-19t16-13-20-544z-sano-trellis-webgpu-warm-0d8cc66d/summary.md) | [SVG](results/2026-11-19t16-13-20-544z-sano-trellis-webgpu-warm-0d8cc66d/chart.svg) |
| 149 · 2026-11-19 | inflect-mini-v3-browser-port/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t16-23-50-621z-inflect-mini-v3-browser-port-cpu-warm-2bdd861d/summary.md) | [SVG](results/2026-11-19t16-23-50-621z-inflect-mini-v3-browser-port-cpu-warm-2bdd861d/chart.svg) |
| 150 · 2026-11-19 | inflect-mini-v3-browser-port/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-19t20-24-45-805z-inflect-mini-v3-browser-port-webgpu-cached-1daec6ab/summary.md) | [SVG](results/2026-11-19t20-24-45-805z-inflect-mini-v3-browser-port-webgpu-cached-1daec6ab/chart.svg) |
| 151 · 2026-11-19 | inflect-micro-v3/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t21-04-48-801z-inflect-micro-v3-webgpu-warm-28aa8bb1/summary.md) | [SVG](results/2026-11-19t21-04-48-801z-inflect-micro-v3-webgpu-warm-28aa8bb1/chart.svg) |
| 152 · 2026-11-19 | sano-kristin-gguf/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t21-27-07-061z-sano-kristin-gguf-webgpu-warm-a89b3f8b/summary.md) | [SVG](results/2026-11-19t21-27-07-061z-sano-kristin-gguf-webgpu-warm-a89b3f8b/chart.svg) |
| 153 · 2026-11-19 | sano-amy-small-gguf/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t21-45-39-297z-sano-amy-small-gguf-cpu-warm-e28a866a/summary.md) | [SVG](results/2026-11-19t21-45-39-297z-sano-amy-small-gguf-cpu-warm-e28a866a/chart.svg) |
| 154 · 2026-11-20 | sano-amy-1p8m-gguf/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-19t23-21-13-639z-sano-amy-1p8m-gguf-cpu-warm-a61a04eb/summary.md) | [SVG](results/2026-11-19t23-21-13-639z-sano-amy-1p8m-gguf-cpu-warm-a61a04eb/chart.svg) |
| 155 · 2026-11-20 | inflect-mini-v3-browser-port/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-20t01-14-02-658z-inflect-mini-v3-browser-port-webgpu-warm-aa3f07b4/summary.md) | [SVG](results/2026-11-20t01-14-02-658z-inflect-mini-v3-browser-port-webgpu-warm-aa3f07b4/chart.svg) |
| 156 · 2026-11-20 | sano-hfc-gguf/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-20t05-11-12-260z-sano-hfc-gguf-cpu-warm-8c06ca10/summary.md) | [SVG](results/2026-11-20t05-11-12-260z-sano-hfc-gguf-cpu-warm-8c06ca10/chart.svg) |
| 157 · 2026-11-20 | sano-kristin-gguf/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-20t09-14-31-938z-sano-kristin-gguf-cpu-warm-59801e20/summary.md) | [SVG](results/2026-11-20t09-14-31-938z-sano-kristin-gguf-cpu-warm-59801e20/chart.svg) |
| 158 · 2026-11-20 | sano-heart-gguf/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t11-13-31-659z-sano-heart-gguf-cpu-cached-4b20114d/summary.md) | [SVG](results/2026-11-20t11-13-31-659z-sano-heart-gguf-cpu-cached-4b20114d/chart.svg) |
| 159 · 2026-11-20 | sano-heart-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t11-15-05-502z-sano-heart-gguf-webgpu-cached-4f56c5e6/summary.md) | [SVG](results/2026-11-20t11-15-05-502z-sano-heart-gguf-webgpu-cached-4f56c5e6/chart.svg) |
| 160 · 2026-11-20 | sano-amy-gguf/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t11-28-38-392z-sano-amy-gguf-cpu-cached-93814559/summary.md) | [SVG](results/2026-11-20t11-28-38-392z-sano-amy-gguf-cpu-cached-93814559/chart.svg) |
| 161 · 2026-11-20 | sano-amy-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t11-48-26-627z-sano-amy-gguf-webgpu-cached-2bfae2ec/summary.md) | [SVG](results/2026-11-20t11-48-26-627z-sano-amy-gguf-webgpu-cached-2bfae2ec/chart.svg) |
| 162 · 2026-11-20 | sano-amy-small-gguf/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t11-56-16-736z-sano-amy-small-gguf-cpu-cached-8ed20ff7/summary.md) | [SVG](results/2026-11-20t11-56-16-736z-sano-amy-small-gguf-cpu-cached-8ed20ff7/chart.svg) |
| 163 · 2026-11-20 | sano-amy-small-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t12-11-40-215z-sano-amy-small-gguf-webgpu-cached-6366cda4/summary.md) | [SVG](results/2026-11-20t12-11-40-215z-sano-amy-small-gguf-webgpu-cached-6366cda4/chart.svg) |
| 164 · 2026-11-20 | sano-amy-1p8m-gguf/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t12-24-52-820z-sano-amy-1p8m-gguf-cpu-cached-6661f50b/summary.md) | [SVG](results/2026-11-20t12-24-52-820z-sano-amy-1p8m-gguf-cpu-cached-6661f50b/chart.svg) |
| 165 · 2026-11-20 | sano-amy-1p8m-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t13-45-35-048z-sano-amy-1p8m-gguf-webgpu-cached-41ff0a84/summary.md) | [SVG](results/2026-11-20t13-45-35-048z-sano-amy-1p8m-gguf-webgpu-cached-41ff0a84/chart.svg) |
| 166 · 2026-11-20 | sano-hfc-gguf/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t13-48-44-853z-sano-hfc-gguf-cpu-cached-42b2bb60/summary.md) | [SVG](results/2026-11-20t13-48-44-853z-sano-hfc-gguf-cpu-cached-42b2bb60/chart.svg) |
| 167 · 2026-11-20 | sano-hfc-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t14-04-43-133z-sano-hfc-gguf-webgpu-cached-54adeaeb/summary.md) | [SVG](results/2026-11-20t14-04-43-133z-sano-hfc-gguf-webgpu-cached-54adeaeb/chart.svg) |
| 168 · 2026-11-20 | sano-kristin-gguf/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t14-07-22-110z-sano-kristin-gguf-cpu-cached-2680b64b/summary.md) | [SVG](results/2026-11-20t14-07-22-110z-sano-kristin-gguf-cpu-cached-2680b64b/chart.svg) |
| 169 · 2026-11-20 | sano-kristin-gguf/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t14-25-16-804z-sano-kristin-gguf-webgpu-cached-9bc5cbe1/summary.md) | [SVG](results/2026-11-20t14-25-16-804z-sano-kristin-gguf-webgpu-cached-9bc5cbe1/chart.svg) |
| 170 · 2026-11-20 | sano-heart-nano-gguf-f32/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t14-28-12-714z-sano-heart-nano-gguf-f32-cpu-cached-d4f0b122/summary.md) | [SVG](results/2026-11-20t14-28-12-714z-sano-heart-nano-gguf-f32-cpu-cached-d4f0b122/chart.svg) |
| 171 · 2026-11-20 | sano-heart-nano-gguf-f32/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t14-28-42-585z-sano-heart-nano-gguf-f32-webgpu-cached-2e67019f/summary.md) | [SVG](results/2026-11-20t14-28-42-585z-sano-heart-nano-gguf-f32-webgpu-cached-2e67019f/chart.svg) |
| 172 · 2026-11-20 | zonos3-mini/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t14-37-16-739z-zonos3-mini-cpu-cached-4bf21700/summary.md) | [SVG](results/2026-11-20t14-37-16-739z-zonos3-mini-cpu-cached-4bf21700/chart.svg) |
| 173 · 2026-11-20 | zonos3-mini/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-20t15-39-21-013z-zonos3-mini-cpu-warm-8680490f/summary.md) | [SVG](results/2026-11-20t15-39-21-013z-zonos3-mini-cpu-warm-8680490f/chart.svg) |
| 174 · 2026-11-20 | ua-serhiy-0p58m/cpu | uk / uk-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t23-20-52-422z-ua-serhiy-0p58m-cpu-cached-54c94956/summary.md) | [SVG](results/2026-11-20t23-20-52-422z-ua-serhiy-0p58m-cpu-cached-54c94956/chart.svg) |
| 175 · 2026-11-20 | ua-serhiy-0p58m/cpu | uk / uk-article-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-20t23-21-10-743z-ua-serhiy-0p58m-cpu-warm-c5806285/summary.md) | [SVG](results/2026-11-20t23-21-10-743z-ua-serhiy-0p58m-cpu-warm-c5806285/chart.svg) |
| 176 · 2026-11-20 | ua-serhiy-0p58m/webgpu | uk / uk-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-20t23-22-14-572z-ua-serhiy-0p58m-webgpu-cached-ac55e923/summary.md) | [SVG](results/2026-11-20t23-22-14-572z-ua-serhiy-0p58m-webgpu-cached-ac55e923/chart.svg) |
| 177 · 2026-11-20 | ua-serhiy-0p58m/webgpu | uk / uk-article-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-20t23-22-31-529z-ua-serhiy-0p58m-webgpu-warm-f8a4d093/summary.md) | [SVG](results/2026-11-20t23-22-31-529z-ua-serhiy-0p58m-webgpu-warm-f8a4d093/chart.svg) |
| 178 · 2026-11-21 | kale-tts-1-nano-int8/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-21t00-53-06-603z-kale-tts-1-nano-int8-cpu-warm-1537bbc8/summary.md) | [SVG](results/2026-11-21t00-53-06-603z-kale-tts-1-nano-int8-cpu-warm-1537bbc8/chart.svg) |
| 179 · 2026-11-21 | kale-tts-1-nano-fp32/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-11-21t00-58-31-330z-kale-tts-1-nano-fp32-webgpu-warm-fa99fd76/summary.md) | [SVG](results/2026-11-21t00-58-31-330z-kale-tts-1-nano-fp32-webgpu-warm-fa99fd76/chart.svg) |
| 180 · 2026-11-22 | apptor-tiny-tts/cpu | de / de-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t01-18-02-717z-apptor-tiny-tts-cpu-warm-1107507d/summary.md) | [SVG](results/2026-11-22t01-18-02-717z-apptor-tiny-tts-cpu-warm-1107507d/chart.svg) |
| 181 · 2026-11-22 | apptor-tiny-tts/webgpu | de / de-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t01-30-59-189z-apptor-tiny-tts-webgpu-warm-050c577c/summary.md) | [SVG](results/2026-11-22t01-30-59-189z-apptor-tiny-tts-webgpu-warm-050c577c/chart.svg) |
| 182 · 2026-11-22 | apptor-tiny-tts/cpu | de / de-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t01-40-25-874z-apptor-tiny-tts-cpu-cached-f7c1946a/summary.md) | [SVG](results/2026-11-22t01-40-25-874z-apptor-tiny-tts-cpu-cached-f7c1946a/chart.svg) |
| 183 · 2026-11-22 | apptor-tiny-tts/webgpu | de / de-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t01-43-52-365z-apptor-tiny-tts-webgpu-cached-04dcbe0e/summary.md) | [SVG](results/2026-11-22t01-43-52-365z-apptor-tiny-tts-webgpu-cached-04dcbe0e/chart.svg) |
| 184 · 2026-11-22 | apptor-tiny-tts-at/cpu | de-AT / de-at-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t05-39-38-969z-apptor-tiny-tts-at-cpu-warm-106ec536/summary.md) | [SVG](results/2026-11-22t05-39-38-969z-apptor-tiny-tts-at-cpu-warm-106ec536/chart.svg) |
| 185 · 2026-11-22 | apptor-tiny-tts-at/webgpu | de-AT / de-at-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t05-54-50-412z-apptor-tiny-tts-at-webgpu-warm-6c488d22/summary.md) | [SVG](results/2026-11-22t05-54-50-412z-apptor-tiny-tts-at-webgpu-warm-6c488d22/chart.svg) |
| 186 · 2026-11-22 | apptor-tiny-tts-at/cpu | de-AT / de-at-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t06-05-39-761z-apptor-tiny-tts-at-cpu-cached-903191c8/summary.md) | [SVG](results/2026-11-22t06-05-39-761z-apptor-tiny-tts-at-cpu-cached-903191c8/chart.svg) |
| 187 · 2026-11-22 | apptor-tiny-tts-at/webgpu | de-AT / de-at-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t06-09-40-697z-apptor-tiny-tts-at-webgpu-cached-d43f6809/summary.md) | [SVG](results/2026-11-22t06-09-40-697z-apptor-tiny-tts-at-webgpu-cached-d43f6809/chart.svg) |
| 188 · 2026-11-22 | tiny-voca-de-en/cpu | de / de-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t06-59-31-757z-tiny-voca-de-en-cpu-warm-9cd2b0be/summary.md) | [SVG](results/2026-11-22t06-59-31-757z-tiny-voca-de-en-cpu-warm-9cd2b0be/chart.svg) |
| 189 · 2026-11-22 | tiny-voca-de-en/webgpu | de / de-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t07-04-33-937z-tiny-voca-de-en-webgpu-warm-18d91567/summary.md) | [SVG](results/2026-11-22t07-04-33-937z-tiny-voca-de-en-webgpu-warm-18d91567/chart.svg) |
| 190 · 2026-11-22 | tiny-voca-de-en/cpu | de / de-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t07-06-16-939z-tiny-voca-de-en-cpu-cached-6982d19e/summary.md) | [SVG](results/2026-11-22t07-06-16-939z-tiny-voca-de-en-cpu-cached-6982d19e/chart.svg) |
| 191 · 2026-11-22 | tiny-voca-de-en/webgpu | de / de-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t07-07-40-234z-tiny-voca-de-en-webgpu-cached-78525d07/summary.md) | [SVG](results/2026-11-22t07-07-40-234z-tiny-voca-de-en-webgpu-cached-78525d07/chart.svg) |
| 192 · 2026-11-22 | tiny-voca-de-en/cpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t07-18-39-233z-tiny-voca-de-en-cpu-warm-f0321520/summary.md) | [SVG](results/2026-11-22t07-18-39-233z-tiny-voca-de-en-cpu-warm-f0321520/chart.svg) |
| 193 · 2026-11-22 | tiny-voca-de-en/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t07-22-17-062z-tiny-voca-de-en-webgpu-warm-94bbf192/summary.md) | [SVG](results/2026-11-22t07-22-17-062z-tiny-voca-de-en-webgpu-warm-94bbf192/chart.svg) |
| 194 · 2026-11-22 | tiny-voca-de-en/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t07-23-37-629z-tiny-voca-de-en-cpu-cached-13c87a78/summary.md) | [SVG](results/2026-11-22t07-23-37-629z-tiny-voca-de-en-cpu-cached-13c87a78/chart.svg) |
| 195 · 2026-11-22 | tiny-voca-de-en/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t07-24-38-536z-tiny-voca-de-en-webgpu-cached-7e83045b/summary.md) | [SVG](results/2026-11-22t07-24-38-536z-tiny-voca-de-en-webgpu-cached-7e83045b/chart.svg) |
| 196 · 2026-11-22 | tiny-voca-it/cpu | it / it-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t08-31-21-521z-tiny-voca-it-cpu-warm-8ba15836/summary.md) | [SVG](results/2026-11-22t08-31-21-521z-tiny-voca-it-cpu-warm-8ba15836/chart.svg) |
| 197 · 2026-11-22 | tiny-voca-it/webgpu | it / it-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t08-42-15-104z-tiny-voca-it-webgpu-warm-344ea226/summary.md) | [SVG](results/2026-11-22t08-42-15-104z-tiny-voca-it-webgpu-warm-344ea226/chart.svg) |
| 198 · 2026-11-22 | tiny-voca-it/cpu | it / it-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t08-51-36-536z-tiny-voca-it-cpu-cached-a3d6a522/summary.md) | [SVG](results/2026-11-22t08-51-36-536z-tiny-voca-it-cpu-cached-a3d6a522/chart.svg) |
| 199 · 2026-11-22 | tiny-voca-it/webgpu | it / it-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t08-54-27-327z-tiny-voca-it-webgpu-cached-bbcd5e49/summary.md) | [SVG](results/2026-11-22t08-54-27-327z-tiny-voca-it-webgpu-cached-bbcd5e49/chart.svg) |
| 200 · 2026-11-22 | vocina-it/cpu | it / it-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t09-55-34-149z-vocina-it-cpu-warm-f8480ae7/summary.md) | [SVG](results/2026-11-22t09-55-34-149z-vocina-it-cpu-warm-f8480ae7/chart.svg) |
| 201 · 2026-11-22 | vocina-it/webgpu | it / it-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t10-00-16-545z-vocina-it-webgpu-warm-360c5624/summary.md) | [SVG](results/2026-11-22t10-00-16-545z-vocina-it-webgpu-warm-360c5624/chart.svg) |
| 202 · 2026-11-22 | vocina-it/cpu | it / it-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t10-04-36-379z-vocina-it-cpu-cached-9dff0e67/summary.md) | [SVG](results/2026-11-22t10-04-36-379z-vocina-it-cpu-cached-9dff0e67/chart.svg) |
| 203 · 2026-11-22 | vocina-it/webgpu | it / it-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t10-05-53-145z-vocina-it-webgpu-cached-e0289f54/summary.md) | [SVG](results/2026-11-22t10-05-53-145z-vocina-it-webgpu-cached-e0289f54/chart.svg) |
| 204 · 2026-11-22 | zerre-tts/cpu | tr / tr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t11-01-58-328z-zerre-tts-cpu-warm-215ee888/summary.md) | [SVG](results/2026-11-22t11-01-58-328z-zerre-tts-cpu-warm-215ee888/chart.svg) |
| 205 · 2026-11-22 | zerre-tts/webgpu | tr / tr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t11-07-11-650z-zerre-tts-webgpu-warm-a2baf431/summary.md) | [SVG](results/2026-11-22t11-07-11-650z-zerre-tts-webgpu-warm-a2baf431/chart.svg) |
| 206 · 2026-11-22 | zerre-tts/cpu | tr / tr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t11-14-02-780z-zerre-tts-cpu-cached-4c204eed/summary.md) | [SVG](results/2026-11-22t11-14-02-780z-zerre-tts-cpu-cached-4c204eed/chart.svg) |
| 207 · 2026-11-22 | zerre-tts/webgpu | tr / tr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t11-15-27-394z-zerre-tts-webgpu-cached-2baa29d6/summary.md) | [SVG](results/2026-11-22t11-15-27-394z-zerre-tts-webgpu-cached-2baa29d6/chart.svg) |
| 208 · 2026-11-22 | clarvia-tts-tiny/cpu | tr / tr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t11-59-32-801z-clarvia-tts-tiny-cpu-warm-9d9cd530/summary.md) | [SVG](results/2026-11-22t11-59-32-801z-clarvia-tts-tiny-cpu-warm-9d9cd530/chart.svg) |
| 209 · 2026-11-22 | clarvia-tts-tiny/webgpu | tr / tr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t12-03-52-132z-clarvia-tts-tiny-webgpu-warm-cf22e07f/summary.md) | [SVG](results/2026-11-22t12-03-52-132z-clarvia-tts-tiny-webgpu-warm-cf22e07f/chart.svg) |
| 210 · 2026-11-22 | clarvia-tts-tiny/cpu | tr / tr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t12-07-05-151z-clarvia-tts-tiny-cpu-cached-0255b0f5/summary.md) | [SVG](results/2026-11-22t12-07-05-151z-clarvia-tts-tiny-cpu-cached-0255b0f5/chart.svg) |
| 211 · 2026-11-22 | clarvia-tts-tiny/webgpu | tr / tr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t12-08-18-105z-clarvia-tts-tiny-webgpu-cached-d6879c29/summary.md) | [SVG](results/2026-11-22t12-08-18-105z-clarvia-tts-tiny-webgpu-cached-d6879c29/chart.svg) |
| 212 · 2026-11-22 | korean-tts/cpu | ko / ko-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t13-18-40-602z-korean-tts-cpu-warm-bd3a1d82/summary.md) | [SVG](results/2026-11-22t13-18-40-602z-korean-tts-cpu-warm-bd3a1d82/chart.svg) |
| 213 · 2026-11-22 | korean-tts/webgpu | ko / ko-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t13-24-42-985z-korean-tts-webgpu-warm-7ceb0e99/summary.md) | [SVG](results/2026-11-22t13-24-42-985z-korean-tts-webgpu-warm-7ceb0e99/chart.svg) |
| 214 · 2026-11-22 | korean-tts/cpu | ko / ko-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t13-29-25-009z-korean-tts-cpu-cached-220ed6ed/summary.md) | [SVG](results/2026-11-22t13-29-25-009z-korean-tts-cpu-cached-220ed6ed/chart.svg) |
| 215 · 2026-11-22 | korean-tts/webgpu | ko / ko-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t13-31-07-961z-korean-tts-webgpu-cached-664fbb39/summary.md) | [SVG](results/2026-11-22t13-31-07-961z-korean-tts-webgpu-cached-664fbb39/chart.svg) |
| 216 · 2026-11-22 | korean-tts/cpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t13-32-43-659z-korean-tts-cpu-warm-a7ba0fa1/summary.md) | [SVG](results/2026-11-22t13-32-43-659z-korean-tts-cpu-warm-a7ba0fa1/chart.svg) |
| 217 · 2026-11-22 | korean-tts/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t13-36-48-173z-korean-tts-webgpu-warm-f7086089/summary.md) | [SVG](results/2026-11-22t13-36-48-173z-korean-tts-webgpu-warm-f7086089/chart.svg) |
| 218 · 2026-11-22 | korean-tts/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t13-39-59-862z-korean-tts-cpu-cached-7362beb9/summary.md) | [SVG](results/2026-11-22t13-39-59-862z-korean-tts-cpu-cached-7362beb9/chart.svg) |
| 219 · 2026-11-22 | korean-tts/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t13-41-12-063z-korean-tts-webgpu-cached-babc6122/summary.md) | [SVG](results/2026-11-22t13-41-12-063z-korean-tts-webgpu-cached-babc6122/chart.svg) |
| 220 · 2026-11-22 | tiny-voca-ja-tsukuyomi-chan/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t15-03-37-242z-tiny-voca-ja-tsukuyomi-chan-cpu-warm-054d2623/summary.md) | [SVG](results/2026-11-22t15-03-37-242z-tiny-voca-ja-tsukuyomi-chan-cpu-warm-054d2623/chart.svg) |
| 221 · 2026-11-22 | tiny-voca-ja-tsukuyomi-chan/cpu | ja / ja-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t15-08-37-325z-tiny-voca-ja-tsukuyomi-chan-cpu-cached-06b65a15/summary.md) | [SVG](results/2026-11-22t15-08-37-325z-tiny-voca-ja-tsukuyomi-chan-cpu-cached-06b65a15/chart.svg) |
| 222 · 2026-11-22 | tiny-voca-ja-v3/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t16-16-42-975z-tiny-voca-ja-v3-cpu-warm-c733bdcf/summary.md) | [SVG](results/2026-11-22t16-16-42-975z-tiny-voca-ja-v3-cpu-warm-c733bdcf/chart.svg) |
| 223 · 2026-11-22 | tiny-voca-ja-v3/webgpu | ja / ja-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t16-22-11-279z-tiny-voca-ja-v3-webgpu-warm-f806d007/summary.md) | [SVG](results/2026-11-22t16-22-11-279z-tiny-voca-ja-v3-webgpu-warm-f806d007/chart.svg) |
| 224 · 2026-11-22 | tiny-voca-ja-v3/cpu | ja / ja-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t16-24-25-697z-tiny-voca-ja-v3-cpu-cached-b421da27/summary.md) | [SVG](results/2026-11-22t16-24-25-697z-tiny-voca-ja-v3-cpu-cached-b421da27/chart.svg) |
| 225 · 2026-11-22 | tiny-voca-ja-v3/webgpu | ja / ja-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t16-26-03-040z-tiny-voca-ja-v3-webgpu-cached-b5525f44/summary.md) | [SVG](results/2026-11-22t16-26-03-040z-tiny-voca-ja-v3-webgpu-cached-b5525f44/chart.svg) |
| 226 · 2026-11-22 | tiny-voca-ja-v3/cpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t16-35-31-457z-tiny-voca-ja-v3-cpu-warm-b71fc77a/summary.md) | [SVG](results/2026-11-22t16-35-31-457z-tiny-voca-ja-v3-cpu-warm-b71fc77a/chart.svg) |
| 227 · 2026-11-22 | tiny-voca-ja-v3/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t16-40-36-069z-tiny-voca-ja-v3-webgpu-warm-cd78835b/summary.md) | [SVG](results/2026-11-22t16-40-36-069z-tiny-voca-ja-v3-webgpu-warm-cd78835b/chart.svg) |
| 228 · 2026-11-22 | tiny-voca-ja-v3/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t16-42-38-097z-tiny-voca-ja-v3-cpu-cached-6df6b372/summary.md) | [SVG](results/2026-11-22t16-42-38-097z-tiny-voca-ja-v3-cpu-cached-6df6b372/chart.svg) |
| 229 · 2026-11-22 | tiny-voca-ja-v3/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t16-44-02-855z-tiny-voca-ja-v3-webgpu-cached-8a2c7435/summary.md) | [SVG](results/2026-11-22t16-44-02-855z-tiny-voca-ja-v3-webgpu-cached-8a2c7435/chart.svg) |
| 230 · 2026-11-22 | slyszeglosy-v1/cpu | pl / pl-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t17-31-57-568z-slyszeglosy-v1-cpu-warm-06032682/summary.md) | [SVG](results/2026-11-22t17-31-57-568z-slyszeglosy-v1-cpu-warm-06032682/chart.svg) |
| 231 · 2026-11-22 | slyszeglosy-v1/webgpu | pl / pl-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t17-36-20-153z-slyszeglosy-v1-webgpu-warm-3baa8b76/summary.md) | [SVG](results/2026-11-22t17-36-20-153z-slyszeglosy-v1-webgpu-warm-3baa8b76/chart.svg) |
| 232 · 2026-11-22 | slyszeglosy-v1/cpu | pl / pl-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t17-39-35-755z-slyszeglosy-v1-cpu-cached-b5986119/summary.md) | [SVG](results/2026-11-22t17-39-35-755z-slyszeglosy-v1-cpu-cached-b5986119/chart.svg) |
| 233 · 2026-11-22 | slyszeglosy-v1/webgpu | pl / pl-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t17-40-49-290z-slyszeglosy-v1-webgpu-cached-4bba2e66/summary.md) | [SVG](results/2026-11-22t17-40-49-290z-slyszeglosy-v1-webgpu-cached-4bba2e66/chart.svg) |
| 234 · 2026-11-22 | tiny-voca-ru/cpu | ru / ru-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t18-32-32-311z-tiny-voca-ru-cpu-warm-ec443147/summary.md) | [SVG](results/2026-11-22t18-32-32-311z-tiny-voca-ru-cpu-warm-ec443147/chart.svg) |
| 235 · 2026-11-22 | tiny-voca-ru/webgpu | ru / ru-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t18-37-17-189z-tiny-voca-ru-webgpu-warm-bc7a5c22/summary.md) | [SVG](results/2026-11-22t18-37-17-189z-tiny-voca-ru-webgpu-warm-bc7a5c22/chart.svg) |
| 236 · 2026-11-22 | tiny-voca-ru/cpu | ru / ru-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t18-41-07-258z-tiny-voca-ru-cpu-cached-fa5685ae/summary.md) | [SVG](results/2026-11-22t18-41-07-258z-tiny-voca-ru-cpu-cached-fa5685ae/chart.svg) |
| 237 · 2026-11-22 | tiny-voca-ru/webgpu | ru / ru-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t18-42-27-395z-tiny-voca-ru-webgpu-cached-58ba502e/summary.md) | [SVG](results/2026-11-22t18-42-27-395z-tiny-voca-ru-webgpu-cached-58ba502e/chart.svg) |
| 238 · 2026-11-22 | tiny-voca-gr/cpu | el / el-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t19-55-14-092z-tiny-voca-gr-cpu-warm-ed6d78b7/summary.md) | [SVG](results/2026-11-22t19-55-14-092z-tiny-voca-gr-cpu-warm-ed6d78b7/chart.svg) |
| 239 · 2026-11-22 | tiny-voca-gr/webgpu | el / el-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t20-01-26-246z-tiny-voca-gr-webgpu-warm-00f2f8e6/summary.md) | [SVG](results/2026-11-22t20-01-26-246z-tiny-voca-gr-webgpu-warm-00f2f8e6/chart.svg) |
| 240 · 2026-11-22 | tiny-voca-gr/cpu | el / el-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t20-03-12-417z-tiny-voca-gr-cpu-cached-70ec2885/summary.md) | [SVG](results/2026-11-22t20-03-12-417z-tiny-voca-gr-cpu-cached-70ec2885/chart.svg) |
| 241 · 2026-11-22 | tiny-voca-gr/webgpu | el / el-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t20-04-52-385z-tiny-voca-gr-webgpu-cached-5124dd63/summary.md) | [SVG](results/2026-11-22t20-04-52-385z-tiny-voca-gr-webgpu-cached-5124dd63/chart.svg) |
| 242 · 2026-11-22 | mini-voz/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t20-59-44-485z-mini-voz-cpu-warm-fdccf2be/summary.md) | [SVG](results/2026-11-22t20-59-44-485z-mini-voz-cpu-warm-fdccf2be/chart.svg) |
| 243 · 2026-11-22 | mini-voz/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t21-04-39-744z-mini-voz-webgpu-warm-6b3c9f74/summary.md) | [SVG](results/2026-11-22t21-04-39-744z-mini-voz-webgpu-warm-6b3c9f74/chart.svg) |
| 244 · 2026-11-22 | mini-voz/cpu | es-ES / es-es-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t21-08-19-258z-mini-voz-cpu-cached-df708414/summary.md) | [SVG](results/2026-11-22t21-08-19-258z-mini-voz-cpu-cached-df708414/chart.svg) |
| 245 · 2026-11-22 | mini-voz/webgpu | es-ES / es-es-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t21-09-39-011z-mini-voz-webgpu-cached-f4cdb2a2/summary.md) | [SVG](results/2026-11-22t21-09-39-011z-mini-voz-webgpu-cached-f4cdb2a2/chart.svg) |
| 246 · 2026-11-22 | tiny-voca-es/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t21-54-12-758z-tiny-voca-es-cpu-warm-b0e974be/summary.md) | [SVG](results/2026-11-22t21-54-12-758z-tiny-voca-es-cpu-warm-b0e974be/chart.svg) |
| 247 · 2026-11-22 | tiny-voca-es/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t22-00-15-331z-tiny-voca-es-webgpu-warm-4e0436e6/summary.md) | [SVG](results/2026-11-22t22-00-15-331z-tiny-voca-es-webgpu-warm-4e0436e6/chart.svg) |
| 248 · 2026-11-22 | tiny-voca-es/cpu | es-ES / es-es-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t22-02-37-182z-tiny-voca-es-cpu-cached-000a0b96/summary.md) | [SVG](results/2026-11-22t22-02-37-182z-tiny-voca-es-cpu-cached-000a0b96/chart.svg) |
| 249 · 2026-11-22 | tiny-voca-es/webgpu | es-ES / es-es-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t22-04-14-320z-tiny-voca-es-webgpu-cached-e25ba3ea/summary.md) | [SVG](results/2026-11-22t22-04-14-320z-tiny-voca-es-webgpu-cached-e25ba3ea/chart.svg) |
| 250 · 2026-11-22 | alpa-es/cpu | es-AR / es-ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t23-02-41-155z-alpa-es-cpu-warm-574587f7/summary.md) | [SVG](results/2026-11-22t23-02-41-155z-alpa-es-cpu-warm-574587f7/chart.svg) |
| 251 · 2026-11-22 | alpa-es/webgpu | es-AR / es-ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-22t23-09-13-541z-alpa-es-webgpu-warm-8e4418d0/summary.md) | [SVG](results/2026-11-22t23-09-13-541z-alpa-es-webgpu-warm-8e4418d0/chart.svg) |
| 252 · 2026-11-22 | alpa-es/cpu | es-AR / es-ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t23-10-24-697z-alpa-es-cpu-cached-152cb2be/summary.md) | [SVG](results/2026-11-22t23-10-24-697z-alpa-es-cpu-cached-152cb2be/chart.svg) |
| 253 · 2026-11-22 | alpa-es/webgpu | es-AR / es-ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-22t23-12-09-189z-alpa-es-webgpu-cached-dee19f60/summary.md) | [SVG](results/2026-11-22t23-12-09-189z-alpa-es-webgpu-cached-dee19f60/chart.svg) |
| 254 · 2026-11-23 | tiny-voca-fr/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t00-08-29-212z-tiny-voca-fr-cpu-warm-f9f7e9b0/summary.md) | [SVG](results/2026-11-23t00-08-29-212z-tiny-voca-fr-cpu-warm-f9f7e9b0/chart.svg) |
| 255 · 2026-11-23 | tiny-voca-fr/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t00-14-27-187z-tiny-voca-fr-webgpu-warm-19a53912/summary.md) | [SVG](results/2026-11-23t00-14-27-187z-tiny-voca-fr-webgpu-warm-19a53912/chart.svg) |
| 256 · 2026-11-23 | tiny-voca-fr/cpu | fr / fr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t00-16-48-230z-tiny-voca-fr-cpu-cached-fb0abc9f/summary.md) | [SVG](results/2026-11-23t00-16-48-230z-tiny-voca-fr-cpu-cached-fb0abc9f/chart.svg) |
| 257 · 2026-11-23 | tiny-voca-fr/webgpu | fr / fr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t00-18-24-402z-tiny-voca-fr-webgpu-cached-2d12d0c6/summary.md) | [SVG](results/2026-11-23t00-18-24-402z-tiny-voca-fr-webgpu-cached-2d12d0c6/chart.svg) |
| 258 · 2026-11-23 | tiny-voca-ptbr/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t02-09-13-281z-tiny-voca-ptbr-cpu-warm-9ed2786e/summary.md) | [SVG](results/2026-11-23t02-09-13-281z-tiny-voca-ptbr-cpu-warm-9ed2786e/chart.svg) |
| 259 · 2026-11-23 | tiny-voca-ptbr/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t02-15-37-064z-tiny-voca-ptbr-webgpu-warm-31911807/summary.md) | [SVG](results/2026-11-23t02-15-37-064z-tiny-voca-ptbr-webgpu-warm-31911807/chart.svg) |
| 260 · 2026-11-23 | tiny-voca-ptbr/cpu | pt-BR / pt-br-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t02-17-55-289z-tiny-voca-ptbr-cpu-cached-0493d237/summary.md) | [SVG](results/2026-11-23t02-17-55-289z-tiny-voca-ptbr-cpu-cached-0493d237/chart.svg) |
| 261 · 2026-11-23 | tiny-voca-ptbr/webgpu | pt-BR / pt-br-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t02-19-38-670z-tiny-voca-ptbr-webgpu-cached-198bbe62/summary.md) | [SVG](results/2026-11-23t02-19-38-670z-tiny-voca-ptbr-webgpu-cached-198bbe62/chart.svg) |
| 262 · 2026-11-23 | tiny-voca-ptbr-kokoro/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t03-19-07-622z-tiny-voca-ptbr-kokoro-cpu-warm-f23b292d/summary.md) | [SVG](results/2026-11-23t03-19-07-622z-tiny-voca-ptbr-kokoro-cpu-warm-f23b292d/chart.svg) |
| 263 · 2026-11-23 | tiny-voca-ptbr-kokoro/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t03-24-08-743z-tiny-voca-ptbr-kokoro-webgpu-warm-197906d5/summary.md) | [SVG](results/2026-11-23t03-24-08-743z-tiny-voca-ptbr-kokoro-webgpu-warm-197906d5/chart.svg) |
| 264 · 2026-11-23 | tiny-voca-ptbr-kokoro/cpu | pt-BR / pt-br-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t03-25-43-217z-tiny-voca-ptbr-kokoro-cpu-cached-95ba9870/summary.md) | [SVG](results/2026-11-23t03-25-43-217z-tiny-voca-ptbr-kokoro-cpu-cached-95ba9870/chart.svg) |
| 265 · 2026-11-23 | tiny-voca-ptbr-kokoro/webgpu | pt-BR / pt-br-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t03-27-04-807z-tiny-voca-ptbr-kokoro-webgpu-cached-469b132c/summary.md) | [SVG](results/2026-11-23t03-27-04-807z-tiny-voca-ptbr-kokoro-webgpu-cached-469b132c/chart.svg) |
| 266 · 2026-11-23 | tiny-broca/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t04-09-39-454z-tiny-broca-cpu-warm-738f8a1a/summary.md) | [SVG](results/2026-11-23t04-09-39-454z-tiny-broca-cpu-warm-738f8a1a/chart.svg) |
| 267 · 2026-11-23 | tiny-broca/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t04-15-08-824z-tiny-broca-webgpu-warm-7c717bac/summary.md) | [SVG](results/2026-11-23t04-15-08-824z-tiny-broca-webgpu-warm-7c717bac/chart.svg) |
| 268 · 2026-11-23 | tiny-broca/cpu | pt-BR / pt-br-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t04-19-09-670z-tiny-broca-cpu-cached-f872e621/summary.md) | [SVG](results/2026-11-23t04-19-09-670z-tiny-broca-cpu-cached-f872e621/chart.svg) |
| 269 · 2026-11-23 | tiny-broca/webgpu | pt-BR / pt-br-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t04-20-40-410z-tiny-broca-webgpu-cached-44cca439/summary.md) | [SVG](results/2026-11-23t04-20-40-410z-tiny-broca-webgpu-cached-44cca439/chart.svg) |
| 270 · 2026-11-23 | tiny-voca-ar-halabi/cpu | ar / ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t05-22-26-884z-tiny-voca-ar-halabi-cpu-warm-f9178859/summary.md) | [SVG](results/2026-11-23t05-22-26-884z-tiny-voca-ar-halabi-cpu-warm-f9178859/chart.svg) |
| 271 · 2026-11-23 | tiny-voca-ar-halabi/webgpu | ar / ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t05-29-00-720z-tiny-voca-ar-halabi-webgpu-warm-82fdd147/summary.md) | [SVG](results/2026-11-23t05-29-00-720z-tiny-voca-ar-halabi-webgpu-warm-82fdd147/chart.svg) |
| 272 · 2026-11-23 | tiny-voca-ar-halabi/cpu | ar / ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t05-34-32-960z-tiny-voca-ar-halabi-cpu-cached-823d438d/summary.md) | [SVG](results/2026-11-23t05-34-32-960z-tiny-voca-ar-halabi-cpu-cached-823d438d/chart.svg) |
| 273 · 2026-11-23 | tiny-voca-ar-halabi/webgpu | ar / ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t05-36-20-697z-tiny-voca-ar-halabi-webgpu-cached-4ad40656/summary.md) | [SVG](results/2026-11-23t05-36-20-697z-tiny-voca-ar-halabi-webgpu-cached-4ad40656/chart.svg) |
| 274 · 2026-11-23 | tiny-voca-ar/cpu | ar / ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t06-16-48-416z-tiny-voca-ar-cpu-warm-cde348f7/summary.md) | [SVG](results/2026-11-23t06-16-48-416z-tiny-voca-ar-cpu-warm-cde348f7/chart.svg) |
| 275 · 2026-11-23 | tiny-voca-ar/webgpu | ar / ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t06-26-27-304z-tiny-voca-ar-webgpu-warm-978a9a1e/summary.md) | [SVG](results/2026-11-23t06-26-27-304z-tiny-voca-ar-webgpu-warm-978a9a1e/chart.svg) |
| 276 · 2026-11-23 | tiny-voca-ar/cpu | ar / ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t06-32-47-973z-tiny-voca-ar-cpu-cached-988588bc/summary.md) | [SVG](results/2026-11-23t06-32-47-973z-tiny-voca-ar-cpu-cached-988588bc/chart.svg) |
| 277 · 2026-11-23 | tiny-voca-ar/webgpu | ar / ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t06-35-23-186z-tiny-voca-ar-webgpu-cached-248f99e1/summary.md) | [SVG](results/2026-11-23t06-35-23-186z-tiny-voca-ar-webgpu-cached-248f99e1/chart.svg) |
| 278 · 2026-11-23 | tiny-voca-arabic/cpu | ar / ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t07-52-37-888z-tiny-voca-arabic-cpu-warm-60b19222/summary.md) | [SVG](results/2026-11-23t07-52-37-888z-tiny-voca-arabic-cpu-warm-60b19222/chart.svg) |
| 279 · 2026-11-23 | tiny-voca-arabic/webgpu | ar / ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t08-06-09-230z-tiny-voca-arabic-webgpu-warm-4abbd0ea/summary.md) | [SVG](results/2026-11-23t08-06-09-230z-tiny-voca-arabic-webgpu-warm-4abbd0ea/chart.svg) |
| 280 · 2026-11-23 | tiny-voca-arabic/cpu | ar / ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t08-18-16-758z-tiny-voca-arabic-cpu-cached-5205f2aa/summary.md) | [SVG](results/2026-11-23t08-18-16-758z-tiny-voca-arabic-cpu-cached-5205f2aa/chart.svg) |
| 281 · 2026-11-23 | tiny-voca-arabic/webgpu | ar / ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t08-27-26-546z-tiny-voca-arabic-webgpu-cached-1ffa362a/summary.md) | [SVG](results/2026-11-23t08-27-26-546z-tiny-voca-arabic-webgpu-cached-1ffa362a/chart.svg) |
| 282 · 2026-11-23 | tiny-voca-he/cpu | he / he-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t09-51-57-690z-tiny-voca-he-cpu-warm-0889617d/summary.md) | [SVG](results/2026-11-23t09-51-57-690z-tiny-voca-he-cpu-warm-0889617d/chart.svg) |
| 283 · 2026-11-23 | tiny-voca-he/webgpu | he / he-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t10-21-45-420z-tiny-voca-he-webgpu-warm-a6ab48f0/summary.md) | [SVG](results/2026-11-23t10-21-45-420z-tiny-voca-he-webgpu-warm-a6ab48f0/chart.svg) |
| 284 · 2026-11-23 | tiny-voca-he/cpu | he / he-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t10-51-27-655z-tiny-voca-he-cpu-cached-8423b493/summary.md) | [SVG](results/2026-11-23t10-51-27-655z-tiny-voca-he-cpu-cached-8423b493/chart.svg) |
| 285 · 2026-11-23 | tiny-voca-he/webgpu | he / he-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t10-59-03-499z-tiny-voca-he-webgpu-cached-0c79c107/summary.md) | [SVG](results/2026-11-23t10-59-03-499z-tiny-voca-he-webgpu-cached-0c79c107/chart.svg) |
| 286 · 2026-11-23 | bengali-voice/cpu | bn / bn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t12-22-44-499z-bengali-voice-cpu-warm-96cad45e/summary.md) | [SVG](results/2026-11-23t12-22-44-499z-bengali-voice-cpu-warm-96cad45e/chart.svg) |
| 287 · 2026-11-23 | bengali-voice/cpu | bn / bn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t12-28-36-269z-bengali-voice-cpu-cached-bfe96b97/summary.md) | [SVG](results/2026-11-23t12-28-36-269z-bengali-voice-cpu-cached-bfe96b97/chart.svg) |
| 288 · 2026-11-23 | bengali-voice/cpu | bn-Latn / bn-latn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t12-30-20-932z-bengali-voice-cpu-warm-22000b7b/summary.md) | [SVG](results/2026-11-23t12-30-20-932z-bengali-voice-cpu-warm-22000b7b/chart.svg) |
| 289 · 2026-11-23 | bengali-voice/cpu | bn-Latn / bn-latn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t12-36-17-584z-bengali-voice-cpu-cached-4ce3926d/summary.md) | [SVG](results/2026-11-23t12-36-17-584z-bengali-voice-cpu-cached-4ce3926d/chart.svg) |
| 290 · 2026-11-23 | tiny-swara/cpu | bn / bn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t13-27-16-548z-tiny-swara-cpu-warm-2c97e097/summary.md) | [SVG](results/2026-11-23t13-27-16-548z-tiny-swara-cpu-warm-2c97e097/chart.svg) |
| 291 · 2026-11-23 | tiny-swara/webgpu | bn / bn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t13-32-59-104z-tiny-swara-webgpu-warm-1ae9d42b/summary.md) | [SVG](results/2026-11-23t13-32-59-104z-tiny-swara-webgpu-warm-1ae9d42b/chart.svg) |
| 292 · 2026-11-23 | tiny-swara/cpu | bn / bn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t13-38-07-074z-tiny-swara-cpu-cached-ba279a6a/summary.md) | [SVG](results/2026-11-23t13-38-07-074z-tiny-swara-cpu-cached-ba279a6a/chart.svg) |
| 293 · 2026-11-23 | tiny-swara/webgpu | bn / bn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t13-39-39-667z-tiny-swara-webgpu-cached-ddc04ead/summary.md) | [SVG](results/2026-11-23t13-39-39-667z-tiny-swara-webgpu-cached-ddc04ead/chart.svg) |
| 294 · 2026-11-23 | tiny-voca-hindi/cpu | hi / hi-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t14-21-32-913z-tiny-voca-hindi-cpu-warm-2557ee89/summary.md) | [SVG](results/2026-11-23t14-21-32-913z-tiny-voca-hindi-cpu-warm-2557ee89/chart.svg) |
| 295 · 2026-11-23 | tiny-voca-hindi/cpu | hi / hi-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t14-42-40-520z-tiny-voca-hindi-cpu-cached-9e823ef0/summary.md) | [SVG](results/2026-11-23t14-42-40-520z-tiny-voca-hindi-cpu-cached-9e823ef0/chart.svg) |
| 296 · 2026-11-23 | tui-voice-mini-ml/cpu | ml / ml-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t15-38-32-106z-tui-voice-mini-ml-cpu-warm-02e159f8/summary.md) | [SVG](results/2026-11-23t15-38-32-106z-tui-voice-mini-ml-cpu-warm-02e159f8/chart.svg) |
| 297 · 2026-11-23 | tui-voice-mini-ml/webgpu | ml / ml-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t15-44-39-263z-tui-voice-mini-ml-webgpu-warm-28be0755/summary.md) | [SVG](results/2026-11-23t15-44-39-263z-tui-voice-mini-ml-webgpu-warm-28be0755/chart.svg) |
| 298 · 2026-11-23 | tui-voice-mini-ml/cpu | ml / ml-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t15-46-19-544z-tui-voice-mini-ml-cpu-cached-457bf385/summary.md) | [SVG](results/2026-11-23t15-46-19-544z-tui-voice-mini-ml-cpu-cached-457bf385/chart.svg) |
| 299 · 2026-11-23 | tui-voice-mini-ml/webgpu | ml / ml-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t15-47-58-087z-tui-voice-mini-ml-webgpu-cached-1aa0b577/summary.md) | [SVG](results/2026-11-23t15-47-58-087z-tui-voice-mini-ml-webgpu-cached-1aa0b577/chart.svg) |
| 300 · 2026-11-23 | tiny-urdu/cpu | ur-Latn / ur-latn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t16-25-32-930z-tiny-urdu-cpu-warm-0f649d25/summary.md) | [SVG](results/2026-11-23t16-25-32-930z-tiny-urdu-cpu-warm-0f649d25/chart.svg) |
| 301 · 2026-11-23 | tiny-urdu/webgpu | ur-Latn / ur-latn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t16-30-36-555z-tiny-urdu-webgpu-warm-eab2a71b/summary.md) | [SVG](results/2026-11-23t16-30-36-555z-tiny-urdu-webgpu-warm-eab2a71b/chart.svg) |
| 302 · 2026-11-23 | tiny-urdu/cpu | ur-Latn / ur-latn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t16-32-52-620z-tiny-urdu-cpu-cached-fe4688d8/summary.md) | [SVG](results/2026-11-23t16-32-52-620z-tiny-urdu-cpu-cached-fe4688d8/chart.svg) |
| 303 · 2026-11-23 | tiny-urdu/webgpu | ur-Latn / ur-latn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t16-34-15-251z-tiny-urdu-webgpu-cached-faf31c2f/summary.md) | [SVG](results/2026-11-23t16-34-15-251z-tiny-urdu-webgpu-cached-faf31c2f/chart.svg) |
| 304 · 2026-11-23 | tiny-voca-swahili/cpu | sw / sw-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t17-14-17-810z-tiny-voca-swahili-cpu-warm-5f0f319c/summary.md) | [SVG](results/2026-11-23t17-14-17-810z-tiny-voca-swahili-cpu-warm-5f0f319c/chart.svg) |
| 305 · 2026-11-23 | tiny-voca-swahili/webgpu | sw / sw-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t17-22-45-151z-tiny-voca-swahili-webgpu-warm-322bcfcb/summary.md) | [SVG](results/2026-11-23t17-22-45-151z-tiny-voca-swahili-webgpu-warm-322bcfcb/chart.svg) |
| 306 · 2026-11-23 | tiny-voca-swahili/cpu | sw / sw-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t17-25-31-201z-tiny-voca-swahili-cpu-cached-3675422b/summary.md) | [SVG](results/2026-11-23t17-25-31-201z-tiny-voca-swahili-cpu-cached-3675422b/chart.svg) |
| 307 · 2026-11-23 | tiny-voca-swahili/webgpu | sw / sw-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t17-27-46-135z-tiny-voca-swahili-webgpu-cached-3e15b3f0/summary.md) | [SVG](results/2026-11-23t17-27-46-135z-tiny-voca-swahili-webgpu-cached-3e15b3f0/chart.svg) |
| 308 · 2026-11-23 | sobbie-tts/cpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t17-43-44-593z-sobbie-tts-cpu-warm-2e30d714/summary.md) | [SVG](results/2026-11-23t17-43-44-593z-sobbie-tts-cpu-warm-2e30d714/chart.svg) |
| 309 · 2026-11-23 | sobbie-tts/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t17-47-58-036z-sobbie-tts-webgpu-warm-1150b096/summary.md) | [SVG](results/2026-11-23t17-47-58-036z-sobbie-tts-webgpu-warm-1150b096/chart.svg) |
| 310 · 2026-11-23 | sobbie-tts/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t17-49-52-453z-sobbie-tts-cpu-cached-a50fa7d2/summary.md) | [SVG](results/2026-11-23t17-49-52-453z-sobbie-tts-cpu-cached-a50fa7d2/chart.svg) |
| 311 · 2026-11-23 | sobbie-tts/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t17-51-05-540z-sobbie-tts-webgpu-cached-42982eae/summary.md) | [SVG](results/2026-11-23t17-51-05-540z-sobbie-tts-webgpu-cached-42982eae/chart.svg) |
| 312 · 2026-11-23 | alpa-sanskrit/cpu | sa / sa-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t18-19-03-145z-alpa-sanskrit-cpu-warm-3efb94fb/summary.md) | [SVG](results/2026-11-23t18-19-03-145z-alpa-sanskrit-cpu-warm-3efb94fb/chart.svg) |
| 313 · 2026-11-23 | alpa-sanskrit/webgpu | sa / sa-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t18-29-11-752z-alpa-sanskrit-webgpu-warm-2a7a248f/summary.md) | [SVG](results/2026-11-23t18-29-11-752z-alpa-sanskrit-webgpu-warm-2a7a248f/chart.svg) |
| 314 · 2026-11-23 | alpa-sanskrit/cpu | sa / sa-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t18-31-41-474z-alpa-sanskrit-cpu-cached-9318014f/summary.md) | [SVG](results/2026-11-23t18-31-41-474z-alpa-sanskrit-cpu-cached-9318014f/chart.svg) |
| 315 · 2026-11-23 | alpa-sanskrit/webgpu | sa / sa-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t18-34-23-366z-alpa-sanskrit-webgpu-cached-3b277786/summary.md) | [SVG](results/2026-11-23t18-34-23-366z-alpa-sanskrit-webgpu-cached-3b277786/chart.svg) |
| 316 · 2026-11-23 | fiato/cpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t18-46-00-439z-fiato-cpu-warm-a60b486c/summary.md) | [SVG](results/2026-11-23t18-46-00-439z-fiato-cpu-warm-a60b486c/chart.svg) |
| 317 · 2026-11-23 | fiato/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t18-50-18-324z-fiato-webgpu-warm-6841c1a0/summary.md) | [SVG](results/2026-11-23t18-50-18-324z-fiato-webgpu-warm-6841c1a0/chart.svg) |
| 318 · 2026-11-23 | fiato/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t18-52-15-794z-fiato-cpu-cached-aee03084/summary.md) | [SVG](results/2026-11-23t18-52-15-794z-fiato-cpu-cached-aee03084/chart.svg) |
| 319 · 2026-11-23 | fiato/webgpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t18-53-29-835z-fiato-webgpu-cached-f7d5e398/summary.md) | [SVG](results/2026-11-23t18-53-29-835z-fiato-webgpu-cached-f7d5e398/chart.svg) |
| 320 · 2026-11-23 | supertonic-3/webgpu | de / de-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t22-29-10-473z-supertonic-3-webgpu-warm-84344e8e/summary.md) | [SVG](results/2026-11-23t22-29-10-473z-supertonic-3-webgpu-warm-84344e8e/chart.svg) |
| 321 · 2026-11-23 | supertonic-3/webgpu | de / de-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t22-34-54-121z-supertonic-3-webgpu-cached-94546dea/summary.md) | [SVG](results/2026-11-23t22-34-54-121z-supertonic-3-webgpu-cached-94546dea/chart.svg) |
| 322 · 2026-11-23 | supertonic-3/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t22-45-15-318z-supertonic-3-webgpu-warm-80c9a3e3/summary.md) | [SVG](results/2026-11-23t22-45-15-318z-supertonic-3-webgpu-warm-80c9a3e3/chart.svg) |
| 323 · 2026-11-23 | supertonic-3/webgpu | es-ES / es-es-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t22-51-02-260z-supertonic-3-webgpu-cached-e1da4e33/summary.md) | [SVG](results/2026-11-23t22-51-02-260z-supertonic-3-webgpu-cached-e1da4e33/chart.svg) |
| 324 · 2026-11-23 | supertonic-3/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t22-53-02-370z-supertonic-3-webgpu-warm-356f1e9d/summary.md) | [SVG](results/2026-11-23t22-53-02-370z-supertonic-3-webgpu-warm-356f1e9d/chart.svg) |
| 325 · 2026-11-23 | supertonic-3/webgpu | pt-BR / pt-br-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t22-58-56-802z-supertonic-3-webgpu-cached-6fb7e7d0/summary.md) | [SVG](results/2026-11-23t22-58-56-802z-supertonic-3-webgpu-cached-6fb7e7d0/chart.svg) |
| 326 · 2026-11-23 | supertonic-3/webgpu | ko / ko-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t23-03-51-223z-supertonic-3-webgpu-warm-f115e856/summary.md) | [SVG](results/2026-11-23t23-03-51-223z-supertonic-3-webgpu-warm-f115e856/chart.svg) |
| 327 · 2026-11-23 | supertonic-3/webgpu | ko / ko-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t23-09-01-964z-supertonic-3-webgpu-cached-fe1f93cf/summary.md) | [SVG](results/2026-11-23t23-09-01-964z-supertonic-3-webgpu-cached-fe1f93cf/chart.svg) |
| 328 · 2026-11-23 | supertonic-3/webgpu | ja / ja-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t23-10-56-158z-supertonic-3-webgpu-warm-debf00ee/summary.md) | [SVG](results/2026-11-23t23-10-56-158z-supertonic-3-webgpu-warm-debf00ee/chart.svg) |
| 329 · 2026-11-23 | supertonic-3/webgpu | ja / ja-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t23-14-59-200z-supertonic-3-webgpu-cached-1bfb447e/summary.md) | [SVG](results/2026-11-23t23-14-59-200z-supertonic-3-webgpu-cached-1bfb447e/chart.svg) |
| 330 · 2026-11-23 | supertonic-3/webgpu | ar / ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t23-16-32-940z-supertonic-3-webgpu-warm-4e4a6876/summary.md) | [SVG](results/2026-11-23t23-16-32-940z-supertonic-3-webgpu-warm-4e4a6876/chart.svg) |
| 331 · 2026-11-23 | supertonic-3/webgpu | ar / ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t23-23-56-988z-supertonic-3-webgpu-cached-93defc80/summary.md) | [SVG](results/2026-11-23t23-23-56-988z-supertonic-3-webgpu-cached-93defc80/chart.svg) |
| 332 · 2026-11-23 | supertonic-3/webgpu | el / el-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t23-26-24-329z-supertonic-3-webgpu-warm-7637dd4f/summary.md) | [SVG](results/2026-11-23t23-26-24-329z-supertonic-3-webgpu-warm-7637dd4f/chart.svg) |
| 333 · 2026-11-23 | supertonic-3/webgpu | el / el-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t23-32-49-480z-supertonic-3-webgpu-cached-3f47065a/summary.md) | [SVG](results/2026-11-23t23-32-49-480z-supertonic-3-webgpu-cached-3f47065a/chart.svg) |
| 334 · 2026-11-23 | supertonic-3/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t23-35-01-075z-supertonic-3-webgpu-warm-4b9e8423/summary.md) | [SVG](results/2026-11-23t23-35-01-075z-supertonic-3-webgpu-warm-4b9e8423/chart.svg) |
| 335 · 2026-11-23 | supertonic-3/webgpu | fr / fr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t23-40-43-811z-supertonic-3-webgpu-cached-c10684e1/summary.md) | [SVG](results/2026-11-23t23-40-43-811z-supertonic-3-webgpu-cached-c10684e1/chart.svg) |
| 336 · 2026-11-23 | supertonic-3/webgpu | hi / hi-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t23-50-23-187z-supertonic-3-webgpu-warm-503c3b12/summary.md) | [SVG](results/2026-11-23t23-50-23-187z-supertonic-3-webgpu-warm-503c3b12/chart.svg) |
| 337 · 2026-11-23 | supertonic-3/webgpu | hi / hi-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-23t23-55-42-620z-supertonic-3-webgpu-cached-99b794e4/summary.md) | [SVG](results/2026-11-23t23-55-42-620z-supertonic-3-webgpu-cached-99b794e4/chart.svg) |
| 338 · 2026-11-24 | supertonic-3/webgpu | it / it-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-23t23-57-33-640z-supertonic-3-webgpu-warm-7b38cdf9/summary.md) | [SVG](results/2026-11-23t23-57-33-640z-supertonic-3-webgpu-warm-7b38cdf9/chart.svg) |
| 339 · 2026-11-24 | supertonic-3/webgpu | it / it-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t00-03-50-543z-supertonic-3-webgpu-cached-c8fc4aa9/summary.md) | [SVG](results/2026-11-24t00-03-50-543z-supertonic-3-webgpu-cached-c8fc4aa9/chart.svg) |
| 340 · 2026-11-24 | supertonic-3/webgpu | pl / pl-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t00-05-58-599z-supertonic-3-webgpu-warm-7a8024e3/summary.md) | [SVG](results/2026-11-24t00-05-58-599z-supertonic-3-webgpu-warm-7a8024e3/chart.svg) |
| 341 · 2026-11-24 | supertonic-3/webgpu | pl / pl-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t00-11-51-193z-supertonic-3-webgpu-cached-6da1f956/summary.md) | [SVG](results/2026-11-24t00-11-51-193z-supertonic-3-webgpu-cached-6da1f956/chart.svg) |
| 342 · 2026-11-24 | supertonic-3/webgpu | ru / ru-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t00-13-51-506z-supertonic-3-webgpu-warm-51d9742f/summary.md) | [SVG](results/2026-11-24t00-13-51-506z-supertonic-3-webgpu-warm-51d9742f/chart.svg) |
| 343 · 2026-11-24 | supertonic-3/webgpu | ru / ru-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t00-19-18-776z-supertonic-3-webgpu-cached-3c6fd771/summary.md) | [SVG](results/2026-11-24t00-19-18-776z-supertonic-3-webgpu-cached-3c6fd771/chart.svg) |
| 344 · 2026-11-24 | supertonic-3/webgpu | tr / tr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t00-21-12-578z-supertonic-3-webgpu-warm-e72e1f5e/summary.md) | [SVG](results/2026-11-24t00-21-12-578z-supertonic-3-webgpu-warm-e72e1f5e/chart.svg) |
| 345 · 2026-11-24 | supertonic-3/webgpu | tr / tr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t00-26-32-809z-supertonic-3-webgpu-cached-9dcec036/summary.md) | [SVG](results/2026-11-24t00-26-32-809z-supertonic-3-webgpu-cached-9dcec036/chart.svg) |
| 346 · 2026-11-24 | supertonic-3/webgpu | uk / uk-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t00-28-23-475z-supertonic-3-webgpu-warm-461123cd/summary.md) | [SVG](results/2026-11-24t00-28-23-475z-supertonic-3-webgpu-warm-461123cd/chart.svg) |
| 347 · 2026-11-24 | supertonic-3/webgpu | uk / uk-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t00-33-30-480z-supertonic-3-webgpu-cached-b59ecd55/summary.md) | [SVG](results/2026-11-24t00-33-30-480z-supertonic-3-webgpu-cached-b59ecd55/chart.svg) |
| 348 · 2026-11-24 | supertonic-3/webgpu | bg / bg-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t00-42-36-400z-supertonic-3-webgpu-warm-65be7871/summary.md) | [SVG](results/2026-11-24t00-42-36-400z-supertonic-3-webgpu-warm-65be7871/chart.svg) |
| 349 · 2026-11-24 | supertonic-3/webgpu | bg / bg-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t00-48-37-310z-supertonic-3-webgpu-cached-d2fdd996/summary.md) | [SVG](results/2026-11-24t00-48-37-310z-supertonic-3-webgpu-cached-d2fdd996/chart.svg) |
| 350 · 2026-11-24 | supertonic-3/webgpu | cs / cs-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t00-50-41-940z-supertonic-3-webgpu-warm-acc4de87/summary.md) | [SVG](results/2026-11-24t00-50-41-940z-supertonic-3-webgpu-warm-acc4de87/chart.svg) |
| 351 · 2026-11-24 | supertonic-3/webgpu | cs / cs-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t00-56-15-952z-supertonic-3-webgpu-cached-d68d9acd/summary.md) | [SVG](results/2026-11-24t00-56-15-952z-supertonic-3-webgpu-cached-d68d9acd/chart.svg) |
| 352 · 2026-11-24 | supertonic-3/webgpu | da / da-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t00-58-15-992z-supertonic-3-webgpu-warm-8c099e5e/summary.md) | [SVG](results/2026-11-24t00-58-15-992z-supertonic-3-webgpu-warm-8c099e5e/chart.svg) |
| 353 · 2026-11-24 | supertonic-3/webgpu | da / da-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t01-03-21-130z-supertonic-3-webgpu-cached-4033fb6e/summary.md) | [SVG](results/2026-11-24t01-03-21-130z-supertonic-3-webgpu-cached-4033fb6e/chart.svg) |
| 354 · 2026-11-24 | supertonic-3/webgpu | et / et-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t01-05-10-543z-supertonic-3-webgpu-warm-05d7e3b7/summary.md) | [SVG](results/2026-11-24t01-05-10-543z-supertonic-3-webgpu-warm-05d7e3b7/chart.svg) |
| 355 · 2026-11-24 | supertonic-3/webgpu | et / et-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t01-10-54-279z-supertonic-3-webgpu-cached-b1f5136f/summary.md) | [SVG](results/2026-11-24t01-10-54-279z-supertonic-3-webgpu-cached-b1f5136f/chart.svg) |
| 356 · 2026-11-24 | supertonic-3/webgpu | fi / fi-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t01-20-37-643z-supertonic-3-webgpu-warm-27b92eee/summary.md) | [SVG](results/2026-11-24t01-20-37-643z-supertonic-3-webgpu-warm-27b92eee/chart.svg) |
| 357 · 2026-11-24 | supertonic-3/webgpu | fi / fi-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t01-26-31-123z-supertonic-3-webgpu-cached-d35dbc5a/summary.md) | [SVG](results/2026-11-24t01-26-31-123z-supertonic-3-webgpu-cached-d35dbc5a/chart.svg) |
| 358 · 2026-11-24 | supertonic-3/webgpu | hr / hr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t01-28-34-019z-supertonic-3-webgpu-warm-cea89ac8/summary.md) | [SVG](results/2026-11-24t01-28-34-019z-supertonic-3-webgpu-warm-cea89ac8/chart.svg) |
| 359 · 2026-11-24 | supertonic-3/webgpu | hr / hr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t01-34-23-036z-supertonic-3-webgpu-cached-6ad90f02/summary.md) | [SVG](results/2026-11-24t01-34-23-036z-supertonic-3-webgpu-cached-6ad90f02/chart.svg) |
| 360 · 2026-11-24 | supertonic-3/webgpu | hu / hu-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t01-36-25-499z-supertonic-3-webgpu-warm-b3757251/summary.md) | [SVG](results/2026-11-24t01-36-25-499z-supertonic-3-webgpu-warm-b3757251/chart.svg) |
| 361 · 2026-11-24 | supertonic-3/webgpu | hu / hu-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t01-42-13-590z-supertonic-3-webgpu-cached-66e11c48/summary.md) | [SVG](results/2026-11-24t01-42-13-590z-supertonic-3-webgpu-cached-66e11c48/chart.svg) |
| 362 · 2026-11-24 | supertonic-3/webgpu | id / id-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t01-44-14-085z-supertonic-3-webgpu-warm-4c086165/summary.md) | [SVG](results/2026-11-24t01-44-14-085z-supertonic-3-webgpu-warm-4c086165/chart.svg) |
| 363 · 2026-11-24 | supertonic-3/webgpu | id / id-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t01-49-49-723z-supertonic-3-webgpu-cached-24b9b3a3/summary.md) | [SVG](results/2026-11-24t01-49-49-723z-supertonic-3-webgpu-cached-24b9b3a3/chart.svg) |
| 364 · 2026-11-24 | supertonic-3/webgpu | lt / lt-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t01-59-41-700z-supertonic-3-webgpu-warm-2346e7b0/summary.md) | [SVG](results/2026-11-24t01-59-41-700z-supertonic-3-webgpu-warm-2346e7b0/chart.svg) |
| 365 · 2026-11-24 | supertonic-3/webgpu | lt / lt-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t02-05-42-097z-supertonic-3-webgpu-cached-25f28ae1/summary.md) | [SVG](results/2026-11-24t02-05-42-097z-supertonic-3-webgpu-cached-25f28ae1/chart.svg) |
| 366 · 2026-11-24 | supertonic-3/webgpu | lv / lv-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t02-07-48-297z-supertonic-3-webgpu-warm-47fbc3f5/summary.md) | [SVG](results/2026-11-24t02-07-48-297z-supertonic-3-webgpu-warm-47fbc3f5/chart.svg) |
| 367 · 2026-11-24 | supertonic-3/webgpu | lv / lv-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t02-13-39-552z-supertonic-3-webgpu-cached-8d3b137f/summary.md) | [SVG](results/2026-11-24t02-13-39-552z-supertonic-3-webgpu-cached-8d3b137f/chart.svg) |
| 368 · 2026-11-24 | supertonic-3/webgpu | nl / nl-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t02-15-41-746z-supertonic-3-webgpu-warm-8af6b4d5/summary.md) | [SVG](results/2026-11-24t02-15-41-746z-supertonic-3-webgpu-warm-8af6b4d5/chart.svg) |
| 369 · 2026-11-24 | supertonic-3/webgpu | nl / nl-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t02-21-07-913z-supertonic-3-webgpu-cached-d34102e6/summary.md) | [SVG](results/2026-11-24t02-21-07-913z-supertonic-3-webgpu-cached-d34102e6/chart.svg) |
| 370 · 2026-11-24 | supertonic-3/webgpu | ro / ro-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t02-23-02-425z-supertonic-3-webgpu-warm-41b3a0bf/summary.md) | [SVG](results/2026-11-24t02-23-02-425z-supertonic-3-webgpu-warm-41b3a0bf/chart.svg) |
| 371 · 2026-11-24 | supertonic-3/webgpu | ro / ro-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t02-28-55-526z-supertonic-3-webgpu-cached-1184377d/summary.md) | [SVG](results/2026-11-24t02-28-55-526z-supertonic-3-webgpu-cached-1184377d/chart.svg) |
| 372 · 2026-11-24 | supertonic-3/webgpu | sk / sk-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t02-38-27-998z-supertonic-3-webgpu-warm-f2da48d6/summary.md) | [SVG](results/2026-11-24t02-38-27-998z-supertonic-3-webgpu-warm-f2da48d6/chart.svg) |
| 373 · 2026-11-24 | supertonic-3/webgpu | sk / sk-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t02-44-06-587z-supertonic-3-webgpu-cached-c38e2e15/summary.md) | [SVG](results/2026-11-24t02-44-06-587z-supertonic-3-webgpu-cached-c38e2e15/chart.svg) |
| 374 · 2026-11-24 | supertonic-3/webgpu | sl / sl-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t02-46-07-255z-supertonic-3-webgpu-warm-3e136f5c/summary.md) | [SVG](results/2026-11-24t02-46-07-255z-supertonic-3-webgpu-warm-3e136f5c/chart.svg) |
| 375 · 2026-11-24 | supertonic-3/webgpu | sl / sl-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t02-51-56-223z-supertonic-3-webgpu-cached-40cab55c/summary.md) | [SVG](results/2026-11-24t02-51-56-223z-supertonic-3-webgpu-cached-40cab55c/chart.svg) |
| 376 · 2026-11-24 | supertonic-3/webgpu | sv / sv-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t02-53-58-371z-supertonic-3-webgpu-warm-a8445715/summary.md) | [SVG](results/2026-11-24t02-53-58-371z-supertonic-3-webgpu-warm-a8445715/chart.svg) |
| 377 · 2026-11-24 | supertonic-3/webgpu | sv / sv-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t02-59-31-506z-supertonic-3-webgpu-cached-1aa9ed2c/summary.md) | [SVG](results/2026-11-24t02-59-31-506z-supertonic-3-webgpu-cached-1aa9ed2c/chart.svg) |
| 378 · 2026-11-24 | supertonic-3/webgpu | vi / vi-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t03-01-28-790z-supertonic-3-webgpu-warm-2098f995/summary.md) | [SVG](results/2026-11-24t03-01-28-790z-supertonic-3-webgpu-warm-2098f995/chart.svg) |
| 379 · 2026-11-24 | supertonic-3/webgpu | vi / vi-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t03-08-08-828z-supertonic-3-webgpu-cached-9f90ae40/summary.md) | [SVG](results/2026-11-24t03-08-08-828z-supertonic-3-webgpu-cached-9f90ae40/chart.svg) |
| 380 · 2026-11-24 | supertonic-3/cpu | de / de-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t07-08-56-949z-supertonic-3-cpu-warm-26d00f33/summary.md) | [SVG](results/2026-11-24t07-08-56-949z-supertonic-3-cpu-warm-26d00f33/chart.svg) |
| 381 · 2026-11-24 | supertonic-3/cpu | de / de-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t08-56-37-753z-supertonic-3-cpu-cached-7101687e/summary.md) | [SVG](results/2026-11-24t08-56-37-753z-supertonic-3-cpu-cached-7101687e/chart.svg) |
| 382 · 2026-11-24 | supertonic-3/cpu | uk / uk-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t09-41-28-236z-supertonic-3-cpu-warm-6baf9686/summary.md) | [SVG](results/2026-11-24t09-41-28-236z-supertonic-3-cpu-warm-6baf9686/chart.svg) |
| 383 · 2026-11-24 | supertonic-3/cpu | uk / uk-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t11-23-00-524z-supertonic-3-cpu-cached-d26260ba/summary.md) | [SVG](results/2026-11-24t11-23-00-524z-supertonic-3-cpu-cached-d26260ba/chart.svg) |
| 384 · 2026-11-24 | tiny-voca-ptpt/cpu | pt-PT / pt-pt-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t11-58-36-394z-tiny-voca-ptpt-cpu-warm-a650579f/summary.md) | [SVG](results/2026-11-24t11-58-36-394z-tiny-voca-ptpt-cpu-warm-a650579f/chart.svg) |
| 385 · 2026-11-24 | tiny-voca-ptpt/webgpu | pt-PT / pt-pt-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t12-03-09-762z-tiny-voca-ptpt-webgpu-warm-0db4328b/summary.md) | [SVG](results/2026-11-24t12-03-09-762z-tiny-voca-ptpt-webgpu-warm-0db4328b/chart.svg) |
| 386 · 2026-11-24 | tiny-voca-ptpt/cpu | pt-PT / pt-pt-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t12-05-03-409z-tiny-voca-ptpt-cpu-cached-fab0d37b/summary.md) | [SVG](results/2026-11-24t12-05-03-409z-tiny-voca-ptpt-cpu-cached-fab0d37b/chart.svg) |
| 387 · 2026-11-24 | tiny-voca-ptpt/webgpu | pt-PT / pt-pt-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t12-06-19-233z-tiny-voca-ptpt-webgpu-cached-639c3866/summary.md) | [SVG](results/2026-11-24t12-06-19-233z-tiny-voca-ptpt-webgpu-cached-639c3866/chart.svg) |
| 388 · 2026-11-24 | tiny-voca-lg/cpu | lg / lg-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t12-22-06-303z-tiny-voca-lg-cpu-warm-a29a6b42/summary.md) | [SVG](results/2026-11-24t12-22-06-303z-tiny-voca-lg-cpu-warm-a29a6b42/chart.svg) |
| 389 · 2026-11-24 | tiny-voca-lg/webgpu | lg / lg-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t12-29-11-634z-tiny-voca-lg-webgpu-warm-a0885b1a/summary.md) | [SVG](results/2026-11-24t12-29-11-634z-tiny-voca-lg-webgpu-warm-a0885b1a/chart.svg) |
| 390 · 2026-11-24 | tiny-voca-lg/cpu | lg / lg-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t12-31-43-246z-tiny-voca-lg-cpu-cached-16b52b0e/summary.md) | [SVG](results/2026-11-24t12-31-43-246z-tiny-voca-lg-cpu-cached-16b52b0e/chart.svg) |
| 391 · 2026-11-24 | tiny-voca-lg/webgpu | lg / lg-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t12-33-35-723z-tiny-voca-lg-webgpu-cached-c370a27e/summary.md) | [SVG](results/2026-11-24t12-33-35-723z-tiny-voca-lg-webgpu-cached-c370a27e/chart.svg) |
| 392 · 2026-11-24 | supertonic-3/cpu | it / it-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t12-50-55-910z-supertonic-3-cpu-warm-6fb947fe/summary.md) | [SVG](results/2026-11-24t12-50-55-910z-supertonic-3-cpu-warm-6fb947fe/chart.svg) |
| 393 · 2026-11-24 | supertonic-3/cpu | it / it-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t14-57-57-998z-supertonic-3-cpu-cached-1e189a1d/summary.md) | [SVG](results/2026-11-24t14-57-57-998z-supertonic-3-cpu-cached-1e189a1d/chart.svg) |
| 394 · 2026-11-24 | browser-voice-gu-int6/cpu | gu / gu-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t15-39-38-328z-browser-voice-gu-int6-cpu-warm-740d1bed/summary.md) | [SVG](results/2026-11-24t15-39-38-328z-browser-voice-gu-int6-cpu-warm-740d1bed/chart.svg) |
| 395 · 2026-11-24 | browser-voice-gu-int6/cpu | gu / gu-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t15-45-45-316z-browser-voice-gu-int6-cpu-cached-a8c23118/summary.md) | [SVG](results/2026-11-24t15-45-45-316z-browser-voice-gu-int6-cpu-cached-a8c23118/chart.svg) |
| 396 · 2026-11-24 | tiny-voca-sinhala/cpu | si / si-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t16-27-10-198z-tiny-voca-sinhala-cpu-warm-5c7f1fe0/summary.md) | [SVG](results/2026-11-24t16-27-10-198z-tiny-voca-sinhala-cpu-warm-5c7f1fe0/chart.svg) |
| 397 · 2026-11-24 | tiny-voca-sinhala/cpu | si / si-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t16-33-56-405z-tiny-voca-sinhala-cpu-cached-8c41cc9f/summary.md) | [SVG](results/2026-11-24t16-33-56-405z-tiny-voca-sinhala-cpu-cached-8c41cc9f/chart.svg) |
| 398 · 2026-11-24 | supertonic-3/cpu | tr / tr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t16-53-36-044z-supertonic-3-cpu-warm-b7636d51/summary.md) | [SVG](results/2026-11-24t16-53-36-044z-supertonic-3-cpu-warm-b7636d51/chart.svg) |
| 399 · 2026-11-24 | supertonic-3/cpu | tr / tr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t18-37-52-142z-supertonic-3-cpu-cached-cfe5706d/summary.md) | [SVG](results/2026-11-24t18-37-52-142z-supertonic-3-cpu-cached-cfe5706d/chart.svg) |
| 400 · 2026-11-24 | tiny-voca-uz-navoiy/cpu | uz / uz-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t19-19-49-945z-tiny-voca-uz-navoiy-cpu-warm-6bc5b74b/summary.md) | [SVG](results/2026-11-24t19-19-49-945z-tiny-voca-uz-navoiy-cpu-warm-6bc5b74b/chart.svg) |
| 401 · 2026-11-24 | tiny-voca-uz-navoiy/webgpu | uz / uz-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t19-25-00-128z-tiny-voca-uz-navoiy-webgpu-warm-9d35be1e/summary.md) | [SVG](results/2026-11-24t19-25-00-128z-tiny-voca-uz-navoiy-webgpu-warm-9d35be1e/chart.svg) |
| 402 · 2026-11-24 | tiny-voca-uz-navoiy/cpu | uz / uz-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t19-26-33-960z-tiny-voca-uz-navoiy-cpu-cached-ac44d22a/summary.md) | [SVG](results/2026-11-24t19-26-33-960z-tiny-voca-uz-navoiy-cpu-cached-ac44d22a/chart.svg) |
| 403 · 2026-11-24 | tiny-voca-uz-navoiy/webgpu | uz / uz-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t19-27-57-522z-tiny-voca-uz-navoiy-webgpu-cached-6d4c9180/summary.md) | [SVG](results/2026-11-24t19-27-57-522z-tiny-voca-uz-navoiy-webgpu-cached-6d4c9180/chart.svg) |
| 404 · 2026-11-24 | browser-voice-te-preview-int8/cpu | te / te-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t19-38-00-411z-browser-voice-te-preview-int8-cpu-warm-f5174d41/summary.md) | [SVG](results/2026-11-24t19-38-00-411z-browser-voice-te-preview-int8-cpu-warm-f5174d41/chart.svg) |
| 405 · 2026-11-24 | browser-voice-te-preview-int8/cpu | te / te-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t19-44-02-537z-browser-voice-te-preview-int8-cpu-cached-07d62f5a/summary.md) | [SVG](results/2026-11-24t19-44-02-537z-browser-voice-te-preview-int8-cpu-cached-07d62f5a/chart.svg) |
| 406 · 2026-11-24 | supertonic-3/cpu | ko / ko-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t19-56-31-253z-supertonic-3-cpu-warm-3b860d0b/summary.md) | [SVG](results/2026-11-24t19-56-31-253z-supertonic-3-cpu-warm-3b860d0b/chart.svg) |
| 407 · 2026-11-24 | supertonic-3/cpu | ko / ko-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t21-33-09-638z-supertonic-3-cpu-cached-acf859f4/summary.md) | [SVG](results/2026-11-24t21-33-09-638z-supertonic-3-cpu-cached-acf859f4/chart.svg) |
| 408 · 2026-11-24 | browser-voice-hi-int6/cpu | hi / hi-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t22-32-39-750z-browser-voice-hi-int6-cpu-warm-adafb947/summary.md) | [SVG](results/2026-11-24t22-32-39-750z-browser-voice-hi-int6-cpu-warm-adafb947/chart.svg) |
| 409 · 2026-11-24 | browser-voice-hi-int6/cpu | hi / hi-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t22-38-51-135z-browser-voice-hi-int6-cpu-cached-6a5bbc54/summary.md) | [SVG](results/2026-11-24t22-38-51-135z-browser-voice-hi-int6-cpu-cached-6a5bbc54/chart.svg) |
| 410 · 2026-11-24 | tiny-voca-zh-blue-buff/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t23-11-45-368z-tiny-voca-zh-blue-buff-cpu-warm-705edf6a/summary.md) | [SVG](results/2026-11-24t23-11-45-368z-tiny-voca-zh-blue-buff-cpu-warm-705edf6a/chart.svg) |
| 411 · 2026-11-24 | tiny-voca-zh-blue-buff/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t23-17-36-306z-tiny-voca-zh-blue-buff-webgpu-warm-a816facc/summary.md) | [SVG](results/2026-11-24t23-17-36-306z-tiny-voca-zh-blue-buff-webgpu-warm-a816facc/chart.svg) |
| 412 · 2026-11-24 | tiny-voca-zh-blue-buff/cpu | zh-Hans / zh-hans-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t23-18-48-694z-tiny-voca-zh-blue-buff-cpu-cached-b6713c39/summary.md) | [SVG](results/2026-11-24t23-18-48-694z-tiny-voca-zh-blue-buff-cpu-cached-b6713c39/chart.svg) |
| 413 · 2026-11-24 | tiny-voca-zh-blue-buff/webgpu | zh-Hans / zh-hans-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-24t23-20-26-972z-tiny-voca-zh-blue-buff-webgpu-cached-287ac381/summary.md) | [SVG](results/2026-11-24t23-20-26-972z-tiny-voca-zh-blue-buff-webgpu-cached-287ac381/chart.svg) |
| 414 · 2026-11-25 | supertonic-3/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-24t23-39-18-504z-supertonic-3-cpu-warm-0dcebb02/summary.md) | [SVG](results/2026-11-24t23-39-18-504z-supertonic-3-cpu-warm-0dcebb02/chart.svg) |
| 415 · 2026-11-25 | supertonic-3/cpu | ja / ja-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t01-10-09-848z-supertonic-3-cpu-cached-27b32a4c/summary.md) | [SVG](results/2026-11-25t01-10-09-848z-supertonic-3-cpu-cached-27b32a4c/chart.svg) |
| 416 · 2026-11-25 | tiny-voca-fa/cpu | fa / fa-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t01-41-43-438z-tiny-voca-fa-cpu-warm-5a8600fc/summary.md) | [SVG](results/2026-11-25t01-41-43-438z-tiny-voca-fa-cpu-warm-5a8600fc/chart.svg) |
| 417 · 2026-11-25 | tiny-voca-fa/webgpu | fa / fa-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t02-09-37-256z-tiny-voca-fa-webgpu-warm-494d790f/summary.md) | [SVG](results/2026-11-25t02-09-37-256z-tiny-voca-fa-webgpu-warm-494d790f/chart.svg) |
| 418 · 2026-11-25 | tiny-voca-fa/cpu | fa / fa-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t02-36-59-581z-tiny-voca-fa-cpu-cached-5c1cf4d6/summary.md) | [SVG](results/2026-11-25t02-36-59-581z-tiny-voca-fa-cpu-cached-5c1cf4d6/chart.svg) |
| 419 · 2026-11-25 | tiny-voca-fa/webgpu | fa / fa-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t02-44-04-633z-tiny-voca-fa-webgpu-cached-3318b625/summary.md) | [SVG](results/2026-11-25t02-44-04-633z-tiny-voca-fa-webgpu-cached-3318b625/chart.svg) |
| 420 · 2026-11-25 | browser-voice-hi-int7/cpu | hi / hi-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t03-00-08-613z-browser-voice-hi-int7-cpu-warm-5161c073/summary.md) | [SVG](results/2026-11-25t03-00-08-613z-browser-voice-hi-int7-cpu-warm-5161c073/chart.svg) |
| 421 · 2026-11-25 | browser-voice-hi-int7/cpu | hi / hi-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t03-06-15-648z-browser-voice-hi-int7-cpu-cached-d69eac8c/summary.md) | [SVG](results/2026-11-25t03-06-15-648z-browser-voice-hi-int7-cpu-cached-d69eac8c/chart.svg) |
| 422 · 2026-11-25 | supertonic-3/cpu | pl / pl-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t03-17-26-772z-supertonic-3-cpu-warm-1e8e4144/summary.md) | [SVG](results/2026-11-25t03-17-26-772z-supertonic-3-cpu-warm-1e8e4144/chart.svg) |
| 423 · 2026-11-25 | supertonic-3/cpu | pl / pl-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t05-16-42-498z-supertonic-3-cpu-cached-5ebb0893/summary.md) | [SVG](results/2026-11-25t05-16-42-498z-supertonic-3-cpu-cached-5ebb0893/chart.svg) |
| 424 · 2026-11-25 | browser-voice-ml-int6/cpu | ml / ml-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t05-59-02-774z-browser-voice-ml-int6-cpu-warm-8cb3ef76/summary.md) | [SVG](results/2026-11-25t05-59-02-774z-browser-voice-ml-int6-cpu-warm-8cb3ef76/chart.svg) |
| 425 · 2026-11-25 | browser-voice-ml-int6/cpu | ml / ml-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t06-05-14-820z-browser-voice-ml-int6-cpu-cached-5ff5cd42/summary.md) | [SVG](results/2026-11-25t06-05-14-820z-browser-voice-ml-int6-cpu-cached-5ff5cd42/chart.svg) |
| 426 · 2026-11-25 | browser-voice-en-int6/cpu | en / english-20k-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t06-15-45-084z-browser-voice-en-int6-cpu-warm-c5fd3db2/summary.md) | [SVG](results/2026-11-25t06-15-45-084z-browser-voice-en-int6-cpu-warm-c5fd3db2/chart.svg) |
| 427 · 2026-11-25 | browser-voice-en-int6/cpu | en / english-20k-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t06-22-05-553z-browser-voice-en-int6-cpu-cached-472f41b5/summary.md) | [SVG](results/2026-11-25t06-22-05-553z-browser-voice-en-int6-cpu-cached-472f41b5/chart.svg) |
| 428 · 2026-11-25 | supertonic-3/cpu | ru / ru-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t06-34-47-366z-supertonic-3-cpu-warm-fbcbeac0/summary.md) | [SVG](results/2026-11-25t06-34-47-366z-supertonic-3-cpu-warm-fbcbeac0/chart.svg) |
| 429 · 2026-11-25 | supertonic-3/cpu | ru / ru-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t08-20-22-125z-supertonic-3-cpu-cached-f21f0255/summary.md) | [SVG](results/2026-11-25t08-20-22-125z-supertonic-3-cpu-cached-f21f0255/chart.svg) |
| 430 · 2026-11-25 | browser-voice-gu-int6/cpu | gu-Latn / gu-latn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t08-56-40-353z-browser-voice-gu-int6-cpu-warm-256432af/summary.md) | [SVG](results/2026-11-25t08-56-40-353z-browser-voice-gu-int6-cpu-warm-256432af/chart.svg) |
| 431 · 2026-11-25 | browser-voice-gu-int6/cpu | gu-Latn / gu-latn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t09-02-50-546z-browser-voice-gu-int6-cpu-cached-c4b20952/summary.md) | [SVG](results/2026-11-25t09-02-50-546z-browser-voice-gu-int6-cpu-cached-c4b20952/chart.svg) |
| 432 · 2026-11-25 | browser-voice-hi-int6/cpu | hi-Latn / hi-latn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t09-13-42-269z-browser-voice-hi-int6-cpu-warm-61c98a93/summary.md) | [SVG](results/2026-11-25t09-13-42-269z-browser-voice-hi-int6-cpu-warm-61c98a93/chart.svg) |
| 433 · 2026-11-25 | browser-voice-hi-int6/cpu | hi-Latn / hi-latn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t09-19-45-650z-browser-voice-hi-int6-cpu-cached-ac2a98a5/summary.md) | [SVG](results/2026-11-25t09-19-45-650z-browser-voice-hi-int6-cpu-cached-ac2a98a5/chart.svg) |
| 434 · 2026-11-25 | supertonic-3/cpu | el / el-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t09-40-18-343z-supertonic-3-cpu-warm-c32d155a/summary.md) | [SVG](results/2026-11-25t09-40-18-343z-supertonic-3-cpu-warm-c32d155a/chart.svg) |
| 435 · 2026-11-25 | supertonic-3/cpu | el / el-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t11-47-20-704z-supertonic-3-cpu-cached-a34ab32d/summary.md) | [SVG](results/2026-11-25t11-47-20-704z-supertonic-3-cpu-cached-a34ab32d/chart.svg) |
| 436 · 2026-11-25 | tiny-voca-nl/cpu | nl / nl-article-v1 | warm / browser-tts-warm-v2 | error | [Report](results/2026-11-25t12-43-39-700z-tiny-voca-nl-cpu-warm-18e949aa/summary.md) | [SVG](results/2026-11-25t12-43-39-700z-tiny-voca-nl-cpu-warm-18e949aa/chart.svg) |
| 437 · 2026-11-25 | tiny-voca-nl/cpu | nl / nl-article-v1 | warm / browser-tts-warm-v2 | error | [Report](results/2026-11-25t12-44-02-213z-tiny-voca-nl-cpu-warm-ffb3e178/summary.md) | [SVG](results/2026-11-25t12-44-02-213z-tiny-voca-nl-cpu-warm-ffb3e178/chart.svg) |
| 438 · 2026-11-25 | tiny-voca-nl/cpu | nl / nl-article-v1 | warm / browser-tts-warm-v2 | error | [Report](results/2026-11-25t12-44-24-932z-tiny-voca-nl-cpu-warm-a1d34dd7/summary.md) | [SVG](results/2026-11-25t12-44-24-932z-tiny-voca-nl-cpu-warm-a1d34dd7/chart.svg) |
| 439 · 2026-11-25 | tiny-voca-nl/cpu | nl / nl-article-v1 | cached / browser-tts-cached-v1-resources | error | [Report](results/2026-11-25t12-44-47-589z-tiny-voca-nl-cpu-cached-056508b8/summary.md) | [SVG](results/2026-11-25t12-44-47-589z-tiny-voca-nl-cpu-cached-056508b8/chart.svg) |
| 440 · 2026-11-25 | browser-voice-hi-int7/cpu | hi-Latn / hi-latn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t13-16-47-193z-browser-voice-hi-int7-cpu-warm-2d2ffbe1/summary.md) | [SVG](results/2026-11-25t13-16-47-193z-browser-voice-hi-int7-cpu-warm-2d2ffbe1/chart.svg) |
| 441 · 2026-11-25 | browser-voice-hi-int7/cpu | hi-Latn / hi-latn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t13-22-50-814z-browser-voice-hi-int7-cpu-cached-5fa986d9/summary.md) | [SVG](results/2026-11-25t13-22-50-814z-browser-voice-hi-int7-cpu-cached-5fa986d9/chart.svg) |
| 442 · 2026-11-25 | supertonic-3/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t14-59-38-261z-supertonic-3-cpu-warm-57df870e/summary.md) | [SVG](results/2026-11-25t14-59-38-261z-supertonic-3-cpu-warm-57df870e/chart.svg) |
| 443 · 2026-11-25 | supertonic-3/cpu | es-ES / es-es-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t16-51-47-723z-supertonic-3-cpu-cached-e55564ef/summary.md) | [SVG](results/2026-11-25t16-51-47-723z-supertonic-3-cpu-cached-e55564ef/chart.svg) |
| 444 · 2026-11-25 | browser-voice-ml-int6/cpu | ml-Latn / ml-latn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t17-44-39-430z-browser-voice-ml-int6-cpu-warm-2dbfba92/summary.md) | [SVG](results/2026-11-25t17-44-39-430z-browser-voice-ml-int6-cpu-warm-2dbfba92/chart.svg) |
| 445 · 2026-11-25 | browser-voice-ml-int6/cpu | ml-Latn / ml-latn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t17-50-52-466z-browser-voice-ml-int6-cpu-cached-b903df88/summary.md) | [SVG](results/2026-11-25t17-50-52-466z-browser-voice-ml-int6-cpu-cached-b903df88/chart.svg) |
| 446 · 2026-11-25 | browser-voice-te-preview-int8/cpu | te-Latn / te-latn-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t18-02-15-937z-browser-voice-te-preview-int8-cpu-warm-8daf84bd/summary.md) | [SVG](results/2026-11-25t18-02-15-937z-browser-voice-te-preview-int8-cpu-warm-8daf84bd/chart.svg) |
| 447 · 2026-11-25 | browser-voice-te-preview-int8/cpu | te-Latn / te-latn-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t18-08-12-521z-browser-voice-te-preview-int8-cpu-cached-91e47a8f/summary.md) | [SVG](results/2026-11-25t18-08-12-521z-browser-voice-te-preview-int8-cpu-cached-91e47a8f/chart.svg) |
| 448 · 2026-11-25 | tiny-voca-french/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t18-20-16-118z-tiny-voca-french-cpu-warm-9d7f6396/summary.md) | [SVG](results/2026-11-25t18-20-16-118z-tiny-voca-french-cpu-warm-9d7f6396/chart.svg) |
| 449 · 2026-11-25 | tiny-voca-french/cpu | fr / fr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t18-24-26-920z-tiny-voca-french-cpu-cached-31cdb2cf/summary.md) | [SVG](results/2026-11-25t18-24-26-920z-tiny-voca-french-cpu-cached-31cdb2cf/chart.svg) |
| 450 · 2026-11-25 | supertonic-3/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t18-37-57-097z-supertonic-3-cpu-warm-711f89d4/summary.md) | [SVG](results/2026-11-25t18-37-57-097z-supertonic-3-cpu-warm-711f89d4/chart.svg) |
| 451 · 2026-11-25 | supertonic-3/cpu | fr / fr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t20-26-29-289z-supertonic-3-cpu-cached-7074de76/summary.md) | [SVG](results/2026-11-25t20-26-29-289z-supertonic-3-cpu-cached-7074de76/chart.svg) |
| 452 · 2026-11-25 | supertonic-3/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t21-11-49-343z-supertonic-3-cpu-warm-d3adb34e/summary.md) | [SVG](results/2026-11-25t21-11-49-343z-supertonic-3-cpu-warm-d3adb34e/chart.svg) |
| 453 · 2026-11-25 | supertonic-3/cpu | pt-BR / pt-br-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-25t23-08-47-178z-supertonic-3-cpu-cached-be329ea4/summary.md) | [SVG](results/2026-11-25t23-08-47-178z-supertonic-3-cpu-cached-be329ea4/chart.svg) |
| 454 · 2026-11-26 | supertonic-3/cpu | ar / ar-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-25t23-50-31-348z-supertonic-3-cpu-warm-134c73c1/summary.md) | [SVG](results/2026-11-25t23-50-31-348z-supertonic-3-cpu-warm-134c73c1/chart.svg) |
| 455 · 2026-11-26 | supertonic-3/cpu | ar / ar-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-26t02-20-36-863z-supertonic-3-cpu-cached-5fa91cd6/summary.md) | [SVG](results/2026-11-26t02-20-36-863z-supertonic-3-cpu-cached-5fa91cd6/chart.svg) |
| 456 · 2026-11-26 | supertonic-3/cpu | hi / hi-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-26t03-10-17-800z-supertonic-3-cpu-warm-881874f4/summary.md) | [SVG](results/2026-11-26t03-10-17-800z-supertonic-3-cpu-warm-881874f4/chart.svg) |
| 457 · 2026-11-26 | supertonic-3/cpu | hi / hi-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-26t04-57-06-238z-supertonic-3-cpu-cached-65bcaf7b/summary.md) | [SVG](results/2026-11-26t04-57-06-238z-supertonic-3-cpu-cached-65bcaf7b/chart.svg) |
| 458 · 2026-11-26 | supertonic-3/cpu | bg / bg-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-26t05-36-29-201z-supertonic-3-cpu-warm-fcb75170/summary.md) | [SVG](results/2026-11-26t05-36-29-201z-supertonic-3-cpu-warm-fcb75170/chart.svg) |
| 459 · 2026-11-26 | supertonic-3/cpu | bg / bg-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-26t07-41-16-172z-supertonic-3-cpu-cached-7300ec22/summary.md) | [SVG](results/2026-11-26t07-41-16-172z-supertonic-3-cpu-cached-7300ec22/chart.svg) |
| 460 · 2026-11-26 | supertonic-3/cpu | cs / cs-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-26t08-25-19-099z-supertonic-3-cpu-warm-8c3ee7e0/summary.md) | [SVG](results/2026-11-26t08-25-19-099z-supertonic-3-cpu-warm-8c3ee7e0/chart.svg) |
| 461 · 2026-11-26 | supertonic-3/cpu | cs / cs-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-26t10-19-28-716z-supertonic-3-cpu-cached-d79bdd73/summary.md) | [SVG](results/2026-11-26t10-19-28-716z-supertonic-3-cpu-cached-d79bdd73/chart.svg) |
| 462 · 2026-11-26 | supertonic-3/cpu | da / da-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-26t10-59-56-242z-supertonic-3-cpu-warm-ae15f7ca/summary.md) | [SVG](results/2026-11-26t10-59-56-242z-supertonic-3-cpu-warm-ae15f7ca/chart.svg) |
| 463 · 2026-11-26 | supertonic-3/cpu | da / da-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-26t12-37-58-267z-supertonic-3-cpu-cached-e2683ea4/summary.md) | [SVG](results/2026-11-26t12-37-58-267z-supertonic-3-cpu-cached-e2683ea4/chart.svg) |
| 464 · 2026-11-26 | supertonic-3/cpu | et / et-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-26t13-16-44-525z-supertonic-3-cpu-warm-c081eaa1/summary.md) | [SVG](results/2026-11-26t13-16-44-525z-supertonic-3-cpu-warm-c081eaa1/chart.svg) |
| 465 · 2026-11-26 | supertonic-3/cpu | et / et-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-26t15-14-58-848z-supertonic-3-cpu-cached-c1be756f/summary.md) | [SVG](results/2026-11-26t15-14-58-848z-supertonic-3-cpu-cached-c1be756f/chart.svg) |
| 466 · 2026-11-26 | supertonic-3/cpu | fi / fi-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-26t15-57-08-878z-supertonic-3-cpu-warm-0bb2b470/summary.md) | [SVG](results/2026-11-26t15-57-08-878z-supertonic-3-cpu-warm-0bb2b470/chart.svg) |
| 467 · 2026-11-26 | supertonic-3/cpu | fi / fi-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-26t17-59-29-672z-supertonic-3-cpu-cached-89ee0379/summary.md) | [SVG](results/2026-11-26t17-59-29-672z-supertonic-3-cpu-cached-89ee0379/chart.svg) |
| 468 · 2026-11-26 | supertonic-3/cpu | hr / hr-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-26t18-43-02-101z-supertonic-3-cpu-warm-5c07e859/summary.md) | [SVG](results/2026-11-26t18-43-02-101z-supertonic-3-cpu-warm-5c07e859/chart.svg) |
| 469 · 2026-11-26 | supertonic-3/cpu | hr / hr-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-26t20-42-25-520z-supertonic-3-cpu-cached-16c6f836/summary.md) | [SVG](results/2026-11-26t20-42-25-520z-supertonic-3-cpu-cached-16c6f836/chart.svg) |
| 470 · 2026-11-26 | supertonic-3/cpu | hu / hu-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-26t21-25-26-096z-supertonic-3-cpu-warm-b7214b5f/summary.md) | [SVG](results/2026-11-26t21-25-26-096z-supertonic-3-cpu-warm-b7214b5f/chart.svg) |
| 471 · 2026-11-26 | supertonic-3/cpu | hu / hu-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-26t23-22-10-265z-supertonic-3-cpu-cached-6bf23da1/summary.md) | [SVG](results/2026-11-26t23-22-10-265z-supertonic-3-cpu-cached-6bf23da1/chart.svg) |
| 472 · 2026-11-27 | supertonic-3/cpu | id / id-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-27t00-46-18-271z-supertonic-3-cpu-warm-8332b936/summary.md) | [SVG](results/2026-11-27t00-46-18-271z-supertonic-3-cpu-warm-8332b936/chart.svg) |
| 473 · 2026-11-27 | supertonic-3/cpu | id / id-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-27t02-33-53-620z-supertonic-3-cpu-cached-32fae9ee/summary.md) | [SVG](results/2026-11-27t02-33-53-620z-supertonic-3-cpu-cached-32fae9ee/chart.svg) |
| 474 · 2026-11-27 | supertonic-3/cpu | lt / lt-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-27t03-13-19-610z-supertonic-3-cpu-warm-3d9c0257/summary.md) | [SVG](results/2026-11-27t03-13-19-610z-supertonic-3-cpu-warm-3d9c0257/chart.svg) |
| 475 · 2026-11-27 | supertonic-3/cpu | lt / lt-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-27t05-17-11-789z-supertonic-3-cpu-cached-6c2d341e/summary.md) | [SVG](results/2026-11-27t05-17-11-789z-supertonic-3-cpu-cached-6c2d341e/chart.svg) |
| 476 · 2026-11-27 | supertonic-3/cpu | lv / lv-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-27t08-11-01-674z-supertonic-3-cpu-warm-e33f3873/summary.md) | [SVG](results/2026-11-27t08-11-01-674z-supertonic-3-cpu-warm-e33f3873/chart.svg) |
| 477 · 2026-11-27 | supertonic-3/cpu | lv / lv-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-27t10-12-12-701z-supertonic-3-cpu-cached-8ccb70c1/summary.md) | [SVG](results/2026-11-27t10-12-12-701z-supertonic-3-cpu-cached-8ccb70c1/chart.svg) |
| 478 · 2026-11-27 | supertonic-3/cpu | nl / nl-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-27t10-56-35-815z-supertonic-3-cpu-warm-ed39e2a8/summary.md) | [SVG](results/2026-11-27t10-56-35-815z-supertonic-3-cpu-warm-ed39e2a8/chart.svg) |
| 479 · 2026-11-27 | supertonic-3/cpu | nl / nl-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-27t12-40-23-454z-supertonic-3-cpu-cached-2df0f0f2/summary.md) | [SVG](results/2026-11-27t12-40-23-454z-supertonic-3-cpu-cached-2df0f0f2/chart.svg) |
| 480 · 2026-11-27 | supertonic-3/cpu | ro / ro-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-27t13-30-38-119z-supertonic-3-cpu-warm-e60d6acb/summary.md) | [SVG](results/2026-11-27t13-30-38-119z-supertonic-3-cpu-warm-e60d6acb/chart.svg) |
| 481 · 2026-11-27 | supertonic-3/cpu | ro / ro-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-27t15-26-54-039z-supertonic-3-cpu-cached-dc944114/summary.md) | [SVG](results/2026-11-27t15-26-54-039z-supertonic-3-cpu-cached-dc944114/chart.svg) |
| 482 · 2026-11-27 | supertonic-3/cpu | sk / sk-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-27t16-09-36-677z-supertonic-3-cpu-warm-90b2d7b2/summary.md) | [SVG](results/2026-11-27t16-09-36-677z-supertonic-3-cpu-warm-90b2d7b2/chart.svg) |
| 483 · 2026-11-27 | supertonic-3/cpu | sk / sk-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-27t18-04-34-610z-supertonic-3-cpu-cached-6900a9ff/summary.md) | [SVG](results/2026-11-27t18-04-34-610z-supertonic-3-cpu-cached-6900a9ff/chart.svg) |
| 484 · 2026-11-27 | supertonic-3/cpu | sl / sl-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-27t18-47-22-709z-supertonic-3-cpu-warm-8936f7a4/summary.md) | [SVG](results/2026-11-27t18-47-22-709z-supertonic-3-cpu-warm-8936f7a4/chart.svg) |
| 485 · 2026-11-27 | supertonic-3/cpu | sl / sl-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-27t20-46-35-183z-supertonic-3-cpu-cached-fb134bfa/summary.md) | [SVG](results/2026-11-27t20-46-35-183z-supertonic-3-cpu-cached-fb134bfa/chart.svg) |
| 486 · 2026-11-27 | supertonic-3/cpu | sv / sv-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-27t21-28-50-220z-supertonic-3-cpu-warm-0d365c60/summary.md) | [SVG](results/2026-11-27t21-28-50-220z-supertonic-3-cpu-warm-0d365c60/chart.svg) |
| 487 · 2026-11-27 | supertonic-3/cpu | sv / sv-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-27t23-17-02-312z-supertonic-3-cpu-cached-12c0c089/summary.md) | [SVG](results/2026-11-27t23-17-02-312z-supertonic-3-cpu-cached-12c0c089/chart.svg) |
| 488 · 2026-11-28 | supertonic-3/cpu | vi / vi-article-v1 | warm / browser-tts-warm-v2 | measured | [Report](results/2026-11-27t23-57-10-227z-supertonic-3-cpu-warm-b5d7ece0/summary.md) | [SVG](results/2026-11-27t23-57-10-227z-supertonic-3-cpu-warm-b5d7ece0/chart.svg) |
| 489 · 2026-11-28 | supertonic-3/cpu | vi / vi-article-v1 | cached / browser-tts-cached-v1-resources | measured | [Report](results/2026-11-28t02-19-02-602z-supertonic-3-cpu-cached-c61025d3/summary.md) | [SVG](results/2026-11-28t02-19-02-602z-supertonic-3-cpu-cached-c61025d3/chart.svg) |
| 490 · 2026-11-28 | klein-tts-x1.5-pro/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t07-31-42-234z-klein-tts-x1.5-pro-cpu-warm-0577a232/summary.md) | [SVG](results/2026-11-28t07-31-42-234z-klein-tts-x1.5-pro-cpu-warm-0577a232/chart.svg) |
| 491 · 2026-11-28 | klein-tts-x1.5-pro/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t07-41-14-651z-klein-tts-x1.5-pro-webgpu-warm-141709fb/summary.md) | [SVG](results/2026-11-28t07-41-14-651z-klein-tts-x1.5-pro-webgpu-warm-141709fb/chart.svg) |
| 492 · 2026-11-28 | klein-tts-x1.5-pro/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t07-42-20-253z-klein-tts-x1.5-pro-cpu-warm-78d45f3f/summary.md) | [SVG](results/2026-11-28t07-42-20-253z-klein-tts-x1.5-pro-cpu-warm-78d45f3f/chart.svg) |
| 493 · 2026-11-28 | klein-tts-x1.5-pro/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t07-51-38-463z-klein-tts-x1.5-pro-webgpu-warm-3fb6077d/summary.md) | [SVG](results/2026-11-28t07-51-38-463z-klein-tts-x1.5-pro-webgpu-warm-3fb6077d/chart.svg) |
| 494 · 2026-11-28 | klein-tts-x1.5-pro/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t07-52-43-749z-klein-tts-x1.5-pro-cpu-warm-a4a4c704/summary.md) | [SVG](results/2026-11-28t07-52-43-749z-klein-tts-x1.5-pro-cpu-warm-a4a4c704/chart.svg) |
| 495 · 2026-11-28 | klein-tts-x1.5-pro/webgpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t08-02-26-332z-klein-tts-x1.5-pro-webgpu-warm-e751eab4/summary.md) | [SVG](results/2026-11-28t08-02-26-332z-klein-tts-x1.5-pro-webgpu-warm-e751eab4/chart.svg) |
| 496 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | ar / ar-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t09-08-22-357z-lfm3-audio-2b-gguf-webgpu-warm-d931a687/summary.md) | [SVG](results/2026-11-28t09-08-22-357z-lfm3-audio-2b-gguf-webgpu-warm-d931a687/chart.svg) |
| 497 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | da / da-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t09-44-21-417z-lfm3-audio-2b-gguf-webgpu-warm-cdaa63d0/summary.md) | [SVG](results/2026-11-28t09-44-21-417z-lfm3-audio-2b-gguf-webgpu-warm-cdaa63d0/chart.svg) |
| 498 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t10-20-07-560z-lfm3-audio-2b-gguf-webgpu-warm-be129577/summary.md) | [SVG](results/2026-11-28t10-20-07-560z-lfm3-audio-2b-gguf-webgpu-warm-be129577/chart.svg) |
| 499 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | el / el-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t11-01-33-005z-lfm3-audio-2b-gguf-webgpu-warm-25d4196f/summary.md) | [SVG](results/2026-11-28t11-01-33-005z-lfm3-audio-2b-gguf-webgpu-warm-25d4196f/chart.svg) |
| 500 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | fi / fi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t12-05-14-248z-lfm3-audio-2b-gguf-webgpu-warm-5591c669/summary.md) | [SVG](results/2026-11-28t12-05-14-248z-lfm3-audio-2b-gguf-webgpu-warm-5591c669/chart.svg) |
| 501 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | ar / ar-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t12-57-55-262z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-45189d85/summary.md) | [SVG](results/2026-11-28t12-57-55-262z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-45189d85/chart.svg) |
| 502 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | da / da-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t13-28-06-011z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-cbd12c95/summary.md) | [SVG](results/2026-11-28t13-28-06-011z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-cbd12c95/chart.svg) |
| 503 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t14-17-45-421z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-88248a07/summary.md) | [SVG](results/2026-11-28t14-17-45-421z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-88248a07/chart.svg) |
| 504 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | el / el-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t14-40-25-182z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-4b15a66a/summary.md) | [SVG](results/2026-11-28t14-40-25-182z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-4b15a66a/chart.svg) |
| 505 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | fi / fi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t15-04-02-692z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-01299a4c/summary.md) | [SVG](results/2026-11-28t15-04-02-692z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-01299a4c/chart.svg) |
| 506 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t15-24-05-840z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-250f1c94/summary.md) | [SVG](results/2026-11-28t15-24-05-840z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-250f1c94/chart.svg) |
| 507 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t15-41-09-457z-lfm3-audio-2b-gguf-webgpu-warm-1a414088/summary.md) | [SVG](results/2026-11-28t15-41-09-457z-lfm3-audio-2b-gguf-webgpu-warm-1a414088/chart.svg) |
| 508 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | he / he-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t15-54-01-951z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3440557c/summary.md) | [SVG](results/2026-11-28t15-54-01-951z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3440557c/chart.svg) |
| 509 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | he / he-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t16-13-23-579z-lfm3-audio-2b-gguf-webgpu-warm-7193b241/summary.md) | [SVG](results/2026-11-28t16-13-23-579z-lfm3-audio-2b-gguf-webgpu-warm-7193b241/chart.svg) |
| 510 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t16-26-22-012z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-46ab6916/summary.md) | [SVG](results/2026-11-28t16-26-22-012z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-46ab6916/chart.svg) |
| 511 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t16-44-56-894z-lfm3-audio-2b-gguf-webgpu-warm-03b5f3a7/summary.md) | [SVG](results/2026-11-28t16-44-56-894z-lfm3-audio-2b-gguf-webgpu-warm-03b5f3a7/chart.svg) |
| 512 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t16-58-58-539z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-f3589b95/summary.md) | [SVG](results/2026-11-28t16-58-58-539z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-f3589b95/chart.svg) |
| 513 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t17-13-47-337z-lfm3-audio-2b-gguf-webgpu-warm-9217333a/summary.md) | [SVG](results/2026-11-28t17-13-47-337z-lfm3-audio-2b-gguf-webgpu-warm-9217333a/chart.svg) |
| 514 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d/summary.md) | [SVG](results/2026-11-28t17-23-04-928z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-02898d5d/chart.svg) |
| 515 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t17-37-25-141z-lfm3-audio-2b-gguf-webgpu-warm-df997bd9/summary.md) | [SVG](results/2026-11-28t17-37-25-141z-lfm3-audio-2b-gguf-webgpu-warm-df997bd9/chart.svg) |
| 516 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | nl / nl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t17-47-42-540z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-9e3846bb/summary.md) | [SVG](results/2026-11-28t17-47-42-540z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-9e3846bb/chart.svg) |
| 517 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | nl / nl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t18-30-39-918z-lfm3-audio-2b-gguf-webgpu-warm-719e682c/summary.md) | [SVG](results/2026-11-28t18-30-39-918z-lfm3-audio-2b-gguf-webgpu-warm-719e682c/chart.svg) |
| 518 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | pl / pl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t18-45-37-341z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-de662814/summary.md) | [SVG](results/2026-11-28t18-45-37-341z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-de662814/chart.svg) |
| 519 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | pl / pl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t19-22-23-696z-lfm3-audio-2b-gguf-webgpu-warm-79cfc00a/summary.md) | [SVG](results/2026-11-28t19-22-23-696z-lfm3-audio-2b-gguf-webgpu-warm-79cfc00a/chart.svg) |
| 520 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t19-36-47-058z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-6c589a2b/summary.md) | [SVG](results/2026-11-28t19-36-47-058z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-6c589a2b/chart.svg) |
| 521 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e/summary.md) | [SVG](results/2026-11-28t19-57-55-377z-lfm3-audio-2b-gguf-webgpu-warm-301ae17e/chart.svg) |
| 522 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t20-12-18-273z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-5c2a0f60/summary.md) | [SVG](results/2026-11-28t20-12-18-273z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-5c2a0f60/chart.svg) |
| 523 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t20-35-28-199z-lfm3-audio-2b-gguf-webgpu-warm-52e303e3/summary.md) | [SVG](results/2026-11-28t20-35-28-199z-lfm3-audio-2b-gguf-webgpu-warm-52e303e3/chart.svg) |
| 524 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | sv / sv-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t20-49-36-777z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3fe5db25/summary.md) | [SVG](results/2026-11-28t20-49-36-777z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-3fe5db25/chart.svg) |
| 525 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | sv / sv-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t21-08-20-368z-lfm3-audio-2b-gguf-webgpu-warm-4a6c79a6/summary.md) | [SVG](results/2026-11-28t21-08-20-368z-lfm3-audio-2b-gguf-webgpu-warm-4a6c79a6/chart.svg) |
| 526 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | tr / tr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t21-22-02-497z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-fa132616/summary.md) | [SVG](results/2026-11-28t21-22-02-497z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-fa132616/chart.svg) |
| 527 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | tr / tr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t21-41-24-826z-lfm3-audio-2b-gguf-webgpu-warm-c46cd259/summary.md) | [SVG](results/2026-11-28t21-41-24-826z-lfm3-audio-2b-gguf-webgpu-warm-c46cd259/chart.svg) |
| 528 · 2026-11-28 | lfm3-audio-2b-fusor-q7-cpu/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t21-55-02-429z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-bc28e697/summary.md) | [SVG](results/2026-11-28t21-55-02-429z-lfm3-audio-2b-fusor-q7-cpu-cpu-warm-bc28e697/chart.svg) |
| 529 · 2026-11-28 | lfm3-audio-2b-gguf/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t22-10-31-884z-lfm3-audio-2b-gguf-webgpu-warm-69b7f37a/summary.md) | [SVG](results/2026-11-28t22-10-31-884z-lfm3-audio-2b-gguf-webgpu-warm-69b7f37a/chart.svg) |
| 530 · 2026-11-28 | lfm3-omni-2b-fusor-q7-cpu/cpu | ar / ar-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca/summary.md) | [SVG](results/2026-11-28t23-18-10-965z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-26b982ca/chart.svg) |
| 531 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | ar / ar-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-28t23-49-55-041z-lfm3-omni-2b-gguf-webgpu-warm-a72a6b3b/summary.md) | [SVG](results/2026-11-28t23-49-55-041z-lfm3-omni-2b-gguf-webgpu-warm-a72a6b3b/chart.svg) |
| 532 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | da / da-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t00-11-11-998z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-fcfe045c/summary.md) | [SVG](results/2026-11-29t00-11-11-998z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-fcfe045c/chart.svg) |
| 533 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | da / da-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t00-28-10-927z-lfm3-omni-2b-gguf-webgpu-warm-42d352a9/summary.md) | [SVG](results/2026-11-29t00-28-10-927z-lfm3-omni-2b-gguf-webgpu-warm-42d352a9/chart.svg) |
| 534 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t00-41-03-644z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1e68249e/summary.md) | [SVG](results/2026-11-29t00-41-03-644z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1e68249e/chart.svg) |
| 535 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t01-06-42-395z-lfm3-omni-2b-gguf-webgpu-warm-b1bd761f/summary.md) | [SVG](results/2026-11-29t01-06-42-395z-lfm3-omni-2b-gguf-webgpu-warm-b1bd761f/chart.svg) |
| 536 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | el / el-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t01-24-01-716z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-51c16b69/summary.md) | [SVG](results/2026-11-29t01-24-01-716z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-51c16b69/chart.svg) |
| 537 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | el / el-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t01-48-26-907z-lfm3-omni-2b-gguf-webgpu-warm-dd13909d/summary.md) | [SVG](results/2026-11-29t01-48-26-907z-lfm3-omni-2b-gguf-webgpu-warm-dd13909d/chart.svg) |
| 538 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | fi / fi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t02-05-22-568z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-d8624f57/summary.md) | [SVG](results/2026-11-29t02-05-22-568z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-d8624f57/chart.svg) |
| 539 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | fi / fi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t02-24-31-261z-lfm3-omni-2b-gguf-webgpu-warm-e8d74770/summary.md) | [SVG](results/2026-11-29t02-24-31-261z-lfm3-omni-2b-gguf-webgpu-warm-e8d74770/chart.svg) |
| 540 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t02-38-59-710z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-305bfc9c/summary.md) | [SVG](results/2026-11-29t02-38-59-710z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-305bfc9c/chart.svg) |
| 541 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t02-56-17-333z-lfm3-omni-2b-gguf-webgpu-warm-35485dbf/summary.md) | [SVG](results/2026-11-29t02-56-17-333z-lfm3-omni-2b-gguf-webgpu-warm-35485dbf/chart.svg) |
| 542 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | he / he-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t03-09-51-584z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4b8b740d/summary.md) | [SVG](results/2026-11-29t03-09-51-584z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-4b8b740d/chart.svg) |
| 543 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | he / he-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t03-29-06-303z-lfm3-omni-2b-gguf-webgpu-warm-9924e995/summary.md) | [SVG](results/2026-11-29t03-29-06-303z-lfm3-omni-2b-gguf-webgpu-warm-9924e995/chart.svg) |
| 544 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t03-43-11-396z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-0ad86077/summary.md) | [SVG](results/2026-11-29t03-43-11-396z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-0ad86077/chart.svg) |
| 545 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t04-05-08-243z-lfm3-omni-2b-gguf-webgpu-warm-bbbe3f22/summary.md) | [SVG](results/2026-11-29t04-05-08-243z-lfm3-omni-2b-gguf-webgpu-warm-bbbe3f22/chart.svg) |
| 546 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t04-20-29-933z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-9ceda9e2/summary.md) | [SVG](results/2026-11-29t04-20-29-933z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-9ceda9e2/chart.svg) |
| 547 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t04-36-57-665z-lfm3-omni-2b-gguf-webgpu-warm-4f2bfa77/summary.md) | [SVG](results/2026-11-29t04-36-57-665z-lfm3-omni-2b-gguf-webgpu-warm-4f2bfa77/chart.svg) |
| 548 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t04-47-12-916z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3dfc7d34/summary.md) | [SVG](results/2026-11-29t04-47-12-916z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3dfc7d34/chart.svg) |
| 549 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t05-05-07-409z-lfm3-omni-2b-gguf-webgpu-warm-0e69feb3/summary.md) | [SVG](results/2026-11-29t05-05-07-409z-lfm3-omni-2b-gguf-webgpu-warm-0e69feb3/chart.svg) |
| 550 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | nl / nl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t05-16-55-977z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-66a62a7a/summary.md) | [SVG](results/2026-11-29t05-16-55-977z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-66a62a7a/chart.svg) |
| 551 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | nl / nl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t05-40-00-632z-lfm3-omni-2b-gguf-webgpu-warm-65cc2056/summary.md) | [SVG](results/2026-11-29t05-40-00-632z-lfm3-omni-2b-gguf-webgpu-warm-65cc2056/chart.svg) |
| 552 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | pl / pl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t05-55-41-641z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-f7cea098/summary.md) | [SVG](results/2026-11-29t05-55-41-641z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-f7cea098/chart.svg) |
| 553 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | pl / pl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t06-18-00-957z-lfm3-omni-2b-gguf-webgpu-warm-03877523/summary.md) | [SVG](results/2026-11-29t06-18-00-957z-lfm3-omni-2b-gguf-webgpu-warm-03877523/chart.svg) |
| 554 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t06-33-37-828z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-a6e5c627/summary.md) | [SVG](results/2026-11-29t06-33-37-828z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-a6e5c627/chart.svg) |
| 555 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t06-56-51-923z-lfm3-omni-2b-gguf-webgpu-warm-45d80892/summary.md) | [SVG](results/2026-11-29t06-56-51-923z-lfm3-omni-2b-gguf-webgpu-warm-45d80892/chart.svg) |
| 556 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t07-12-22-346z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-6a1ce05c/summary.md) | [SVG](results/2026-11-29t07-12-22-346z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-6a1ce05c/chart.svg) |
| 557 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t07-32-34-253z-lfm3-omni-2b-gguf-webgpu-warm-906b424b/summary.md) | [SVG](results/2026-11-29t07-32-34-253z-lfm3-omni-2b-gguf-webgpu-warm-906b424b/chart.svg) |
| 558 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | sv / sv-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t07-47-43-759z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3fc0400c/summary.md) | [SVG](results/2026-11-29t07-47-43-759z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-3fc0400c/chart.svg) |
| 559 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | sv / sv-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t08-09-10-314z-lfm3-omni-2b-gguf-webgpu-warm-692f7ce7/summary.md) | [SVG](results/2026-11-29t08-09-10-314z-lfm3-omni-2b-gguf-webgpu-warm-692f7ce7/chart.svg) |
| 560 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | tr / tr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t08-23-41-962z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-ce76476f/summary.md) | [SVG](results/2026-11-29t08-23-41-962z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-ce76476f/chart.svg) |
| 561 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | tr / tr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t08-42-33-981z-lfm3-omni-2b-gguf-webgpu-warm-06012f57/summary.md) | [SVG](results/2026-11-29t08-42-33-981z-lfm3-omni-2b-gguf-webgpu-warm-06012f57/chart.svg) |
| 562 · 2026-11-29 | lfm3-omni-2b-fusor-q7-cpu/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t09-35-09-027z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1a96fc66/summary.md) | [SVG](results/2026-11-29t09-35-09-027z-lfm3-omni-2b-fusor-q7-cpu-cpu-warm-1a96fc66/chart.svg) |
| 563 · 2026-11-29 | lfm3-omni-2b-gguf/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t09-58-46-886z-lfm3-omni-2b-gguf-webgpu-warm-99a5a6de/summary.md) | [SVG](results/2026-11-29t09-58-46-886z-lfm3-omni-2b-gguf-webgpu-warm-99a5a6de/chart.svg) |
| 564 · 2026-11-29 | sopro-v2-turbo/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t10-53-12-515z-sopro-v2-turbo-cpu-warm-f51b1afa/summary.md) | [SVG](results/2026-11-29t10-53-12-515z-sopro-v2-turbo-cpu-warm-f51b1afa/chart.svg) |
| 565 · 2026-11-29 | sopro-v2-turbo/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t11-18-28-218z-sopro-v2-turbo-webgpu-warm-77a8b331/summary.md) | [SVG](results/2026-11-29t11-18-28-218z-sopro-v2-turbo-webgpu-warm-77a8b331/chart.svg) |
| 566 · 2026-11-29 | sopro-v2-turbo/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t11-39-33-276z-sopro-v2-turbo-cpu-warm-2be8a70f/summary.md) | [SVG](results/2026-11-29t11-39-33-276z-sopro-v2-turbo-cpu-warm-2be8a70f/chart.svg) |
| 567 · 2026-11-29 | sopro-v2-turbo/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t12-02-15-939z-sopro-v2-turbo-webgpu-warm-cea29069/summary.md) | [SVG](results/2026-11-29t12-02-15-939z-sopro-v2-turbo-webgpu-warm-cea29069/chart.svg) |
| 568 · 2026-11-29 | sopro-v2-turbo/cpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t12-21-17-382z-sopro-v2-turbo-cpu-warm-78ec105a/summary.md) | [SVG](results/2026-11-29t12-21-17-382z-sopro-v2-turbo-cpu-warm-78ec105a/chart.svg) |
| 569 · 2026-11-29 | sopro-v2-turbo/webgpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t12-47-54-863z-sopro-v2-turbo-webgpu-warm-6f8d96b0/summary.md) | [SVG](results/2026-11-29t12-47-54-863z-sopro-v2-turbo-webgpu-warm-6f8d96b0/chart.svg) |
| 570 · 2026-11-29 | ming-3.0-tts-0.5b-fusor-mix-cpu/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t14-45-53-885z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-df33cbd7/summary.md) | [SVG](results/2026-11-29t14-45-53-885z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-df33cbd7/chart.svg) |
| 571 · 2026-11-29 | ming-3.0-tts-0.5b-gguf/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t15-19-17-730z-ming-3.0-tts-0.5b-gguf-webgpu-warm-78b06889/summary.md) | [SVG](results/2026-11-29t15-19-17-730z-ming-3.0-tts-0.5b-gguf-webgpu-warm-78b06889/chart.svg) |
| 572 · 2026-11-29 | ming-3.0-tts-0.5b-fusor-mix-cpu/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t19-04-14-597z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-29320081/summary.md) | [SVG](results/2026-11-29t19-04-14-597z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-29320081/chart.svg) |
| 573 · 2026-11-29 | ming-3.0-tts-0.5b-gguf/webgpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t19-54-20-150z-ming-3.0-tts-0.5b-gguf-webgpu-warm-eaa6f5de/summary.md) | [SVG](results/2026-11-29t19-54-20-150z-ming-3.0-tts-0.5b-gguf-webgpu-warm-eaa6f5de/chart.svg) |
| 574 · 2026-11-30 | ming-3.0-tts-0.5b-fusor-mix-cpu/cpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-29t23-50-37-250z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-361f3690/summary.md) | [SVG](results/2026-11-29t23-50-37-250z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-361f3690/chart.svg) |
| 575 · 2026-11-30 | ming-3.0-tts-0.5b-gguf/webgpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t00-23-22-179z-ming-3.0-tts-0.5b-gguf-webgpu-warm-51f919ce/summary.md) | [SVG](results/2026-11-30t00-23-22-179z-ming-3.0-tts-0.5b-gguf-webgpu-warm-51f919ce/chart.svg) |
| 576 · 2026-11-30 | ming-3.0-tts-0.5b-fusor-mix-cpu/cpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t05-17-42-786z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-97353aba/summary.md) | [SVG](results/2026-11-30t05-17-42-786z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-97353aba/chart.svg) |
| 577 · 2026-11-30 | ming-3.0-tts-0.5b-gguf/webgpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t06-00-05-866z-ming-3.0-tts-0.5b-gguf-webgpu-warm-2553e069/summary.md) | [SVG](results/2026-11-30t06-00-05-866z-ming-3.0-tts-0.5b-gguf-webgpu-warm-2553e069/chart.svg) |
| 578 · 2026-11-30 | ming-3.0-tts-0.5b-fusor-mix-cpu/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t10-16-31-230z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-9db15a8f/summary.md) | [SVG](results/2026-11-30t10-16-31-230z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-9db15a8f/chart.svg) |
| 579 · 2026-11-30 | ming-3.0-tts-0.5b-gguf/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t11-08-49-990z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d041eeb4/summary.md) | [SVG](results/2026-11-30t11-08-49-990z-ming-3.0-tts-0.5b-gguf-webgpu-warm-d041eeb4/chart.svg) |
| 580 · 2026-11-30 | ming-3.0-tts-0.5b-fusor-mix-cpu/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t14-52-40-692z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-e44eddf7/summary.md) | [SVG](results/2026-11-30t14-52-40-692z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-e44eddf7/chart.svg) |
| 581 · 2026-11-30 | ming-3.0-tts-0.5b-gguf/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t15-34-55-294z-ming-3.0-tts-0.5b-gguf-webgpu-warm-c66dc5da/summary.md) | [SVG](results/2026-11-30t15-34-55-294z-ming-3.0-tts-0.5b-gguf-webgpu-warm-c66dc5da/chart.svg) |
| 582 · 2026-11-30 | kokoro-82m/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t21-10-11-636z-kokoro-82m-cpu-warm-9c48f162/summary.md) | [SVG](results/2026-11-30t21-10-11-636z-kokoro-82m-cpu-warm-9c48f162/chart.svg) |
| 583 · 2026-11-30 | kokoro-82m/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t22-42-04-828z-kokoro-82m-webgpu-warm-b7ad55a4/summary.md) | [SVG](results/2026-11-30t22-42-04-828z-kokoro-82m-webgpu-warm-b7ad55a4/chart.svg) |
| 584 · 2026-12-01 | kokoro-82m/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-11-30t22-52-51-755z-kokoro-82m-cpu-warm-7386c157/summary.md) | [SVG](results/2026-11-30t22-52-51-755z-kokoro-82m-cpu-warm-7386c157/chart.svg) |
| 585 · 2026-12-01 | kokoro-82m/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t00-24-57-739z-kokoro-82m-webgpu-warm-118a1e99/summary.md) | [SVG](results/2026-12-01t00-24-57-739z-kokoro-82m-webgpu-warm-118a1e99/chart.svg) |
| 586 · 2026-12-01 | kokoro-82m/cpu | hi / hi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t00-35-21-118z-kokoro-82m-cpu-warm-aca09dc2/summary.md) | [SVG](results/2026-12-01t00-35-21-118z-kokoro-82m-cpu-warm-aca09dc2/chart.svg) |
| 587 · 2026-12-01 | kokoro-82m/webgpu | hi / hi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t02-21-56-402z-kokoro-82m-webgpu-warm-658fe511/summary.md) | [SVG](results/2026-12-01t02-21-56-402z-kokoro-82m-webgpu-warm-658fe511/chart.svg) |
| 588 · 2026-12-01 | kokoro-82m/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t02-34-45-713z-kokoro-82m-cpu-warm-b23ce6a6/summary.md) | [SVG](results/2026-12-01t02-34-45-713z-kokoro-82m-cpu-warm-b23ce6a6/chart.svg) |
| 589 · 2026-12-01 | kokoro-82m/webgpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t04-08-55-264z-kokoro-82m-webgpu-warm-c9b9cc6d/summary.md) | [SVG](results/2026-12-01t04-08-55-264z-kokoro-82m-webgpu-warm-c9b9cc6d/chart.svg) |
| 590 · 2026-12-01 | kokoro-82m/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t04-19-52-922z-kokoro-82m-cpu-warm-c26aefb6/summary.md) | [SVG](results/2026-12-01t04-19-52-922z-kokoro-82m-cpu-warm-c26aefb6/chart.svg) |
| 591 · 2026-12-01 | kokoro-82m/webgpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t06-15-23-904z-kokoro-82m-webgpu-warm-2002f583/summary.md) | [SVG](results/2026-12-01t06-15-23-904z-kokoro-82m-webgpu-warm-2002f583/chart.svg) |
| 592 · 2026-12-01 | kokoro-82m/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t06-29-13-862z-kokoro-82m-cpu-warm-03dbedb8/summary.md) | [SVG](results/2026-12-01t06-29-13-862z-kokoro-82m-cpu-warm-03dbedb8/chart.svg) |
| 593 · 2026-12-01 | kokoro-82m/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t07-58-26-031z-kokoro-82m-webgpu-warm-b1e1ae26/summary.md) | [SVG](results/2026-12-01t07-58-26-031z-kokoro-82m-webgpu-warm-b1e1ae26/chart.svg) |
| 594 · 2026-12-01 | kokoro-82m/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t08-10-18-659z-kokoro-82m-cpu-warm-ee6ba505/summary.md) | [SVG](results/2026-12-01t08-10-18-659z-kokoro-82m-cpu-warm-ee6ba505/chart.svg) |
| 595 · 2026-12-01 | kokoro-82m/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t10-08-58-583z-kokoro-82m-webgpu-warm-09b6fa1a/summary.md) | [SVG](results/2026-12-01t10-08-58-583z-kokoro-82m-webgpu-warm-09b6fa1a/chart.svg) |
| 596 · 2026-12-01 | zonos3-mini/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t11-25-44-405z-zonos3-mini-webgpu-warm-67701b0f/summary.md) | [SVG](results/2026-12-01t11-25-44-405z-zonos3-mini-webgpu-warm-67701b0f/chart.svg) |
| 597 · 2026-12-01 | zonos3-mini/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t11-33-37-519z-zonos3-mini-webgpu-warm-93b3c8ef/summary.md) | [SVG](results/2026-12-01t11-33-37-519z-zonos3-mini-webgpu-warm-93b3c8ef/chart.svg) |
| 598 · 2026-12-01 | zonos3-mini/webgpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t11-41-23-735z-zonos3-mini-webgpu-warm-a89efc9c/summary.md) | [SVG](results/2026-12-01t11-41-23-735z-zonos3-mini-webgpu-warm-a89efc9c/chart.svg) |
| 599 · 2026-12-01 | zonos3-mini/webgpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t11-48-52-576z-zonos3-mini-webgpu-warm-97ed6bc2/summary.md) | [SVG](results/2026-12-01t11-48-52-576z-zonos3-mini-webgpu-warm-97ed6bc2/chart.svg) |
| 600 · 2026-12-01 | zonos3-mini/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t11-56-48-112z-zonos3-mini-webgpu-warm-1b09c89a/summary.md) | [SVG](results/2026-12-01t11-56-48-112z-zonos3-mini-webgpu-warm-1b09c89a/chart.svg) |
| 601 · 2026-12-01 | zonos3-mini/webgpu | nl / nl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t12-04-38-311z-zonos3-mini-webgpu-warm-2361edc6/summary.md) | [SVG](results/2026-12-01t12-04-38-311z-zonos3-mini-webgpu-warm-2361edc6/chart.svg) |
| 602 · 2026-12-01 | zonos3-mini/webgpu | pl / pl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t12-11-34-461z-zonos3-mini-webgpu-warm-49a5be30/summary.md) | [SVG](results/2026-12-01t12-11-34-461z-zonos3-mini-webgpu-warm-49a5be30/chart.svg) |
| 603 · 2026-12-01 | zonos3-mini/webgpu | ru / ru-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t12-18-58-253z-zonos3-mini-webgpu-warm-1fbeb04c/summary.md) | [SVG](results/2026-12-01t12-18-58-253z-zonos3-mini-webgpu-warm-1fbeb04c/chart.svg) |
| 604 · 2026-12-01 | zonos3-mini/webgpu | sv / sv-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t12-26-51-969z-zonos3-mini-webgpu-warm-d6e64539/summary.md) | [SVG](results/2026-12-01t12-26-51-969z-zonos3-mini-webgpu-warm-d6e64539/chart.svg) |
| 605 · 2026-12-01 | zonos3-mini/webgpu | tr / tr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t12-33-28-111z-zonos3-mini-webgpu-warm-0316d76c/summary.md) | [SVG](results/2026-12-01t12-33-28-111z-zonos3-mini-webgpu-warm-0316d76c/chart.svg) |
| 606 · 2026-12-01 | zonos3-mini/webgpu | uk / uk-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t12-40-15-798z-zonos3-mini-webgpu-warm-a1bf790a/summary.md) | [SVG](results/2026-12-01t12-40-15-798z-zonos3-mini-webgpu-warm-a1bf790a/chart.svg) |
| 607 · 2026-12-01 | zonos3-mini/webgpu | cs / cs-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t12-48-24-428z-zonos3-mini-webgpu-warm-6d42e6bf/summary.md) | [SVG](results/2026-12-01t12-48-24-428z-zonos3-mini-webgpu-warm-6d42e6bf/chart.svg) |
| 608 · 2026-12-01 | zonos3-mini/webgpu | da / da-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t12-55-16-080z-zonos3-mini-webgpu-warm-3045820d/summary.md) | [SVG](results/2026-12-01t12-55-16-080z-zonos3-mini-webgpu-warm-3045820d/chart.svg) |
| 609 · 2026-12-01 | zonos3-mini/webgpu | fi / fi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t13-01-31-410z-zonos3-mini-webgpu-warm-ef45ac4d/summary.md) | [SVG](results/2026-12-01t13-01-31-410z-zonos3-mini-webgpu-warm-ef45ac4d/chart.svg) |
| 610 · 2026-12-01 | zonos3-mini/webgpu | el / el-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t13-08-50-357z-zonos3-mini-webgpu-warm-81a0a354/summary.md) | [SVG](results/2026-12-01t13-08-50-357z-zonos3-mini-webgpu-warm-81a0a354/chart.svg) |
| 611 · 2026-12-01 | zonos3-mini/webgpu | hu / hu-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t13-17-48-217z-zonos3-mini-webgpu-warm-4d02170e/summary.md) | [SVG](results/2026-12-01t13-17-48-217z-zonos3-mini-webgpu-warm-4d02170e/chart.svg) |
| 612 · 2026-12-01 | zonos3-mini/webgpu | ro / ro-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t13-24-51-689z-zonos3-mini-webgpu-warm-af2acd0c/summary.md) | [SVG](results/2026-12-01t13-24-51-689z-zonos3-mini-webgpu-warm-af2acd0c/chart.svg) |
| 613 · 2026-12-01 | zonos3-mini/webgpu | sk / sk-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t13-32-29-159z-zonos3-mini-webgpu-warm-9c94c161/summary.md) | [SVG](results/2026-12-01t13-32-29-159z-zonos3-mini-webgpu-warm-9c94c161/chart.svg) |
| 614 · 2026-12-01 | zonos3-mini/webgpu | bg / bg-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t13-39-27-660z-zonos3-mini-webgpu-warm-a649c358/summary.md) | [SVG](results/2026-12-01t13-39-27-660z-zonos3-mini-webgpu-warm-a649c358/chart.svg) |
| 615 · 2026-12-01 | zonos3-mini/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t13-47-39-416z-zonos3-mini-webgpu-warm-5ee980d7/summary.md) | [SVG](results/2026-12-01t13-47-39-416z-zonos3-mini-webgpu-warm-5ee980d7/chart.svg) |
| 616 · 2026-12-01 | zonos3-mini/webgpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t13-53-37-463z-zonos3-mini-webgpu-warm-850f006a/summary.md) | [SVG](results/2026-12-01t13-53-37-463z-zonos3-mini-webgpu-warm-850f006a/chart.svg) |
| 617 · 2026-12-01 | zonos3-mini/webgpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t14-00-59-930z-zonos3-mini-webgpu-warm-ac5c1c28/summary.md) | [SVG](results/2026-12-01t14-00-59-930z-zonos3-mini-webgpu-warm-ac5c1c28/chart.svg) |
| 618 · 2026-12-01 | zonos3-mini/webgpu | ar / ar-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t14-07-22-056z-zonos3-mini-webgpu-warm-5eb1b07c/summary.md) | [SVG](results/2026-12-01t14-07-22-056z-zonos3-mini-webgpu-warm-5eb1b07c/chart.svg) |
| 619 · 2026-12-01 | zonos3-mini/webgpu | he / he-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t14-16-32-290z-zonos3-mini-webgpu-warm-e90ad3e0/summary.md) | [SVG](results/2026-12-01t14-16-32-290z-zonos3-mini-webgpu-warm-e90ad3e0/chart.svg) |
| 620 · 2026-12-01 | zonos3-mini/webgpu | vi / vi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t14-23-09-408z-zonos3-mini-webgpu-warm-863929dc/summary.md) | [SVG](results/2026-12-01t14-23-09-408z-zonos3-mini-webgpu-warm-863929dc/chart.svg) |
| 621 · 2026-12-01 | zonos3-mini/webgpu | id / id-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t14-29-17-518z-zonos3-mini-webgpu-warm-21c057f0/summary.md) | [SVG](results/2026-12-01t14-29-17-518z-zonos3-mini-webgpu-warm-21c057f0/chart.svg) |
| 622 · 2026-12-01 | zonos3-mini/webgpu | hi / hi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369/summary.md) | [SVG](results/2026-12-01t14-36-47-853z-zonos3-mini-webgpu-warm-5b66c369/chart.svg) |
| 623 · 2026-12-01 | zonos3-mini/webgpu | bn / bn-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t14-44-48-758z-zonos3-mini-webgpu-warm-e26135ad/summary.md) | [SVG](results/2026-12-01t14-44-48-758z-zonos3-mini-webgpu-warm-e26135ad/chart.svg) |
| 624 · 2026-12-01 | zonos3-mini/webgpu | te / te-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8/summary.md) | [SVG](results/2026-12-01t14-52-15-554z-zonos3-mini-webgpu-warm-616408a8/chart.svg) |
| 625 · 2026-12-01 | zonos3-mini/webgpu | gu / gu-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc/summary.md) | [SVG](results/2026-12-01t15-00-28-788z-zonos3-mini-webgpu-warm-369469dc/chart.svg) |
| 626 · 2026-12-01 | zonos3-mini/webgpu | ml / ml-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t15-07-42-857z-zonos3-mini-webgpu-warm-605e49e2/summary.md) | [SVG](results/2026-12-01t15-07-42-857z-zonos3-mini-webgpu-warm-605e49e2/chart.svg) |
| 627 · 2026-12-01 | fun-cosyvoice3-0.5b-2512/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t16-27-40-482z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d9e83abd/summary.md) | [SVG](results/2026-12-01t16-27-40-482z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d9e83abd/chart.svg) |
| 628 · 2026-12-01 | fun-cosyvoice3-0.5b-2512/webgpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t17-42-27-798z-fun-cosyvoice3-0.5b-2512-webgpu-warm-e8827e95/summary.md) | [SVG](results/2026-12-01t17-42-27-798z-fun-cosyvoice3-0.5b-2512-webgpu-warm-e8827e95/chart.svg) |
| 629 · 2026-12-01 | fun-cosyvoice3-0.5b-2512/webgpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t19-30-45-881z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d8edd7ac/summary.md) | [SVG](results/2026-12-01t19-30-45-881z-fun-cosyvoice3-0.5b-2512-webgpu-warm-d8edd7ac/chart.svg) |
| 630 · 2026-12-01 | fun-cosyvoice3-0.5b-2512/webgpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t20-46-36-094z-fun-cosyvoice3-0.5b-2512-webgpu-warm-979c2c2f/summary.md) | [SVG](results/2026-12-01t20-46-36-094z-fun-cosyvoice3-0.5b-2512-webgpu-warm-979c2c2f/chart.svg) |
| 631 · 2026-12-01 | fun-cosyvoice3-0.5b-2512/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t21-57-54-651z-fun-cosyvoice3-0.5b-2512-webgpu-warm-50f80f32/summary.md) | [SVG](results/2026-12-01t21-57-54-651z-fun-cosyvoice3-0.5b-2512-webgpu-warm-50f80f32/chart.svg) |
| 632 · 2026-12-02 | fun-cosyvoice3-0.5b-2512/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-01t23-08-17-491z-fun-cosyvoice3-0.5b-2512-webgpu-warm-11637fa0/summary.md) | [SVG](results/2026-12-01t23-08-17-491z-fun-cosyvoice3-0.5b-2512-webgpu-warm-11637fa0/chart.svg) |
| 633 · 2026-12-02 | fun-cosyvoice3-0.5b-2512/webgpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-02t00-15-01-302z-fun-cosyvoice3-0.5b-2512-webgpu-warm-0fd1631c/summary.md) | [SVG](results/2026-12-02t00-15-01-302z-fun-cosyvoice3-0.5b-2512-webgpu-warm-0fd1631c/chart.svg) |
| 634 · 2026-12-02 | fun-cosyvoice3-0.5b-2512/webgpu | ru / ru-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-02t01-24-55-358z-fun-cosyvoice3-0.5b-2512-webgpu-warm-5935d36b/summary.md) | [SVG](results/2026-12-02t01-24-55-358z-fun-cosyvoice3-0.5b-2512-webgpu-warm-5935d36b/chart.svg) |
| 635 · 2026-12-07 | tiny-voca-english/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | error | [Report](results/2026-12-07t12-55-59-268z-tiny-voca-english-cpu-warm-dc908613/summary.md) | [SVG](results/2026-12-07t12-55-59-268z-tiny-voca-english-cpu-warm-dc908613/chart.svg) |
| 636 · 2026-12-07 | tiny-voca-english/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-07t12-58-01-698z-tiny-voca-english-cpu-warm-e03cae53/summary.md) | [SVG](results/2026-12-07t12-58-01-698z-tiny-voca-english-cpu-warm-e03cae53/chart.svg) |
| 637 · 2026-12-07 | wilga-en/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-07t13-04-06-404z-wilga-en-cpu-warm-01521c67/summary.md) | [SVG](results/2026-12-07t13-04-06-404z-wilga-en-cpu-warm-01521c67/chart.svg) |
| 638 · 2026-12-07 | smollertts/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-07t13-45-30-682z-smollertts-cpu-warm-03c0ab83/summary.md) | [SVG](results/2026-12-07t13-45-30-682z-smollertts-cpu-warm-03c0ab83/chart.svg) |
| 639 · 2026-12-07 | kale-tts-1-tiny-int8/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-07t13-58-52-265z-kale-tts-1-tiny-int8-cpu-warm-85556f1c/summary.md) | [SVG](results/2026-12-07t13-58-52-265z-kale-tts-1-tiny-int8-cpu-warm-85556f1c/chart.svg) |
| 640 · 2026-12-07 | pawp-tts-1p5m/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-07t14-12-42-295z-pawp-tts-1p5m-cpu-warm-a4fea1ae/summary.md) | [SVG](results/2026-12-07t14-12-42-295z-pawp-tts-1p5m-cpu-warm-a4fea1ae/chart.svg) |
| 641 · 2026-12-07 | nano-edge-tts-standalone-v23/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-07t14-16-14-548z-nano-edge-tts-standalone-v23-cpu-warm-3f6cec60/summary.md) | [SVG](results/2026-12-07t14-16-14-548z-nano-edge-tts-standalone-v23-cpu-warm-3f6cec60/chart.svg) |
| 642 · 2026-12-07 | paradee-8m-v13-int8/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-07t14-20-29-041z-paradee-8m-v13-int8-cpu-warm-0a53c5f0/summary.md) | [SVG](results/2026-12-07t14-20-29-041z-paradee-8m-v13-int8-cpu-warm-0a53c5f0/chart.svg) |
| 643 · 2026-12-07 | nano-edge-tts-kokoro-v1/cpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-07t14-28-54-935z-nano-edge-tts-kokoro-v1-cpu-warm-cd28ff37/summary.md) | [SVG](results/2026-12-07t14-28-54-935z-nano-edge-tts-kokoro-v1-cpu-warm-cd28ff37/chart.svg) |
| 644 · 2026-12-07 | tiny-voca-indic-30m/cpu | hi / hi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-07t15-26-08-706z-tiny-voca-indic-30m-cpu-warm-65fbbe79/summary.md) | [SVG](results/2026-12-07t15-26-08-706z-tiny-voca-indic-30m-cpu-warm-65fbbe79/chart.svg) |
| 645 · 2026-12-07 | lux-tts-int8/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-07t15-54-50-834z-lux-tts-int8-cpu-warm-3cce8b0c/summary.md) | [SVG](results/2026-12-07t15-54-50-834z-lux-tts-int8-cpu-warm-3cce8b0c/chart.svg) |
| 646 · 2026-12-07 | aria-it/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-07t23-35-31-294z-aria-it-cpu-warm-220a7759/summary.md) | [SVG](results/2026-12-07t23-35-31-294z-aria-it-cpu-warm-220a7759/chart.svg) |
| 647 · 2026-12-07 | tiny-voca-vi/cpu | vi / vi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-07t23-43-27-638z-tiny-voca-vi-cpu-warm-05dd7828/summary.md) | [SVG](results/2026-12-07t23-43-27-638z-tiny-voca-vi-cpu-warm-05dd7828/chart.svg) |
| 648 · 2026-12-07 | tiny-voca-zh-xiaoliukuailiu/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-07t23-44-58-544z-tiny-voca-zh-xiaoliukuailiu-cpu-warm-f7f707ec/summary.md) | [SVG](results/2026-12-07t23-44-58-544z-tiny-voca-zh-xiaoliukuailiu-cpu-warm-f7f707ec/chart.svg) |
| 649 · 2026-12-07 | tiny-vanya/cpu | ru / ru-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-07t23-46-45-617z-tiny-vanya-cpu-warm-579eff17/summary.md) | [SVG](results/2026-12-07t23-46-45-617z-tiny-vanya-cpu-warm-579eff17/chart.svg) |
| 650 · 2026-12-08 | tiny-vanya/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-07t23-54-38-563z-tiny-vanya-cpu-warm-a257c1f6/summary.md) | [SVG](results/2026-12-07t23-54-38-563z-tiny-vanya-cpu-warm-a257c1f6/chart.svg) |
| 651 · 2026-12-08 | pitput/cpu | he / he-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-08t00-01-16-895z-pitput-cpu-warm-37a7e4f0/summary.md) | [SVG](results/2026-12-08t00-01-16-895z-pitput-cpu-warm-37a7e4f0/chart.svg) |
| 652 · 2026-12-10 | phonon-40m-ar/cpu | ar / ar-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t21-36-06-355z-phonon-40m-ar-cpu-warm-c9277177/summary.md) | [SVG](results/2026-12-10t21-36-06-355z-phonon-40m-ar-cpu-warm-c9277177/chart.svg) |
| 653 · 2026-12-10 | phonon-40m-nl/cpu | nl / nl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t21-47-31-664z-phonon-40m-nl-cpu-warm-b9350f22/summary.md) | [SVG](results/2026-12-10t21-47-31-664z-phonon-40m-nl-cpu-warm-b9350f22/chart.svg) |
| 654 · 2026-12-10 | phonon-40m-fi/cpu | fi / fi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t21-57-32-889z-phonon-40m-fi-cpu-warm-507bdb04/summary.md) | [SVG](results/2026-12-10t21-57-32-889z-phonon-40m-fi-cpu-warm-507bdb04/chart.svg) |
| 655 · 2026-12-10 | phonon-40m-hi/cpu | hi / hi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t22-08-15-217z-phonon-40m-hi-cpu-warm-d522b95b/summary.md) | [SVG](results/2026-12-10t22-08-15-217z-phonon-40m-hi-cpu-warm-d522b95b/chart.svg) |
| 656 · 2026-12-10 | phonon-40m-it/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t22-18-32-908z-phonon-40m-it-cpu-warm-d83b6e17/summary.md) | [SVG](results/2026-12-10t22-18-32-908z-phonon-40m-it-cpu-warm-d83b6e17/chart.svg) |
| 657 · 2026-12-10 | phonon-40m-ja/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t22-27-48-881z-phonon-40m-ja-cpu-warm-cdf6be71/summary.md) | [SVG](results/2026-12-10t22-27-48-881z-phonon-40m-ja-cpu-warm-cdf6be71/chart.svg) |
| 658 · 2026-12-10 | phonon-40m-ko/cpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t22-37-35-030z-phonon-40m-ko-cpu-warm-2ff836e6/summary.md) | [SVG](results/2026-12-10t22-37-35-030z-phonon-40m-ko-cpu-warm-2ff836e6/chart.svg) |
| 659 · 2026-12-10 | phonon-40m-no/cpu | nb / nb-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t22-45-58-649z-phonon-40m-no-cpu-warm-d52439ff/summary.md) | [SVG](results/2026-12-10t22-45-58-649z-phonon-40m-no-cpu-warm-d52439ff/chart.svg) |
| 660 · 2026-12-10 | phonon-40m-pl/cpu | pl / pl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t22-54-23-287z-phonon-40m-pl-cpu-warm-51f32fce/summary.md) | [SVG](results/2026-12-10t22-54-23-287z-phonon-40m-pl-cpu-warm-51f32fce/chart.svg) |
| 661 · 2026-12-10 | phonon-40m-sv/cpu | sv / sv-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-10t23-04-38-750z-phonon-40m-sv-cpu-warm-9958526a/summary.md) | [SVG](results/2026-12-10t23-04-38-750z-phonon-40m-sv-cpu-warm-9958526a/chart.svg) |
| 662 · 2026-12-15 | sano-web-vietnamese-nano/cpu | vi / vi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-48-25-354z-sano-web-vietnamese-nano-cpu-warm-2a758b02/summary.md) | [SVG](results/2026-12-15t21-48-25-354z-sano-web-vietnamese-nano-cpu-warm-2a758b02/chart.svg) |
| 663 · 2026-12-15 | sano-web-french-nano/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-49-30-580z-sano-web-french-nano-cpu-warm-5018bfff/summary.md) | [SVG](results/2026-12-15t21-49-30-580z-sano-web-french-nano-cpu-warm-5018bfff/chart.svg) |
| 664 · 2026-12-15 | sano-web-german-nano/cpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-50-47-944z-sano-web-german-nano-cpu-warm-221163cb/summary.md) | [SVG](results/2026-12-15t21-50-47-944z-sano-web-german-nano-cpu-warm-221163cb/chart.svg) |
| 665 · 2026-12-15 | sano-web-hfc-nano/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-52-12-324z-sano-web-hfc-nano-cpu-warm-5bdaf41f/summary.md) | [SVG](results/2026-12-15t21-52-12-324z-sano-web-hfc-nano-cpu-warm-5bdaf41f/chart.svg) |
| 666 · 2026-12-15 | sano-web-indonesian-nano/cpu | id / id-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-53-15-001z-sano-web-indonesian-nano-cpu-warm-9a4c0408/summary.md) | [SVG](results/2026-12-15t21-53-15-001z-sano-web-indonesian-nano-cpu-warm-9a4c0408/chart.svg) |
| 667 · 2026-12-15 | sano-web-russian-nano/cpu | ru / ru-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-54-46-876z-sano-web-russian-nano-cpu-warm-54bc1b44/summary.md) | [SVG](results/2026-12-15t21-54-46-876z-sano-web-russian-nano-cpu-warm-54bc1b44/chart.svg) |
| 668 · 2026-12-15 | sano-web-amy-nano/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-56-03-720z-sano-web-amy-nano-cpu-warm-95783452/summary.md) | [SVG](results/2026-12-15t21-56-03-720z-sano-web-amy-nano-cpu-warm-95783452/chart.svg) |
| 669 · 2026-12-15 | sano-web-heartnano-dsp/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-57-09-691z-sano-web-heartnano-dsp-cpu-warm-f4955716/summary.md) | [SVG](results/2026-12-15t21-57-09-691z-sano-web-heartnano-dsp-cpu-warm-f4955716/chart.svg) |
| 670 · 2026-12-15 | sano-web-italian-nano/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-58-10-060z-sano-web-italian-nano-cpu-warm-4310a3a8/summary.md) | [SVG](results/2026-12-15t21-58-10-060z-sano-web-italian-nano-cpu-warm-4310a3a8/chart.svg) |
| 671 · 2026-12-15 | sano-web-kristin-nano/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t21-59-11-884z-sano-web-kristin-nano-cpu-warm-001dc08e/summary.md) | [SVG](results/2026-12-15t21-59-11-884z-sano-web-kristin-nano-cpu-warm-001dc08e/chart.svg) |
| 672 · 2026-12-15 | sano-web-en-hfc-26k/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-00-11-280z-sano-web-en-hfc-26k-cpu-warm-fb93ca6c/summary.md) | [SVG](results/2026-12-15t22-00-11-280z-sano-web-en-hfc-26k-cpu-warm-fb93ca6c/chart.svg) |
| 673 · 2026-12-15 | sano-web-spanish-nano/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-00-38-236z-sano-web-spanish-nano-cpu-warm-e06ae174/summary.md) | [SVG](results/2026-12-15t22-00-38-236z-sano-web-spanish-nano-cpu-warm-e06ae174/chart.svg) |
| 674 · 2026-12-15 | sano-web-nepali-nano/cpu | ne / ne-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-01-42-570z-sano-web-nepali-nano-cpu-warm-e4752351/summary.md) | [SVG](results/2026-12-15t22-01-42-570z-sano-web-nepali-nano-cpu-warm-e4752351/chart.svg) |
| 675 · 2026-12-15 | sano-web-hindi-nano/cpu | hi / hi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-02-50-981z-sano-web-hindi-nano-cpu-warm-c1d527e1/summary.md) | [SVG](results/2026-12-15t22-02-50-981z-sano-web-hindi-nano-cpu-warm-c1d527e1/chart.svg) |
| 676 · 2026-12-15 | sano-web-russian-tiny/cpu | ru / ru-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-04-11-927z-sano-web-russian-tiny-cpu-warm-5da120ac/summary.md) | [SVG](results/2026-12-15t22-04-11-927z-sano-web-russian-tiny-cpu-warm-5da120ac/chart.svg) |
| 677 · 2026-12-15 | sano-web-portuguese-tiny/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-09-29-127z-sano-web-portuguese-tiny-cpu-warm-cd27e84c/summary.md) | [SVG](results/2026-12-15t22-09-29-127z-sano-web-portuguese-tiny-cpu-warm-cd27e84c/chart.svg) |
| 678 · 2026-12-15 | sano-web-romanian-tiny/cpu | ro / ro-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-14-51-926z-sano-web-romanian-tiny-cpu-warm-8ca5de24/summary.md) | [SVG](results/2026-12-15t22-14-51-926z-sano-web-romanian-tiny-cpu-warm-8ca5de24/chart.svg) |
| 679 · 2026-12-15 | sano-web-spanish-tiny/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-20-11-547z-sano-web-spanish-tiny-cpu-warm-41de72fe/summary.md) | [SVG](results/2026-12-15t22-20-11-547z-sano-web-spanish-tiny-cpu-warm-41de72fe/chart.svg) |
| 680 · 2026-12-15 | sano-web-turkish-tiny/cpu | tr / tr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-24-55-975z-sano-web-turkish-tiny-cpu-warm-40444408/summary.md) | [SVG](results/2026-12-15t22-24-55-975z-sano-web-turkish-tiny-cpu-warm-40444408/chart.svg) |
| 681 · 2026-12-15 | sano-web-czech-tiny/cpu | cs / cs-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-30-10-497z-sano-web-czech-tiny-cpu-warm-03fc9620/summary.md) | [SVG](results/2026-12-15t22-30-10-497z-sano-web-czech-tiny-cpu-warm-03fc9620/chart.svg) |
| 682 · 2026-12-15 | sano-web-german-tiny/cpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-37-20-270z-sano-web-german-tiny-cpu-warm-df3e64ce/summary.md) | [SVG](results/2026-12-15t22-37-20-270z-sano-web-german-tiny-cpu-warm-df3e64ce/chart.svg) |
| 683 · 2026-12-15 | sano-web-italian-tiny/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-42-34-224z-sano-web-italian-tiny-cpu-warm-eba097d4/summary.md) | [SVG](results/2026-12-15t22-42-34-224z-sano-web-italian-tiny-cpu-warm-eba097d4/chart.svg) |
| 684 · 2026-12-15 | sano-web-romanian/cpu | ro / ro-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t22-48-19-975z-sano-web-romanian-cpu-warm-ece94f79/summary.md) | [SVG](results/2026-12-15t22-48-19-975z-sano-web-romanian-cpu-warm-ece94f79/chart.svg) |
| 685 · 2026-12-15 | sano-web-polish/cpu | pl / pl-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t23-04-58-554z-sano-web-polish-cpu-warm-f5e63814/summary.md) | [SVG](results/2026-12-15t23-04-58-554z-sano-web-polish-cpu-warm-f5e63814/chart.svg) |
| 686 · 2026-12-15 | sano-web-spanish/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t23-21-48-331z-sano-web-spanish-cpu-warm-ba1d9568/summary.md) | [SVG](results/2026-12-15t23-21-48-331z-sano-web-spanish-cpu-warm-ba1d9568/chart.svg) |
| 687 · 2026-12-15 | sano-web-german/cpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t23-35-59-056z-sano-web-german-cpu-warm-ccbaca72/summary.md) | [SVG](results/2026-12-15t23-35-59-056z-sano-web-german-cpu-warm-ccbaca72/chart.svg) |
| 688 · 2026-12-16 | sano-web-indonesian/cpu | id / id-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-15t23-48-22-761z-sano-web-indonesian-cpu-warm-fe6e9017/summary.md) | [SVG](results/2026-12-15t23-48-22-761z-sano-web-indonesian-cpu-warm-fe6e9017/chart.svg) |
| 689 · 2026-12-16 | sano-web-czech/cpu | cs / cs-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t00-06-44-582z-sano-web-czech-cpu-warm-69c183e6/summary.md) | [SVG](results/2026-12-16t00-06-44-582z-sano-web-czech-cpu-warm-69c183e6/chart.svg) |
| 690 · 2026-12-16 | sano-web-french/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t00-25-01-026z-sano-web-french-cpu-warm-7b5098aa/summary.md) | [SVG](results/2026-12-16t00-25-01-026z-sano-web-french-cpu-warm-7b5098aa/chart.svg) |
| 691 · 2026-12-16 | sano-web-chinese-xiaoya/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t00-37-25-640z-sano-web-chinese-xiaoya-cpu-warm-e0645d25/summary.md) | [SVG](results/2026-12-16t00-37-25-640z-sano-web-chinese-xiaoya-cpu-warm-e0645d25/chart.svg) |
| 692 · 2026-12-16 | sano-web-portuguese/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t00-54-24-078z-sano-web-portuguese-cpu-warm-ef88ed66/summary.md) | [SVG](results/2026-12-16t00-54-24-078z-sano-web-portuguese-cpu-warm-ef88ed66/chart.svg) |
| 693 · 2026-12-16 | sano-web-arabic/cpu | ar / ar-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t01-09-58-166z-sano-web-arabic-cpu-warm-507b8226/summary.md) | [SVG](results/2026-12-16t01-09-58-166z-sano-web-arabic-cpu-warm-507b8226/chart.svg) |
| 694 · 2026-12-16 | sano-web-vietnamese/cpu | vi / vi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t01-33-41-690z-sano-web-vietnamese-cpu-warm-0b8b7238/summary.md) | [SVG](results/2026-12-16t01-33-41-690z-sano-web-vietnamese-cpu-warm-0b8b7238/chart.svg) |
| 695 · 2026-12-16 | sano-web-nepali/cpu | ne / ne-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t01-44-19-279z-sano-web-nepali-cpu-warm-3bf34a8d/summary.md) | [SVG](results/2026-12-16t01-44-19-279z-sano-web-nepali-cpu-warm-3bf34a8d/chart.svg) |
| 696 · 2026-12-16 | sano-web-turkish/cpu | tr / tr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t01-53-48-309z-sano-web-turkish-cpu-warm-cbb633b8/summary.md) | [SVG](results/2026-12-16t01-53-48-309z-sano-web-turkish-cpu-warm-cbb633b8/chart.svg) |
| 697 · 2026-12-16 | sano-web-hindi/cpu | hi / hi-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t02-07-47-309z-sano-web-hindi-cpu-warm-75595797/summary.md) | [SVG](results/2026-12-16t02-07-47-309z-sano-web-hindi-cpu-warm-75595797/chart.svg) |
| 698 · 2026-12-16 | sano-web-russian/cpu | ru / ru-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t02-19-02-736z-sano-web-russian-cpu-warm-9543c2a2/summary.md) | [SVG](results/2026-12-16t02-19-02-736z-sano-web-russian-cpu-warm-9543c2a2/chart.svg) |
| 699 · 2026-12-16 | sano-web-italian/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-16t02-33-33-637z-sano-web-italian-cpu-warm-2263c4ef/summary.md) | [SVG](results/2026-12-16t02-33-33-637z-sano-web-italian-cpu-warm-2263c4ef/chart.svg) |
| 700 · 2026-12-18 | reverb-tts-int4/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-18t00-43-48-875z-reverb-tts-int4-webgpu-warm-3fe39a17/summary.md) | [SVG](results/2026-12-18t00-43-48-875z-reverb-tts-int4-webgpu-warm-3fe39a17/chart.svg) |
| 701 · 2026-12-18 | reverb-tts-int4/webgpu | de / de-article-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-18t01-07-24-869z-reverb-tts-int4-webgpu-warm-e8f3a4b8/summary.md) | [SVG](results/2026-12-18t01-07-24-869z-reverb-tts-int4-webgpu-warm-e8f3a4b8/chart.svg) |
| 702 · 2026-12-18 | reverb-tts-int4/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-18t01-36-27-455z-reverb-tts-int4-webgpu-warm-bf92b27c/summary.md) | [SVG](results/2026-12-18t01-36-27-455z-reverb-tts-int4-webgpu-warm-bf92b27c/chart.svg) |
| 703 · 2026-12-18 | reverb-tts-int4/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-18t02-01-16-913z-reverb-tts-int4-webgpu-warm-59c058fa/summary.md) | [SVG](results/2026-12-18t02-01-16-913z-reverb-tts-int4-webgpu-warm-59c058fa/chart.svg) |
| 704 · 2026-12-18 | reverb-tts-int4/webgpu | it / it-article-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-18t02-23-57-788z-reverb-tts-int4-webgpu-warm-cc1b8b65/summary.md) | [SVG](results/2026-12-18t02-23-57-788z-reverb-tts-int4-webgpu-warm-cc1b8b65/chart.svg) |
| 705 · 2026-12-18 | reverb-tts-int4/webgpu | pl / pl-article-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-18t02-52-25-546z-reverb-tts-int4-webgpu-warm-13e1e390/summary.md) | [SVG](results/2026-12-18t02-52-25-546z-reverb-tts-int4-webgpu-warm-13e1e390/chart.svg) |
| 706 · 2026-12-18 | reverb-tts-int4/webgpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v1 | measured | [Report](results/2026-12-18t03-16-21-813z-reverb-tts-int4-webgpu-warm-9f42abc1/summary.md) | [SVG](results/2026-12-18t03-16-21-813z-reverb-tts-int4-webgpu-warm-9f42abc1/chart.svg) |
| 707 · 2026-12-23 | neutts-2e-local-q8/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t02-54-39-963z-neutts-2e-local-q8-cpu-warm-77cb7146/summary.md) | [SVG](results/2026-12-23t02-54-39-963z-neutts-2e-local-q8-cpu-warm-77cb7146/chart.svg) |
| 708 · 2026-12-23 | neutts-air-q4/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t03-31-57-464z-neutts-air-q4-cpu-warm-0823569c/summary.md) | [SVG](results/2026-12-23t03-31-57-464z-neutts-air-q4-cpu-warm-0823569c/chart.svg) |
| 709 · 2026-12-23 | neutts-nano-q4/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t04-16-42-947z-neutts-nano-q4-cpu-warm-70eaf40c/summary.md) | [SVG](results/2026-12-23t04-16-42-947z-neutts-nano-q4-cpu-warm-70eaf40c/chart.svg) |
| 710 · 2026-12-23 | neutts-nano-french-q8/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t06-48-30-491z-neutts-nano-french-q8-cpu-warm-4f4de598/summary.md) | [SVG](results/2026-12-23t06-48-30-491z-neutts-nano-french-q8-cpu-warm-4f4de598/chart.svg) |
| 711 · 2026-12-23 | neutts-nano-german-q8/cpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t07-24-03-864z-neutts-nano-german-q8-cpu-warm-70574a66/summary.md) | [SVG](results/2026-12-23t07-24-03-864z-neutts-nano-german-q8-cpu-warm-70574a66/chart.svg) |
| 712 · 2026-12-23 | neutts-nano-spanish-q8/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | error | [Report](results/2026-12-23t08-00-49-483z-neutts-nano-spanish-q8-cpu-warm-2b2d228b/summary.md) | [SVG](results/2026-12-23t08-00-49-483z-neutts-nano-spanish-q8-cpu-warm-2b2d228b/chart.svg) |
| 713 · 2026-12-23 | neutts-nano-spanish-q8/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667/summary.md) | [SVG](results/2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667/chart.svg) |
| 714 · 2026-12-23 | neutts-mini-1/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t17-34-28-236z-neutts-mini-1-cpu-warm-9802469c/summary.md) | [SVG](results/2026-12-23t17-34-28-236z-neutts-mini-1-cpu-warm-9802469c/chart.svg) |
| 715 · 2026-12-23 | neutts-mini-1/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t18-02-31-681z-neutts-mini-1-cpu-warm-51030eae/summary.md) | [SVG](results/2026-12-23t18-02-31-681z-neutts-mini-1-cpu-warm-51030eae/chart.svg) |
| 716 · 2026-12-23 | neutts-mini-1/cpu | de / de-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t18-38-10-675z-neutts-mini-1-cpu-warm-e0b880e0/summary.md) | [SVG](results/2026-12-23t18-38-10-675z-neutts-mini-1-cpu-warm-e0b880e0/chart.svg) |
| 717 · 2026-12-23 | neutts-mini-1/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t19-10-01-770z-neutts-mini-1-cpu-warm-5da2cfd8/summary.md) | [SVG](results/2026-12-23t19-10-01-770z-neutts-mini-1-cpu-warm-5da2cfd8/chart.svg) |
| 718 · 2026-12-23 | neutts-mini-1/cpu | pt-BR / pt-br-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t19-44-38-747z-neutts-mini-1-cpu-warm-140f1a64/summary.md) | [SVG](results/2026-12-23t19-44-38-747z-neutts-mini-1-cpu-warm-140f1a64/chart.svg) |
| 719 · 2026-12-23 | neutts-mini-1/cpu | it / it-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t20-20-57-417z-neutts-mini-1-cpu-warm-a042030a/summary.md) | [SVG](results/2026-12-23t20-20-57-417z-neutts-mini-1-cpu-warm-a042030a/chart.svg) |
| 720 · 2026-12-23 | neutts-mini-1/cpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t20-57-07-194z-neutts-mini-1-cpu-warm-964c0ac1/summary.md) | [SVG](results/2026-12-23t20-57-07-194z-neutts-mini-1-cpu-warm-964c0ac1/chart.svg) |
| 721 · 2026-12-23 | neutts-mini-1/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t21-26-15-533z-neutts-mini-1-cpu-warm-44302a68/summary.md) | [SVG](results/2026-12-23t21-26-15-533z-neutts-mini-1-cpu-warm-44302a68/chart.svg) |
| 722 · 2026-12-23 | neutts-mini-1/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-23t21-54-59-123z-neutts-mini-1-cpu-warm-1bcb0acd/summary.md) | [SVG](results/2026-12-23t21-54-59-123z-neutts-mini-1-cpu-warm-1bcb0acd/chart.svg) |
| 723 · 2026-12-26 | koyori-tts-nano/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t00-36-10-870z-koyori-tts-nano-cpu-warm-b290b2ee/summary.md) | [SVG](results/2026-12-26t00-36-10-870z-koyori-tts-nano-cpu-warm-b290b2ee/chart.svg) |
| 724 · 2026-12-26 | chibi-tts-int4/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t00-36-41-837z-chibi-tts-int4-cpu-warm-98e15605/summary.md) | [SVG](results/2026-12-26t00-36-41-837z-chibi-tts-int4-cpu-warm-98e15605/chart.svg) |
| 725 · 2026-12-26 | melotts-onnx-en/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | error | [Report](results/2026-12-26t02-30-17-077z-melotts-onnx-en-cpu-warm-672804e4/summary.md) | [SVG](results/2026-12-26t02-30-17-077z-melotts-onnx-en-cpu-warm-672804e4/chart.svg) |
| 726 · 2026-12-26 | melotts-onnx-en/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | error | [Report](results/2026-12-26t02-30-18-977z-melotts-onnx-en-webgpu-warm-4bc37f38/summary.md) | [SVG](results/2026-12-26t02-30-18-977z-melotts-onnx-en-webgpu-warm-4bc37f38/chart.svg) |
| 727 · 2026-12-26 | melotts-onnx-en/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t02-31-41-479z-melotts-onnx-en-cpu-warm-7556d5ec/summary.md) | [SVG](results/2026-12-26t02-31-41-479z-melotts-onnx-en-cpu-warm-7556d5ec/chart.svg) |
| 728 · 2026-12-26 | melotts-onnx-en/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t02-48-58-681z-melotts-onnx-en-webgpu-warm-41f7b80d/summary.md) | [SVG](results/2026-12-26t02-48-58-681z-melotts-onnx-en-webgpu-warm-41f7b80d/chart.svg) |
| 729 · 2026-12-26 | melotts-onnx-zh/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t03-11-10-396z-melotts-onnx-zh-cpu-warm-71bb5cdd/summary.md) | [SVG](results/2026-12-26t03-11-10-396z-melotts-onnx-zh-cpu-warm-71bb5cdd/chart.svg) |
| 730 · 2026-12-26 | melotts-onnx-zh/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t03-27-17-652z-melotts-onnx-zh-webgpu-warm-c3a3e685/summary.md) | [SVG](results/2026-12-26t03-27-17-652z-melotts-onnx-zh-webgpu-warm-c3a3e685/chart.svg) |
| 731 · 2026-12-26 | melotts-onnx-ja/cpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t03-30-23-402z-melotts-onnx-ja-cpu-warm-0059d096/summary.md) | [SVG](results/2026-12-26t03-30-23-402z-melotts-onnx-ja-cpu-warm-0059d096/chart.svg) |
| 732 · 2026-12-26 | melotts-onnx-ja/webgpu | ja / ja-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t03-52-08-078z-melotts-onnx-ja-webgpu-warm-9b371507/summary.md) | [SVG](results/2026-12-26t03-52-08-078z-melotts-onnx-ja-webgpu-warm-9b371507/chart.svg) |
| 733 · 2026-12-26 | melotts-onnx-ko/cpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t03-56-24-649z-melotts-onnx-ko-cpu-warm-f4b4918b/summary.md) | [SVG](results/2026-12-26t03-56-24-649z-melotts-onnx-ko-cpu-warm-f4b4918b/chart.svg) |
| 734 · 2026-12-26 | melotts-onnx-ko/webgpu | ko / ko-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t04-19-07-266z-melotts-onnx-ko-webgpu-warm-11491ba6/summary.md) | [SVG](results/2026-12-26t04-19-07-266z-melotts-onnx-ko-webgpu-warm-11491ba6/chart.svg) |
| 735 · 2026-12-26 | melotts-onnx-es/cpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t04-23-27-598z-melotts-onnx-es-cpu-warm-ed70273f/summary.md) | [SVG](results/2026-12-26t04-23-27-598z-melotts-onnx-es-cpu-warm-ed70273f/chart.svg) |
| 736 · 2026-12-26 | melotts-onnx-es/webgpu | es-ES / es-es-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t04-45-49-416z-melotts-onnx-es-webgpu-warm-3240639b/summary.md) | [SVG](results/2026-12-26t04-45-49-416z-melotts-onnx-es-webgpu-warm-3240639b/chart.svg) |
| 737 · 2026-12-26 | melotts-onnx-fr/cpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t04-50-13-455z-melotts-onnx-fr-cpu-warm-4177de81/summary.md) | [SVG](results/2026-12-26t04-50-13-455z-melotts-onnx-fr-cpu-warm-4177de81/chart.svg) |
| 738 · 2026-12-26 | melotts-onnx-fr/webgpu | fr / fr-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t05-08-56-509z-melotts-onnx-fr-webgpu-warm-935309f2/summary.md) | [SVG](results/2026-12-26t05-08-56-509z-melotts-onnx-fr-webgpu-warm-935309f2/chart.svg) |
| 739 · 2026-12-26 | chattts-int8/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t05-46-19-299z-chattts-int8-cpu-warm-85a3ff1e/summary.md) | [SVG](results/2026-12-26t05-46-19-299z-chattts-int8-cpu-warm-85a3ff1e/chart.svg) |
| 740 · 2026-12-26 | chattts-int8/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t06-31-26-190z-chattts-int8-cpu-warm-87d85880/summary.md) | [SVG](results/2026-12-26t06-31-26-190z-chattts-int8-cpu-warm-87d85880/chart.svg) |
| 741 · 2026-12-26 | f5-tts-onnx/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t07-32-43-159z-f5-tts-onnx-webgpu-warm-d6aa1d29/summary.md) | [SVG](results/2026-12-26t07-32-43-159z-f5-tts-onnx-webgpu-warm-d6aa1d29/chart.svg) |
| 742 · 2026-12-26 | chatterbox-v3-q4/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t12-34-37-994z-chatterbox-v3-q4-webgpu-warm-2b6a1216/summary.md) | [SVG](results/2026-12-26t12-34-37-994z-chatterbox-v3-q4-webgpu-warm-2b6a1216/chart.svg) |
| 743 · 2026-12-26 | chattts-int8/webgpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t17-01-20-150z-chattts-int8-webgpu-warm-1e83d5d3/summary.md) | [SVG](results/2026-12-26t17-01-20-150z-chattts-int8-webgpu-warm-1e83d5d3/chart.svg) |
| 744 · 2026-12-27 | chattts-int8/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-26t21-45-49-529z-chattts-int8-webgpu-warm-dbfb3629/summary.md) | [SVG](results/2026-12-26t21-45-49-529z-chattts-int8-webgpu-warm-dbfb3629/chart.svg) |
| 745 · 2026-12-27 | chatterbox-v3-q4/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | error | [Report](results/2026-12-27t02-54-15-087z-chatterbox-v3-q4-cpu-warm-7c8ff02c/summary.md) | [SVG](results/2026-12-27t02-54-15-087z-chatterbox-v3-q4-cpu-warm-7c8ff02c/chart.svg) |
| 746 · 2026-12-27 | chatterbox-v3-q4/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-27t11-09-46-829z-chatterbox-v3-q4-cpu-warm-834176b1/summary.md) | [SVG](results/2026-12-27t11-09-46-829z-chatterbox-v3-q4-cpu-warm-834176b1/chart.svg) |
| 747 · 2026-12-28 | f5-tts-onnx/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-27t20-28-56-106z-f5-tts-onnx-webgpu-warm-7a5c8a79/summary.md) | [SVG](results/2026-12-27t20-28-56-106z-f5-tts-onnx-webgpu-warm-7a5c8a79/chart.svg) |
| 748 · 2026-12-29 | f5-tts-onnx/cpu | en / english-20k-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-28t02-03-34-369z-f5-tts-onnx-cpu-warm-27a8e2fa/summary.md) | [SVG](results/2026-12-28t02-03-34-369z-f5-tts-onnx-cpu-warm-27a8e2fa/chart.svg) |
| 749 · 2026-12-29 | chatterbox-v3-q4/webgpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-29t02-54-59-987z-chatterbox-v3-q4-webgpu-warm-72a92dc7/summary.md) | [SVG](results/2026-12-29t02-54-59-987z-chatterbox-v3-q4-webgpu-warm-72a92dc7/chart.svg) |
| 750 · 2026-12-29 | chatterbox-v3-q4/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-29t07-45-47-615z-chatterbox-v3-q4-cpu-warm-bb694b27/summary.md) | [SVG](results/2026-12-29t07-45-47-615z-chatterbox-v3-q4-cpu-warm-bb694b27/chart.svg) |
| 751 · 2026-12-30 | f5-tts-onnx/cpu | zh-Hans / zh-hans-article-v1 | warm / browser-tts-warm-v3 | measured | [Report](results/2026-12-29t18-07-27-824z-f5-tts-onnx-cpu-warm-1dfd9de7/summary.md) | [SVG](results/2026-12-29t18-07-27-824z-f5-tts-onnx-cpu-warm-1dfd9de7/chart.svg) |

</details>

<!-- benchmark-results:end -->

## Use with an AI agent

Give your agent this instruction:

> Use the [browser-tts-benchmark skill](skills/browser-tts-benchmark/SKILL.md).
> Evaluate MODEL for this benchmark. If this machine is an Apple M1 Pro MacBook
> running natively as arm64, follow the baseline result workflow. Otherwise,
> prepare an evaluation-request PR containing the model link, without running it.
> I authorize publishing the reviewed source, results or request to my fork.

For a multilingual evaluation, give the agent the model and the language:

> Use $browser-tts-benchmark to test Supertonic 3 in French on CPU and WebGPU. Use the registered French article if available. If it needs a translation, prepare it from the English article and open a fixture PR first.

Contributors on any machine can add an article edition. List available editions with `npm run fixtures -- list`. The [language contributor guide](docs/MULTILINGUAL.md) covers translation, registration, a target-language smoke test and result publication.

Replace MODEL with a catalog ID or Hugging Face model URL. Follow the
[contribution routes](#contribute-a-new-model-for-evaluation) below. For measured
submissions, a new model goes through runtime/asset/license verification and a
code PR before scored results. For a
random model, the skill records the eligible pool, seed and selection before any
timing. It never treats smoke tests, native Python inference or CPU fallback as
successful browser GPU measurements.

The skill is agent-neutral Markdown with a small Node.js selection helper. Agents
can read it directly from the clone. For Codex discovery, copy the entire
`skills/browser-tts-benchmark/` folder to `~/.codex/skills/browser-tts-benchmark/`
when that destination does not already exist, then invoke `$browser-tts-benchmark`.
Review an existing installed copy before replacing it. Other agents can load the
same `SKILL.md`; no Codex-only tool is required by the workflow.

Publication follows the user's authorization. Without it, the skill prepares
local result files and does not push. Model binaries stay local; explicitly
authorized audio uses verified clips and repository release assets.

The [fresh-clone skill trial](docs/SKILL_TRIAL.md) exercised this workflow.
All submitted runs, including Piper, appear in [Reference results](#reference-results).

## Run a benchmark

Requirements: Node.js 22 or newer, npm, installed Google Chrome, enough free disk
space for selected assets, and a desktop session for headed Chrome. A hardware
WebGPU adapter is required for GPU measurements. Local runs can use other hardware;
reference-result PRs require the M1 Pro baseline described below. Start with one model.

```sh
git clone https://github.com/ngelik/tts-bench.git
cd tts-bench
npm ci
npm run assets -- fetch --model phonon
npm run bench -- run --model phonon --backend cpu --smoke
npm run bench -- run --model phonon --backend cpu --scenario warm
```

See the [command reference](docs/CLI.md) for model selection, GPU runs, cached,
cold, offline, bandwidth-limited and model-switch scenarios. Assets are fetched/imported separately and hash-verified before running.
Use a smoke check to validate installation. For each CPU or WebGPU warm result,
generate the full article once as an excluded warm-up. Then score **one article
for models over 1 billion parameters** or for Fun-CosyVoice3. Other models
default to five scored articles. Run each model and backend sequentially.

See the [14-cell Ming, Audio8 and CosyVoice3 campaign](docs/campaigns/nov14-english/README.md), the [Ming v3 runtime retest](docs/campaigns/nov14-ming-v3/README.md), the [Audio8 codec-routing repair retest](docs/campaigns/audio8-codec-repair/README.md), and the [four-cell Tiny Voca campaign](docs/campaigns/tiny-voca-english/README.md) for pinned schedules and reproduction commands.

[Download the November 15 interim listening report](https://github.com/ngelik/tts-bench/releases/download/nov14-english-m1-report-2026-11-15/three-model-m1-pro.zip) for the three-model campaign. Extract the ZIP and open `listen.html` to compare the measurements and play six recorded excerpts offline.

Pinned model IDs (use these with `--model`):

| Model ID | CPU/WASM | WebGPU | Local terms acknowledgment |
|---|---|---|---|
| `phonon` | Yes | Yes | No |
| `paradee` | Yes | Yes, mixed operators | No |
| `leokani-7m` | Yes | Yes, CPU G2P/iSTFT | `--accept-license` |
| `leokani-4.5m` | Yes | Yes, CPU G2P/iSTFT | `--accept-license` |
| `pivo-curated` | Yes | Yes, current adapter is slow | No |
| `woof` | Unavailable in pinned runtime | Yes | `--accept-license` |
| `piper-en-gb-southern-english-female-low` | Yes | Yes, mixed operators | `--accept-license` |
| `supertonic-3` | Yes | Yes, mixed operators | `--accept-license` |

Phonon, Woof and Piper use official browser runtimes. Supertonic 3 reuses its official MIT browser helper with documented module/lifecycle integration. Model-specific adapters
record their preprocessing, voice and allowed CPU operator fallback.

New native warm runs use one common CPU/GPU timing boundary: first chunk request
through final CPU-readable PCM, excluding warm-up, validation, hashing and export.
Model loading is excluded. Receipts record the number of timed articles on
the resident engine. A one-run score is a single observation. The historical
PiVo GPU configuration can take over four hours for its five-article sequence.

## Contribute a new model for evaluation

Choose the pull-request route that matches your hardware:

| Your machine | What to submit |
|---|---|
| MacBook Pro with **Apple M1 Pro**, running natively as **arm64** | A measured baseline result PR, using the protocol and evidence requirements below. |
| Any other machine, or baseline hardware cannot be verified | An **evaluation-request PR** with the TTS model link. Maintainers can evaluate it on baseline hardware. |

The current baseline is an Apple M1 Pro MacBook Pro with **8 CPU cores and 16 GiB
RAM**, using headed Google Chrome. M1 Pro result submissions are eligible for
acceptance after evidence and protocol review; hardware alone does not guarantee
acceptance. Record the actual CPU configuration, RAM, architecture, OS and Chrome
version. Different configurations, versions or protocols remain separate cohorts.
A different Apple Silicon chip, generic ARM machine, or Rosetta/x64 run does not
qualify as an M1 Pro baseline result. Existing published evidence is retained.

### Request a model evaluation

You only need the model name and a public TTS model URL, such as a Hugging Face
model card. No benchmark run, adapter implementation, model download or audio is
required for this request.

1. Fork this repository and create a branch such as `request/org-model`.
2. Copy [the request template](evaluation-requests/TEMPLATE.md) to
   `evaluation-requests/org-model.md`, replacing `org-model` with a unique model slug.
3. Add the model name and URL. Upstream code/browser runtime, license and preferred
   voice are optional details if known.
4. Commit that request file and open a PR titled **`[Evaluation request] org/model`**.
   Select the evaluation-request type in the PR template. Leave result-specific
   checks as not applicable.

For example, the new file can contain:

```markdown
# Evaluate org/model

Model URL: https://huggingface.co/org/model

Requested evaluation: English, CPU/WASM and WebGPU where supported,
using the repository's fixed article and M1 Pro baseline.
```

Maintainers review browser feasibility, upstream terms and the requested model.
An accepted request records a proposal for evaluation; it does not automatically
run code or guarantee a completion date. When evaluated, the implementation and
measured results follow the normal PR workflow, with results added to this same
[Reference results](#reference-results) section. Keep requests out of `results/`
and do not add placeholder scores to the generated tables.

## Publish your result through a pull request

Use this route for a verified **Apple M1 Pro / native arm64** run. If you do not
have that baseline hardware, use an [evaluation request](#request-a-model-evaluation).
For a new model, first follow [model onboarding](docs/ADDING_MODELS.md) and publish
the reviewed implementation before scoring from its clean source commit.

Fork `ngelik/tts-bench` on GitHub and keep `origin` pointed at upstream. Set
`run_id` to the ID in the native receipt. Start the result branch from current
upstream main after generation finishes.

```sh
run_id=YOUR_RUN_ID
git fetch origin main
git switch -c "results/$run_id" origin/main
npm run report -- "runs/$run_id/result.json"
npm run submit -- "runs/$run_id/result.json"
```

If you are publishing an authorized recording, follow the [audio instructions](audio/README.md)
now. Stage its manifest and the clips for this run after `npm run audio -- check` passes.

```sh
git add -- audio/manifest.json ":(glob)audio/samples/${run_id}--*.wav"
```

Refresh the reference table after adding audio or a comparison. Stage any generated
campaign or comparison directory included in the PR before running the publication
check. That check reads the Git index. You can correct a staging failure and retry
with the same native receipt and recording.

```sh
npm run reference
git add -- "results/$run_id" README.md docs/reference-memory.svg
git diff --cached --stat
npm test
npm run validate
node tools/publication-check.mjs
git commit -m "Add M1 Pro benchmark $run_id"
# Add this remote once; substitute your GitHub username.
git remote add fork https://github.com/YOUR_USERNAME/tts-bench.git
git push -u fork HEAD
```

Open a pull request from your fork. The submitted bundle contains a JSON receipt,
generated Markdown table, SVG chart and checksums. CI validates these artifacts;
it does not pretend a shared GitHub runner reproduces your laptop's GPU timings.
Use `npm run compare -- --out comparisons/my-machine results/<cpu-id>/result.json results/<gpu-id>/result.json` for a combined table and chart of compatible runs.
See [CONTRIBUTING.md](CONTRIBUTING.md) for review requirements and adding models.

## Generate speech with TTSBuddy

[TTSBuddy](https://www.ttsbuddy.com) converts text, documents and webpages to speech.
Use the [TTSBuddy CLI](https://github.com/ngelik/ttsbuddy-cli) from your terminal or
AI agent to choose voices from supported models, including Kokoro and Supertonic,
and save generated audio locally.

[CLI guide](https://www.ttsbuddy.com/docs/developers/cli) · [AI agent skill](https://github.com/ngelik/ttsbuddy-cli/blob/main/skills/tts-buddy/SKILL.md) · [Raw SKILL.md](https://raw.githubusercontent.com/ngelik/ttsbuddy-cli/main/skills/tts-buddy/SKILL.md)

TTSBuddy generation uses its hosted service and your account's plan allowance.
The benchmark results in this repository measure local browser inference.

## Scope and licensing

The original harness, agent skill and fixture are MIT licensed; [retained notices](NOTICE.md) identify exceptions. Model/runtime licenses are
separate: Leokani weights and Woof have noncommercial restrictions; Paradee's
tested frontend includes a GPL component. Restricted weights, upstream engine
bundles and browser profiles are not redistributed here. Authorized recording clips and full WAV release assets retain their [attribution and terms](audio/README.md).
Read [component licensing](docs/LICENSING.md) before downloading or deploying.

See the [implementation validation record](docs/VALIDATION.md) for checks and limits.
Supported commands and validation status are documented, including limitations;
an unsupported path is not replaced by a fabricated score. The result schema,
privacy rules and evidence limits are in [docs/RESULTS.md](docs/RESULTS.md).

## Model discovery

The [2026-11-10 five-model selection](docs/discovery/2026-11-10.md) records Hugging Face downloads/likes, exact revisions, eligibility and exclusions before timing. It is a curated small English TTS shortlist, not an objective global quality ranking. Full results belong in [Reference results](#reference-results).
