#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo 'Usage: export.sh UPSTREAM_CHECKOUT OUTPUT_DIRECTORY' >&2
  exit 2
fi
source_dir=$(cd "$1" && pwd)
mkdir -p "$2"
output_dir=$(cd "$2" && pwd)
checkpoint="$source_dir/runs/zh/inference.pt"
expected=7399dd4a87c82fb846d870e29419931cee06cf1a46be66e366fbfd6950e2b6e6
actual=$(shasum -a 256 "$checkpoint")
if [[ ${actual%% *} != "$expected" ]]; then
  echo 'Unexpected Xiaoliukuailiu checkpoint SHA-256' >&2
  exit 1
fi
PYTHONPATH="$source_dir/src${PYTHONPATH:+:$PYTHONPATH}" TINY_VOCA_LANG=zh OMP_NUM_THREADS=1 \
  python -m tiny_voca.export --checkpoint "$checkpoint" --output "$output_dir/model.onnx"
