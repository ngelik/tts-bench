# 2026-11-28t09-44-21-417z-lfm3-audio-2b-gguf-webgpu-warm-cdaa63d0

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.37

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| lfm3-audio-2b-gguf | webgpu | measured | 359.59 s | 359.59–359.59 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| lfm3-audio-2b-gguf | webgpu | First completed source chunk | 3990.150 | ms | 1 |
| lfm3-audio-2b-gguf | webgpu | First PCM block | 557.530 | ms | 1 |
| lfm3-audio-2b-gguf | webgpu | Generated audio | 1219.920 | s | 1 |
| lfm3-audio-2b-gguf | webgpu | Generation / audio duration | 0.295 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| lfm3-audio-2b-gguf | webgpu | 1355.96 | 716 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| lfm3-audio-2b-gguf | Unknown | Unknown | 18 | Female voice prompted in Danish (no fixed voice identifier) |

Pinned speech-generating checkpoint; TTS mode only. 18 spoken languages \(English has US and UK locales\). Female/male prompt controls do not establish a count of fixed voices. Benchmark selects American English female. Weight size includes complete pinned GGUF files, including modality components not exercised by TTS. Sources: [1](https://huggingface.co/LiquidAI/LFM3-Audio-2B), [2](https://www.liquid.ai/blog/lfm3).


![Generation chart](chart.svg)

- **lfm3-audio-2b-gguf / webgpu**: Observed 70653 WebGPU compute dispatches during untimed synthesis with finite CPU-readable PCM. Hooks removed before timing. CPU JavaScript handles tokenization and scheduling.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-11-28T09-44-19-736Z-1136bb4dd02b; cell 1/1; source 310121b1ea11077f04b75271199c03a350051fb8; fixture da-article-v1 (da, 20226 JavaScript characters, 92 spans); requested n=1; effective n=1; Native arm64 Apple M1 Pro MacBook Pro with 8 CPU cores and 16 GiB RAM on AC power. One route at a time in disposable headed Chrome. Warm v3 samples Chrome process-tree RSS at 500 ms during the excluded full article only; the scored article is unsampled.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
