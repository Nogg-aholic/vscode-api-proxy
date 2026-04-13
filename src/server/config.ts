import * as vscode from 'vscode';

export type ProxyTransportMode = 'fetch' | 'ws' | 'both';

export type ProxyServerConfig = {
  host: string;
  port: number;
  transportMode: ProxyTransportMode;
};

export function resolveProxyServerConfig(): ProxyServerConfig {
  const settings = vscode.workspace.getConfiguration('vscodeApiProxy');
  return {
    host: '127.0.0.1',
    port: resolvePreferredProxyPort(settings.get<number>('port')),
    transportMode: resolveTransportMode(settings.get<string>('transport')),
  };
}

function resolvePreferredProxyPort(configuredPort: number | undefined): number {
  const raw = configuredPort ?? process.env.VSCODE_API_PROXY_PORT;
  const parsed = Number(raw ?? 43111);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Invalid VSCODE_API_PROXY_PORT: ${raw}`);
  }
  return parsed;
}

function resolveTransportMode(configuredTransport: string | undefined): ProxyTransportMode {
  const raw = (configuredTransport ?? process.env.VSCODE_API_PROXY_TRANSPORT ?? 'both').trim().toLowerCase();
  if (raw === 'fetch' || raw === 'ws' || raw === 'both') {
    return raw;
  }
  throw new Error(`Invalid VSCODE_API_PROXY_TRANSPORT: ${raw}`);
}
