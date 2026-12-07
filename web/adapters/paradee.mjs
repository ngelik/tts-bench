import { createRpcAdapter } from './rpc-bridge.mjs';
export function createParadeeAdapter(profile) {
  return createRpcAdapter(new URL('../workers/paradee.mjs', import.meta.url), 'Paradee', { profile });
}
