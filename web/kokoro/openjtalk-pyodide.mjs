// Shared model-neutral Pyodide bridge for pinned pyopenjtalk-plus reading nodes.
// Consumers apply their own IPA or model-token mapping after this source-aligned layer.
const PYODIDE_ROOT = '/runtimes/pyodide/314.0.8/';
const FRONTEND_ROOT = '/models/tiny-voca-ja-v3/9b2305c81b9ca92ef8347eba473ea096c86f55c4/49632c552d54a13664c1beb96904bef0154fbfc3/';
const FRONTEND_WHEELS = Object.freeze([
  'pyopenjtalk_plus-0.4.1.post10-cp314-cp314-pyemscripten_2026_0_wasm32.whl',
  'sudachipy-0.7.0-cp310-abi3-pyemscripten_2026_0_wasm32.whl',
  'sudachidict_core-20261015-py3-none-any.whl',
]);
const PYTHON_READING_NODES = `
import json
import pyopenjtalk

def _benchmark_openjtalk_reading_nodes(text):
    rows = pyopenjtalk.g2p_mapping(text, predict_nani=False)
    return json.dumps([
        {
            "surface": row["surface"],
            "read": row["read"],
            "pron": row["pron"],
            "char_span": list(row["char_span"]),
            "is_unknown": row["is_unknown"],
            "is_ignored": row["is_ignored"],
        }
        for row in rows
    ], ensure_ascii=False, separators=(",", ":"))
`;

let runtimePromise;

async function loadRuntime() {
  runtimePromise ??= (async () => {
    const root = new URL(PYODIDE_ROOT, self.location.href);
    const {loadPyodide} = await import(new URL('pyodide.mjs', root).href);
    const runtime = await loadPyodide({indexURL: root.href, fullStdLib: false});
    await runtime.loadPackage(['numpy', 'pydantic']);
    const wheelUrls = FRONTEND_WHEELS.map(file => new URL(FRONTEND_ROOT + file, self.location.origin).href);
    await runtime.loadPackage(wheelUrls);
    const versions = runtime.runPython("import json, importlib.metadata; json.dumps([importlib.metadata.version('pyopenjtalk-plus'), importlib.metadata.version('SudachiPy'), importlib.metadata.version('SudachiDict-core')])");
    if (JSON.parse(versions).join(',') !== '0.4.1.post10,0.7.0,20261015') {
      throw new Error('Open JTalk reader differs from its pinned pyopenjtalk-plus/Sudachi closure.');
    }
    runtime.runPython(PYTHON_READING_NODES);
    const mapper = runtime.globals.get('_benchmark_openjtalk_reading_nodes');
    if (typeof mapper !== 'function') throw new Error('Open JTalk reading-node mapper did not initialize.');
    return {runtime, mapper};
  })();
  return runtimePromise;
}

/** Load the pinned runtime and dictionary before a consumer reports ready. */
export async function initializeOpenJTalkPyodide() {
  await loadRuntime();
  return {
    frontend: 'pyopenjtalk-plus 0.4.1.post10 g2p_mapping(predict_nani=False); Open JTalk dictionary; SudachiPy 0.7.0 / SudachiDict-core 20261015',
    runtime: 'Pyodide 314.0.8',
    assetTargets: Object.freeze({runtime: PYODIDE_ROOT, frontend: FRONTEND_ROOT, wheels: FRONTEND_WHEELS}),
  };
}

/** Map text to Open JTalk nodes and prove contiguous Unicode code-point coverage. */
export async function getOpenJTalkReadingNodes(text, sourceSpanId = 'unknown', { retainNumericExpansions = false } = {}) {
  if (typeof text !== 'string' || !text.length) throw new Error(`Open JTalk source span ${sourceSpanId}: source text is empty.`);
  const {mapper} = await loadRuntime();
  let rows;
  try { rows = JSON.parse(mapper(text)); } catch (error) {
    throw new Error(`Open JTalk source span ${sourceSpanId}: invalid reading-node payload: ${String(error?.message ?? error)}`);
  }
  if (!Array.isArray(rows) || !rows.length) throw new Error(`Open JTalk source span ${sourceSpanId}: no reading nodes were returned.`);
  const chars = Array.from(text);
  let cursor = 0;
  const nodes = [];
  let numericPrefix = '';
  for (const row of rows) {
    const span = row?.char_span;
    // Open JTalk inserts these spoken units inside numeric strings without a
    // source range. Attach the original reading to its following source digit.
    if (retainNumericExpansions && span?.length === 2 && span[0] === 0 && span[1] === 0 &&
        /^(十|百)$/u.test(row.surface) && /^\p{Nd}$/u.test(chars[cursor]) &&
        !row.is_unknown && !row.is_ignored && typeof row.pron === 'string' && row.pron.trim()) {
      numericPrefix += row.pron;
      continue;
    }
    if (!Array.isArray(span) || span.length !== 2 || !Number.isSafeInteger(span[0]) ||
        !Number.isSafeInteger(span[1]) || span[0] !== cursor || span[1] <= span[0] || span[1] > chars.length) {
      throw new Error(`Open JTalk source span ${sourceSpanId}: coverage gap or overlap at code-point offset ${cursor}.`);
    }
    cursor = span[1];
    const originalReading = typeof row.pron === 'string' && row.pron ? row.pron : typeof row.read === 'string' ? row.read : '';
    if (numericPrefix && !originalReading.trim()) {
      throw new Error(`Open JTalk source span ${sourceSpanId}: numeric expansion lacks a following spoken digit.`);
    }
    nodes.push({
      source: chars.slice(span[0], span[1]).join(''),
      surface: typeof row.surface === 'string' ? row.surface : '',
      read: typeof row.read === 'string' ? row.read : '',
      pron: numericPrefix ? numericPrefix + originalReading : typeof row.pron === 'string' ? row.pron : '',
      reading: numericPrefix + originalReading,
      unknown: row.is_unknown === true,
      ignored: row.is_ignored === true,
      charSpan: span,
      ...(numericPrefix ? { numericExpansionReading: numericPrefix } : {}),
    });
    numericPrefix = '';
  }
  if (numericPrefix || cursor !== chars.length) throw new Error(`Open JTalk source span ${sourceSpanId}: coverage ${cursor}/${chars.length} code points.`);
  return nodes;
}
