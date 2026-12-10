# 2026-12-10t21-57-32-889z-phonon-40m-fi-cpu-warm-507bdb04

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| phonon-40m-fi | cpu | measured | 324.34 s | 324.34–324.34 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| phonon-40m-fi | cpu | First completed source chunk | 3059.150 | ms | 1 |
| phonon-40m-fi | cpu | First PCM block | 40.760 | ms | 1 |
| phonon-40m-fi | cpu | Generated audio | 1593.120 | s | 1 |
| phonon-40m-fi | cpu | Generation / audio duration | 0.204 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| phonon-40m-fi | cpu | 991.24 | 614 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| phonon-40m-fi | 1 | 1 | 1 (fi) | default |

Built-in voice and spoken language of the pinned monolingual checkpoint.. The default voice is bundled. The separate Gradium voice catalog is outside this count. Sources: [1](https://huggingface.co/gradium/phonon-40m-fi/blob/a824fb0974ccd069372022d154ce69c21835717c/README.md).


![Generation chart](chart.svg)

- **phonon-40m-fi / cpu**: CPU/WASM was explicitly requested; generation uses one worker thread.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Sequential Phonon language campaign on AC power. One worker thread; built-in voice.

RSS collector is Darwin libproc with executable SHA-256 0e5eee7e2cdf1e8695e1fd7e2ab1343ff113e857b15017164d4f9784b3182ff2.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
