import type * as http from 'node:http';
import type { URL } from 'node:url';
import { resolveGeneratedDocsResponse } from '@nogg-aholic/nrpc/docs-runtime';
import { writeHtml, writeJson } from '../http-utils.js';
import { vscodeDocsHtml, vscodeDocsJson, vscodeDocsMethods } from '../../generated/vscode-openapi.js';

export async function tryHandleFetchDocsRequest(
  method: string,
  requestUrl: URL,
  response: http.ServerResponse,
  routeMatch?: { entry: { methodName: string } } | null,
): Promise<boolean> {
  const resolved = resolveGeneratedDocsResponse({
    method,
    requestUrl,
    acceptHeader: response.req?.headers.accept,
    routeMethodName: routeMatch?.entry.methodName ?? null,
    namespacePath: '/vscode',
    artifacts: {
      json: vscodeDocsJson,
      html: vscodeDocsHtml,
      methods: vscodeDocsMethods,
    },
  });

  if (!resolved) {
    return false;
  }

  if (resolved.kind === 'json') {
    writeJson(response, resolved.status, resolved.body);
    return true;
  }

  writeHtml(response, resolved.status, String(resolved.body));
  return true;
}
