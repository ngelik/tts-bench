const base = '/runtimes/pyodide/0.26.4/';

export async function openBrowserPython(asset, paths, setup) {
  await import(base + 'pyodide.js');
  const py = await globalThis.loadPyodide({ indexURL: new URL(base, self.location.href).href });
  await py.loadPackage('numpy');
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
