# 2026-12-07t15-54-50-834z-lux-tts-int8-cpu-warm-3cce8b0c

Apple M1 Pro / 16 GiB · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| lux-tts-int8 | cpu | measured | 2958.27 s | 2958.27–2958.27 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| lux-tts-int8 | cpu | First completed source chunk | 33718.980 | ms | 1 |
| lux-tts-int8 | cpu | First PCM block | 10096.430 | ms | 1 |
| lux-tts-int8 | cpu | Generated audio | 1069.696 | s | 1 |
| lux-tts-int8 | cpu | Generation / audio duration | 2.766 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| lux-tts-int8 | cpu | 1717.01 | 5899 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| lux-tts-int8 | Unknown | 0 | 1 (en) | LJSpeech LJ002-0250 |

Voice-conditioned base checkpoint. This browser adapter benchmarks English using one fixed LJSpeech reference and the dual-rate Vocos waveform at 48 kHz.. The checkpoint card lists English. The set of possible reference voices has no fixed voice count. Sources: [1](https://huggingface.co/YatharthS/LuxTTS/blob/527f245a276a0eb42ea103a7a512bcfd771eb9b6/README.md), [2](https://huggingface.co/ProgCat/luxtts-onnx/tree/454a62c256d65e2afeb644d95e9fde16b09f590c), [3](https://keithito.com/LJ-Speech-Dataset/).


![Generation chart](chart.svg)

- **lux-tts-int8 / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

One scored full English article after one excluded full warm-up. Browser-only INT8 text and flow encoders, FP32 Vocos at 48 kHz, four flow steps, and a fixed public-domain LJSpeech prompt. Separate offline smoke passed with zero inference body bytes.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
