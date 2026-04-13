import { mkdir, writeFile } from 'node:fs/promises';
import * as path from 'node:path';
import type * as vscode from 'vscode';
import type { ProxyServerConfig, ProxyTransportMode } from './config.js';

export async function writeServerInfo(
  context: vscode.ExtensionContext,
  config: ProxyServerConfig,
  activePort: number,
): Promise<void> {
  const storageDir = context.globalStorageUri.fsPath;
  await mkdir(storageDir, { recursive: true });
  const serverInfoPath = path.join(storageDir, 'server-info.json');
  await writeFile(
    serverInfoPath,
    JSON.stringify(buildServerInfo(config.transportMode, activePort), null, 2),
    'utf8',
  );
}

export function buildServerInfo(transportMode: ProxyTransportMode, activePort: number): Record<string, unknown> {
  const info: Record<string, unknown> = {
    port: activePort,
    transport: transportMode,
    updatedAt: new Date().toISOString(),
    pid: process.pid,
  };

  if (transportMode === 'fetch' || transportMode === 'both') {
    info.rpcEndpoint = `http://127.0.0.1:${activePort}/rpc`;
  }

  if (transportMode === 'ws' || transportMode === 'both') {
    info.wsRpcEndpoint = `ws://127.0.0.1:${activePort}/ws`;
  }

  return info;
}
