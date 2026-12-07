# Nano Edge TTS (Kokoro) browser export

This configuration keeps the official Kokoro v1 text and prosody networks from `f3ff3571791e39611d31c381e3a41a3af07b4987` and the original Nano Edge decoder from `37b4935e4d1a986b149c3a299dbe9306e55cb2e5`. The export is FP32. It uses a single sequence per batch, gather-based acoustic frame expansion, and an equivalent transposed convolution for STFT overlap-add. The deterministic breath and low-pass creak sources use the Standalone ONNX recipe's NumPy seeds. The leaderboard configuration uses the native PyTorch noise path. The browser keeps the original `af_heart` voice table and uses the packaged American English frontend with the same token vocabulary.

The builder checks the exact model and source hashes before loading. A verified build on native arm64 macOS uses Python 3.12.13, PyTorch 2.10.0, ONNX 1.20.1, NumPy 2.2.6, safetensors 0.6.2, Kokoro 0.9.4 and Transformers 5.12.1.

```sh
hf download hexgrad/Kokoro-82M --revision f3ff3571791e39611d31c381e3a41a3af07b4987 \
  --include config.json kokoro-v1_0.pth voices/af_heart.pt \
  --local-dir .cache/nano-kokoro-export-inputs/hexgrad/Kokoro-82M/f3ff3571791e39611d31c381e3a41a3af07b4987
hf download drmhse/nano-edge-tts --revision 37b4935e4d1a986b149c3a299dbe9306e55cb2e5 \
  --include config.json nano_edge_tts.py nano-edge-tts.safetensors \
  --local-dir .cache/nano-kokoro-export-inputs/drmhse/nano-edge-tts/37b4935e4d1a986b149c3a299dbe9306e55cb2e5
python3 tools/build-nano-edge-kokoro-browser.py .cache/nano-kokoro-export-inputs .cache/nano-kokoro-export
cp -R .cache/nano-kokoro-export/models .cache/public/
npm run assets -- fetch --model nano-edge-tts-kokoro-v1
npm run assets -- verify --model nano-edge-tts-kokoro-v1
```

The model weights and generated graphs stay in the local ignored asset cache. The browser harness checks the graph sizes and SHA-256 digests before synthesis.
