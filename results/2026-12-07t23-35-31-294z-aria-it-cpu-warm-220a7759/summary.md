# 2026-12-07t23-35-31-294z-aria-it-cpu-warm-220a7759

M1 Pro (MacBook Pro) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| aria-it | cpu | measured | 231.62 s | 231.62–231.62 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| aria-it | cpu | First completed source chunk | 2273.560 | ms | 1 |
| aria-it | cpu | First PCM block | 2273.430 | ms | 1 |
| aria-it | cpu | Generated audio | 1529.130 | s | 1 |
| aria-it | cpu | Generation / audio duration | 0.151 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| aria-it | cpu | 1207.56 | 466 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| aria-it | 1 | 1 | 1 (it) | Aria |

Official Aria browser pipeline with its Italian frontend, default automatic emotion, one voice, and 24 kHz mono audio.. Uses the publisher’s automatic text-emotion classifier and default controls. Sources: [1](https://github.com/manuel-ds/aria-tts/tree/f0e96d04cb835a34aa6d8b99e1f91bbd277c5ed6), [2](https://huggingface.co/spaces/manueldona/aria-tts/tree/512ee9c9b09f750893cb96c1ee8f036bb9dee80b).


![Generation chart](chart.svg)

- **aria-it / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
