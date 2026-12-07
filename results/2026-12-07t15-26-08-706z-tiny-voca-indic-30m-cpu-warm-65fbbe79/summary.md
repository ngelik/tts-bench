# 2026-12-07t15-26-08-706z-tiny-voca-indic-30m-cpu-warm-65fbbe79

Apple M1 Pro / 16 GiB · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| tiny-voca-indic-30m | cpu | measured | 799.11 s | 799.11–799.11 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| tiny-voca-indic-30m | cpu | First completed source chunk | 9039.420 | ms | 1 |
| tiny-voca-indic-30m | cpu | First PCM block | 9039.350 | ms | 1 |
| tiny-voca-indic-30m | cpu | Generated audio | 1676.139 | s | 1 |
| tiny-voca-indic-30m | cpu | Generation / audio duration | 0.477 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| tiny-voca-indic-30m | cpu | 1199.66 | 1599 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| tiny-voca-indic-30m | 14 | 14 | 14 | hi_f |

The pinned multilingual Q8\_0 checkpoint has 14 voices. This CPU/WASM profile implements the hi-IN route with hi\_f and neutral style on hi-article-v1.. The package contains 22 Indic frontend routes and an English token route. Voice and quality coverage are limited to the 14 released speaker embeddings. This browser build uses the native Hindi G2P route. Sources: [1](https://huggingface.co/RL10x/tiny-voca-indic-30m/blob/87dac47b8a2c3a3f51cdea0c3fbbd5e7a737a311/README.md), [2](https://huggingface.co/RL10x/tiny-voca-indic-30m/blob/87dac47b8a2c3a3f51cdea0c3fbbd5e7a737a311/models/tts_indic_30m_q8_0.gguf).


![Generation chart](chart.svg)

- **tiny-voca-indic-30m / cpu**: Single-threaded GGML WASM SIMD, with the released Hindi phoneme and token coverage checked before scoring.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

One scored full Hindi article after one excluded full warm-up. Reproducible release m22 Q8_0 build and fixed hi_f neutral voice. Separate offline smoke passed with zero inference body bytes.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
