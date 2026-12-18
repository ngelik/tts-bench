# 2026-12-18t00-43-48-875z-reverb-tts-int4-webgpu-warm-3fe39a17

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v1**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| reverb-tts-int4 | webgpu | measured | 225.08 s | 224.64–225.20 s | 5 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| reverb-tts-int4 | webgpu | First completed source chunk | 2503.775 | ms | 5 |
| reverb-tts-int4 | webgpu | First PCM block | 2503.675 | ms | 5 |
| reverb-tts-int4 | webgpu | Generated audio | 1399.310 | s | 5 |
| reverb-tts-int4 | webgpu | Generation / audio duration | 0.161 | ratio | 5 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| reverb-tts-int4 | 16 | 7 | 7 | en_male_narrator_1 |

Pinned Reverb-TTS checkpoint at 9e9eb5673cded5a27d7731cbe52c7c9ff568e2b2 and seven native-language preset voices; ruNNtime INT4 browser configuration.. The upstream checkpoint supplies 16 presets. Seven are staged, one matching each tested language. Browser runtime only supports WebGPU. Spanish uses es-ES and Portuguese pt-BR fixtures, mapped to model tags es and pt. Sources: [1](https://huggingface.co/software-mansion/Reverb-TTS/blob/9e9eb5673cded5a27d7731cbe52c7c9ff568e2b2/README.md), [2](https://docs.swmansion.com/runntime/zoo/text-to-speech/), [3](https://huggingface.co/software-mansion/higgs-audio-v2-tokenizer-Reverb/blob/e0d9ccd2935d7f953764a83b09444dc0677a44a0/README.md).


![Generation chart](chart.svg)

- **reverb-tts-int4 / webgpu**: Observed 3831 WebGPU compute dispatches during separate speech probe.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

AC power; macOS 26.6.2; Chrome 159.0.8154.113; language order en,de,fr,es-ES,it,pl,pt-BR; seven-language campaign uses standard warm-v1.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
