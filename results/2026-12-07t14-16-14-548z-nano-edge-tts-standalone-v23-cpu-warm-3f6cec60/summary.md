# 2026-12-07t14-16-14-548z-nano-edge-tts-standalone-v23-cpu-warm-3f6cec60

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| nano-edge-tts-standalone-v23 | cpu | measured | 39.82 s | 39.65–39.90 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| nano-edge-tts-standalone-v23 | cpu | First completed source chunk | 457.495 | ms | 5 |
| nano-edge-tts-standalone-v23 | cpu | First PCM block | 158.250 | ms | 5 |
| nano-edge-tts-standalone-v23 | cpu | Generated audio | 1304.025 | s | 5 |
| nano-edge-tts-standalone-v23 | cpu | Generation / audio duration | 0.031 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| nano-edge-tts-standalone-v23 | 28 | 28 | 1 (en) | af_heart |

Pinned English checkpoint and CPU browser profile. The voice pack includes 28 English voices. This profile uses af\_heart with the American English frontend. The publisher reports about 3.27M model parameters. Sources: [1](https://huggingface.co/drmhse/nano-edge-tts-standalone/blob/ad9bbdbd80e1e017f9c0a86856b62144594f5569/README.md).


![Generation chart](chart.svg)

- **nano-edge-tts-standalone-v23 / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Single-thread CPU run in the sequential Small TTS Bench follow-up. AC attached at campaign start; background applications remained active. Thermal state unmeasured.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
