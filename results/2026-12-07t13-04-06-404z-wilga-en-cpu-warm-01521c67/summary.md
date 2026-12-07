# 2026-12-07t13-04-06-404z-wilga-en-cpu-warm-01521c67

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| wilga-en | cpu | measured | 165.72 s | 162.35–188.42 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| wilga-en | cpu | First completed source chunk | 1895.460 | ms | 5 |
| wilga-en | cpu | First PCM block | 499.010 | ms | 5 |
| wilga-en | cpu | Generated audio | 1177.344 | s | 5 |
| wilga-en | cpu | Generation / audio duration | 0.141 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| wilga-en | 3 | 3 | 1 (en) | emma |

Pinned English checkpoint. The English graph contains emma, james and henry. The separate Polish graph contains seven other voices. This profile uses emma. Sources: [1](https://huggingface.co/lion-ai/wilga/blob/21dc156d4550354d88b2d47da02da6f18b86a87c/README.md), [2](https://huggingface.co/lion-ai/wilga/blob/21dc156d4550354d88b2d47da02da6f18b86a87c/en/config.json).


![Generation chart](chart.svg)

- **wilga-en / cpu**: ONNX Runtime Web with the explicit WASM provider and one thread.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Second of two sequential English CPU profiles. AC attached at campaign start; other applications active; thermal state unmeasured.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
