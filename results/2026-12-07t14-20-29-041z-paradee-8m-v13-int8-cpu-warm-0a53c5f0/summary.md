# 2026-12-07t14-20-29-041z-paradee-8m-v13-int8-cpu-warm-0a53c5f0

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| paradee-8m-v13-int8 | cpu | measured | 82.76 s | 82.49–82.92 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| paradee-8m-v13-int8 | cpu | First completed source chunk | 930.370 | ms | 5 |
| paradee-8m-v13-int8 | cpu | First PCM block | 247.565 | ms | 5 |
| paradee-8m-v13-int8 | cpu | Generated audio | 1304.475 | s | 5 |
| paradee-8m-v13-int8 | cpu | Generation / audio duration | 0.063 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| paradee-8m-v13-int8 | 8 | 8 | 4 (en, hi, fr, es) | af_heart |

Pinned eight-voice v1.3 checkpoint. Eight voices in one graph. This browser profile measures English with af\_heart only. Sources: [1](https://huggingface.co/sahilmahendrakar/Paradee-8M-v1.3/blob/b569f5efb789af5ba643a44af348427242ceb784/README.md), [2](https://huggingface.co/sahilmahendrakar/Paradee-8M-v1.3/blob/b569f5efb789af5ba643a44af348427242ceb784/config.json).


![Generation chart](chart.svg)

- **paradee-8m-v13-int8 / cpu**: Explicit single-thread ONNX WASM provider.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Single-thread CPU run in the sequential Small TTS Bench follow-up. AC attached at campaign start; background applications remained active. Thermal state unmeasured.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
