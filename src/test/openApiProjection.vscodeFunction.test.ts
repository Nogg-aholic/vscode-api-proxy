import { strict as assert } from 'node:assert';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildOpenApiCatalogDocument,
  buildOpenApiDocument,
  projectVscodeFunctionToOpenApi,
  projectVscodeFunctionsToOpenApi,
  renderScalarOpenApiHtml,
  type OpenApiDocument,
} from '../shared/vscodeOpenApi.js';

async function main(): Promise<void> {
  await assertGetCommandsProjection();
  await assertArbitrarySymbolProjection();
  await assertOverloadedSymbolProjection();
  await assertNamespaceCatalogProjection();
  console.log('openApiProjection.vscodeFunction.test: ok');
}

async function assertGetCommandsProjection(): Promise<void> {
  const projection = await projectVscodeFunctionToOpenApi('vscode.commands.getCommands');

  assert.equal(projection.path, 'vscode.commands.getCommands');
  assert.equal(projection.summary, 'Retrieve the list of all available commands.');
  assert.equal(projection.description, 'Commands starting with an underscore are treated as internal commands.');
  assert.deepEqual(projection.params, [
    {
      name: 'filterInternal',
      optional: true,
      description: 'Set `true` to not see internal commands (starting with an underscore)',
      schema: { type: 'boolean' },
    },
  ]);
  assert.equal(projection.returnsDescription, 'Thenable that resolves to a list of command ids.');
  assert.deepEqual(projection.responseSchema, {
    type: 'array',
    items: { type: 'string' },
  });

  const document = buildOpenApiDocument(projection);
  const operation = document.paths['/surface/call/vscode.commands.getCommands']?.post;
  assert.ok(operation);
  assert.equal(operation.operationId, 'vscode.commands.getCommands');
  assert.equal(operation.summary, 'Retrieve the list of all available commands.');
  assert.equal(operation.description, 'Commands starting with an underscore are treated as internal commands.');
  assert.equal(operation.requestBody.required, false);
  assert.deepEqual(operation.requestBody.content['application/json'].schema, {
    type: 'object',
    properties: {
      filterInternal: {
        type: 'boolean',
        description: 'Set `true` to not see internal commands (starting with an underscore)',
      },
    },
  });
  assert.equal(operation.responses['200'].description, 'Thenable that resolves to a list of command ids.');
  assert.deepEqual(operation.responses['200'].content['application/json'].schema, {
    type: 'array',
    items: { type: 'string' },
  });

  const html = await renderScalarOpenApiHtml(document, 'VS Code Function OpenAPI Prototype');
  assert.match(html, /<title>VS Code Function OpenAPI Prototype<\/title>/);
  assert.match(html, /Scalar\.createApiReference/);
  assert.match(html, /vscode\.commands\.getCommands/);

  const htmlPath = await writeScalarPreview(document);
  console.log(JSON.stringify(document, null, 2));
  console.log(`scalar preview: ${htmlPath}`);
}

async function assertArbitrarySymbolProjection(): Promise<void> {
  const projection = await projectVscodeFunctionToOpenApi('vscode.workspace.asRelativePath');

  assert.equal(projection.path, 'vscode.workspace.asRelativePath');
  assert.equal(projection.params[0]?.name, 'pathOrUri');
  assert.equal(projection.params[1]?.name, 'includeWorkspaceFolder');
  assert.deepEqual(projection.params[1]?.schema, { type: 'boolean' });
  assert.deepEqual(projection.responseSchema, { type: 'string' });

  const document = buildOpenApiDocument(projection);
  const operation = document.paths['/surface/call/vscode.workspace.asRelativePath']?.post;
  assert.ok(operation);
  assert.equal(operation.operationId, 'vscode.workspace.asRelativePath');
  assert.equal(operation.requestBody.required, true);
  assert.deepEqual(operation.requestBody.content['application/json'].schema, {
    type: 'object',
    properties: {
      pathOrUri: {
        anyOf: [
          { type: 'string' },
          { $ref: '#/components/schemas/Uri' },
        ],
        description: 'A path or uri. When a uri is given its fsPath is used.',
      },
      includeWorkspaceFolder: {
        type: 'boolean',
        description: 'When `true` and when the given path is contained inside a workspace folder the name of the workspace is prepended. Defaults to `true` when there are multiple workspace folders and `false` otherwise.',
      },
    },
    required: ['pathOrUri'],
  });
  assert.equal(document.components?.schemas.Uri?.type, 'object');
}

async function assertOverloadedSymbolProjection(): Promise<void> {
  const projection = await projectVscodeFunctionToOpenApi('vscode.window.showTextDocument');

  assert.equal(projection.path, 'vscode.window.showTextDocument');
  assert.equal(projection.overloads?.length, 3);

  const document = buildOpenApiDocument(projection);
  const operation = document.paths['/surface/call/vscode.window.showTextDocument']?.post;
  assert.ok(operation);
  assert.equal(operation.operationId, 'vscode.window.showTextDocument');
  assert.ok(operation.requestBody.required);
  assert.ok(Array.isArray(operation.requestBody.content['application/json'].schema.anyOf));
  assert.equal(operation.requestBody.content['application/json'].schema.anyOf?.length, 3);
  assert.deepEqual(operation.responses['200'].content['application/json'].schema, {
    $ref: '#/components/schemas/TextEditor',
  });
  assert.equal(document.components?.schemas.TextEditor?.type, 'object');
}

async function assertNamespaceCatalogProjection(): Promise<void> {
  const projections = await projectVscodeFunctionsToOpenApi([
    'vscode.window.showTextDocument',
    'vscode.window.showQuickPick',
  ]);

  const document = buildOpenApiCatalogDocument({
    targetPath: 'vscode.window',
    projections,
  });

  assert.ok(document.paths['/vscode/window/showTextDocument']?.post);
  assert.ok(document.paths['/vscode/window/showQuickPick']?.post);
  assert.equal(document.paths['/vscode/window/showTextDocument']?.post.tags?.[0], 'vscode.window');
  assert.equal(document.components?.schemas.TextEditor?.type, 'object');
}

async function writeScalarPreview(document: OpenApiDocument): Promise<string> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const html = await renderScalarOpenApiHtml(document, 'VS Code Function OpenAPI Prototype');
  const outputPath = path.resolve(here, '../../out/test/openApiProjection.vscodeFunction.scalar.html');
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, html, 'utf8');
  return outputPath;
}

void main();