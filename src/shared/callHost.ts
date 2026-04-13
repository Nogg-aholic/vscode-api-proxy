import type * as vscode from 'vscode';

export type AnyFn = (...args: any[]) => any;

export type HostApiDescriptionNode = {
  name: string;
  path: readonly string[];
  kind: 'namespace' | 'method' | 'value';
  callable: boolean;
  typeName: string;
  arity?: number;
  children?: Record<string, HostApiDescriptionNode>;
};

export type HostCallable<TArgs extends unknown[] = unknown[], TResult = unknown> = AnyFn & {
  readonly __hostApiPath?: readonly string[];
  (...args: TArgs): TResult;
};

export type HostReferenceLike = {
  readonly __hostApiPath?: readonly string[];
};

export type Awaitable<T> = T | Promise<T>;

export type HostTransport = (request: {
  path: readonly string[];
  args: readonly unknown[];
}) => Promise<unknown>;

export type OpenApiDocumentLike = {
  openapi: '3.1.0';
  info: {
    title: string;
    version: string;
    description?: string;
  };
  paths: Record<string, unknown>;
  components?: {
    schemas: Record<string, unknown>;
  };
};

function createHostMethodPlaceholder(path: readonly string[]): HostCallable {
  const placeholder = (() => {
    throw new Error(`Host reference placeholder for ${path.join('.')} cannot be called directly.`);
  }) as HostCallable;

  Object.defineProperty(placeholder, '__hostApiPath', {
    value: [...path],
    enumerable: false,
    configurable: true,
  });

  return placeholder;
}

function createHostNamespaceProxy(path: readonly string[]): object {
  return new Proxy(
    {},
    {
      get(_target, property) {
        if (typeof property !== 'string') {
          return undefined;
        }

        if (property === '__hostApiPath') {
          return [...path];
        }

        return createHostReference([...path, property]);
      },
    },
  );
}

function createHostReference(path: readonly string[]): unknown {
  if (path.length <= 1) {
    return createHostNamespaceProxy(path);
  }

  return createHostMethodPlaceholder(path);
}

export function bindHostMethods<T extends object>(_root: T, path: readonly string[] = []): T {
  return createHostNamespaceProxy(path) as T;
}

export function resolveHostReferencePath<TReference>(reference: TReference): readonly string[] {
  const path = (reference as HostReferenceLike | undefined)?.__hostApiPath;
  if (!path) {
    throw new Error('Host reference is missing __hostApiPath metadata. Wrap vscode with bindHostMethods(...) before use.');
  }
  return [...path];
}

export function resolveHostMethodPath<TMethod>(method: TMethod): readonly string[] {
  const path = resolveHostReferencePath(method);
  if (!path.length) {
    throw new Error('Host method is missing __hostApiPath metadata. Wrap vscode with bindHostMethods(...) before use.');
  }
  return path;
}

export async function callHostAsync<TMethod extends AnyFn>(
  transport: HostTransport,
  method: HostCallable<Parameters<TMethod>, ReturnType<TMethod>>,
  ...args: Parameters<TMethod>
): Promise<Awaited<ReturnType<TMethod>>> {
  const path = resolveHostMethodPath(method);
  const result = await transport({ path, args });
  return result as Awaited<ReturnType<TMethod>>;
}

export async function describeHostAsync(
  transport: HostTransport,
  reference?: unknown,
): Promise<HostApiDescriptionNode> {
  const path = reference ? resolveHostReferencePath(reference) : [];
  const result = await transport({
    path: ['__describe'],
    args: [path],
  });
  return result as HostApiDescriptionNode;
}

export async function getHostOpenApiCatalogAsync(
  transport: HostTransport,
  target: unknown,
): Promise<OpenApiDocumentLike> {
  const normalizedTarget = normalizeOpenApiTargetInput(target);
  const result = await transport({
    path: ['__openapiCatalog'],
    args: [normalizedTarget],
  });
  return result as OpenApiDocumentLike;
}

export async function getHostOpenApiCatalogHtmlAsync(
  transport: HostTransport,
  target: unknown,
): Promise<string> {
  const normalizedTarget = normalizeOpenApiTargetInput(target);
  const result = await transport({
    path: ['__openapiCatalogScalar'],
    args: [normalizedTarget],
  });
  return result as string;
}

function normalizeOpenApiTargetInput(target: unknown): string | string[] {
  if (typeof target === 'string') {
    return target;
  }

  if (Array.isArray(target)) {
    return [...target];
  }

  return [...resolveHostReferencePath(target)];
}

export type VscodeReference = typeof vscode;
