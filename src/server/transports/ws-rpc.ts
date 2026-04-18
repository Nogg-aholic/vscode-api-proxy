import type { IncomingMessage } from 'node:http';
import { randomUUID } from 'node:crypto';
import { WebSocketServer, type RawData, type WebSocket } from 'ws';
import {
  decodeRpcAwaitMessage,
  decodeRpcAwaitMessageWithCodec,
  encodeRpcReturnMessage,
  encodeRpcReturnMessageWithCodec,
  type RpcMethodCodec,
} from '@nogg-aholic/nrpc';
import { dispatchRpcCall } from '../handlers/rpc-dispatch.js';

const RPC_CALL_AWAIT = 0x0b;
const RPC_RETURN = 0x2a;

export type WsSocketStateEvent =
  | { type: 'connected'; id: string; remoteAddress: string; path: string }
  | { type: 'message'; id: string }
  | { type: 'closed'; id: string };

export function createWsRpcServer(options?: {
  onSocketState?: (event: WsSocketStateEvent) => void;
  getMethodCodec?: (methodName: string) => RpcMethodCodec<any[], any> | undefined;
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
      void handleWsMessage(ws, data, options?.getMethodCodec);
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

async function handleWsMessage(
  ws: WebSocket,
  data: RawData,
  getMethodCodec?: (methodName: string) => RpcMethodCodec<any[], any> | undefined,
): Promise<void> {
  let requestId = 0;
  try {
    const bytes = toUint8Array(data);
    let genericMessage;
    try {
      genericMessage = decodeRpcAwaitMessage(bytes, RPC_CALL_AWAIT);
    } catch (error) {
      throw new Error(`[proxy-ws] generic decode failed: ${error instanceof Error ? error.message : String(error)}`);
    }
    requestId = genericMessage.requestId;
    const codec = getMethodCodec?.(genericMessage.methodName);
    let message;
    try {
      message = codec ? decodeRpcAwaitMessageWithCodec(bytes, codec, RPC_CALL_AWAIT) : genericMessage;
    } catch (error) {
      throw new Error(`[proxy-ws] codec decode failed method=${genericMessage.methodName} codec=${codec ? 'yes' : 'no'}: ${error instanceof Error ? error.message : String(error)}`);
    }
    const path = message.methodName.split('.').filter(Boolean);
    const result = await dispatchRpcCall(path, normalizeArgs(message.args));
    ws.send(codec
      ? encodeRpcReturnMessageWithCodec(RPC_RETURN, message.requestId, true, result ?? null, codec)
      : encodeRpcReturnMessage(RPC_RETURN, message.requestId, true, result ?? null));
  } catch (error) {
    ws.send(encodeRpcReturnMessage(RPC_RETURN, requestId, false, error instanceof Error ? error.message : String(error)));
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
