import WebSocket from 'ws';
import { decodeRpcReturnMessage, encodeRpcAwaitMessage } from '../binary-rpc.js';
import type { HostTransport } from './callHost.js';

export function createWsHostTransport(endpoint: string): HostTransport {
  return async ({ path, args }) => {
    return new Promise<unknown>((resolve, reject) => {
      const socket = new WebSocket(endpoint);
      const requestId = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
      let settled = false;

      const finish = (cb: () => void) => {
        if (settled) return;
        settled = true;
        try {
          socket.close();
        } catch {
          // ignore close errors
        }
        cb();
      };

      socket.binaryType = 'arraybuffer';
      socket.onopen = () => {
        try {
          socket.send(encodeRpcAwaitMessage(requestId, path.join('.'), [...args]));
        } catch (error) {
          finish(() => reject(error instanceof Error ? error : new Error(String(error))));
        }
      };
      socket.onerror = () => finish(() => reject(new Error(`WebSocket host call failed: ${endpoint}`)));
      socket.onclose = () => finish(() => reject(new Error(`WebSocket host call closed before response: ${endpoint}`)));
      socket.onmessage = (event) => {
        try {
          const bytes = Buffer.isBuffer(event.data)
            ? new Uint8Array(event.data)
            : event.data instanceof ArrayBuffer
              ? new Uint8Array(event.data)
              : Array.isArray(event.data)
                ? Buffer.concat(event.data.map((entry) => Buffer.isBuffer(entry) ? entry : Buffer.from(entry))).subarray(0)
                : ArrayBuffer.isView(event.data)
                  ? new Uint8Array(event.data.buffer, event.data.byteOffset, event.data.byteLength)
                  : (() => {
                      throw new Error(`Unsupported WebSocket payload type: ${typeof event.data}`);
                    })();
          const payload = decodeRpcReturnMessage(bytes);
          if (payload.requestId !== requestId) {
            return;
          }
          if (!payload.ok) {
            finish(() => reject(new Error(String(payload.payload))));
            return;
          }
          finish(() => resolve(payload.payload));
        } catch (error) {
          finish(() => reject(error instanceof Error ? error : new Error(String(error))));
        }
      };
    });
  };
}
