# 2026-12-08t00-01-16-895z-pitput-cpu-warm-37a7e4f0

M1 Pro (MacBook Pro) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| pitput | cpu | measured | 192.68 s | 192.68–192.68 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| pitput | cpu | First completed source chunk | 2683.095 | ms | 1 |
| pitput | cpu | First PCM block | 2683.015 | ms | 1 |
| pitput | cpu | Generated audio | 1374.027 | s | 1 |
| pitput | cpu | Generation / audio duration | 0.140 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| pitput | cpu | 1330.91 | 386 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| pitput | 1 | 1 | 1 (he) | Pitput (default) |

One Hebrew voice using the default delivery style and the official browser speech and phonemizer graphs at 24 kHz mono.. The profile preserves the article’s numeric text through the publisher’s Python number normalizer, ahead of the stock browser frontend. Sources: [1](https://huggingface.co/useless-ai/pitput/tree/f709514a0c325518306c4cb6adab1061cf08ae7a), [2](https://huggingface.co/spaces/useless-ai/pitput/tree/ec87535dbecbe2b8620b948d03028c97ce011681), [3](https://huggingface.co/useless-ai/pitput-phonemizer/tree/b9dac4dad96f97336e41fad33095353459bb17d6).


![Generation chart](chart.svg)

- **pitput / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
