import type * as vscode from 'vscode';
import { bindHostMethods } from './callHost.js';

export const vscodeReference = bindHostMethods({} as typeof vscode);
