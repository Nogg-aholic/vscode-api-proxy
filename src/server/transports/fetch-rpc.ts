import * as http from 'node:http';
import { URL } from 'node:url';
import { readJson, writeEmpty, writeJson } from '../http-utils.js';
import { tryHandleFetchDocsRequest } from '../handlers/fetch-docs.js';
import { dispatchRpcCall } from '../handlers/rpc-dispatch.js';
import { parseRpcRequest } from '../request-parsing.js';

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

  if (method === 'GET' && requestUrl.pathname === '/health') {
    writeJson(response, 200, { ok: true });
    return true;
  }

  if (await tryHandleFetchDocsRequest(method, requestUrl, response)) {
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
