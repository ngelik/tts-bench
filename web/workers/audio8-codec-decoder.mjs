import {observeComputeDispatches} from '../piper/webgpu.mjs';
import {fetchModelAsset as fetchModelAssetCached} from '../cache-model-asset.mjs';
import {Audio8CodecAllocationError, decodeCodes} from '../audio8/generation.mjs';

const modelRoot = '/models/audio8-realistic/';
const modelRevision = '04313606782af6b9a1aa93724555bc7b64ba9197';
const ortRoot = '/runtimes/onnxruntime-web/1.31.1/';
const wasmThreads = 6;
const wasmSha256 = 'ca319e9539cd0f1e291cf56074760121eaf39650f5dbf84b6e52c07f4b2944ec';
const codecProviderPolicySha256 = '340c0a5e706f3029febd1600181a6b7cf88a2fd65fd181d81d7388160ba02b33';
let ort, decoder;

function isCacheStorageFailure(error) {
  return typeof DOMException !== 'undefined' && error instanceof DOMException &&
    (error.name === 'NetworkError' || error.name === 'QuotaExceededError');
}

async function fetchModelAsset(input, revision, options) {
  try {
    return await fetchModelAssetCached(input, revision, options);
  } catch (error) {
    if (options?.cacheStorage === false || !isCacheStorageFailure(error)) throw error;
    return fetchModelAssetCached(input, revision, {...options, cacheStorage:false});
  }
}

async function initialize() {
  const policy = await (await fetchModelAsset(modelRoot + 'provider-policy-v2.json', codecProviderPolicySha256)).json();
  if (policy.codec.length !== 1 || policy.codec[0] !== 'wasm') {
    throw new Error('Audio8 disposable codec runtime requires the pinned WASM-only codec provider.');
  }
  const bundle = 'ort-wasm-simd-threaded.asyncify';
  ort = await import(ortRoot + 'ort.webgpu.min.mjs');
  ort.env.wasm.numThreads = wasmThreads;
  ort.env.wasm.proxy = false;
  ort.env.wasm.wasmPaths = {mjs:ortRoot + bundle + '.mjs', wasm:ortRoot + bundle + '.wasm'};
  const wasm = await fetchModelAsset(ortRoot + bundle + '.wasm', wasmSha256);
  ort.env.wasm.wasmBinary = await wasm.arrayBuffer();

  const external = 'codec_decoder_fp16.onnx.data';
  const graph = await fetchModelAsset(modelRoot + 'codec_decoder_fp16.onnx', modelRevision);
  const weights = await fetchModelAsset(modelRoot + external, modelRevision);
  decoder = await ort.InferenceSession.create(new Uint8Array(await graph.arrayBuffer()), {
    executionProviders:policy.codec,
    externalData:[{path:external, data:new Uint8Array(await weights.arrayBuffer())}],
  });
  return {
    provider:policy.codec[0],
    modelRevision,
    onnxRuntimeWeb:'1.31.1',
    wasmRuntimeSha256:wasmSha256,
    codecGraph:'codec_decoder_fp16',
    wasmThreads,
  };
}

async function dispose() {
  if (decoder) {
    const active = decoder;
    decoder = null;
    await active.release();
  }
}

function remoteError(error, webgpuDispatches) {
  return {
    kind:error instanceof Audio8CodecAllocationError ? 'codec-allocation' : 'decoder-error',
    name:error?.name || 'Error',
    message:String(error?.message || error),
    causeName:error?.cause?.name || null,
    causeMessage:error?.cause?.message ? String(error.cause.message) : null,
    webgpuDispatches,
  };
}

self.onmessage = async ({data}) => {
  try {
    let value;
    if (data.action === 'initialize') value = await initialize();
    else if (data.action === 'decode') {
      if (!decoder) throw new Error('Audio8 disposable codec runtime is not initialized.');
      const observation = data.observeGpu ? observeComputeDispatches(self) : null;
      let observationStopped = false;
      const stopObservation = () => {
        if (!observation || observationStopped) return 0;
        observationStopped = true;
        return observation.stop();
      };
      try {
        const pcm = await decodeCodes(ort, decoder, data.codes);
        const webgpuDispatches = stopObservation();
        self.postMessage({id:data.id, value:{pcm, webgpuDispatches, provider:'wasm'}}, [pcm.buffer]);
      } catch (error) {
        const webgpuDispatches = stopObservation();
        self.postMessage({id:data.id, error:remoteError(error, webgpuDispatches)});
      }
      return;
    } else if (data.action === 'dispose') {
      await dispose();
      value = true;
    } else throw new Error('Unknown Audio8 disposable codec request');
    self.postMessage({id:data.id, value});
  } catch (error) {
    if (data.action === 'initialize' || data.action === 'dispose') {
      try { await dispose(); } catch {}
    }
    self.postMessage({id:data.id, error:remoteError(error, 0)});
  }
};
