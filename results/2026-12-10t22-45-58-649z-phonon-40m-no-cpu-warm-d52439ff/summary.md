# 2026-12-10t22-45-58-649z-phonon-40m-no-cpu-warm-d52439ff

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| phonon-40m-no | cpu | measured | 247.29 s | 247.29–247.29 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| phonon-40m-no | cpu | First completed source chunk | 2953.570 | ms | 1 |
| phonon-40m-no | cpu | First PCM block | 48.525 | ms | 1 |
| phonon-40m-no | cpu | Generated audio | 1275.760 | s | 1 |
| phonon-40m-no | cpu | Generation / audio duration | 0.194 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| phonon-40m-no | cpu | 1104.82 | 495 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| phonon-40m-no | 1 | 1 | 1 (no) | default |

Built-in voice and spoken language of the pinned monolingual checkpoint.. The default voice is bundled. The separate Gradium voice catalog is outside this count. Sources: [1](https://huggingface.co/gradium/phonon-40m-no/blob/af20d77ddb926d808a064c09ad560b8dd493f4e5/README.md).


![Generation chart](chart.svg)

- **phonon-40m-no / cpu**: CPU/WASM was explicitly requested; generation uses one worker thread.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Sequential Phonon language campaign on AC power. One worker thread; built-in voice.

RSS collector is Darwin libproc with executable SHA-256 0e5eee7e2cdf1e8695e1fd7e2ab1343ff113e857b15017164d4f9784b3182ff2.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
