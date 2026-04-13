import { describeVscodePath, invokeVscodePath as invokeHostPath } from '../../hostRuntime.js';
import { getCatalogDocs, getCatalogDocsHtml, getDocs, getDocsHtml } from './docs.js';
import { parseDescribeArgs, parseOpenApiArgs, parseOpenApiTargetArgs } from '../request-parsing.js';

export async function dispatchRpcCall(path: readonly string[], args: readonly unknown[]): Promise<unknown> {
  if (path.length === 1 && path[0] === '__describe') {
    return describeVscodePath(parseDescribeArgs(args));
  }

  if (path.length === 1 && path[0] === '__openapi') {
    return getDocs(parseOpenApiArgs(args));
  }

  if (path.length === 1 && path[0] === '__openapiScalar') {
    return getDocsHtml(parseOpenApiArgs(args));
  }

  if (path.length === 1 && path[0] === '__openapiCatalog') {
    return getCatalogDocs(parseOpenApiTargetArgs(args));
  }

  if (path.length === 1 && path[0] === '__openapiCatalogScalar') {
    return getCatalogDocsHtml(parseOpenApiTargetArgs(args));
  }

  return Promise.resolve(invokeHostPath(path, args));
}
