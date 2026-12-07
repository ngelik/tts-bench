# 2026-12-07t12-58-01-698z-tiny-voca-english-cpu-warm-e03cae53

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| tiny-voca-english | cpu | measured | 56.04 s | 54.94–57.85 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| tiny-voca-english | cpu | First completed source chunk | 600.585 | ms | 5 |
| tiny-voca-english | cpu | First PCM block | 160.740 | ms | 5 |
| tiny-voca-english | cpu | Generated audio | 1305.304 | s | 5 |
| tiny-voca-english | cpu | Generation / audio duration | 0.043 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| tiny-voca-english | 8 | 8 | 1 (en) | a000 |

Pinned English checkpoint. All eight voices are embedded in the English graph. This profile uses a000. Sources: [1](https://huggingface.co/oddadmix/tiny-voca-english/blob/fdc1245c29917d7fc71192ebf7103370ca2a3195/README.md), [2](https://huggingface.co/oddadmix/tiny-voca-english/blob/fdc1245c29917d7fc71192ebf7103370ca2a3195/onnx/model.json).


![Generation chart](chart.svg)

- **tiny-voca-english / cpu**: ONNX Runtime Web with the explicit WASM provider and one thread.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

First of two sequential English CPU profiles. AC power; other applications and background indexing active; thermal state unmeasured.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
