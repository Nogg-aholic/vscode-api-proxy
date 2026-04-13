import * as vscode from 'vscode';
import { ProxyServerController } from './server/runtime/controller.js';
import { registerProxySidebar } from './sidebar/registerSidebar.js';

let controller: ProxyServerController | undefined;

export async function activate(context: vscode.ExtensionContext): Promise<void> {
  controller = new ProxyServerController(context);
  context.subscriptions.push(controller);
  context.subscriptions.push(...registerProxySidebar(context, controller));

  const autoStart = vscode.workspace.getConfiguration('vscodeApiProxy').get<boolean>('autoStart', true);
  if (autoStart) {
    await controller.start();
  }

  context.subscriptions.push(
    vscode.commands.registerCommand('vscodeApiProxy.showServerInfo', async () => {
      const state = controller?.getState();
      const transportLabel = state?.transportMode === 'both'
        ? 'fetch + ws'
        : state?.transportMode ?? 'unknown';
      const message = state?.activePort == null
        ? 'VS Code API proxy is not running.'
        : `VS Code API proxy listening on ${state.host}:${state.activePort} (${transportLabel})`;
      await vscode.window.showInformationMessage(message);
    }),
  );
}

export function deactivate(): void {
  controller?.dispose();
  controller = undefined;
}
