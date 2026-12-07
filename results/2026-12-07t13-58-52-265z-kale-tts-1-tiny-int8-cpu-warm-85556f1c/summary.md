# 2026-12-07t13-58-52-265z-kale-tts-1-tiny-int8-cpu-warm-85556f1c

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| kale-tts-1-tiny-int8 | cpu | measured | 77.06 s | 76.91–77.11 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| kale-tts-1-tiny-int8 | cpu | First completed source chunk | 900.435 | ms | 5 |
| kale-tts-1-tiny-int8 | cpu | First PCM block | 244.000 | ms | 5 |
| kale-tts-1-tiny-int8 | cpu | Generated audio | 1207.725 | s | 5 |
| kale-tts-1-tiny-int8 | cpu | Generation / audio duration | 0.064 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| kale-tts-1-tiny-int8 | 10 | 1 | 1 (en) | Kenzie (s057b) |

Pinned English checkpoint and CPU browser profile. Ten voices in the pinned release. The benchmark downloads and uses Kenzie only. Sources: [1](https://huggingface.co/KaleComputer/kale-tts-1-tiny/blob/ceb608294c99428dafb093b4a12613415b215720/README.md).


![Generation chart](chart.svg)

- **kale-tts-1-tiny-int8 / cpu**: Explicit single-thread WASM provider.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

AC power at campaign start. Kale Tiny ran after SmollerTTS; background applications remained active. Thermal state unmeasured.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
