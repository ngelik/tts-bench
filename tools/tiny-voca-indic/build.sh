#!/usr/bin/env bash
set -euo pipefail

script_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)
repo=$(cd "$script_dir/../.." && pwd -P)
asset_dir="${1:-$repo/.cache/public/runtimes/tiny-voca-indic-30m/ggml-0.29.0}"
source_cache="${2:-}"
release_revision=87dac47b8a2c3a3f51cdea0c3fbbd5e7a737a311
ggml_revision=57e2c2ca2a7cae756b1c4dfafa0cdfef9051d234

for command in emcc emcmake cmake ninja; do
    if ! command -v "$command" >/dev/null; then
        printf '%s\n' 'Activate Emscripten 4.0.9 and install CMake 4.3.2 and Ninja.' >&2
        exit 2
    fi
done
emscripten_version=$(emcc --version)
cmake_version=$(cmake --version)
if [[ "$emscripten_version" != *' 4.0.9'* || "$cmake_version" != *'version 4.3.2'* ]]; then
    printf '%s\n' 'This build requires Emscripten 4.0.9 with CMake 4.3.2.' >&2
    exit 2
fi

mkdir -p "$repo/.cache" "$asset_dir"
asset_dir=$(cd "$asset_dir" && pwd -P)
build_root=$(mktemp -d "${TMPDIR:-/tmp}/tiny-voca-indic.XXXXXX")
build_root=$(cd "$build_root" && pwd -P)
mkdir -p "$build_root/ggml" "$build_root/bridge" "$build_root/release/cpp/src"
cp "$script_dir/CMakeLists.txt" "$script_dir/bridge.cpp" "$build_root/bridge/"
if [[ -n "$source_cache" ]]; then
    source_cache=$(cd "$source_cache" && pwd -P)
fi

(
    cd "$build_root"
    while read -r digest item; do
        if [[ -n "$source_cache" ]]; then
            cp "$source_cache/$item" "$item"
        elif [[ "$item" == ggml-source.tgz ]]; then
            curl -fsSL --retry 2 --max-time 120 "https://codeload.github.com/ggml-org/ggml/tar.gz/$ggml_revision" -o "$item"
        else
            curl -fsSL --retry 2 --max-time 120 "https://huggingface.co/RL10x/tiny-voca-indic-30m/resolve/$release_revision/${item#release/}" -o "$item"
        fi
    done < "$script_dir/source.sha256"
    shasum -a 256 --check "$script_dir/source.sha256"
    tar -xzf ggml-source.tgz -C ggml --strip-components=1

    export SOURCE_DATE_EPOCH=0
    export GIT_CEILING_DIRECTORIES="$build_root"
    path_map="-ffile-prefix-map=\"$build_root/build\"=indic-build -ffile-prefix-map=\"$build_root\"=indic"
    emcmake cmake -G Ninja -S "$build_root/bridge" -B "$build_root/build" \
        -DCMAKE_BUILD_TYPE=Release -DBUILD_SHARED_LIBS=OFF -DGIT_EXE=GIT_EXE-NOTFOUND \
        -DGGML_NATIVE=OFF -DGGML_OPENMP=OFF -DGGML_METAL=OFF -DGGML_ACCELERATE=OFF \
        -DGGML_BLAS=OFF -DGGML_BUILD_TESTS=OFF -DGGML_BUILD_EXAMPLES=OFF \
        -DGGML_SOURCE="$build_root/ggml" -DINDIC_SOURCE="$build_root/release/cpp/src" \
        "-DCMAKE_C_FLAGS=-O3 -msimd128 $path_map" \
        "-DCMAKE_CXX_FLAGS=-O3 -msimd128 -fwasm-exceptions $path_map"
    cmake --build "$build_root/build" --target benchmark-indic --parallel 4

    cd "$build_root/build"
    shasum -a 256 --check <<'HASHES'
409b385fa2bf06f4707a1ab4a9f5ee5d4a87a0a93ece3f179f6f5e4132cb301e  benchmark-indic.mjs
f47fdeb8b7b5c124c8f044fd3bf9b6b4253d166862b238ddedfea592eccb2e04  benchmark-indic.wasm
HASHES
    install -m 644 benchmark-indic.mjs benchmark-indic.wasm "$asset_dir/"
)
