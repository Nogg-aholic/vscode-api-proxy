import type { IncomingMessage } from 'node:http';
import { randomUUID } from 'node:crypto';
import { WebSocketServer, type RawData, type WebSocket } from 'ws';
import { decodeRpcAwaitMessage, encodeRpcReturnMessage } from '../../binary-rpc.js';
import { dispatchRpcCall } from '../handlers/rpc-dispatch.js';

export type WsSocketStateEvent =
  | { type: 'connected'; id: string; remoteAddress: string; path: string }
  | { type: 'message'; id: string }
  | { type: 'closed'; id: string };

export function createWsRpcServer(options?: {
  onSocketState?: (event: WsSocketStateEvent) => void;
}): WebSocketServer {
  const wsServer = new WebSocketServer({ noServer: true });
  wsServer.on('connection', (ws: WebSocket, request: IncomingMessage) => {
    const connectionId = randomUUID();
    options?.onSocketState?.({
      type: 'connected',
      id: connectionId,
      remoteAddress: request.socket.remoteAddress ?? 'unknown',
      path: request.url ?? '/ws',
    });
    ws.on('message', (data: RawData) => {
      options?.onSocketState?.({ type: 'message', id: connectionId });
      void handleWsMessage(ws, data);
    });
    ws.on('close', () => {
      options?.onSocketState?.({ type: 'closed', id: connectionId });
    });
  });
  return wsServer;
}

export function tryHandleWsUpgrade(
  wsServer: WebSocketServer,
  request: IncomingMessage,
  socket: Parameters<WebSocketServer['handleUpgrade']>[1],
  head: Buffer,
): boolean {
  if ((request.url ?? '/') !== '/ws') {
    return false;
  }

  wsServer.handleUpgrade(request, socket, head, (ws: WebSocket) => {
    wsServer.emit('connection', ws, request);
  });
  return true;
}

async function handleWsMessage(ws: WebSocket, data: RawData): Promise<void> {
  try {
    const bytes = toUint8Array(data);
    const message = decodeRpcAwaitMessage(bytes);
    const path = message.methodName.split('.').filter(Boolean);
    const result = await dispatchRpcCall(path, normalizeArgs(message.args));
    ws.send(encodeRpcReturnMessage(message.requestId, true, result ?? null));
  } catch (error) {
    ws.send(encodeRpcReturnMessage(0, false, error instanceof Error ? error.message : String(error)));
  }
}

function toUint8Array(data: RawData): Uint8Array {
  if (data instanceof Uint8Array) return data;
  if (Array.isArray(data)) {
    return Buffer.concat(data.map((entry) => Buffer.isBuffer(entry) ? entry : Buffer.from(entry))).subarray(0);
  }
  return new Uint8Array(data);
}

function normalizeArgs(args: unknown): unknown[] {
  if (args == null) return [];
  return Array.isArray(args) ? [...args] : [args];
}
