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

export function parseDescribeArgs(args: readonly unknown[]): string[] {
  const rawPath = args[0];
  if (rawPath == null) return [];
  if (!Array.isArray(rawPath) || !rawPath.every((segment) => typeof segment === 'string')) {
    throw new Error('Describe request expects args[0] to be a string array path.');
  }
  return [...rawPath];
}

export function parseOpenApiArgs(args: readonly unknown[]): string {
  const symbol = args[0];
  if (typeof symbol !== 'string' || symbol.length === 0) {
    throw new Error('OpenAPI request expects args[0] to be a non-empty symbol string.');
  }
  return symbol;
}

export function parseOpenApiTargetArgs(args: readonly unknown[]): string | string[] {
  const target = args[0];
  if (typeof target === 'string' && target.length > 0) {
    return target;
  }
  if (Array.isArray(target) && target.every((segment) => typeof segment === 'string')) {
    return [...target];
  }
  throw new Error('OpenAPI catalog request expects args[0] to be a non-empty symbol string or string array path.');
}
