import { strict as assert } from 'node:assert';
import {
  callHostAsync,
  describeHostAsync,
  getHostOpenApiCatalogAsync,
  getHostOpenApiCatalogHtmlAsync,
  resolveHostMethodPath,
  resolveHostReferencePath,
} from '../shared/callHost.js';
import { vscodeReference as vscode } from '../shared/vscodeReference.js';

async function main(): Promise<void> {
  const commandPath = resolveHostMethodPath(vscode.commands.getCommands);
  assert.deepEqual(commandPath, ['commands', 'getCommands']);

  const infoMessagePath = resolveHostMethodPath(vscode.window.showInformationMessage);
  assert.deepEqual(infoMessagePath, ['window', 'showInformationMessage']);

  const workspaceGetConfigPath = resolveHostMethodPath(vscode.workspace.getConfiguration);
  assert.deepEqual(workspaceGetConfigPath, ['workspace', 'getConfiguration']);

  const commandsNamespacePath = resolveHostReferencePath(vscode.commands);
  assert.deepEqual(commandsNamespacePath, ['commands']);

  const recorded: Array<{ path: readonly string[]; args: readonly unknown[] }> = [];
  const result = await callHostAsync(
    async (request) => {
      recorded.push(request);
      return ['alpha', 'beta'];
    },
    vscode.commands.getCommands,
    true,
  );

  assert.deepEqual(result, ['alpha', 'beta']);
  assert.equal(recorded.length, 1);
  assert.deepEqual(recorded[0], {
    path: ['commands', 'getCommands'],
    args: [true],
  });

  const described = await describeHostAsync(
    async (request) => {
      recorded.push(request);
      return {
        name: 'commands',
        path: ['commands'],
        kind: 'namespace',
        callable: false,
        typeName: 'Object',
        children: {
          getCommands: {
            name: 'getCommands',
            path: ['commands', 'getCommands'],
            kind: 'method',
            callable: true,
            typeName: 'function',
            arity: 1,
          },
        },
      };
    },
    vscode.commands,
  );

  assert.equal(described.kind, 'namespace');
  assert.ok(described.children?.getCommands);
  assert.deepEqual(recorded[1], {
    path: ['__describe'],
    args: [['commands']],
  });

  const catalog = await getHostOpenApiCatalogAsync(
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
    vscode.commands,
  );

  assert.equal(catalog.info.title, 'VS Code API Catalog: vscode.commands');
  assert.ok(catalog.paths['/vscode/commands/getCommands']);
  assert.deepEqual(recorded[2], {
    path: ['__openapiCatalog'],
    args: [['commands']],
  });

  const catalogHtml = await getHostOpenApiCatalogHtmlAsync(
    async (request) => {
      recorded.push(request);
      return '<html>catalog</html>';
    },
    ['vscode', 'window'],
  );

  assert.equal(catalogHtml, '<html>catalog</html>');
  assert.deepEqual(recorded[3], {
    path: ['__openapiCatalogScalar'],
    args: [['vscode', 'window']],
  });

  assert.throws(
    () => resolveHostMethodPath((() => undefined) as unknown as typeof vscode.commands.getCommands),
    /missing __hostApiPath metadata/i,
  );

  console.log('resolveMethods.test: ok');
}

void main();
