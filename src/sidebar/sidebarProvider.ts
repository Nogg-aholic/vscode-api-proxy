import * as fs from 'node:fs/promises';
import * as vscode from 'vscode';
import { buildServerInfo } from '../server/server-info.js';
import type { ProxyRuntimeState } from '../server/runtime/controller.js';
import type { ProxyConnectionState } from '../server/runtime/connection-state.js';

export type ProxySidebarConnectionState = ProxyConnectionState;

export type ProxySidebarState = {
  version: string;
  running: boolean;
  host: string;
  requestedPort: number;
  activePort?: number;
  transportMode: 'fetch' | 'ws' | 'both';
  autoStart: boolean;
  endpoints: Array<{ key: string; label: string; value: string }>;
  connections: ProxySidebarConnectionState[];
};

export type ProxySidebarMessage =
  | { type: 'state'; state: ProxySidebarState }
  | { type: 'connections'; connections: ProxySidebarConnectionState[] };

export type ProxySidebarActionRequest =
  | { action: 'refresh' }
  | { action: 'startServer' }
  | { action: 'stopServer' }
  | { action: 'restartServer' }
  | { action: 'copyEndpoint'; value: string; label?: string }
  | { action: 'saveConfig'; transportMode: 'fetch' | 'ws' | 'both'; port: number; autoStart: boolean };

const createNonce = (): string => {
  const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let value = '';
  for (let index = 0; index < 32; index += 1) {
    value += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return value;
};

export class ProxySidebarProvider implements vscode.WebviewViewProvider, vscode.Disposable {
  public static readonly viewId = 'vscodeApiProxy.sidebarView';

  private view?: vscode.WebviewView;
  private latestState?: ProxySidebarState;

  constructor(
    private readonly extensionUri: vscode.Uri,
    private readonly getState: () => Promise<ProxySidebarState>,
    private readonly handleAction: (request: ProxySidebarActionRequest) => Promise<void>,
  ) {}

  async resolveWebviewView(
    webviewView: vscode.WebviewView,
    _context: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken,
  ): Promise<void> {
    try {
      this.view = webviewView;
      const mediaRoot = vscode.Uri.joinPath(this.extensionUri, 'media');
      webviewView.webview.options = {
        enableScripts: true,
        localResourceRoots: [mediaRoot],
      };
      webviewView.webview.html = await this.renderHtml(webviewView.webview);

      webviewView.onDidDispose(() => {
        if (this.view === webviewView) {
          this.view = undefined;
        }
      });

      webviewView.onDidChangeVisibility(() => {
        if (webviewView.visible) {
          void this.refresh();
        }
      });

      webviewView.webview.onDidReceiveMessage((message: unknown) => {
        if (!message || typeof message !== 'object') {
          return;
        }
        const action = (message as ProxySidebarActionRequest).action;
        if (!this.isAction(action)) {
          return;
        }
        if (action === 'refresh') {
          void this.refresh();
          return;
        }
        if (action === 'copyEndpoint') {
          const request = message as ProxySidebarActionRequest & { value?: unknown; label?: unknown };
          if (typeof request.value !== 'string' || request.value.length === 0) {
            return;
          }
          void this.handleAction({
            action,
            value: request.value,
            label: typeof request.label === 'string' ? request.label : undefined,
          });
          return;
        }
        if (action === 'saveConfig') {
          const request = message as ProxySidebarActionRequest & { port?: unknown; transportMode?: unknown; autoStart?: unknown };
          if ((request.transportMode !== 'fetch' && request.transportMode !== 'ws' && request.transportMode !== 'both') || typeof request.port !== 'number' || typeof request.autoStart !== 'boolean') {
            return;
          }
          void this.handleAction({
            action,
            transportMode: request.transportMode,
            port: request.port,
            autoStart: request.autoStart,
          });
          return;
        }
        void this.handleAction({ action } as ProxySidebarActionRequest);
      });

      await this.pushLatestState();
    } catch (error) {
      webviewView.webview.html = this.renderErrorHtml(error);
      console.error('Failed to initialize VS Code API Proxy sidebar', error);
    }
  }

  async refresh(): Promise<void> {
    try {
      this.latestState = await this.getState();
      await this.pushLatestState();
    } catch (error) {
      if (this.view) {
        this.view.webview.html = this.renderErrorHtml(error);
      }
      console.error('Failed to refresh VS Code API Proxy sidebar', error);
    }
  }

  async postState(state: ProxySidebarState): Promise<void> {
    this.latestState = state;
    if (!this.view || !this.view.visible) {
      return;
    }
    await this.view.webview.postMessage({ type: 'state', state } satisfies ProxySidebarMessage);
  }

  async postConnections(connections: ProxySidebarConnectionState[]): Promise<void> {
    if (!this.view || !this.view.visible) {
      return;
    }
    await this.view.webview.postMessage({ type: 'connections', connections } satisfies ProxySidebarMessage);
  }

  dispose(): void {
    this.view = undefined;
    this.latestState = undefined;
  }

  private async pushLatestState(): Promise<void> {
    if (!this.view) {
      return;
    }
    const state = this.latestState ?? await this.getState();
    this.latestState = state;
    await this.view.webview.postMessage({ type: 'state', state } satisfies ProxySidebarMessage);
  }

  private isAction(value: unknown): value is ProxySidebarActionRequest['action'] {
    return value === 'refresh'
      || value === 'startServer'
      || value === 'stopServer'
      || value === 'restartServer'
        || value === 'copyEndpoint'
      || value === 'saveConfig';
  }

  private async renderHtml(webview: vscode.Webview): Promise<string> {
    const nonce = createNonce();
    const mediaRoot = vscode.Uri.joinPath(this.extensionUri, 'media');
    const templatePath = vscode.Uri.joinPath(mediaRoot, 'sidebar.html').fsPath;
    const stylesUri = webview.asWebviewUri(vscode.Uri.joinPath(mediaRoot, 'sidebar.css'));
    const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(mediaRoot, 'sidebar.js'));
    const template = await fs.readFile(templatePath, 'utf8');
    const csp = [
      "default-src 'none'",
      `style-src ${webview.cspSource} https://fonts.googleapis.com`,
      'font-src https://fonts.gstatic.com',
      `script-src 'nonce-${nonce}'`,
    ].join('; ');

    return template
      .replace('</head>', `  <meta http-equiv="Content-Security-Policy" content="${csp}" />\n</head>`)
      .replace('./sidebar.css', stylesUri.toString())
      .replace('./sidebar.js', scriptUri.toString())
      .replace('{{nonce}}', nonce);
  }

  private renderErrorHtml(error: unknown): string {
    const message = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
    const escaped = message
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    return `<!DOCTYPE html>
    <html lang="en">
      <body style="margin:0;padding:16px;background:#111315;color:#edf3f8;font-family:ui-monospace,Consolas,monospace;">
        <h3 style="margin:0 0 12px;font-size:13px;">VS Code API Proxy sidebar failed to initialize</h3>
        <pre style="white-space:pre-wrap;word-break:break-word;background:#181b1f;border:1px solid #2b3138;border-radius:8px;padding:12px;">${escaped}</pre>
      </body>
    </html>`;
  }
}

export function projectRuntimeStateToSidebarState(state: ProxyRuntimeState, version: string): ProxySidebarState {
  const info = state.activePort ? buildServerInfo(state.transportMode, state.activePort) : undefined;
  const endpoints = [
    info && typeof info.rpcEndpoint === 'string'
      ? { key: 'rpc', label: 'Fetch RPC', value: info.rpcEndpoint }
      : undefined,
    info && typeof info.wsRpcEndpoint === 'string'
      ? { key: 'wsRpc', label: 'WS RPC', value: info.wsRpcEndpoint }
      : undefined,
  ].filter((entry): entry is { key: string; label: string; value: string } => !!entry);

  return {
    version,
    running: state.running,
    host: state.host,
    requestedPort: state.requestedPort,
    activePort: state.activePort,
    transportMode: state.transportMode,
    autoStart: state.autoStart,
    endpoints,
    connections: state.connections,
  };
}
