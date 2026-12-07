# LuxTTS browser profile

The browser audio path is adapted from [luxtts-onnx at d29f673](https://github.com/ningyos/luxtts-onnx/tree/d29f673417d3bd8f82b8a2dda0131eb3eb6078e2),
with attribution to smolGura, Yatharth Sharma, Xiaomi Corp. and Vocos.
[Upstream notice](NOTICE-UPSTREAM.txt) · [Apache-2.0](LICENSE-APACHE-2.0.txt).

The worker uses the published INT8 acoustic ONNX graphs and the pinned FP32
Vocos ONNX export. Flow uses four steps, a time shift of 0.9, guidance 3 and
speed 1. The text encoder applies the 1.3× multiplier to generated frames
while preserving the reference duration. The flow state is seeded deterministically from the phone IDs. The
browser port uses FFT interpolation instead of librosa's SoXR resampling,
and uses the benchmark's English numeric expansion and browser eSpeak NG in
place of the Python tokenizer stack. Feature extraction, model execution and
the 12 kHz crossover all run in Chrome.

The reference clip and its exact transcript come from [LJSpeech](https://keithito.com/LJ-Speech-Dataset/).
The cached clip is copied from the [pinned dataset mirror](https://huggingface.co/datasets/flexthink/ljspeech/blob/7367bcc33648be329bbef057cc97d0b83cadee11/wavs/LJ002-0250.wav).
