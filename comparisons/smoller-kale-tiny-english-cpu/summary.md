# native-benchmark-comparison

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Comparison of separate native harness runs.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| kale-tts-1-tiny-int8 | cpu | measured | 77.06 s | 76.91–77.11 s | 5 |
| smollertts | cpu | measured | 131.98 s | 131.48–133.13 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| kale-tts-1-tiny-int8 | cpu | First completed source chunk | 900.435 | ms | 5 |
| kale-tts-1-tiny-int8 | cpu | First PCM block | 244.000 | ms | 5 |
| kale-tts-1-tiny-int8 | cpu | Generated audio | 1207.725 | s | 5 |
| kale-tts-1-tiny-int8 | cpu | Generation / audio duration | 0.064 | ratio | 5 |
| smollertts | cpu | First completed source chunk | 1482.940 | ms | 5 |
| smollertts | cpu | First PCM block | 386.480 | ms | 5 |
| smollertts | cpu | Generated audio | 1318.708 | s | 5 |
| smollertts | cpu | Generation / audio duration | 0.100 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| kale-tts-1-tiny-int8 | 10 | 1 | 1 (en) | Kenzie (s057b) |
| smollertts | 1 | 1 | 1 (en) | LJSpeech (single voice) |

Pinned English checkpoint and CPU browser profile. Ten voices in the pinned release. The benchmark downloads and uses Kenzie only. Sources: [1](https://huggingface.co/KaleComputer/kale-tts-1-tiny/blob/ceb608294c99428dafb093b4a12613415b215720/README.md).


Pinned English checkpoint and CPU browser profile. Pinned English LJSpeech voice. Uses the publisher browser runtime. Sources: [1](https://huggingface.co/dunli5107/SmollerTTS/blob/c046ac7b52d71e28c56510b70a811e62e9b4363d/README.md).


![Generation chart](chart.svg)

- **kale-tts-1-tiny-int8 / cpu**: Explicit single-thread WASM provider.
- **smollertts / cpu**: Explicit single-thread WASM using the published, unfused graphs. Every synthesis is fresh PCM.

Comparison of separate native run receipts; no repetitions were pooled.

Input: 2026-12-07t13-45-30-682z-smollertts-cpu-warm-03c0ab83

Input: 2026-12-07t13-58-52-265z-kale-tts-1-tiny-int8-cpu-warm-85556f1c

Read each source result for power, thermal, execution-order and other run-specific notes.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
