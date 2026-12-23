"""Build the Mini 1 browser runtime and stage verified assets. No model inference or account access."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tarfile
import tempfile

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / '.cache' / 'neutts-mini-build'
SOURCES = {
    'upstream': (
        'https://codeload.github.com/neuphonic/neutts/tar.gz/4041ce56190932e061ba9103e3175ddc9f29e868',
        'b67ccac527ae4cd956670ad9f0be7b78fdad46a9f30aa3bd456d7f7991772e5f'),
    'ggml': (
        'https://codeload.github.com/ggml-org/ggml/tar.gz/d9fe7bff3d2bf4d077e25c654486d02c321734aa',
        'e75d2393c50ff10cdce96a0843d05b1ff85cde19376f0cd1a96c4bcf0545aab6'),
    'jtalk': (
        'https://files.pythonhosted.org/packages/source/p/pyopenjtalk/pyopenjtalk-0.4.1.tar.gz',
        'd5ada46f7fc2b52c1c79c273eb9668ff6ad7ab276a8db9d8be119ef93440f0dc'),
    'icu': (
        'https://github.com/unicode-org/icu/releases/download/release-78.3/icu4c-78.3-sources.tgz',
        '3a2e7a47604ba702f345878308e6fefeca612ee895cf4a5f222e7955fabfe0c0'),
}


def check(path, digest):
    with path.open('rb') as stream:
        if hashlib.file_digest(stream, 'sha256').hexdigest() != digest:
            raise ValueError(f'Unexpected SHA-256 for {path.name}')


def sources():
    for name, (url, digest) in SOURCES.items():
        archive = CACHE / (name + '.tgz')
        if not archive.exists():
            subprocess.run(['curl', '-q', '-fsSL', '--retry', '3', url, '-o', archive], check=True)
        check(archive, digest)
        with tarfile.open(archive) as tar:
            tar.extractall(name + '-src', filter='data')
        (folder,) = Path(name + '-src').iterdir()
        folder.rename(name)


def compile_runtime():
    common = ['-G', 'Ninja', '-DNEUTTS_CLI=OFF', '-DNEUTTS_TELEMETRY_DEFAULT=-1',
              '-DNEUTTS_TELEMETRY_URL=', '-DCMAKE_BUILD_TYPE=Release',
              f'-DNEUTTS_GGML_DIR={Path.cwd()}/ggml',
              f'-DFETCHCONTENT_SOURCE_DIR_NEUTTS_ICU={Path.cwd()}/icu',
              f'-DFETCHCONTENT_SOURCE_DIR_NEUTTS_PYOPENJTALK={Path.cwd()}/jtalk']
    # Only the ICU data packer runs on the host. Use the same 20 resources as upstream.
    subprocess.run(['cmake', '-S', 'upstream/runtime', '-B', 'host', *common], check=True)
    subprocess.run(['cmake', '--build', 'host', '--target', 'neutts_icu_dat', '-j6'], check=True)
    target = Path('runtime')
    shutil.copytree('upstream/runtime', target)
    cmake = target / 'cmake/icu/CMakeLists.txt'
    text = cmake.read_text()
    cmake.write_text(text[:text.index('# icupkg, with ICU')] +
                     'add_library(neutts_icu_data STATIC data.c)\n' +
                     text[text.index('target_link_libraries(neutts_icu_i18n PUBLIC'):])
    # Emscripten needs a data symbol in place of the platform-specific incbin assembly.
    data = Path('host/icu/icudt78l.dat').read_bytes()
    (cmake.parent / 'data.c').write_text('_Alignas(16) const unsigned char icudt78_dat[] = {' +
                                         ','.join(map(str, data)) + '};')
    shutil.copy(ROOT / 'models/neutts-mini-1/mini.cpp', target)
    with (target / 'CMakeLists.txt').open('a') as out:
        out.write("""
add_executable(mini mini.cpp)
target_link_libraries(mini PRIVATE neutts)
set_target_properties(mini PROPERTIES SUFFIX ".mjs")
target_link_options(mini PRIVATE -sMODULARIZE=1 -sEXPORT_ES6=1 -sENVIRONMENT=worker
    -sEXPORTED_RUNTIME_METHODS=ccall,FS -sFORCE_FILESYSTEM=1 -sPTHREAD_POOL_SIZE=6
    -sSTACK_SIZE=8388608 -sINITIAL_MEMORY=805306368 -sALLOW_MEMORY_GROWTH=1 -sPTHREAD_POOL_SIZE_STRICT=2)
""")
    flags = f'-msimd128 -pthread -fexceptions -ffile-prefix-map={Path.cwd()}=.'
    subprocess.run(['emcmake', 'cmake', '-S', 'runtime', '-B', 'wasm', *common,
                    '-DGGML_NATIVE=OFF', '-DGGML_CPU_REPACK=OFF',
                    '-DCMAKE_C_FLAGS=' + flags, '-DCMAKE_CXX_FLAGS=' + flags], check=True)
    subprocess.run(['cmake', '--build', 'wasm', '--target', 'mini', '-j6'], check=True)


def stage(snapshot):
    model = json.loads((ROOT / 'assets.lock.json').read_text())['models']['neutts-mini-1']
    verified = []
    for entry in model['runtime']['files'] + model['assets']:
        target = Path(entry['target'])
        relative = Path(*target.parts[2:])
        if entry['kind'] == 'runtime':
            source = 'wasm' / relative
        elif entry.get('url', '').startswith('https://huggingface.co/'):
            source = snapshot / relative
        elif relative.name == 'acronyms.txt' or relative.name == 'zh_g2p.bin':
            source = 'wasm/neutts-data' / relative
        else:
            source = 'upstream/neutts/voices' / relative
        check(source, entry['sha256'])
        verified.append((source, ROOT / '.cache/public' / target))
    for source, dest in verified:
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, dest)
    print(f'Staged {len(verified)} verified Mini 1 assets')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--accept-license', action='store_true', required=True)
    parser.add_argument('--snapshot', type=Path, required=True, help='Local approved Hugging Face snapshot')
    args = parser.parse_args()
    snapshot = args.snapshot.resolve(strict=True)
    if '4.0.23 ' not in subprocess.check_output(['emcc', '--version'], text=True).splitlines()[0]:
        parser.error('Use Emscripten 4.0.23')
    CACHE.mkdir(parents=True, exist_ok=True)
    # Prevent ggml from using the enclosing benchmark checkout as its version.
    os.environ["GIT_CEILING_DIRECTORIES"] = str(CACHE)
    with tempfile.TemporaryDirectory(dir=CACHE) as work:
        os.chdir(work)
        sources()
        compile_runtime()
        stage(snapshot)
