# 2026-12-07t23-54-38-563z-tiny-vanya-cpu-warm-a257c1f6

M1 Pro (MacBook Pro) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| tiny-vanya | cpu | measured | 191.87 s | 191.87–191.87 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| tiny-vanya | cpu | First completed source chunk | 2155.125 | ms | 1 |
| tiny-vanya | cpu | First PCM block | 2155.060 | ms | 1 |
| tiny-vanya | cpu | Generated audio | 1068.117 | s | 1 |
| tiny-vanya | cpu | Generation / audio duration | 0.180 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| tiny-vanya | cpu | 1422.56 | 382 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| tiny-vanya | 2 | 1 | 2 (ru, en) | M1 |

M1 from the publisher browser export, 24 kHz mono. Russian eSpeak and English Dizione are both loaded in Chrome, with default speed 1.2 and lowered pitch.. The benchmark stages one of the two published voice graphs. The eSpeak/Dizione frontend uses the pinned v0.4.14 browser assets. Sources: [1](https://huggingface.co/region23/tiny-vanya/tree/4c2bd5ccae1fd397c192d4bcb2d9962a2c6acc20), [2](https://makeitbeta.ru/tinyvanya/).


![Generation chart](chart.svg)

- **tiny-vanya / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
