"""Convert pinned NeuTTS-2E weights to GGUF for Chrome. No model execution."""
import hashlib
import json
from pathlib import Path
import sys
import urllib.request
import gguf
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / ".cache/neuphonic"
BASE = "https://huggingface.co/suryatmodulus/neutts-2e/resolve/b3f916a981aa0558a0f78e93cadc90496b2e6b10/"
INPUTS = {
    "model.safetensors": "c86c35dfbc0a722566201bb2393868a738bb137ba9b431e077e9b5a73b999c88",
    "tokenizer.json": "4124ffb80d856316c5f0bcad7c51742ffad141db65f3f1e8fcc2b34d4d498f34",
    "config.json": "ba23beab258d5e51156e7d2b55bc3445cedfb15a3eb45b792935ed36595b8b40",
}


def digest(path):
    with path.open("rb") as source:
        return hashlib.file_digest(source, "sha256").hexdigest()


def tokenizer(writer, size):
    data = json.loads((CACHE / "tokenizer.json").read_bytes())
    tokens = [f"[PAD{i}]" for i in range(size)]
    types = [gguf.TokenType.UNUSED] * size
    for text, i in data["model"]["vocab"].items():
        tokens[i], types[i] = text, gguf.TokenType.NORMAL
    for item in data["added_tokens"]:
        i = item["id"]
        tokens[i] = item["content"]
        types[i] = gguf.TokenType.CONTROL if item["special"] else gguf.TokenType.USER_DEFINED
    writer.add_tokenizer_model("gpt2")
    writer.add_tokenizer_pre("qwen2")
    writer.add_token_list(tokens)
    writer.add_token_types(types)
    writer.add_token_merges([" ".join(pair) for pair in data["model"]["merges"]])
    writer.add_add_bos_token(False)
    writer.add_add_eos_token(False)


def convert(target):
    config = json.loads((CACHE / "config.json").read_bytes())
    writer = gguf.GGUFWriter(target, "qwen3")
    writer.add_name("NeuTTS-2E local Q8_0")
    writer.add_file_type(gguf.LlamaFileType.MOSTLY_Q8_0)
    writer.add_quantization_version(gguf.GGML_QUANT_VERSION)
    writer.add_context_length(config["max_position_embeddings"])
    writer.add_embedding_length(config["hidden_size"])
    writer.add_block_count(config["num_hidden_layers"])
    writer.add_feed_forward_length(config["intermediate_size"])
    writer.add_head_count(config["num_attention_heads"])
    writer.add_head_count_kv(config["num_key_value_heads"])
    writer.add_layer_norm_rms_eps(config["rms_norm_eps"])
    writer.add_key_length(config["head_dim"])
    writer.add_value_length(config["head_dim"])
    writer.add_rope_freq_base(config["rope_parameters"]["rope_theta"])
    writer.add_eos_token_id(config["eos_token_id"])
    writer.add_pad_token_id(config["pad_token_id"])
    tokenizer(writer, config["vocab_size"])

    names = gguf.get_tensor_name_map(gguf.MODEL_ARCH.QWEN3, config["num_hidden_layers"])
    raw = np.memmap(CACHE / "model.safetensors", mode="r", dtype=np.uint8)
    start = 8 + int.from_bytes(raw[:8], "little")
    tensors = json.loads(raw[8:start].tobytes())
    del tensors["__metadata__"]
    count = 0
    for name, spec in tensors.items():
        mapped = names.get_name(name, try_suffixes=(".weight",))
        if not mapped or spec["dtype"] != "BF16":
            raise ValueError(name)
        a, b = spec["data_offsets"]
        data = raw[start+a:start+b].view("<u2").reshape(spec["shape"])
        count += data.size
        # Expand bfloat16 exactly before block quantization. Norms remain FP32.
        floats = (data.astype("<u4") << 16).view("<f4")
        kind = gguf.GGMLQuantizationType.F32 if floats.ndim == 1 else gguf.GGMLQuantizationType.Q8_0
        writer.add_tensor(mapped, gguf.quantize(floats, kind), raw_dtype=kind)
    if count != 236039680 or len(tensors) != 310:
        raise ValueError("Unexpected 2E tensor inventory")
    writer.write_header_to_file()
    writer.write_kv_data_to_file()
    writer.write_tensors_to_file()
    writer.close()


if __name__ == "__main__":
    if sys.argv[1:] != ["--accept-license"]:
        sys.exit("Review docs/LICENSING.md before passing --accept-license")
    CACHE.mkdir(parents=True, exist_ok=True)
    for filename, expected in INPUTS.items():
        path = CACHE / filename
        if not path.exists():
            urllib.request.urlretrieve(BASE + filename, path)
        if digest(path) != expected:
            sys.exit("Mismatched " + filename)
    output = CACHE / "neutts-2e-local-Q8_0.gguf"
    convert(output)
    print(output.name, output.stat().st_size, digest(output))
    asset = json.loads((ROOT / "assets.lock.json").read_bytes())["models"]["neutts-2e-local-q8"]["assets"][0]
    if digest(output) != asset["sha256"] or output.stat().st_size != asset["bytes"]:
        sys.exit("2E output differs from lock")
    destination = ROOT / ".cache/public" / asset["target"]
    destination.parent.mkdir(parents=True, exist_ok=True)
    output.replace(destination)
