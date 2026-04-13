export type OpenApiTargetInput = string | readonly string[];

export type OpenApiTarget = {
  symbol: string;
  runtimePath: string[];
};

export function normalizeOpenApiTarget(target: OpenApiTargetInput): OpenApiTarget {
  if (Array.isArray(target)) {
    if (!target.every((segment) => typeof segment === 'string')) {
      throw new Error('OpenAPI target path must be a string array.');
    }

    const normalizedSegments = target.filter(Boolean);
    const runtimePath = normalizedSegments[0] === 'vscode'
      ? normalizedSegments.slice(1)
      : normalizedSegments;

    return {
      symbol: runtimePath.length > 0 ? `vscode.${runtimePath.join('.')}` : 'vscode',
      runtimePath: [...runtimePath],
    };
  }

  if (typeof target !== 'string' || target.trim().length === 0) {
    throw new Error('OpenAPI request expects args[0] to be a non-empty symbol string or string array path.');
  }

  const normalized = target
    .trim()
    .replaceAll('/', '.')
    .split('.')
    .filter(Boolean);

  if (normalized[0] !== 'vscode') {
    throw new Error(`Unsupported vscode symbol path: ${target}`);
  }

  return {
    symbol: normalized.join('.'),
    runtimePath: normalized.slice(1),
  };
}
