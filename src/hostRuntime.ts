import * as vscode from 'vscode';

export type JsonLike = null | boolean | number | string | JsonLike[] | { [key: string]: JsonLike };

export type VscodePath = readonly string[];

export type HostValueSpec = HostCallbackSpec | HostObjectSpec | JsonLike;

export type HostCallbackSpec = {
  $type: 'callback';
  target: VscodePath;
  args?: readonly HostValueSpec[];
};

export type HostObjectSpec = {
  $type: 'object';
  value: Record<string, HostValueSpec>;
};

export type StartupOperation = {
  register: VscodePath;
  args?: readonly HostValueSpec[];
};

export type HostApiDescriptionNode = {
  name: string;
  path: readonly string[];
  kind: 'namespace' | 'method' | 'value';
  callable: boolean;
  typeName: string;
  arity?: number;
  children?: Record<string, HostApiDescriptionNode>;
};

export function invokeVscodePath(path: VscodePath, args: readonly unknown[]): unknown {
  let parent: unknown = vscode;
  let current: unknown = vscode;

  for (const segment of path) {
    parent = current;
    current = (current as Record<string, unknown> | undefined)?.[segment];
    if (current == null) {
      throw new Error(`VS Code API path not found: vscode.${path.join('.')}`);
    }
  }

  if (typeof current !== 'function') {
    throw new Error(`VS Code API path is not callable: vscode.${path.join('.')}`);
  }

  return Reflect.apply(current, parent, [...args]);
}



export function materializeHostValue<T = unknown>(value: HostValueSpec): T {
  if (isHostCallbackSpec(value)) {
    return ((...runtimeArgs: unknown[]) => {
      const callbackArgs = runtimeArgs.length > 0
        ? runtimeArgs
        : (value.args ?? []).map((entry) => materializeHostValue(entry));
      return invokeVscodePath(value.target, callbackArgs);
    }) as T;
  }

  if (isHostObjectSpec(value)) {
    return Object.fromEntries(
      Object.entries(value.value).map(([key, entry]) => [key, materializeHostValue(entry)]),
    ) as T;
  }

  if (Array.isArray(value)) {
    return value.map((entry) => materializeHostValue(entry as HostValueSpec)) as T;
  }

  return value as T;
}

export function isDisposableLike(value: unknown): value is vscode.Disposable {
  return !!value && typeof value === 'object' && typeof (value as vscode.Disposable).dispose === 'function';
}

function isHostCallbackSpec(value: HostValueSpec): value is HostCallbackSpec {
  return !!value && typeof value === 'object' && (value as HostCallbackSpec).$type === 'callback';
}

function isHostObjectSpec(value: HostValueSpec): value is HostObjectSpec {
  return !!value && typeof value === 'object' && (value as HostObjectSpec).$type === 'object';
}
