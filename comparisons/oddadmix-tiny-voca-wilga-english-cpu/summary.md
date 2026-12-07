# native-benchmark-comparison

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.108

Protocol: **browser-tts-warm-v1**, scenario **warm**. Comparison of separate native harness runs.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| tiny-voca-english | cpu | measured | 56.04 s | 54.94–57.85 s | 5 |
| wilga-en | cpu | measured | 165.72 s | 162.35–188.42 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| tiny-voca-english | cpu | First completed source chunk | 600.585 | ms | 5 |
| tiny-voca-english | cpu | First PCM block | 160.740 | ms | 5 |
| tiny-voca-english | cpu | Generated audio | 1305.304 | s | 5 |
| tiny-voca-english | cpu | Generation / audio duration | 0.043 | ratio | 5 |
| wilga-en | cpu | First completed source chunk | 1895.460 | ms | 5 |
| wilga-en | cpu | First PCM block | 499.010 | ms | 5 |
| wilga-en | cpu | Generated audio | 1177.344 | s | 5 |
| wilga-en | cpu | Generation / audio duration | 0.141 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| tiny-voca-english | 8 | 8 | 1 (en) | a000 |
| wilga-en | 3 | 3 | 1 (en) | emma |

Pinned English checkpoint. All eight voices are embedded in the English graph. This profile uses a000. Sources: [1](https://huggingface.co/oddadmix/tiny-voca-english/blob/fdc1245c29917d7fc71192ebf7103370ca2a3195/README.md), [2](https://huggingface.co/oddadmix/tiny-voca-english/blob/fdc1245c29917d7fc71192ebf7103370ca2a3195/onnx/model.json).


Pinned English checkpoint. The English graph contains emma, james and henry. The separate Polish graph contains seven other voices. This profile uses emma. Sources: [1](https://huggingface.co/lion-ai/wilga/blob/21dc156d4550354d88b2d47da02da6f18b86a87c/README.md), [2](https://huggingface.co/lion-ai/wilga/blob/21dc156d4550354d88b2d47da02da6f18b86a87c/en/config.json).


![Generation chart](chart.svg)

- **tiny-voca-english / cpu**: ONNX Runtime Web with the explicit WASM provider and one thread.
- **wilga-en / cpu**: ONNX Runtime Web with the explicit WASM provider and one thread.

Comparison of separate native run receipts; no repetitions were pooled.

Input: 2026-12-07t12-58-01-698z-tiny-voca-english-cpu-warm-e03cae53

Input: 2026-12-07t13-04-06-404z-wilga-en-cpu-warm-01521c67

Read each source result for power, thermal, execution-order and other run-specific notes.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
