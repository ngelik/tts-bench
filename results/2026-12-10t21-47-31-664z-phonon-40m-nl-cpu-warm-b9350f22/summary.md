# 2026-12-10t21-47-31-664z-phonon-40m-nl-cpu-warm-b9350f22

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| phonon-40m-nl | cpu | measured | 308.41 s | 308.41–308.41 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| phonon-40m-nl | cpu | First completed source chunk | 2655.455 | ms | 1 |
| phonon-40m-nl | cpu | First PCM block | 44.505 | ms | 1 |
| phonon-40m-nl | cpu | Generated audio | 1317.040 | s | 1 |
| phonon-40m-nl | cpu | Generation / audio duration | 0.234 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| phonon-40m-nl | cpu | 860.76 | 565 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| phonon-40m-nl | 1 | 1 | 1 (nl) | default |

Built-in voice and spoken language of the pinned monolingual checkpoint.. The default voice is bundled. The separate Gradium voice catalog is outside this count. Sources: [1](https://huggingface.co/gradium/phonon-40m-nl/blob/327dae12de9b8e6669f9a78ef0df08f13dc55b1d/README.md).


![Generation chart](chart.svg)

- **phonon-40m-nl / cpu**: CPU/WASM was explicitly requested; generation uses one worker thread.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Sequential Phonon language campaign on AC power. One worker thread; built-in voice.

RSS collector is Darwin libproc with executable SHA-256 0e5eee7e2cdf1e8695e1fd7e2ab1343ff113e857b15017164d4f9784b3182ff2.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
