import { describeVscodePath, type HostApiDescriptionNode } from '../../hostRuntime.js';
import { projectVscodeFunctionToOpenApi, type VscodeFunctionProjection } from '../../shared/vscodeOpenApi.js';
import { normalizeOpenApiTarget, type OpenApiTarget, type OpenApiTargetInput } from './openapi-target-path.js';

export { normalizeOpenApiTarget, type OpenApiTarget, type OpenApiTargetInput } from './openapi-target-path.js';

export function describeOpenApiTarget(target: OpenApiTargetInput): {
  target: OpenApiTarget;
  description: HostApiDescriptionNode;
} {
  const normalized = normalizeOpenApiTarget(target);
  return {
    target: normalized,
    description: describeVscodePath(normalized.runtimePath),
  };
}

export function collectFunctionSymbols(root: HostApiDescriptionNode): string[] {
  const symbols: string[] = [];
  visit(root);
  return symbols;

  function visit(node: HostApiDescriptionNode): void {
    if (node.kind === 'method' && node.path.length > 0) {
      symbols.push(['vscode', ...node.path].join('.'));
    }

    for (const child of Object.values(node.children ?? {})) {
      visit(child);
    }
  }
}

export async function projectKnownVscodeFunctions(symbols: readonly string[]): Promise<VscodeFunctionProjection[]> {
  const settled = await Promise.allSettled(symbols.map((symbol) => projectVscodeFunctionToOpenApi(symbol)));
  return settled
    .filter((result): result is PromiseFulfilledResult<VscodeFunctionProjection> => result.status === 'fulfilled')
    .map((result) => result.value);
}
