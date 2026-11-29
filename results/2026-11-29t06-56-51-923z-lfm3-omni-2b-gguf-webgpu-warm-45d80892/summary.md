# 2026-11-29t06-56-51-923z-lfm3-omni-2b-gguf-webgpu-warm-45d80892

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.37

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| lfm3-omni-2b-gguf | webgpu | measured | 450.23 s | 450.23–450.23 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| lfm3-omni-2b-gguf | webgpu | First completed source chunk | 4411.395 | ms | 1 |
| lfm3-omni-2b-gguf | webgpu | First PCM block | 536.595 | ms | 1 |
| lfm3-omni-2b-gguf | webgpu | Generated audio | 1561.760 | s | 1 |
| lfm3-omni-2b-gguf | webgpu | Generation / audio duration | 0.288 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| lfm3-omni-2b-gguf | webgpu | 1949.97 | 898 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| lfm3-omni-2b-gguf | Unknown | Unknown | 18 | Female voice prompted in Portuguese (no fixed voice identifier) |

Pinned speech-generating checkpoint; TTS mode only. 18 spoken languages \(English has US and UK locales\). Female/male prompt controls do not establish a count of fixed voices. Benchmark selects American English female. Weight size includes complete pinned GGUF files, including modality components not exercised by TTS. Sources: [1](https://huggingface.co/LiquidAI/LFM3-Omni-2B), [2](https://www.liquid.ai/blog/lfm3).


![Generation chart](chart.svg)

- **lfm3-omni-2b-gguf / webgpu**: Observed 83696 WebGPU compute dispatches during untimed synthesis with finite CPU-readable PCM. Hooks removed before timing. CPU JavaScript handles tokenization and scheduling.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-11-29T06-56-50-193Z-3a32d250a745; cell 1/1; source 8c03b2741652997461b42deec26cd0e07c894d69; fixture pt-br-article-v1 (pt-BR, 22164 JavaScript characters, 101 spans); requested n=1; effective n=1; Native arm64 Apple M1 Pro MacBook Pro with 8 CPU cores and 16 GiB RAM on AC power. One route at a time in disposable headed Chrome. Warm v3 samples Chrome process-tree RSS at 500 ms during the excluded full article only; the scored article is unsampled.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
