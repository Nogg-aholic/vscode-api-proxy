import * as vscode from 'vscode';
import type { ProxyServerController } from '../server/runtime/controller.js';
import { copyToClipboard } from './clipboard.js';
import { ProxySidebarProvider, projectRuntimeStateToSidebarState, type ProxySidebarActionRequest } from './sidebarProvider.js';

export function registerProxySidebar(
  context: vscode.ExtensionContext,
  controller: ProxyServerController,
): vscode.Disposable[] {
  const provider = new ProxySidebarProvider(
    context.extensionUri,
    async () => projectRuntimeStateToSidebarState(controller.getState(), context.extension.packageJSON.version ?? 'dev'),
    async (request) => handleSidebarAction(controller, request),
  );

  const disposables: vscode.Disposable[] = [
    vscode.window.registerWebviewViewProvider(ProxySidebarProvider.viewId, provider, {
      webviewOptions: {
        retainContextWhenHidden: true,
      },
    }),
    controller.onDidChangeState(async (state) => {
      await provider.postState(projectRuntimeStateToSidebarState(state, context.extension.packageJSON.version ?? 'dev'));
    }),
    controller.onDidChangeConnections(async (connections) => {
      await provider.postConnections(connections);
    }),
    vscode.commands.registerCommand('vscodeApiProxy.openSidebar', async () => {
      await vscode.commands.executeCommand('workbench.view.extension.vscodeApiProxy');
    }),
  ];

  context.subscriptions.push(...disposables);
  return disposables;
}

async function handleSidebarAction(controller: ProxyServerController, request: ProxySidebarActionRequest): Promise<void> {
  switch (request.action) {
    case 'refresh':
      return;
      return;
    case 'startServer':
      await controller.start();
      return;
    case 'stopServer':
      await controller.stop();
      return;
    case 'restartServer':
      await controller.restart();
      return;
    case 'copyEndpoint':
      await copyToClipboard(request.value, request.label ?? 'Endpoint');
      return;
    case 'saveConfig':
      await controller.updateConfiguration({
        transportMode: request.transportMode,
        port: request.port,
        autoStart: request.autoStart,
      });
      return;
  }
}
