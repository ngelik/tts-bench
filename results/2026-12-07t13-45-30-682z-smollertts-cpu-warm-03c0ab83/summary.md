# 2026-12-07t13-45-30-682z-smollertts-cpu-warm-03c0ab83

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| smollertts | cpu | measured | 131.98 s | 131.48–133.13 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| smollertts | cpu | First completed source chunk | 1482.940 | ms | 5 |
| smollertts | cpu | First PCM block | 386.480 | ms | 5 |
| smollertts | cpu | Generated audio | 1318.708 | s | 5 |
| smollertts | cpu | Generation / audio duration | 0.100 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| smollertts | 1 | 1 | 1 (en) | LJSpeech (single voice) |

Pinned English checkpoint and CPU browser profile. Pinned English LJSpeech voice. Uses the publisher browser runtime. Sources: [1](https://huggingface.co/dunli5107/SmollerTTS/blob/c046ac7b52d71e28c56510b70a811e62e9b4363d/README.md).


![Generation chart](chart.svg)

- **smollertts / cpu**: Explicit single-thread WASM using the published, unfused graphs. Every synthesis is fresh PCM.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

AC power. SmollerTTS ran before Kale Tiny; background applications remained active. Thermal state unmeasured.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
