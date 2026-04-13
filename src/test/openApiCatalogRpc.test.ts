import { strict as assert } from 'node:assert';
import { getHostOpenApiCatalogAsync, getHostOpenApiCatalogHtmlAsync } from '../shared/callHost.js';
import { normalizeOpenApiTarget } from '../server/handlers/openapi-target-path.js';

async function main(): Promise<void> {
  assertTargetNormalization();
  await assertCatalogRpcRequestShape();
  console.log('openApiCatalogRpc.test: ok');
}

function assertTargetNormalization(): void {
  assert.deepEqual(normalizeOpenApiTarget('vscode.commands'), {
    symbol: 'vscode.commands',
    runtimePath: ['commands'],
  });

  assert.deepEqual(normalizeOpenApiTarget('vscode/window'), {
    symbol: 'vscode.window',
    runtimePath: ['window'],
  });

  assert.deepEqual(normalizeOpenApiTarget(['vscode', 'window', 'tabGroups']), {
    symbol: 'vscode.window.tabGroups',
    runtimePath: ['window', 'tabGroups'],
  });

  assert.deepEqual(normalizeOpenApiTarget(['window', 'tabGroups']), {
    symbol: 'vscode.window.tabGroups',
    runtimePath: ['window', 'tabGroups'],
  });
}

async function assertCatalogRpcRequestShape(): Promise<void> {
  const recorded: Array<{ path: readonly string[]; args: readonly unknown[] }> = [];

  const document = await getHostOpenApiCatalogAsync(
    async (request) => {
      recorded.push(request);
      return {
        openapi: '3.1.0',
        info: {
          title: 'VS Code API Catalog: vscode.commands',
          version: '1.115.0',
        },
        paths: {
          '/vscode/commands/getCommands': {
            post: {
              operationId: 'vscode.commands.getCommands',
            },
          },
        },
      };
    },
    'vscode.commands',
  );

  assert.equal(document.info.title, 'VS Code API Catalog: vscode.commands');
  assert.deepEqual(recorded[0], {
    path: ['__openapiCatalog'],
    args: ['vscode.commands'],
  });

  const html = await getHostOpenApiCatalogHtmlAsync(
    async (request) => {
      recorded.push(request);
      return '<html>catalog</html>';
    },
    ['window'],
  );

  assert.equal(html, '<html>catalog</html>');
  assert.deepEqual(recorded[1], {
    path: ['__openapiCatalogScalar'],
    args: [['window']],
  });
}

void main();
