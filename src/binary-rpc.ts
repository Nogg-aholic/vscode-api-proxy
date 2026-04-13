import {
  decodeRpcAwaitMessage as decodeAwaitMessage,
  decodeRpcReturnMessage as decodeReturnMessage,
  encodeRpcAwaitMessage as encodeAwaitMessage,
  encodeRpcReturnMessage as encodeReturnMessage,
  type RpcAwaitMessage,
  type RpcReturnMessage,
} from '@nogg-aholic/nrpc';

export const RPC_CALL_AWAIT = 0x0b;
export const RPC_RETURN = 0x2a;

export type DecodedRpcAwaitMessage = RpcAwaitMessage;

export type DecodedRpcReturnMessage = RpcReturnMessage;

export function decodeRpcAwaitMessage(data: Uint8Array): DecodedRpcAwaitMessage {
  return decodeAwaitMessage(data, RPC_CALL_AWAIT);
}

export function encodeRpcAwaitMessage(requestId: number, methodName: string, args: unknown, componentId = ''): Uint8Array {
  return encodeAwaitMessage(RPC_CALL_AWAIT, requestId, methodName, args, componentId);
}

export function encodeRpcReturnMessage(requestId: number, ok: boolean, payload: unknown): Uint8Array {
  return encodeReturnMessage(RPC_RETURN, requestId, ok, payload);
}

export function decodeRpcReturnMessage(data: Uint8Array): DecodedRpcReturnMessage {
  return decodeReturnMessage(data, RPC_RETURN);
}
