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

export function describeVscodePath(path: VscodePath = []): HostApiDescriptionNode {
  const target = resolveVscodeValue(path);
  return describeValue(path[path.length - 1] ?? 'vscode', path, target, new WeakSet<object>());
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

function resolveVscodeValue(path: VscodePath): unknown {
  let current: unknown = vscode;
  for (const segment of path) {
    current = (current as Record<string, unknown> | undefined)?.[segment];
    if (current == null) {
      throw new Error(`VS Code API path not found for describe: vscode.${path.join('.')}`);
    }
  }
  return current;
}

function describeValue(name: string, path: readonly string[], value: unknown, seen: WeakSet<object>): HostApiDescriptionNode {
  if (typeof value === 'function') {
    return {
      name,
      path: [...path],
      kind: 'method',
      callable: true,
      typeName: 'function',
      arity: value.length,
    };
  }

  if (value !== null && typeof value === 'object') {
    if (seen.has(value)) {
      return {
        name,
        path: [...path],
        kind: 'value',
        callable: false,
        typeName: 'circular',
      };
    }

    seen.add(value);
    const children: Record<string, HostApiDescriptionNode> = {};
    const keys = [...new Set([...Object.keys(value as Record<string, unknown>), ...Object.getOwnPropertyNames(value)])]
      .filter((key) => key !== '__proto__' && key !== 'prototype' && key !== 'constructor')
      .sort((left, right) => left.localeCompare(right));

    for (const key of keys) {
      let child: unknown;
      try {
        child = (value as Record<string, unknown>)[key];
      } catch {
        continue;
      }
      if (child === undefined) continue;
      children[key] = describeValue(key, [...path, key], child, seen);
    }

    return {
      name,
      path: [...path],
      kind: 'namespace',
      callable: false,
      typeName: value?.constructor?.name || 'object',
      children,
    };
  }

  return {
    name,
    path: [...path],
    kind: 'value',
    callable: false,
    typeName: value === null ? 'null' : typeof value,
  };
}

function isHostCallbackSpec(value: HostValueSpec): value is HostCallbackSpec {
  return !!value && typeof value === 'object' && (value as HostCallbackSpec).$type === 'callback';
}

function isHostObjectSpec(value: HostValueSpec): value is HostObjectSpec {
  return !!value && typeof value === 'object' && (value as HostObjectSpec).$type === 'object';
}
