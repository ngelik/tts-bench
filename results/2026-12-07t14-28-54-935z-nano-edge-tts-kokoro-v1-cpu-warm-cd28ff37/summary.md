# 2026-12-07t14-28-54-935z-nano-edge-tts-kokoro-v1-cpu-warm-cd28ff37

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| nano-edge-tts-kokoro-v1 | cpu | measured | 160.51 s | 160.24–161.40 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| nano-edge-tts-kokoro-v1 | cpu | First completed source chunk | 1881.795 | ms | 5 |
| nano-edge-tts-kokoro-v1 | cpu | First PCM block | 538.155 | ms | 5 |
| nano-edge-tts-kokoro-v1 | cpu | Generated audio | 1315.025 | s | 5 |
| nano-edge-tts-kokoro-v1 | cpu | Generation / audio duration | 0.122 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| nano-edge-tts-kokoro-v1 | 28 | 28 | 1 (en) | af_heart |

English Kokoro v1 with the original Nano Edge renderer and the released English voice pack. Benchmark uses af\_heart and the bundled American English frontend. Sources: [1](https://huggingface.co/drmhse/nano-edge-tts/blob/37b4935e4d1a986b149c3a299dbe9306e55cb2e5/README.md), [2](https://huggingface.co/drmhse/nano-edge-tts-standalone/blob/ad9bbdbd80e1e017f9c0a86856b62144594f5569/README.md).


![Generation chart](chart.svg)

- **nano-edge-tts-kokoro-v1 / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Single-thread CPU run in the sequential Small TTS Bench follow-up. AC attached at campaign start; background applications remained active. Thermal state unmeasured.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
