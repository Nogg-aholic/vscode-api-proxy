import type * as http from 'node:http';
import type { URL } from 'node:url';
import { writeHtml, writeJson } from '../http-utils.js';
import { getOpenApiCatalogDocument, getOpenApiCatalogHtml } from './openapi-catalog.js';

export async function tryHandleFetchDocsRequest(
  method: string,
  requestUrl: URL,
  response: http.ServerResponse,
): Promise<boolean> {
  if (method === 'GET' && requestUrl.pathname === '/openapi') {
    const symbol = readSymbolQuery(requestUrl);
    if (!symbol) {
      writeJson(response, 400, { ok: false, error: 'Missing symbol query parameter.' });
      return true;
    }
    try {
      writeJson(response, 200, await getOpenApiCatalogDocument(symbol));
    } catch (error) {
      writeJson(response, 400, { ok: false, error: error instanceof Error ? error.message : String(error) });
    }
    return true;
  }

  if (method === 'GET' && requestUrl.pathname === '/openapi/scalar') {
    const symbol = readSymbolQuery(requestUrl);
    if (!symbol) {
      writeJson(response, 400, { ok: false, error: 'Missing symbol query parameter.' });
      return true;
    }
    try {
      writeHtml(response, 200, await getOpenApiCatalogHtml(symbol));
    } catch (error) {
      writeJson(response, 400, { ok: false, error: error instanceof Error ? error.message : String(error) });
    }
    return true;
  }

  return false;
}

function readSymbolQuery(requestUrl: URL): string | null {
  const symbol = requestUrl.searchParams.get('symbol');
  if (symbol) {
    return symbol;
  }

  const pathValue = requestUrl.searchParams.get('path');
  if (pathValue) {
    return pathValue;
  }

  const namespaceValue = requestUrl.searchParams.get('namespace');
  if (namespaceValue) {
    return namespaceValue;
  }

  return null;
}
