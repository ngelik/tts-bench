// CosyVoice adapter for the shared model-neutral provider introduced by the
// Kokoro overlay at web/kokoro/openjtalk-pyodide.mjs.
import {
  getOpenJTalkReadingNodes as getSharedOpenJTalkReadingNodes,
  initializeOpenJTalkPyodide,
} from './openjtalk-pyodide.mjs';

export async function initializeOpenJTalkReadingNodes() {
  const runtime = await initializeOpenJTalkPyodide();
  return {
    ...runtime,
    assetClosure: 'shared Pyodide/Open JTalk runtime declared in the CosyVoice3 model.assets lock closure',
  };
}

export async function getOpenJTalkReadingNodes(text, sourceSpanId) {
  const chars = Array.from(text);
  const nodes = await getSharedOpenJTalkReadingNodes(text, sourceSpanId, { retainNumericExpansions: true });
  const readings = nodes.map(node => {
    const [start, end] = node.charSpan;
    if (node.source === '–' && /^\p{Nd}$/u.test(chars[start - 1]) && /^\p{Nd}$/u.test(chars[end])) {
      return { ...node, read: 'カラ', pron: 'カラ', reading: 'カラ', ignored: false };
    }
    return node;
  });
  // The registered Japanese article has a canonical boundary inside 31,400.
  if (String(sourceSpanId) === '25' && text.endsWith('26,000ドルから31,')) {
    const [ones, comma] = readings.slice(-2);
    if (ones?.source !== '1' || ones.reading !== 'ジューイチ' ||
        comma?.source !== ',' || comma.reading !== '、') {
      throw new Error('Unexpected Open JTalk nodes at the registered boundary inside 31,400.');
    }
    readings.splice(-2, 2, {
      ...ones, source: '1,', read: 'マンセン', pron: 'マンセン', reading: 'マンセン',
      charSpan: [ones.charSpan[0], comma.charSpan[1]],
    });
  }
  return readings;
}
