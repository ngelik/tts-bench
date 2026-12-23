# Neuphonic English browser results

[Dashboard](https://ngelik.github.io/tts-bench/?lang=en&q=NeuTTS) · [Comparison and receipts](../comparisons/neutts-english-cpu-v3/summary.md) · [Browser configuration](ADDING_MODELS.md#neutts)

Nano completed the article fastest. **Listening revealed missing speech in all
three configurations.** The timings measure the cost of processing all 93
input spans. They do not establish complete narration or rank speech quality.

| English CPU/WASM profile | Generation | First PCM | Output duration | Real-time factor | Mean Chrome RSS during warm-up |
|---|---:|---:|---:|---:|---:|
| [Nano Q4_0, Dave](../results/2026-12-23t04-16-42-947z-neutts-nano-q4-cpu-warm-70eaf40c/summary.md) | 676.44 s | 7.71 s | 1,023.94 s | 0.661 | 2,041.98 MB |
| [2E local Q8_0, Emily](../results/2026-12-23t02-54-39-963z-neutts-2e-local-q8-cpu-warm-77cb7146/summary.md) | 1,117.99 s | 13.59 s | 1,223.54 s | 0.914 | 2,256.82 MB |
| [Air Q4_0, Dave](../results/2026-12-23t03-31-57-464z-neutts-air-q4-cpu-warm-0823569c/summary.md) | 1,328.03 s | 13.59 s | 1,262.60 s | 1.052 | 1,870.25 MB |

Each row is **one** warm v3 observation on the same 20,000-character
`english-20k-v1` article in headed Chrome 159.0.8154.113, native arm64
MacBook Pro, Apple M1 Pro, eight CPU cores and 16 GiB RAM. The order was 2E,
Air, Nano, with a separate disposable profile per model. Power was connected
at the start. Other applications stayed open and thermal conditions were
uncontrolled. Each full warm-up was excluded from scoring. Memory sampling
covered the Chrome process tree at 500 ms during that warm-up only. Shared
pages can count more than once. The scored clock stops when the last PCM is
CPU-readable. The adapter emits audio after each entire span. A real-time
factor below one means generation took less time than the resulting audio.

## Speech coverage

The harness verified nonempty, finite 24 kHz audio and waveform coverage
for every span. Listening checks covered selected passages only. IDs below
are zero-based indices in the [fixture manifest](../fixtures/en-20000.chunks.json).

- Nano span 27 (211 characters, 8.86 s) ended at “kitchen” before the quoted
  boat count. The browser phonemes included the count.
- 2E spans 15 and 20 returned only 3.22 s for 242 characters and 1.70 s for
  208 characters. They sounded garbled or incomplete. Span 91 ended near
  “radio battery” before the remainder of the 184-character passage.
- Air span 56 (202 characters, 8.78 s) omitted “physical trace under review”
  despite those words being present in the browser phonemes. Nano spoke that
  ending. Air span 91 also had an unusually long pause.

All three profiles share the INT8 NeuCodec decoder. 2E uses a different voice,
tokenizer and backbone precision. The dashboard plays the first 30 seconds of
each scored recording. The full recordings stay local. Use the passage notes
above when assessing omissions later in the article.

## Provenance and exclusions

An initial 2E probe on `734da16` failed before scoring because the original
full English fixture omits the language field. [The fix](https://github.com/ngelik/tts-bench/commit/850f36983f0d4d410d4b19cd74f07b4ae20ec113)
recognizes that exact fixture. The first complete campaign on that revision
was excluded from publication. Two unrelated Japanese license files had
different line endings in the working tree and the Git objects, despite
a clean Git status. Those original receipts remain local.

The published campaign ran from a fresh checkout of the same revision after
the on-disk benchmark source fingerprint matched the Git tree. Every published
receipt passed source verification. For each configuration the float PCM and
complete WAV digests matched the earlier excluded run. The timing measurements
were kept separate. No score was selected by speed or by listening preference.
