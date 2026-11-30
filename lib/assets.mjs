import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { copyFile, mkdir, readFile, rename, rm } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getModel, getAssetLock } from './catalog.mjs';
export { listModels } from './catalog.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const stageRoot = resolve(root, '.cache/public');
const sourceRoot = resolve(root, 'node_modules');
const hashBytes = bytes => createHash('sha256').update(bytes).digest('hex');
const safeRelative = value => {
  if (typeof value !== 'string' || !value || isAbsolute(value)) throw new Error('Asset paths must be relative');
  const resolved = resolve(stageRoot, value);
  const rel = relative(stageRoot, resolved);
  if (rel === '..' || rel.startsWith('..' + sep)) throw new Error('Asset path escapes the local cache');
  return resolved;
};
const matches = (bytes, asset) => bytes.byteLength === asset.bytes && hashBytes(bytes) === asset.sha256;

async function verifyFile(file, asset) {
  const hash = createHash('sha256');
  let size = 0;
  try {
    for await (const chunk of createReadStream(file)) {
      size += chunk.length;
      if (size > asset.bytes) throw new Error('Size mismatch for ' + asset.id);
      hash.update(chunk);
    }
  } catch (error) {
    if (error.code === 'ENOENT') throw new Error('Missing staged asset: ' + asset.id + ' (' + asset.target + ')');
    throw error;
  }
  if (size !== asset.bytes || hash.digest('hex') !== asset.sha256) throw new Error('Checksum or size mismatch for ' + asset.id);
  return { id: asset.id, sha256: asset.sha256, bytes: asset.bytes };
}

export function runtimeReceiptId(model, asset) {
  return 'runtime:' + model.id + ':' + (asset.package ?? model.runtime.package) + ':' + asset.path;
}

async function stageStream(file, asset, input) {
  await mkdir(dirname(file), { recursive: true });
  const partial = file + '.' + randomUUID() + '.partial';
  const hash = createHash('sha256');
  let size = 0;
  const verify = new Transform({
    transform(chunk, encoding, done) {
      size += chunk.length;
      if (size > asset.bytes) return done(new Error('Asset exceeds pinned size: ' + asset.id));
      hash.update(chunk);
      done(null, chunk);
    },
  });
  try {
    await pipeline(input, verify, createWriteStream(partial, {flags: 'wx'}));
    if (size !== asset.bytes || hash.digest('hex') !== asset.sha256) throw new Error('Downloaded/imported checksum or size mismatch for ' + asset.id);
    await rename(partial, file);
    return {id: asset.id, sha256: asset.sha256, bytes: size};
  } finally {
    await rm(partial, {force: true});
  }
}

async function stageRuntime(model, mode, source) {
  if (mode === 'verify') {
    const receipts = [];
    for (const asset of model.runtime.files) {
      const receipt = await verifyFile(safeRelative(asset.target), asset);
      receipt.id = runtimeReceiptId(model, asset);
      receipts.push(receipt);
    }
    return receipts;
  }
  const packageVersions = new Map();
  const receipts = [];
  for (const asset of model.runtime.files) {
    if (asset.sourcePath) {
      receipts.push(await stageRepositoryAsset({ ...asset, id: runtimeReceiptId(model, asset) }));
      continue;
    }
    if (asset.generated) {
      receipts.push(await stageGeneratedAsset({ ...asset, id: runtimeReceiptId(model, asset) }, mode, source));
      continue;
    }
    const packageName = asset.package ?? model.runtime.package;
    const packageVersion = asset.version ?? model.runtime.version;
    let installedVersion = packageVersions.get(packageName);
    if (installedVersion === undefined) {
      const packageJsonPath = resolve(sourceRoot, packageName, 'package.json');
      const packageJson = JSON.parse(await readFile(packageJsonPath, 'utf8'));
      installedVersion = packageJson.version;
      packageVersions.set(packageName, installedVersion);
    }
    if (installedVersion !== packageVersion) {
      throw new Error(packageName + ' version mismatch: expected ' + packageVersion + ', found ' + installedVersion);
    }
    const npmSource = resolve(sourceRoot, packageName, asset.path);
    const destination = safeRelative(asset.target);
    if (asset.url) {
      try {
        receipts.push(await verifyFile(destination, asset).then(receipt => ({ ...receipt, id: runtimeReceiptId(model, asset) })));
        continue;
      } catch {
        // URL-backed license and notice files are staged below from their pinned source.
      }
      const receipt = mode === 'fetch'
        ? await fetchAsset({ ...asset, id: runtimeReceiptId(model, asset) })
        : await importAsset(source, { ...asset, id: runtimeReceiptId(model, asset) });
      receipts.push(receipt);
      continue;
    }
    const bytes = await readFile(npmSource);
    if (!matches(bytes, asset)) throw new Error('Installed npm file differs from asset lock: ' + asset.path);
    try {
      receipts.push(await verifyFile(destination, asset).then(receipt => ({
        ...receipt,
        id: runtimeReceiptId(model, asset),
      })));
      continue;
    } catch {
      // Replace a missing or damaged staged copy from the pinned npm package.
    }
    await mkdir(dirname(destination), { recursive: true });
    const partial = destination + '.' + process.pid + '.partial';
    await rm(partial, { force: true });
    await copyFile(npmSource, partial);
    await rename(partial, destination);
    receipts.push({ id: runtimeReceiptId(model, asset), sha256: asset.sha256, bytes: asset.bytes });
  }
  return receipts;
}

async function importAsset(source, asset) {
  if (!source) throw new Error('assets import requires a source directory or asset map');
  let file;
  if (typeof source === 'string') {
    const sourcePath = asset.generated?.artifactPath ?? asset.target;
    if (isAbsolute(sourcePath)) throw new Error('Generated artifactPath must be relative: ' + asset.id);
    file = resolve(source, sourcePath);
    const rel = relative(resolve(source), file);
    if (rel === '..' || rel.startsWith('..' + sep)) throw new Error('Asset import source path escapes its root: ' + asset.id);
  } else if (typeof source === 'object' && !Array.isArray(source)) {
    const value = source[asset.id];
    if (!value) throw new Error('assets import source is missing asset id ' + asset.id);
    file = resolve(value);
  } else {
    throw new Error('assets import source must be a directory path or an object mapping asset ids to paths');
  }
  return stageStream(safeRelative(asset.target), asset, createReadStream(file));
}

async function stageGeneratedAsset(asset, mode, source) {
  if (mode === 'verify') return verifyFile(safeRelative(asset.target), asset);
  if (mode === 'import') return importAsset(source, asset);
  try {
    return await verifyFile(safeRelative(asset.target), asset);
  } catch (error) {
    if (!String(error?.message).startsWith('Missing staged asset:')) throw error;
    const build = asset.generated?.build ?? 'the pinned build described in the model lock';
    throw new Error(`Asset ${asset.id} is generated from pinned source and cannot be fetched directly. ${build}; then run assets import with the generated artifact directory.`);
  }
}

async function stageOmniCodecRuntime(model, asset) {
  const destination = safeRelative(asset.target);
  try {
    return await verifyFile(destination, asset);
  } catch {
    // Regenerate a missing or damaged derivative from the verified upstream bundle.
  }
  const upstream = model.assets.find(entry => entry.id === 'lfm3-omni-webgpu-runtime');
  if (!upstream) throw new Error('Missing upstream LFM3-Omni runtime pin');
  const bytes = await readFile(safeRelative(upstream.target));
  if (!matches(bytes, upstream)) throw new Error('Unexpected upstream LFM3-Omni runtime');
  const source = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  const decoder = 'modelName:"LiquidCodecDecoder",attentionType:"sliding_attention",slidingWindow:()=>30,normEps:()=>1e-5,capacity:';
  const original = `${decoder}8192`;
  if (source.split(original).length !== 2) throw new Error('Expected one pinned LiquidCodec decoder capacity');
  const patched = Buffer.from(source.replace(original, `${decoder}12300`));
  return stageStream(destination, asset, Readable.from([patched]));
}

async function stageRepositoryAsset(asset) {
  if (typeof asset.sourcePath !== 'string' || !asset.sourcePath || isAbsolute(asset.sourcePath)) {
    throw new Error('Repository asset sourcePath must be a relative path: ' + asset.id);
  }
  const source = resolve(root, asset.sourcePath);
  const rel = relative(root, source);
  if (rel === '..' || rel.startsWith('..' + sep)) throw new Error('Repository asset sourcePath escapes the checkout: ' + asset.id);
  return stageStream(safeRelative(asset.target), asset, createReadStream(source));
}

async function fetchAsset(asset) {
  try {
    const existing = await verifyFile(safeRelative(asset.target), asset);
    return existing;
  } catch {
    // Continue with an immutable upstream URL when no valid local copy exists.
  }
  const timeoutMs = asset.bytes >= 20_000_000 ? 30 * 60_000 : 10 * 60_000;
  const response = await fetch(asset.url, { redirect: 'follow', signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new Error('Asset fetch failed for ' + asset.id + ': HTTP ' + response.status);
  const length = Number(response.headers.get('content-length'));
  const contentEncoding = response.headers.get('content-encoding')?.trim().toLowerCase();
  if ((!contentEncoding || contentEncoding === 'identity') && Number.isFinite(length) && length > 0 && length !== asset.bytes) {
    throw new Error('Asset fetch length mismatch for ' + asset.id + ': expected ' + asset.bytes + ', got ' + length);
  }
  if (!response.body) throw new Error('Empty asset response for ' + asset.id);
  return stageStream(safeRelative(asset.target), asset, Readable.fromWeb(response.body));
}

// Assets without a fixture scope are shared by every locale of the model.
export function assetAppliesToFixture(asset, fixtureLanguage = 'en') {
  if (asset.fixtureLanguages === undefined) return true;
  const tags = asset.fixtureLanguages;
  if (!Array.isArray(tags) || !tags.length || tags.some(tag => typeof tag !== 'string') ||
      new Set(tags).size !== tags.length || tags.some(tag => Intl.getCanonicalLocales(tag)[0] !== tag)) {
    throw new Error('Invalid fixture language scope for asset ' + asset.id);
  }
  return tags.includes(fixtureLanguage);
}

export async function prepareAssets(modelId, { mode = 'verify', source, acceptLicense = false, fixtureLanguage = 'en' } = {}) {
  const model = getModel(modelId);
  if (!['fetch', 'verify', 'import'].includes(mode)) throw new Error('Asset mode must be fetch, import, or verify');
  if (model.license.requiresAcceptance && !acceptLicense) {
    throw new Error('Local terms acknowledgement is required for ' + modelId + '; pass acceptLicense: true after reviewing docs/LICENSING.md');
  }
  const receipts = await stageRuntime(model, mode, source);
  for (const asset of model.assets.filter(asset => assetAppliesToFixture(asset, fixtureLanguage))) {
    if (mode === 'verify') receipts.push(await verifyFile(safeRelative(asset.target), asset));
    else if (asset.sourcePath) receipts.push(await stageRepositoryAsset(asset));
    else if (asset.generated?.transform === 'lfm3-omni-codec-capacity-v1') receipts.push(await stageOmniCodecRuntime(model, asset));
    else if (asset.generated) receipts.push(await stageGeneratedAsset(asset, mode, source));
    else if (mode === 'fetch') receipts.push(await fetchAsset(asset));
    else receipts.push(await importAsset(source, asset));
  }
  return receipts;
}

export async function verifyAllAssets(modelId, fixtureLanguage = 'en') {
  return prepareAssets(modelId, { mode: 'verify', acceptLicense: true, fixtureLanguage });
}

export async function assetManifestSha256() {
  const bytes = await readFile(resolve(root, 'assets.lock.json'));
  return hashBytes(bytes);
}

export async function stagedAssetBytes(modelId, fixtureLanguage = 'en') {
  const model = getModel(modelId);
  const files = [
    ...model.runtime.files.map(file => ({ id: runtimeReceiptId(model, file), ...file })),
    ...model.assets.filter(asset => assetAppliesToFixture(asset, fixtureLanguage)),
  ];
  const out = [];
  for (const file of files) {
    out.push(await verifyFile(safeRelative(file.target), file));
  }
  return out;
}

export function assetCacheRoot() {
  return stageRoot;
}

export function assetLock() {
  return getAssetLock();
}
