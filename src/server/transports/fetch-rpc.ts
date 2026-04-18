import * as http from 'node:http';
import { URL } from 'node:url';
import { createHttpRouteMatcher } from '@nogg-aholic/nrpc';
import { decodeRpcValue } from '@nogg-aholic/nrpc';
import { readJson, writeEmpty, writeJson } from '../http-utils.js';
import { tryHandleFetchDocsRequest } from '../handlers/fetch-docs.js';
import { dispatchRpcCall } from '../handlers/rpc-dispatch.js';
import { parseRpcRequest } from '../request-parsing.js';
import { vscodeCodecRegistry, vscodeHttpRouteManifest } from '../../generated/vscode-auto-contract.js';

const matchHttpRoute = createHttpRouteMatcher(vscodeHttpRouteManifest);

export async function handleFetchTransportRequest(
  request: http.IncomingMessage,
  response: http.ServerResponse,
): Promise<boolean> {
  const method = (request.method ?? 'GET').toUpperCase();
  const requestUrl = new URL(request.url ?? '/', 'http://127.0.0.1');

  if (method === 'OPTIONS') {
    writeEmpty(response, 204);
    return true;
  }

  const routeMatch = matchHttpRoute(requestUrl.pathname);

  if (method === 'GET' && requestUrl.pathname === '/health') {
    writeJson(response, 200, { ok: true });
    return true;
  }

  if (await tryHandleFetchDocsRequest(method, requestUrl, response, routeMatch)) {
    return true;
  }

  if (routeMatch && method === 'POST') {
    try {
      const codec = vscodeCodecRegistry(routeMatch.entry.codecLookupKey);
      const args = routeMatch.protocol === 'binary'
        ? await readBinaryArgs(request, codec)
        : await readJsonArgs(request);
      const result = await dispatchRpcCall(routeMatch.entry.pathParts, args);
      writeJson(response, 200, { ok: true, result });
    } catch (error) {
      writeJson(response, 500, { ok: false, error: error instanceof Error ? error.message : String(error) });
    }
    return true;
  }

  if (method !== 'POST' || requestUrl.pathname !== '/rpc') {
    return false;
  }

  try {
    const body = await readJson(request);
    const payload = parseRpcRequest(body);
    const result = await dispatchRpcCall(payload.path, payload.args);
    writeJson(response, 200, { ok: true, result });
  } catch (error) {
    writeJson(response, 500, { ok: false, error: error instanceof Error ? error.message : String(error) });
  }

  return true;
}

async function readJsonArgs(request: http.IncomingMessage): Promise<readonly unknown[]> {
  const body = await readJson(request);
  if (Array.isArray(body)) return body;
  if (body && typeof body === 'object' && Array.isArray((body as { args?: unknown[] }).args)) {
    return (body as { args: unknown[] }).args;
  }
  throw new Error('Expected JSON body to be an array or { args: [] }.');
}

async function readBinaryArgs(request: http.IncomingMessage, codec: ReturnType<typeof vscodeCodecRegistry>): Promise<readonly unknown[]> {
  const bytes = await readRequestBytes(request);
  if (codec?.args) {
    const [args] = codec.args.decode(bytes, 0);
    return args;
  }
  const [value] = decodeRpcValue(bytes, 0) as [unknown, number];
  if (!Array.isArray(value)) {
    throw new Error('Expected binary RPC args payload to decode to an array.');
  }
  return value;
}

async function readRequestBytes(request: http.IncomingMessage): Promise<Uint8Array> {
  const chunks: Buffer[] = [];
  for await (const chunk of request) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return new Uint8Array(Buffer.concat(chunks));
}
