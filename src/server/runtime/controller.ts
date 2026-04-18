import * as http from 'node:http';
import { randomUUID } from 'node:crypto';
import { WebSocketServer } from 'ws';
import * as vscode from 'vscode';
import { resolveProxyServerConfig, type ProxyServerConfig } from '../config.js';
import { writeServerInfo } from '../server-info.js';
import { handleFetchTransportRequest } from '../transports/fetch-rpc.js';
import { createWsRpcServer, tryHandleWsUpgrade } from '../transports/ws-rpc.js';
import { ProxyConnectionRegistry, type ProxyConnectionState } from './connection-state.js';
import { vscodeCodecRegistry } from '../../generated/vscode-auto-contract.js';

export type ProxyRuntimeState = {
  running: boolean;
  host: string;
  requestedPort: number;
  activePort?: number;
  transportMode: ProxyServerConfig['transportMode'];
  autoStart: boolean;
  connections: ProxyConnectionState[];
};

export type ProxyRuntimeEvents = {
  onDidChangeState: vscode.Event<ProxyRuntimeState>;
  onDidChangeConnections: vscode.Event<ProxyConnectionState[]>;
};

export class ProxyServerController implements vscode.Disposable {
  private server: http.Server | undefined;
  private wsServer: WebSocketServer | undefined;
  private config = resolveProxyServerConfig();
  private activePort: number | undefined;
  private fetchActivityPruneInterval: NodeJS.Timeout | undefined;
  private readonly connectionRegistry = new ProxyConnectionRegistry();
  private readonly onDidChangeStateEmitter = new vscode.EventEmitter<ProxyRuntimeState>();
  private readonly onDidChangeConnectionsEmitter = new vscode.EventEmitter<ProxyConnectionState[]>();

  readonly onDidChangeState = this.onDidChangeStateEmitter.event;
  readonly onDidChangeConnections = this.onDidChangeConnectionsEmitter.event;

  constructor(private readonly context: vscode.ExtensionContext) {}

  async start(): Promise<void> {
    if (this.server) {
      this.fireState();
      return;
    }

    this.config = resolveProxyServerConfig();
    this.server = http.createServer((request, response) => {
      void this.handleRequest(request, response, this.config.transportMode === 'fetch' || this.config.transportMode === 'both');
    });

    if (this.config.transportMode === 'ws' || this.config.transportMode === 'both') {
      this.wsServer = createWsRpcServer({
        getMethodCodec: vscodeCodecRegistry,
        onSocketState: (event) => {
          if (event.type === 'connected') {
            this.connectionRegistry.upsert({
              id: event.id,
              transport: 'ws',
              remoteAddress: event.remoteAddress,
              path: event.path,
            });
          } else if (event.type === 'message') {
            this.connectionRegistry.recordActivity(event.id);
          } else if (event.type === 'closed') {
            this.connectionRegistry.remove(event.id);
          }
          this.fireConnections();
        },
      });
      this.server.on('upgrade', (request, socket, head) => {
        if (!this.wsServer || !tryHandleWsUpgrade(this.wsServer, request, socket, head)) {
          socket.destroy();
        }
      });
    }

    await this.listenOnPort(this.server, this.config.port, this.config.host);

    const address = this.server.address();
    if (!address || typeof address === 'string') {
      throw new Error('Failed to bind VS Code API proxy server.');
    }

    this.activePort = address.port;
    await writeServerInfo(this.context, this.config, this.activePort);
    this.fetchActivityPruneInterval = setInterval(() => {
      if (this.connectionRegistry.pruneExpired()) {
        this.fireConnections();
      }
    }, 5000);
    this.fireState();
  }

  async stop(): Promise<void> {
    const serverToClose = this.server;
    const wsServerToClose = this.wsServer;
    this.server = undefined;
    this.wsServer = undefined;
    this.activePort = undefined;
    if (this.fetchActivityPruneInterval) {
      clearInterval(this.fetchActivityPruneInterval);
      this.fetchActivityPruneInterval = undefined;
    }
    this.connectionRegistry.clear();

    await Promise.all([
      serverToClose
        ? new Promise<void>((resolve) => serverToClose.close(() => resolve()))
        : Promise.resolve(),
      wsServerToClose
        ? new Promise<void>((resolve) => wsServerToClose.close(() => resolve()))
        : Promise.resolve(),
    ]);

    this.fireConnections();
    this.fireState();
  }

  async restart(): Promise<void> {
    await this.stop();
    await this.start();
  }

  getState(): ProxyRuntimeState {
    const autoStart = vscode.workspace.getConfiguration('vscodeApiProxy').get<boolean>('autoStart', true);
    return {
      running: !!this.server,
      host: this.config.host,
      requestedPort: this.config.port,
      activePort: this.activePort,
      transportMode: this.config.transportMode,
      autoStart,
      connections: this.connectionRegistry.list(),
    };
  }

  async updateConfiguration(next: { transportMode?: ProxyServerConfig['transportMode']; port?: number; autoStart?: boolean }): Promise<void> {
    const previous = this.config;
    const settings = vscode.workspace.getConfiguration('vscodeApiProxy');
    if (next.transportMode) {
      await settings.update('transport', next.transportMode, vscode.ConfigurationTarget.Global);
    }
    if (typeof next.port === 'number') {
      await settings.update('port', next.port, vscode.ConfigurationTarget.Global);
    }
    if (typeof next.autoStart === 'boolean') {
      await settings.update('autoStart', next.autoStart, vscode.ConfigurationTarget.Global);
    }
    this.config = resolveProxyServerConfig();
    if (this.server && (previous.port !== this.config.port || previous.transportMode !== this.config.transportMode)) {
      await this.restart();
      return;
    }
    this.fireState();
  }

  dispose(): void {
    void this.stop();
    this.onDidChangeStateEmitter.dispose();
    this.onDidChangeConnectionsEmitter.dispose();
  }

  private async handleRequest(
    request: http.IncomingMessage,
    response: http.ServerResponse,
    fetchTransportEnabled: boolean,
  ): Promise<void> {
    if (fetchTransportEnabled) {
      const connectionId = this.identifyRequest(request);
      this.connectionRegistry.upsert({
        id: connectionId,
        transport: 'fetch',
        remoteAddress: request.socket.remoteAddress ?? 'unknown',
        path: request.url ?? '/',
        expiresAt: new Date(Date.now() + 15000).toISOString(),
      });
      this.connectionRegistry.recordActivity(connectionId);
      this.fireConnections();

      if (await handleFetchTransportRequest(request, response)) {
        return;
      }
    }

    response.writeHead(404, {
      'content-type': 'application/json; charset=utf-8',
    });
    response.end(JSON.stringify({ ok: false, error: 'Not found' }));
  }

  private identifyRequest(request: http.IncomingMessage): string {
    const remote = request.socket.remoteAddress ?? 'unknown';
    const path = request.url ?? '/';
    const requestId = request.headers['x-request-id'];
    if (typeof requestId === 'string' && requestId.length > 0) {
      return `fetch:${requestId}`;
    }
    return `fetch:${remote}:${path}:${randomUUID()}`;
  }

  private async listenOnPort(serverToListen: http.Server, requestedPort: number, host: string): Promise<void> {
    await new Promise<void>((resolve, reject) => {
      const onError = (error: Error) => {
        serverToListen.off('listening', onListening);
        reject(error);
      };
      const onListening = () => {
        serverToListen.off('error', onError);
        resolve();
      };
      serverToListen.once('error', onError);
      serverToListen.once('listening', onListening);
      serverToListen.listen(requestedPort, host);
    });
  }

  private fireState(): void {
    this.onDidChangeStateEmitter.fire(this.getState());
  }

  private fireConnections(): void {
    this.onDidChangeConnectionsEmitter.fire(this.connectionRegistry.list());
    this.fireState();
  }
}
