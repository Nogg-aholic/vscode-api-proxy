import { invokeVscodePath as invokeHostPath } from '../../hostRuntime.js';

export async function dispatchRpcCall(path: readonly string[], args: readonly unknown[]): Promise<unknown> {
  if (path.length >= 2 && path[0] === 'vscode') {
    return Promise.resolve(invokeHostPath(path, args));
  }

  return Promise.resolve(invokeHostPath(path, args));
}
