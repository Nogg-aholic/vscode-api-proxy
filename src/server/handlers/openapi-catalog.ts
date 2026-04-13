import { buildOpenApiCatalogDocument, renderScalarOpenApiHtml, type OpenApiDocument } from '../../shared/vscodeOpenApi.js';
import { collectFunctionSymbols, describeOpenApiTarget, projectKnownVscodeFunctions, type OpenApiTargetInput } from './openapi-target.js';

export async function getOpenApiCatalogDocument(target: OpenApiTargetInput): Promise<OpenApiDocument> {
  const described = describeOpenApiTarget(target);
  const functionSymbols = collectFunctionSymbols(described.description);

  if (functionSymbols.length === 0) {
    throw new Error(`No callable vscode functions found under ${described.target.symbol}.`);
  }

  const projections = await projectKnownVscodeFunctions(functionSymbols);
  if (projections.length === 0) {
    throw new Error(`No OpenAPI-projectable vscode functions found under ${described.target.symbol}.`);
  }

  return buildOpenApiCatalogDocument({
    targetPath: described.target.symbol,
    projections,
    title: `VS Code API Catalog: ${described.target.symbol}`,
  });
}

export async function getOpenApiCatalogHtml(target: OpenApiTargetInput): Promise<string> {
  const described = describeOpenApiTarget(target);
  const document = await getOpenApiCatalogDocument(described.target.symbol);
  return renderScalarOpenApiHtml(document, `VS Code API Catalog: ${described.target.symbol}`);
}
