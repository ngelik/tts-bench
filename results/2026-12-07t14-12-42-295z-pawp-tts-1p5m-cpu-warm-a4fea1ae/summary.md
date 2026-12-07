# 2026-12-07t14-12-42-295z-pawp-tts-1p5m-cpu-warm-a4fea1ae

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| pawp-tts-1p5m | cpu | measured | 33.57 s | 33.34–33.64 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| pawp-tts-1p5m | cpu | First completed source chunk | 397.455 | ms | 5 |
| pawp-tts-1p5m | cpu | First PCM block | 7.015 | ms | 5 |
| pawp-tts-1p5m | cpu | Generated audio | 1240.620 | s | 5 |
| pawp-tts-1p5m | cpu | Generation / audio duration | 0.027 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| pawp-tts-1p5m | 1 | 1 | 1 (en) | PAWP target voice |

Pinned English checkpoint and CPU browser profile. Pinned folded English graphs. The release also supports Nepali in a separate ONNX profile. Sources: [1](https://huggingface.co/Firoj112/pawp-tts-1.5m/blob/dfe0fd6f3034e498025844035fe92c68dbc1efea/README.md).


![Generation chart](chart.svg)

- **pawp-tts-1p5m / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Single-thread CPU run in the sequential Small TTS Bench follow-up. AC attached at campaign start; background applications remained active. Thermal state unmeasured.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
