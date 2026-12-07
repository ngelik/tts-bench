import { fetchModelAsset } from '../cache-model-asset.mjs';

const base = '/runtimes/pyodide/0.26.4/';
const numpyWheel = 'numpy-1.26.4-cp312-cp312-pyodide_2024_0_wasm32.whl';

export async function loadPinnedNumpy(py, revision) {
  const response = await fetchModelAsset(base + numpyWheel, revision, { bufferBeforeCache: true });
  const buffer = new Uint8Array(await response.arrayBuffer());
  // Install the verified wheel using Pyodide 0.26.4's own loader so
  // initialization can also use the cached bytes with the network disabled.
  const api = py._api;
  const spec = api.lockfile_packages.numpy;
  if (spec.file_name !== numpyWheel) throw new Error('Unexpected Pyodide NumPy wheel');
  const libraries = api.package_loader.unpack_buffer.callKwargs({
    buffer, filename: spec.file_name, target: spec.install_dir, calculate_dynlibs: true,
    installer: 'pyodide.loadPackage', source: 'pyodide',
  });
  await api.loadDynlibsFromPackage(spec, libraries);
  py.loadedPackages.numpy = 'default channel';
  py.runPython('import numpy');
}

export async function openBrowserPython(asset, paths, setup, numpyRevision) {
  await import(base + 'pyodide.js');
  const py = await globalThis.loadPyodide({ indexURL: new URL(base, self.location.href).href });
  if (numpyRevision) await loadPinnedNumpy(py, numpyRevision);
  else await py.loadPackage('numpy');
  await Promise.all(paths.map(async path => {
    const data = await asset(path);
    py.FS.mkdirTree('/model/' + path.slice(0, path.lastIndexOf('/') + 1));
    py.FS.writeFile('/model/' + path, new Uint8Array(data));
  }));
  py.runPython(setup);
  return py;
}

export function fromPythonArray(fn, ...args) {
  const result = fn(...args);
  try {
    const buffer = result.getBuffer('f32');
    try { return Float32Array.from(buffer.data); }
    finally { buffer.release(); }
  } finally { result.destroy(); }
}

export function toPythonFloat(py, data) {
  // A Uint8Array preserves the exact backing bytes through JS-to-Python conversion.
  return py.toPy(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
}
