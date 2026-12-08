# 2026-12-07t23-43-27-638z-tiny-voca-vi-cpu-warm-05dd7828

M1 Pro (MacBook Pro) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| tiny-voca-vi | cpu | measured | 41.55 s | 41.55–41.55 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| tiny-voca-vi | cpu | First completed source chunk | 454.720 | ms | 1 |
| tiny-voca-vi | cpu | First PCM block | 133.745 | ms | 1 |
| tiny-voca-vi | cpu | Generated audio | 1240.087 | s | 1 |
| tiny-voca-vi | cpu | Generation / audio duration | 0.034 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| tiny-voca-vi | cpu | 1136.43 | 83 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| tiny-voca-vi | 3 | 3 | 1 (vi) | Quỳnh Anh |

Official Vietnamese browser G2P and HN-Vocos ONNX export. The profile uses Northern voice Quỳnh Anh \(index 1\), default prosody controls and one WebAssembly thread.. Other speakers and quantizations are outside the benchmark profile. Sources: [1](https://github.com/datmt/tiny-voca-vi/tree/870251601de9276b480d0a0d9064f70b25e3bcb1), [2](https://huggingface.co/spaces/datmt24/tiny-voca-vi/tree/46f30da24c86131780c875c444ae6f66a04e62b9).


![Generation chart](chart.svg)

- **tiny-voca-vi / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
