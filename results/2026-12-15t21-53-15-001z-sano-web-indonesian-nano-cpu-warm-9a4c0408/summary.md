# 2026-12-15t21-53-15-001z-sano-web-indonesian-nano-cpu-warm-9a4c0408

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.59

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| sano-web-indonesian-nano | cpu | measured | 41.87 s | 41.87–41.87 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| sano-web-indonesian-nano | cpu | First completed source chunk | 392.320 | ms | 1 |
| sano-web-indonesian-nano | cpu | First PCM block | 20.700 | ms | 1 |
| sano-web-indonesian-nano | cpu | Generated audio | 1488.171 | s | 1 |
| sano-web-indonesian-nano | cpu | Generation / audio duration | 0.028 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| sano-web-indonesian-nano | cpu | 807.47 | 84 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| sano-web-indonesian-nano | 1 | 1 | 1 (id) | indonesian-nano |

Pinned indonesian-nano browser voice. Official JavaScript neural inference with Piper 1.8 eSpeak WebAssembly frontend. INT8 front and FP16 decoder; CPU only. Sources: [1](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/voices/indonesian-nano/meta.json), [2](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/voices/indonesian-nano/README.md).


![Generation chart](chart.svg)

- **sano-web-indonesian-nano / cpu**: Official JavaScript neural synthesis and WebAssembly phonemization on CPU.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Sequential CPU campaign on AC at start. Order 5/38 by size group then SHA256 of sanoTTS-f6530fa-20261215\|model ID. Other applications open, background CPU load variable. One observation.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.
