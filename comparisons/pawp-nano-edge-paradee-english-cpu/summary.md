# native-benchmark-comparison

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Comparison of separate native harness runs.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| nano-edge-tts-kokoro-v1 | cpu | measured | 160.51 s | 160.24–161.40 s | 5 |
| nano-edge-tts-standalone-v23 | cpu | measured | 39.82 s | 39.65–39.90 s | 5 |
| paradee-8m-v13-int8 | cpu | measured | 82.76 s | 82.49–82.92 s | 5 |
| pawp-tts-1p5m | cpu | measured | 33.57 s | 33.34–33.64 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| nano-edge-tts-kokoro-v1 | cpu | First completed source chunk | 1881.795 | ms | 5 |
| nano-edge-tts-kokoro-v1 | cpu | First PCM block | 538.155 | ms | 5 |
| nano-edge-tts-kokoro-v1 | cpu | Generated audio | 1315.025 | s | 5 |
| nano-edge-tts-kokoro-v1 | cpu | Generation / audio duration | 0.122 | ratio | 5 |
| nano-edge-tts-standalone-v23 | cpu | First completed source chunk | 457.495 | ms | 5 |
| nano-edge-tts-standalone-v23 | cpu | First PCM block | 158.250 | ms | 5 |
| nano-edge-tts-standalone-v23 | cpu | Generated audio | 1304.025 | s | 5 |
| nano-edge-tts-standalone-v23 | cpu | Generation / audio duration | 0.031 | ratio | 5 |
| paradee-8m-v13-int8 | cpu | First completed source chunk | 930.370 | ms | 5 |
| paradee-8m-v13-int8 | cpu | First PCM block | 247.565 | ms | 5 |
| paradee-8m-v13-int8 | cpu | Generated audio | 1304.475 | s | 5 |
| paradee-8m-v13-int8 | cpu | Generation / audio duration | 0.063 | ratio | 5 |
| pawp-tts-1p5m | cpu | First completed source chunk | 397.455 | ms | 5 |
| pawp-tts-1p5m | cpu | First PCM block | 7.015 | ms | 5 |
| pawp-tts-1p5m | cpu | Generated audio | 1240.620 | s | 5 |
| pawp-tts-1p5m | cpu | Generation / audio duration | 0.027 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| nano-edge-tts-kokoro-v1 | 28 | 28 | 1 (en) | af_heart |
| nano-edge-tts-standalone-v23 | 28 | 28 | 1 (en) | af_heart |
| paradee-8m-v13-int8 | 8 | 8 | 4 (en, hi, fr, es) | af_heart |
| pawp-tts-1p5m | 1 | 1 | 1 (en) | PAWP target voice |

English Kokoro v1 with the original Nano Edge renderer and the released English voice pack. Benchmark uses af\_heart and the bundled American English frontend. Sources: [1](https://huggingface.co/drmhse/nano-edge-tts/blob/37b4935e4d1a986b149c3a299dbe9306e55cb2e5/README.md), [2](https://huggingface.co/drmhse/nano-edge-tts-standalone/blob/ad9bbdbd80e1e017f9c0a86856b62144594f5569/README.md).


Pinned English checkpoint and CPU browser profile. The voice pack includes 28 English voices. This profile uses af\_heart with the American English frontend. The publisher reports about 3.27M model parameters. Sources: [1](https://huggingface.co/drmhse/nano-edge-tts-standalone/blob/ad9bbdbd80e1e017f9c0a86856b62144594f5569/README.md).


Pinned eight-voice v1.3 checkpoint. Eight voices in one graph. This browser profile measures English with af\_heart only. Sources: [1](https://huggingface.co/sahilmahendrakar/Paradee-8M-v1.3/blob/b569f5efb789af5ba643a44af348427242ceb784/README.md), [2](https://huggingface.co/sahilmahendrakar/Paradee-8M-v1.3/blob/b569f5efb789af5ba643a44af348427242ceb784/config.json).


Pinned English checkpoint and CPU browser profile. Pinned folded English graphs. The release also supports Nepali in a separate ONNX profile. Sources: [1](https://huggingface.co/Firoj112/pawp-tts-1.5m/blob/dfe0fd6f3034e498025844035fe92c68dbc1efea/README.md).


![Generation chart](chart.svg)

- **nano-edge-tts-kokoro-v1 / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.
- **nano-edge-tts-standalone-v23 / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.
- **paradee-8m-v13-int8 / cpu**: Explicit single-thread ONNX WASM provider.
- **pawp-tts-1p5m / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Comparison of separate native run receipts; no repetitions were pooled.

Input: 2026-12-07t14-12-42-295z-pawp-tts-1p5m-cpu-warm-a4fea1ae

Input: 2026-12-07t14-16-14-548z-nano-edge-tts-standalone-v23-cpu-warm-3f6cec60

Input: 2026-12-07t14-20-29-041z-paradee-8m-v13-int8-cpu-warm-0a53c5f0

Input: 2026-12-07t14-28-54-935z-nano-edge-tts-kokoro-v1-cpu-warm-cd28ff37

Read each source result for power, thermal, execution-order and other run-specific notes.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
