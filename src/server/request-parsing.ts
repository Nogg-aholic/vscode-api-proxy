export type RpcRequest = {
  path?: unknown;
  args?: unknown;
};

export function normalizeArgs(args: unknown): unknown[] {
  if (args == null) return [];
  return Array.isArray(args) ? [...args] : [args];
}

export function parseRpcRequest(value: unknown): { path: string[]; args: unknown[] } {
  const payload = (value ?? {}) as RpcRequest;
  if (!Array.isArray(payload.path) || !payload.path.every((part) => typeof part === 'string') || payload.path.length === 0) {
    throw new Error('RPC request path must be a non-empty string array.');
  }
  if (payload.path.includes('__proto__') || payload.path.includes('prototype') || payload.path.includes('constructor')) {
    throw new Error('RPC request path contains a forbidden segment.');
  }
  if (!Array.isArray(payload.args)) {
    throw new Error('RPC request args must be an array.');
  }
  return {
    path: [...payload.path],
    args: [...payload.args],
  };
}
