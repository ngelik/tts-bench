# Neuphonic browser results

[English dashboard](https://ngelik.github.io/tts-bench/?lang=en&q=NeuTTS) · [English comparison and receipts](../comparisons/neutts-english-cpu-v3/summary.md) · [Browser configuration](ADDING_MODELS.md#neutts)

## French, German and Spanish

**All three Nano Q8_0 profiles generated audio faster than playback. Listening
checks found missing or repeated speech in every language.** Seven Spanish
passages containing 1,544 characters produced only 1.10 seconds of audio in total.
Generation speed alone understates the problem for long-form reading.

| Dashboard | Voice and first 30 seconds | Characters / spans | Generation and receipt | First PCM | Output | Real-time factor | Mean warm-up RSS |
|---|---|---:|---:|---:|---:|---:|---:|
| [French](https://ngelik.github.io/tts-bench/?lang=fr&q=NeuTTS&view=table) | [Juliette · listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t06-48-30-491z-neutts-nano-french-q8-cpu-warm-4f4de598--neutts-nano-french-q8--cpu.wav) | 23,757 / 108 | [1,049.14 s](../results/2026-12-23t06-48-30-491z-neutts-nano-french-q8-cpu-warm-4f4de598/summary.md) | 9.10 s | 1,626.18 s | 0.645 | 1,907.96 MB |
| [German](https://ngelik.github.io/tts-bench/?lang=de&q=NeuTTS&view=table) | [Greta · listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t07-24-03-864z-neutts-nano-german-q8-cpu-warm-70574a66--neutts-nano-german-q8--cpu.wav) | 23,885 / 109 | [1,091.78 s](../results/2026-12-23t07-24-03-864z-neutts-nano-german-q8-cpu-warm-70574a66/summary.md) | 9.96 s | 1,812.94 s | 0.602 | 2,007.47 MB |
| [Spanish (Spain)](https://ngelik.github.io/tts-bench/?lang=es-ES&q=NeuTTS&view=table) | [Mateo · listen](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667--neutts-nano-spanish-q8--cpu.wav) | 22,965 / 105 | [848.00 s](../results/2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667/summary.md) | 10.14 s | 1,348.36 s | 0.629 | 1,971.85 MB |

Each profile ran its own registered translation in headed Chrome 159.0.8154.113
on an 8-core Apple M1 Pro MacBook Pro with 16 GiB RAM, native arm64. Each
warm v3 measurement covers one article after an excluded full warm-up. Chrome
process-tree RSS was sampled every 500 ms during warm-up only. All runs used
CPU/WASM in sequential disposable profiles on AC power, with other apps open
and uncontrolled thermal conditions. French ran first, followed by German
and Spanish. Three-span offline checks recorded zero HTTP bytes during synthesis.

Neuphonic supplies separate [language checkpoints](MODEL_SUPPORT.md#neutts-nano-french-q8)
for Nano. Air and 2E cover English in the publisher profiles tested here.
The Q8_0 files from aoiandroid matched the publisher's hashes. English Nano
uses Q4_0. Text lengths, voices, weights and phonemization differ, so the rows
describe separate workloads. The links play the unedited first 30 seconds of
each scored article. Full recordings stay local.

### Listening findings and Spanish recovery

These are spot checks using zero-based fixture span IDs. Each scored article
returned finite, nonempty 24 kHz PCM for every span. Those structural checks
cannot establish complete narration.

- French span 16 stopped near “l’escalier du nord” and omitted the following
  sentence about the unsigned diagram.
- German spans 11 and 36 dropped their endings. Span 106 took 29.52 seconds
  with long pauses and garbled speech near the radio battery label.
- Spanish opened with an extra syllable and repeated part of the first
  passage. Spans 14, 20, 31, 37, 40, 81 and 97 produced 0.14, 0.32, 0.14,
  0.10, 0.32, 0.06 and 0.02 seconds respectively. Spans 25, 79 and 87 also
  produced less than six seconds each for over 200 characters.

[The original Spanish attempt](../results/2026-12-23t08-00-49-483z-neutts-nano-spanish-q8-cpu-warm-2b2d228b/summary.md)
ended in warm-up without a score. A separate Chrome diagnostic reproduced
a single speech code on span 13, which would yield zero PCM samples. French,
German and that first attempt used [e1da29c](https://github.com/ngelik/tts-bench/commit/e1da29ceb3acddbacd4601fd7ed5647f03ef6c68).
[Spanish v2](https://github.com/ngelik/tts-bench/commit/6366f1e0fd16d79743d167fdaaa5c7346cabeb3a)
splits such an input once within the same source span and times every call.
The scored span 13 lasted 15.86 seconds and included audible errors. The
adapter kept all decodable outputs, including unusually short ones. See
[the exact policy](ADDING_MODELS.md#translated-neutts-nano-articles).

## English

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
