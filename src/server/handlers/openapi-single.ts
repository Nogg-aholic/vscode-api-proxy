import { buildOpenApiDocument, projectVscodeFunctionToOpenApi, renderScalarOpenApiHtml, type OpenApiDocument } from '../../shared/vscodeOpenApi.js';
import { normalizeOpenApiTarget, type OpenApiTargetInput } from './openapi-target-path.js';

export async function getFunctionOpenApiDocument(target: OpenApiTargetInput): Promise<OpenApiDocument> {
  const normalized = normalizeOpenApiTarget(target);
  const projection = await projectVscodeFunctionToOpenApi(normalized.symbol);
  return buildOpenApiDocument(projection);
}

export async function getFunctionOpenApiHtml(target: OpenApiTargetInput): Promise<string> {
  const normalized = normalizeOpenApiTarget(target);
  const document = await getFunctionOpenApiDocument(normalized.symbol);
  return renderScalarOpenApiHtml(document, `VS Code OpenAPI: ${normalized.symbol}`);
}
