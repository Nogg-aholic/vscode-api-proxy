import type { OpenApiTargetInput } from './openapi-target-path.js';
import { getOpenApiCatalogDocument, getOpenApiCatalogHtml } from './openapi-catalog.js';
import { getFunctionOpenApiDocument, getFunctionOpenApiHtml } from './openapi-single.js';

export async function getDocs(symbol: string): Promise<unknown> {
  return getFunctionOpenApiDocument(symbol);
}

export async function getDocsHtml(symbol: string): Promise<string> {
  return getFunctionOpenApiHtml(symbol);
}

export async function getCatalogDocs(target: OpenApiTargetInput): Promise<unknown> {
  return getOpenApiCatalogDocument(target);
}

export async function getCatalogDocsHtml(target: OpenApiTargetInput): Promise<string> {
  return getOpenApiCatalogHtml(target);
}
