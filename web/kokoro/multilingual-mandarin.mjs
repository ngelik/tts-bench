// Exact Kokoro v1.0 Mandarin route: Misaki 0.9.4 ZHG2P(version=None).
// These constants must be populated from the reviewed builder manifest and
// mirrored in assets.lock.json before the route can initialize.
const BUNDLE_URL = '/models/kokoro-82m/mandarin-v1/frontend.zip';
const EXPECTED_BUNDLE_BYTES = 41963488;
const EXPECTED_BUNDLE_SHA256 = '5ff68da4fef3722773ef6108ede6de9e65da12b39284de7472fa7b6ad29564f1';
const PYODIDE_PATH = '/runtimes/mach-boom/pyodide-0.29.3/';
let runtimePromise;
let g2p;

function assertBundlePin() {
  if (!Number.isSafeInteger(EXPECTED_BUNDLE_BYTES) || EXPECTED_BUNDLE_BYTES < 1 ||
      !/^[0-9a-f]{64}$/u.test(String(EXPECTED_BUNDLE_SHA256 ?? ''))) {
    throw new Error('Mandarin Kokoro frontend unavailable: reviewed bundle size/SHA-256 pin is absent.');
  }
}

async function loadRuntime() {
  runtimePromise ??= (async () => {
    const root = new URL(PYODIDE_PATH, self.location.origin).href;
    const { loadPyodide } = await import(`${root}pyodide.mjs`);
    return loadPyodide({ indexURL: root });
  })();
  return runtimePromise;
}

async function initialize() {
  if (g2p) return;
  assertBundlePin();
  const response = await fetch(BUNDLE_URL, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Mandarin frontend bundle fetch failed: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength !== EXPECTED_BUNDLE_BYTES) throw new Error('Mandarin frontend bundle byte count differs from its reviewed pin.');
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const actual = [...digest].map((value) => value.toString(16).padStart(2, '0')).join('');
  if (actual !== EXPECTED_BUNDLE_SHA256) throw new Error('Mandarin frontend bundle SHA-256 differs from its reviewed pin.');

  const pyodide = await loadRuntime();
  const bundlePath = '/tmp/kokoro-mandarin-frontend.zip';
  const packagePath = '/tmp/kokoro-mandarin-frontend';
  pyodide.FS.writeFile(bundlePath, bytes);
  await pyodide.runPythonAsync(`
import os, sys, zipfile
_bundle_path = ${JSON.stringify(bundlePath)}
_package_path = ${JSON.stringify(packagePath)}
with zipfile.ZipFile(_bundle_path) as _bundle:
    _bad_member = _bundle.testzip()
    if _bad_member is not None:
        raise RuntimeError("corrupt Mandarin frontend ZIP member: " + _bad_member)
    for _name in _bundle.namelist():
        if _name.startswith("/") or ".." in _name.split("/"):
            raise RuntimeError("unsafe Mandarin frontend bundle path: " + _name)
os.makedirs(_package_path, exist_ok=True)
with zipfile.ZipFile(_bundle_path) as _bundle:
    _bundle.extractall(_package_path)
sys.path.insert(0, _package_path)
from misaki.zh import ZHG2P
_kokoro_mandarin_g2p = ZHG2P(version=None, en_callable=None)
`);
  g2p = pyodide.globals.get('_kokoro_mandarin_g2p');
  if (!g2p) throw new Error('Pinned Misaki ZHG2P(version=None) did not initialize.');
}

export async function initializeMisakiMandarin() {
  await initialize();
  return {
    frontend: 'Misaki 0.9.4 ZHG2P(version=None)',
    runtime: 'Pyodide 0.29.3',
    tokenTrace: 'unavailable from the pinned v1.0 return; canonical source/phone/token coverage must be independently audited before qualification',
  };
}

export async function phonemizeMisakiMandarin(text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('Mandarin frontend received an empty source span.');
  await initialize();
  const result = g2p(text);
  try {
    const value = result.toJs();
    if (!Array.isArray(value) || value.length !== 2 || typeof value[0] !== 'string' ||
        !(value[1] === undefined || value[1] === null || Array.isArray(value[1]))) {
      throw new Error('Misaki Mandarin frontend returned an unexpected (phonemes, tokens) result.');
    }
    const [phones, tokens] = value;
    if (!phones.trim()) throw new Error('Misaki Mandarin frontend returned empty phones for a nonempty source span.');
    if (Array.isArray(tokens) && tokens.length === 0) throw new Error('Misaki Mandarin frontend returned an empty token trace for a nonempty span.');
    // Misaki retains the interpunct in transliterated names. Its phoneme
    // boundary is represented as a space in the pinned Kokoro tokenizer.
    return phones.replaceAll('·', ' ');
  } finally {
    result.destroy?.();
  }
}
