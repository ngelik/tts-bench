# 2026-12-07t23-44-58-544z-tiny-voca-zh-xiaoliukuailiu-cpu-warm-f7f707ec

M1 Pro (MacBook Pro) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| tiny-voca-zh-xiaoliukuailiu | cpu | measured | 47.45 s | 47.45–47.45 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| tiny-voca-zh-xiaoliukuailiu | cpu | First completed source chunk | 1542.150 | ms | 1 |
| tiny-voca-zh-xiaoliukuailiu | cpu | First PCM block | 182.480 | ms | 1 |
| tiny-voca-zh-xiaoliukuailiu | cpu | Generated audio | 1231.051 | s | 1 |
| tiny-voca-zh-xiaoliukuailiu | cpu | Generation / audio duration | 0.039 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| tiny-voca-zh-xiaoliukuailiu | cpu | 1261.60 | 95 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| tiny-voca-zh-xiaoliukuailiu | 2 | 2 | 1 (zh-Hans) | ZH_F1 |

Mandarin Tiny Voca checkpoint with the ZH\_F1 preset and publisher tone-aware pypinyin frontend, 24 kHz mono, single-thread WASM.. The checkpoint bundles two voices. ZH\_F1 is selected for the fixed Simplified Chinese article. Sources: [1](https://github.com/xiaoliukuailiu/tiny-voca-zh/tree/f1f361831f4be8eab78ecec72991d92081752640), [2](https://pypi.org/project/pypinyin/0.55.0/).


![Generation chart](chart.svg)

- **tiny-voca-zh-xiaoliukuailiu / cpu**: Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
