// AUTO-GENERATED FILE. DO NOT EDIT.
import {
	NRPC_METHOD_CALLER,
	NRPC_METHOD_CODEC,
	NRPC_METHOD_REF,
	type HttpRouteManifest,
	type RpcMethodCodec,
	type RpcMethodCodecFromRef,
	type RpcMethodCallerFromCallable,
	type RpcMethodRefFromCallable,
	defineRpcMethodRef,
} from "@nogg-aholic/nrpc";
import {
	createGeneratedRpcMethodCodec,
	type GeneratedCodecShape,
} from "@nogg-aholic/nrpc/generated-codec-runtime";
const createRpcCodecRegistry = (entries: ReadonlyArray<readonly [string, RpcMethodCodec<any[], any>]>) => { const registry = new Map<string, RpcMethodCodec<any[], any>>(entries); return (methodName: string) => registry.get(methodName); };

export const vscodeRpcDefinition = {
	"vscode": {
		"authentication": {
			"getAccounts": defineRpcMethodRef(async function vscode_authentication_getAccounts(providerId: string): Promise<Array<{
  id: string;
  label: string;
}>> {
				const caller = (vscode_authentication_getAccounts as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_authentication_getAccounts>;
				if (!caller) {
					throw new Error("vscode.authentication.getAccounts cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_authentication_getAccounts as RpcMethodRefFromCallable<typeof vscode_authentication_getAccounts>, ...([providerId] as Parameters<typeof vscode_authentication_getAccounts>));
			}),
		},
		"commands": {
			"executeCommand": defineRpcMethodRef(async function vscode_commands_executeCommand(command: string, rest?: Array<unknown>): Promise<unknown> {
				const caller = (vscode_commands_executeCommand as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_commands_executeCommand>;
				if (!caller) {
					throw new Error("vscode.commands.executeCommand cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_commands_executeCommand as RpcMethodRefFromCallable<typeof vscode_commands_executeCommand>, ...([command, rest] as Parameters<typeof vscode_commands_executeCommand>));
			}),
			"getCommands": defineRpcMethodRef(async function vscode_commands_getCommands(filterInternal?: undefined | false | true): Promise<Array<string>> {
				const caller = (vscode_commands_getCommands as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_commands_getCommands>;
				if (!caller) {
					throw new Error("vscode.commands.getCommands cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_commands_getCommands as RpcMethodRefFromCallable<typeof vscode_commands_getCommands>, ...([filterInternal] as Parameters<typeof vscode_commands_getCommands>));
			}),
		},
		"debug": {
			"addBreakpoints": defineRpcMethodRef(async function vscode_debug_addBreakpoints(breakpoints: Array<{
  id: string;
  enabled: false | true;
  condition?: string;
  hitCondition?: string;
  logMessage?: string;
}>): Promise<undefined> {
				const caller = (vscode_debug_addBreakpoints as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_debug_addBreakpoints>;
				if (!caller) {
					throw new Error("vscode.debug.addBreakpoints cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_debug_addBreakpoints as RpcMethodRefFromCallable<typeof vscode_debug_addBreakpoints>, ...([breakpoints] as Parameters<typeof vscode_debug_addBreakpoints>));
			}),
			"removeBreakpoints": defineRpcMethodRef(async function vscode_debug_removeBreakpoints(breakpoints: Array<{
  id: string;
  enabled: false | true;
  condition?: string;
  hitCondition?: string;
  logMessage?: string;
}>): Promise<undefined> {
				const caller = (vscode_debug_removeBreakpoints as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_debug_removeBreakpoints>;
				if (!caller) {
					throw new Error("vscode.debug.removeBreakpoints cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_debug_removeBreakpoints as RpcMethodRefFromCallable<typeof vscode_debug_removeBreakpoints>, ...([breakpoints] as Parameters<typeof vscode_debug_removeBreakpoints>));
			}),
			"startDebugging": defineRpcMethodRef(async function vscode_debug_startDebugging(folder: {
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  name: string;
  index: number;
} | undefined, nameOrConfiguration: string | Record<string, unknown>, parentSessionOrOptions?: undefined | {
  id: string;
  type: string;
  parentSession?: unknown;
  name: string;
  workspaceFolder?: {
    uri: {
      scheme: string;
      authority: string;
      path: string;
      query: string;
      fragment: string;
      fsPath: string;
    };
    name: string;
    index: number;
  };
  configuration: Record<string, unknown>;
} | {
  parentSession?: {
    id: string;
    type: string;
    parentSession: unknown;
    name: string;
    workspaceFolder?: {
      uri: {
        scheme: string;
        authority: string;
        path: string;
        query: string;
        fragment: string;
        fsPath: string;
      };
      name: string;
      index: number;
    };
    configuration: Record<string, unknown>;
  };
  lifecycleManagedByParent: undefined | false | true;
  consoleMode: undefined | 0 | 1;
  noDebug: undefined | false | true;
  compact: undefined | false | true;
  suppressSaveBeforeStart: undefined | false | true;
  suppressDebugToolbar: undefined | false | true;
  suppressDebugStatusbar: undefined | false | true;
  suppressDebugView: undefined | false | true;
  testRun?: {
    name?: string;
    token: {
      isCancellationRequested: false | true;
    };
    isPersisted: false | true;
  };
}): Promise<false | true> {
				const caller = (vscode_debug_startDebugging as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_debug_startDebugging>;
				if (!caller) {
					throw new Error("vscode.debug.startDebugging cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_debug_startDebugging as RpcMethodRefFromCallable<typeof vscode_debug_startDebugging>, ...([folder, nameOrConfiguration, parentSessionOrOptions] as Parameters<typeof vscode_debug_startDebugging>));
			}),
			"stopDebugging": defineRpcMethodRef(async function vscode_debug_stopDebugging(session?: {
  id: string;
  type: string;
  parentSession: unknown;
  name: string;
  workspaceFolder?: {
    uri: {
      scheme: string;
      authority: string;
      path: string;
      query: string;
      fragment: string;
      fsPath: string;
    };
    name: string;
    index: number;
  };
  configuration: Record<string, unknown>;
}): Promise<undefined> {
				const caller = (vscode_debug_stopDebugging as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_debug_stopDebugging>;
				if (!caller) {
					throw new Error("vscode.debug.stopDebugging cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_debug_stopDebugging as RpcMethodRefFromCallable<typeof vscode_debug_stopDebugging>, ...([session] as Parameters<typeof vscode_debug_stopDebugging>));
			}),
		},
		"env": {
			"asExternalUri": defineRpcMethodRef(async function vscode_env_asExternalUri(target: {
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
}): Promise<{
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
}> {
				const caller = (vscode_env_asExternalUri as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_env_asExternalUri>;
				if (!caller) {
					throw new Error("vscode.env.asExternalUri cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_env_asExternalUri as RpcMethodRefFromCallable<typeof vscode_env_asExternalUri>, ...([target] as Parameters<typeof vscode_env_asExternalUri>));
			}),
			"openExternal": defineRpcMethodRef(async function vscode_env_openExternal(target: {
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
}): Promise<false | true> {
				const caller = (vscode_env_openExternal as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_env_openExternal>;
				if (!caller) {
					throw new Error("vscode.env.openExternal cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_env_openExternal as RpcMethodRefFromCallable<typeof vscode_env_openExternal>, ...([target] as Parameters<typeof vscode_env_openExternal>));
			}),
		},
		"extensions": {
			"getExtension": defineRpcMethodRef(async function vscode_extensions_getExtension(extensionId: string): Promise<{
  id: string;
  extensionUri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  extensionPath: string;
  isActive: false | true;
  packageJSON: unknown;
  extensionKind: 1 | 2;
  exports: unknown;
} | undefined> {
				const caller = (vscode_extensions_getExtension as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_extensions_getExtension>;
				if (!caller) {
					throw new Error("vscode.extensions.getExtension cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_extensions_getExtension as RpcMethodRefFromCallable<typeof vscode_extensions_getExtension>, ...([extensionId] as Parameters<typeof vscode_extensions_getExtension>));
			}),
		},
		"languages": {
			"createDiagnosticCollection": defineRpcMethodRef(async function vscode_languages_createDiagnosticCollection(name?: string): Promise<{
  name: string;
}> {
				const caller = (vscode_languages_createDiagnosticCollection as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_languages_createDiagnosticCollection>;
				if (!caller) {
					throw new Error("vscode.languages.createDiagnosticCollection cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_languages_createDiagnosticCollection as RpcMethodRefFromCallable<typeof vscode_languages_createDiagnosticCollection>, ...([name] as Parameters<typeof vscode_languages_createDiagnosticCollection>));
			}),
			"getLanguages": defineRpcMethodRef(async function vscode_languages_getLanguages(): Promise<Array<string>> {
				const caller = (vscode_languages_getLanguages as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_languages_getLanguages>;
				if (!caller) {
					throw new Error("vscode.languages.getLanguages cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_languages_getLanguages as RpcMethodRefFromCallable<typeof vscode_languages_getLanguages>, ...([] as Parameters<typeof vscode_languages_getLanguages>));
			}),
			"match": defineRpcMethodRef(async function vscode_languages_match(selector: string | {
  language?: string;
  notebookType?: string;
  scheme?: string;
  pattern: undefined | string | {
    baseUri: {
      scheme: string;
      authority: string;
      path: string;
      query: string;
      fragment: string;
      fsPath: string;
    };
    base: string;
    pattern: string;
  };
} | Array<string | {
  language?: string;
  notebookType?: string;
  scheme?: string;
  pattern: undefined | string | {
    baseUri: {
      scheme: string;
      authority: string;
      path: string;
      query: string;
      fragment: string;
      fsPath: string;
    };
    base: string;
    pattern: string;
  };
}>, document: {
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  fileName: string;
  isUntitled: false | true;
  languageId: string;
  encoding: string;
  version: number;
  isDirty: false | true;
  isClosed: false | true;
  eol: 1 | 2;
  lineCount: number;
}): Promise<number> {
				const caller = (vscode_languages_match as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_languages_match>;
				if (!caller) {
					throw new Error("vscode.languages.match cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_languages_match as RpcMethodRefFromCallable<typeof vscode_languages_match>, ...([selector, document] as Parameters<typeof vscode_languages_match>));
			}),
			"setTextDocumentLanguage": defineRpcMethodRef(async function vscode_languages_setTextDocumentLanguage(document: {
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  fileName: string;
  isUntitled: false | true;
  languageId: string;
  encoding: string;
  version: number;
  isDirty: false | true;
  isClosed: false | true;
  eol: 1 | 2;
  lineCount: number;
}, languageId: string): Promise<{
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  fileName: string;
  isUntitled: false | true;
  languageId: string;
  encoding: string;
  version: number;
  isDirty: false | true;
  isClosed: false | true;
  eol: 1 | 2;
  lineCount: number;
}> {
				const caller = (vscode_languages_setTextDocumentLanguage as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_languages_setTextDocumentLanguage>;
				if (!caller) {
					throw new Error("vscode.languages.setTextDocumentLanguage cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_languages_setTextDocumentLanguage as RpcMethodRefFromCallable<typeof vscode_languages_setTextDocumentLanguage>, ...([document, languageId] as Parameters<typeof vscode_languages_setTextDocumentLanguage>));
			}),
		},
		"lm": {
			"selectChatModels": defineRpcMethodRef(async function vscode_lm_selectChatModels(selector?: {
  vendor?: string;
  family?: string;
  version?: string;
  id?: string;
}): Promise<Array<{
  name: string;
  id: string;
  vendor: string;
  family: string;
  version: string;
  maxInputTokens: number;
}>> {
				const caller = (vscode_lm_selectChatModels as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_lm_selectChatModels>;
				if (!caller) {
					throw new Error("vscode.lm.selectChatModels cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_lm_selectChatModels as RpcMethodRefFromCallable<typeof vscode_lm_selectChatModels>, ...([selector] as Parameters<typeof vscode_lm_selectChatModels>));
			}),
		},
		"window": {
			"createTextEditorDecorationType": defineRpcMethodRef(async function vscode_window_createTextEditorDecorationType(options: {
  isWholeLine: undefined | false | true;
  rangeBehavior: undefined | 0 | 1 | 2 | 3;
  overviewRulerLane: undefined | 1 | 2 | 4 | 7;
  light?: {
    backgroundColor: undefined | string | {
      id: string;
    };
    outline?: string;
    outlineColor: undefined | string | {
      id: string;
    };
    outlineStyle?: string;
    outlineWidth?: string;
    border?: string;
    borderColor: undefined | string | {
      id: string;
    };
    borderRadius?: string;
    borderSpacing?: string;
    borderStyle?: string;
    borderWidth?: string;
    fontStyle?: string;
    fontWeight?: string;
    textDecoration?: string;
    cursor?: string;
    color: undefined | string | {
      id: string;
    };
    opacity?: string;
    letterSpacing?: string;
    gutterIconPath: undefined | string | {
      scheme: string;
      authority: string;
      path: string;
      query: string;
      fragment: string;
      fsPath: string;
    };
    gutterIconSize?: string;
    overviewRulerColor: undefined | string | {
      id: string;
    };
    before?: {
      contentText?: string;
      contentIconPath: undefined | string | {
        scheme: string;
        authority: string;
        path: string;
        query: string;
        fragment: string;
        fsPath: string;
      };
      border?: string;
      borderColor: undefined | string | {
        id: string;
      };
      fontStyle?: string;
      fontWeight?: string;
      textDecoration?: string;
      color: undefined | string | {
        id: string;
      };
      backgroundColor: undefined | string | {
        id: string;
      };
      margin?: string;
      width?: string;
      height?: string;
    };
    after?: {
      contentText?: string;
      contentIconPath: undefined | string | {
        scheme: string;
        authority: string;
        path: string;
        query: string;
        fragment: string;
        fsPath: string;
      };
      border?: string;
      borderColor: undefined | string | {
        id: string;
      };
      fontStyle?: string;
      fontWeight?: string;
      textDecoration?: string;
      color: undefined | string | {
        id: string;
      };
      backgroundColor: undefined | string | {
        id: string;
      };
      margin?: string;
      width?: string;
      height?: string;
    };
  };
  dark?: {
    backgroundColor: undefined | string | {
      id: string;
    };
    outline?: string;
    outlineColor: undefined | string | {
      id: string;
    };
    outlineStyle?: string;
    outlineWidth?: string;
    border?: string;
    borderColor: undefined | string | {
      id: string;
    };
    borderRadius?: string;
    borderSpacing?: string;
    borderStyle?: string;
    borderWidth?: string;
    fontStyle?: string;
    fontWeight?: string;
    textDecoration?: string;
    cursor?: string;
    color: undefined | string | {
      id: string;
    };
    opacity?: string;
    letterSpacing?: string;
    gutterIconPath: undefined | string | {
      scheme: string;
      authority: string;
      path: string;
      query: string;
      fragment: string;
      fsPath: string;
    };
    gutterIconSize?: string;
    overviewRulerColor: undefined | string | {
      id: string;
    };
    before?: {
      contentText?: string;
      contentIconPath: undefined | string | {
        scheme: string;
        authority: string;
        path: string;
        query: string;
        fragment: string;
        fsPath: string;
      };
      border?: string;
      borderColor: undefined | string | {
        id: string;
      };
      fontStyle?: string;
      fontWeight?: string;
      textDecoration?: string;
      color: undefined | string | {
        id: string;
      };
      backgroundColor: undefined | string | {
        id: string;
      };
      margin?: string;
      width?: string;
      height?: string;
    };
    after?: {
      contentText?: string;
      contentIconPath: undefined | string | {
        scheme: string;
        authority: string;
        path: string;
        query: string;
        fragment: string;
        fsPath: string;
      };
      border?: string;
      borderColor: undefined | string | {
        id: string;
      };
      fontStyle?: string;
      fontWeight?: string;
      textDecoration?: string;
      color: undefined | string | {
        id: string;
      };
      backgroundColor: undefined | string | {
        id: string;
      };
      margin?: string;
      width?: string;
      height?: string;
    };
  };
  backgroundColor: undefined | string | {
    id: string;
  };
  outline?: string;
  outlineColor: undefined | string | {
    id: string;
  };
  outlineStyle?: string;
  outlineWidth?: string;
  border?: string;
  borderColor: undefined | string | {
    id: string;
  };
  borderRadius?: string;
  borderSpacing?: string;
  borderStyle?: string;
  borderWidth?: string;
  fontStyle?: string;
  fontWeight?: string;
  textDecoration?: string;
  cursor?: string;
  color: undefined | string | {
    id: string;
  };
  opacity?: string;
  letterSpacing?: string;
  gutterIconPath: undefined | string | {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  gutterIconSize?: string;
  overviewRulerColor: undefined | string | {
    id: string;
  };
  before?: {
    contentText?: string;
    contentIconPath: undefined | string | {
      scheme: string;
      authority: string;
      path: string;
      query: string;
      fragment: string;
      fsPath: string;
    };
    border?: string;
    borderColor: undefined | string | {
      id: string;
    };
    fontStyle?: string;
    fontWeight?: string;
    textDecoration?: string;
    color: undefined | string | {
      id: string;
    };
    backgroundColor: undefined | string | {
      id: string;
    };
    margin?: string;
    width?: string;
    height?: string;
  };
  after?: {
    contentText?: string;
    contentIconPath: undefined | string | {
      scheme: string;
      authority: string;
      path: string;
      query: string;
      fragment: string;
      fsPath: string;
    };
    border?: string;
    borderColor: undefined | string | {
      id: string;
    };
    fontStyle?: string;
    fontWeight?: string;
    textDecoration?: string;
    color: undefined | string | {
      id: string;
    };
    backgroundColor: undefined | string | {
      id: string;
    };
    margin?: string;
    width?: string;
    height?: string;
  };
}): Promise<{
  key: string;
}> {
				const caller = (vscode_window_createTextEditorDecorationType as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_window_createTextEditorDecorationType>;
				if (!caller) {
					throw new Error("vscode.window.createTextEditorDecorationType cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_window_createTextEditorDecorationType as RpcMethodRefFromCallable<typeof vscode_window_createTextEditorDecorationType>, ...([options] as Parameters<typeof vscode_window_createTextEditorDecorationType>));
			}),
			"showNotebookDocument": defineRpcMethodRef(async function vscode_window_showNotebookDocument(document: {
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  notebookType: string;
  version: number;
  isDirty: false | true;
  isUntitled: false | true;
  isClosed: false | true;
  metadata: Record<string, unknown>;
  cellCount: number;
}, options?: {
  viewColumn: undefined | -1 | -2 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  preserveFocus: undefined | false | true;
  preview: undefined | false | true;
  selections?: Array<{
    start: number;
    end: number;
    isEmpty: false | true;
  }>;
}): Promise<{
  notebook: {
    uri: {
      scheme: string;
      authority: string;
      path: string;
      query: string;
      fragment: string;
      fsPath: string;
    };
    notebookType: string;
    version: number;
    isDirty: false | true;
    isUntitled: false | true;
    isClosed: false | true;
    metadata: Record<string, unknown>;
    cellCount: number;
  };
  selection: {
    start: number;
    end: number;
    isEmpty: false | true;
  };
  selections: Array<{
    start: number;
    end: number;
    isEmpty: false | true;
  }>;
  visibleRanges: Array<{
    start: number;
    end: number;
    isEmpty: false | true;
  }>;
  viewColumn: undefined | -1 | -2 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
}> {
				const caller = (vscode_window_showNotebookDocument as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_window_showNotebookDocument>;
				if (!caller) {
					throw new Error("vscode.window.showNotebookDocument cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_window_showNotebookDocument as RpcMethodRefFromCallable<typeof vscode_window_showNotebookDocument>, ...([document, options] as Parameters<typeof vscode_window_showNotebookDocument>));
			}),
			"showOpenDialog": defineRpcMethodRef(async function vscode_window_showOpenDialog(options?: {
  defaultUri?: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  openLabel?: string;
  canSelectFiles: undefined | false | true;
  canSelectFolders: undefined | false | true;
  canSelectMany: undefined | false | true;
  filters?: Record<string, Array<string>>;
  title?: string;
}): Promise<Array<{
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
}> | undefined> {
				const caller = (vscode_window_showOpenDialog as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_window_showOpenDialog>;
				if (!caller) {
					throw new Error("vscode.window.showOpenDialog cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_window_showOpenDialog as RpcMethodRefFromCallable<typeof vscode_window_showOpenDialog>, ...([options] as Parameters<typeof vscode_window_showOpenDialog>));
			}),
			"showSaveDialog": defineRpcMethodRef(async function vscode_window_showSaveDialog(options?: {
  defaultUri?: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  saveLabel?: string;
  filters?: Record<string, Array<string>>;
  title?: string;
}): Promise<{
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
} | undefined> {
				const caller = (vscode_window_showSaveDialog as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_window_showSaveDialog>;
				if (!caller) {
					throw new Error("vscode.window.showSaveDialog cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_window_showSaveDialog as RpcMethodRefFromCallable<typeof vscode_window_showSaveDialog>, ...([options] as Parameters<typeof vscode_window_showSaveDialog>));
			}),
			"showWorkspaceFolderPick": defineRpcMethodRef(async function vscode_window_showWorkspaceFolderPick(options?: {
  placeHolder?: string;
  ignoreFocusOut: undefined | false | true;
}): Promise<{
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  name: string;
  index: number;
} | undefined> {
				const caller = (vscode_window_showWorkspaceFolderPick as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_window_showWorkspaceFolderPick>;
				if (!caller) {
					throw new Error("vscode.window.showWorkspaceFolderPick cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_window_showWorkspaceFolderPick as RpcMethodRefFromCallable<typeof vscode_window_showWorkspaceFolderPick>, ...([options] as Parameters<typeof vscode_window_showWorkspaceFolderPick>));
			}),
		},
		"workspace": {
			"asRelativePath": defineRpcMethodRef(async function vscode_workspace_asRelativePath(pathOrUri: string | {
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
}, includeWorkspaceFolder?: undefined | false | true): Promise<string> {
				const caller = (vscode_workspace_asRelativePath as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_workspace_asRelativePath>;
				if (!caller) {
					throw new Error("vscode.workspace.asRelativePath cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_workspace_asRelativePath as RpcMethodRefFromCallable<typeof vscode_workspace_asRelativePath>, ...([pathOrUri, includeWorkspaceFolder] as Parameters<typeof vscode_workspace_asRelativePath>));
			}),
			"createFileSystemWatcher": defineRpcMethodRef(async function vscode_workspace_createFileSystemWatcher(globPattern: string | {
  baseUri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  base: string;
  pattern: string;
}, ignoreCreateEvents?: undefined | false | true, ignoreChangeEvents?: undefined | false | true, ignoreDeleteEvents?: undefined | false | true): Promise<{
  ignoreCreateEvents: false | true;
  ignoreChangeEvents: false | true;
  ignoreDeleteEvents: false | true;
}> {
				const caller = (vscode_workspace_createFileSystemWatcher as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_workspace_createFileSystemWatcher>;
				if (!caller) {
					throw new Error("vscode.workspace.createFileSystemWatcher cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_workspace_createFileSystemWatcher as RpcMethodRefFromCallable<typeof vscode_workspace_createFileSystemWatcher>, ...([globPattern, ignoreCreateEvents, ignoreChangeEvents, ignoreDeleteEvents] as Parameters<typeof vscode_workspace_createFileSystemWatcher>));
			}),
			"findFiles": defineRpcMethodRef(async function vscode_workspace_findFiles(include: string | {
  baseUri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  base: string;
  pattern: string;
}, exclude?: undefined | null | string | {
  baseUri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  base: string;
  pattern: string;
}, maxResults?: number, token?: {
  isCancellationRequested: false | true;
}): Promise<Array<{
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
}>> {
				const caller = (vscode_workspace_findFiles as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_workspace_findFiles>;
				if (!caller) {
					throw new Error("vscode.workspace.findFiles cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_workspace_findFiles as RpcMethodRefFromCallable<typeof vscode_workspace_findFiles>, ...([include, exclude, maxResults, token] as Parameters<typeof vscode_workspace_findFiles>));
			}),
			"getConfiguration": defineRpcMethodRef(async function vscode_workspace_getConfiguration(section?: string, scope?: undefined | null | {
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  name: string;
  index: number;
} | {
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
} | {
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  fileName: string;
  isUntitled: false | true;
  languageId: string;
  encoding: string;
  version: number;
  isDirty: false | true;
  isClosed: false | true;
  eol: 1 | 2;
  lineCount: number;
} | {
  uri?: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  languageId: string;
}): Promise<Record<string, unknown>> {
				const caller = (vscode_workspace_getConfiguration as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_workspace_getConfiguration>;
				if (!caller) {
					throw new Error("vscode.workspace.getConfiguration cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_workspace_getConfiguration as RpcMethodRefFromCallable<typeof vscode_workspace_getConfiguration>, ...([section, scope] as Parameters<typeof vscode_workspace_getConfiguration>));
			}),
			"getWorkspaceFolder": defineRpcMethodRef(async function vscode_workspace_getWorkspaceFolder(uri: {
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
}): Promise<{
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  name: string;
  index: number;
} | undefined> {
				const caller = (vscode_workspace_getWorkspaceFolder as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_workspace_getWorkspaceFolder>;
				if (!caller) {
					throw new Error("vscode.workspace.getWorkspaceFolder cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_workspace_getWorkspaceFolder as RpcMethodRefFromCallable<typeof vscode_workspace_getWorkspaceFolder>, ...([uri] as Parameters<typeof vscode_workspace_getWorkspaceFolder>));
			}),
			"save": defineRpcMethodRef(async function vscode_workspace_save(uri: {
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
}): Promise<{
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
} | undefined> {
				const caller = (vscode_workspace_save as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_workspace_save>;
				if (!caller) {
					throw new Error("vscode.workspace.save cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_workspace_save as RpcMethodRefFromCallable<typeof vscode_workspace_save>, ...([uri] as Parameters<typeof vscode_workspace_save>));
			}),
			"saveAll": defineRpcMethodRef(async function vscode_workspace_saveAll(includeUntitled?: undefined | false | true): Promise<false | true> {
				const caller = (vscode_workspace_saveAll as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_workspace_saveAll>;
				if (!caller) {
					throw new Error("vscode.workspace.saveAll cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_workspace_saveAll as RpcMethodRefFromCallable<typeof vscode_workspace_saveAll>, ...([includeUntitled] as Parameters<typeof vscode_workspace_saveAll>));
			}),
			"saveAs": defineRpcMethodRef(async function vscode_workspace_saveAs(uri: {
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
}): Promise<{
  scheme: string;
  authority: string;
  path: string;
  query: string;
  fragment: string;
  fsPath: string;
} | undefined> {
				const caller = (vscode_workspace_saveAs as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_workspace_saveAs>;
				if (!caller) {
					throw new Error("vscode.workspace.saveAs cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_workspace_saveAs as RpcMethodRefFromCallable<typeof vscode_workspace_saveAs>, ...([uri] as Parameters<typeof vscode_workspace_saveAs>));
			}),
			"updateWorkspaceFolders": defineRpcMethodRef(async function vscode_workspace_updateWorkspaceFolders(start: number, deleteCount: undefined | null | number, workspaceFoldersToAdd?: Array<{
  uri: {
    scheme: string;
    authority: string;
    path: string;
    query: string;
    fragment: string;
    fsPath: string;
  };
  name?: string;
}>): Promise<false | true> {
				const caller = (vscode_workspace_updateWorkspaceFolders as any)[NRPC_METHOD_CALLER] as undefined | RpcMethodCallerFromCallable<typeof vscode_workspace_updateWorkspaceFolders>;
				if (!caller) {
					throw new Error("vscode.workspace.updateWorkspaceFolders cannot be invoked directly. Resolve it through your RPC caller.");
				}
				return caller(vscode_workspace_updateWorkspaceFolders as RpcMethodRefFromCallable<typeof vscode_workspace_updateWorkspaceFolders>, ...([start, deleteCount, workspaceFoldersToAdd] as Parameters<typeof vscode_workspace_updateWorkspaceFolders>));
			}),
		},
	},
};

const vscodeCodecShapeEntries: ReadonlyArray<readonly [string, { args: GeneratedCodecShape; result: GeneratedCodecShape }]> = [
	["vscode.authentication.getAccounts", { args: {"kind":"tuple","elements":[{"kind":"primitive","primitive":"string"}]}, result: {"kind":"array","element":{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}},{"name":"label","shape":{"kind":"primitive","primitive":"string"}}]}} }] as const,
	["vscode.commands.executeCommand", { args: {"kind":"tuple","elements":[{"kind":"primitive","primitive":"string"},{"kind":"optional","inner":{"kind":"array","element":{"kind":"unknown"}}}]}, result: {"kind":"unknown"} }] as const,
	["vscode.commands.getCommands", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}, result: {"kind":"array","element":{"kind":"primitive","primitive":"string"}} }] as const,
	["vscode.debug.addBreakpoints", { args: {"kind":"tuple","elements":[{"kind":"array","element":{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}},{"name":"enabled","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"condition","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"hitCondition","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"logMessage","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}]}, result: {"kind":"undefined"} }] as const,
	["vscode.debug.removeBreakpoints", { args: {"kind":"tuple","elements":[{"kind":"array","element":{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}},{"name":"enabled","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"condition","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"hitCondition","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"logMessage","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}]}, result: {"kind":"undefined"} }] as const,
	["vscode.debug.startDebugging", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"index","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]}},{"kind":"union","variants":[{"kind":"primitive","primitive":"string"},{"kind":"record","value":{"kind":"unknown"}}]},{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}},{"name":"type","shape":{"kind":"primitive","primitive":"string"}},{"name":"parentSession","shape":{"kind":"optional","inner":{"kind":"unknown"}}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"workspaceFolder","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"index","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]}}},{"name":"configuration","shape":{"kind":"record","value":{"kind":"unknown"}}}]},{"kind":"object","properties":[{"name":"parentSession","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}},{"name":"type","shape":{"kind":"primitive","primitive":"string"}},{"name":"parentSession","shape":{"kind":"unknown"}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"workspaceFolder","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"index","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]}}},{"name":"configuration","shape":{"kind":"record","value":{"kind":"unknown"}}}]}}},{"name":"lifecycleManagedByParent","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"consoleMode","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":0},{"kind":"literal","value":1}]}},{"name":"noDebug","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"compact","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"suppressSaveBeforeStart","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"suppressDebugToolbar","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"suppressDebugStatusbar","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"suppressDebugView","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"testRun","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"name","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"token","shape":{"kind":"object","properties":[{"name":"isCancellationRequested","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}},{"name":"isPersisted","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}}}]}]}}]}, result: {"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]} }] as const,
	["vscode.debug.stopDebugging", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}},{"name":"type","shape":{"kind":"primitive","primitive":"string"}},{"name":"parentSession","shape":{"kind":"unknown"}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"workspaceFolder","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"index","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]}}},{"name":"configuration","shape":{"kind":"record","value":{"kind":"unknown"}}}]}}]}, result: {"kind":"undefined"} }] as const,
	["vscode.env.asExternalUri", { args: {"kind":"tuple","elements":[{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}, result: {"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]} }] as const,
	["vscode.env.openExternal", { args: {"kind":"tuple","elements":[{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}, result: {"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]} }] as const,
	["vscode.extensions.getExtension", { args: {"kind":"tuple","elements":[{"kind":"primitive","primitive":"string"}]}, result: {"kind":"optional","inner":{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}},{"name":"extensionUri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"extensionPath","shape":{"kind":"primitive","primitive":"string"}},{"name":"isActive","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"packageJSON","shape":{"kind":"unknown"}},{"name":"extensionKind","shape":{"kind":"union","variants":[{"kind":"literal","value":1},{"kind":"literal","value":2}]}},{"name":"exports","shape":{"kind":"unknown"}}]}} }] as const,
	["vscode.languages.createDiagnosticCollection", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}]}, result: {"kind":"object","properties":[{"name":"name","shape":{"kind":"primitive","primitive":"string"}}]} }] as const,
	["vscode.languages.getLanguages", { args: {"kind":"tuple","elements":[]}, result: {"kind":"array","element":{"kind":"primitive","primitive":"string"}} }] as const,
	["vscode.languages.match", { args: {"kind":"tuple","elements":[{"kind":"union","variants":[{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"language","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"notebookType","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"scheme","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"pattern","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"baseUri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"base","shape":{"kind":"primitive","primitive":"string"}},{"name":"pattern","shape":{"kind":"primitive","primitive":"string"}}]}]}}]},{"kind":"array","element":{"kind":"union","variants":[{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"language","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"notebookType","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"scheme","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"pattern","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"baseUri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"base","shape":{"kind":"primitive","primitive":"string"}},{"name":"pattern","shape":{"kind":"primitive","primitive":"string"}}]}]}}]}]}}]},{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"fileName","shape":{"kind":"primitive","primitive":"string"}},{"name":"isUntitled","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"languageId","shape":{"kind":"primitive","primitive":"string"}},{"name":"encoding","shape":{"kind":"primitive","primitive":"string"}},{"name":"version","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}},{"name":"isDirty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"isClosed","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"eol","shape":{"kind":"union","variants":[{"kind":"literal","value":1},{"kind":"literal","value":2}]}},{"name":"lineCount","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]}]}, result: {"kind":"primitive","primitive":"number","numericKind":"f64"} }] as const,
	["vscode.languages.setTextDocumentLanguage", { args: {"kind":"tuple","elements":[{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"fileName","shape":{"kind":"primitive","primitive":"string"}},{"name":"isUntitled","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"languageId","shape":{"kind":"primitive","primitive":"string"}},{"name":"encoding","shape":{"kind":"primitive","primitive":"string"}},{"name":"version","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}},{"name":"isDirty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"isClosed","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"eol","shape":{"kind":"union","variants":[{"kind":"literal","value":1},{"kind":"literal","value":2}]}},{"name":"lineCount","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]},{"kind":"primitive","primitive":"string"}]}, result: {"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"fileName","shape":{"kind":"primitive","primitive":"string"}},{"name":"isUntitled","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"languageId","shape":{"kind":"primitive","primitive":"string"}},{"name":"encoding","shape":{"kind":"primitive","primitive":"string"}},{"name":"version","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}},{"name":"isDirty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"isClosed","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"eol","shape":{"kind":"union","variants":[{"kind":"literal","value":1},{"kind":"literal","value":2}]}},{"name":"lineCount","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]} }] as const,
	["vscode.lm.selectChatModels", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"object","properties":[{"name":"vendor","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"family","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"version","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"id","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}]}, result: {"kind":"array","element":{"kind":"object","properties":[{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"id","shape":{"kind":"primitive","primitive":"string"}},{"name":"vendor","shape":{"kind":"primitive","primitive":"string"}},{"name":"family","shape":{"kind":"primitive","primitive":"string"}},{"name":"version","shape":{"kind":"primitive","primitive":"string"}},{"name":"maxInputTokens","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}}]}} }] as const,
	["vscode.window.createTextEditorDecorationType", { args: {"kind":"tuple","elements":[{"kind":"object","properties":[{"name":"isWholeLine","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"rangeBehavior","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":0},{"kind":"literal","value":1},{"kind":"literal","value":2},{"kind":"literal","value":3}]}},{"name":"overviewRulerLane","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":1},{"kind":"literal","value":2},{"kind":"literal","value":4},{"kind":"literal","value":7}]}},{"name":"light","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"backgroundColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"outline","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"outlineColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"outlineStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"outlineWidth","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"border","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"borderRadius","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderSpacing","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderWidth","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontWeight","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"textDecoration","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"cursor","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"color","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"opacity","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"letterSpacing","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"gutterIconPath","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"gutterIconSize","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"overviewRulerColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"before","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"contentText","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"contentIconPath","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"border","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"fontStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontWeight","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"textDecoration","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"color","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"backgroundColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"margin","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"width","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"height","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}},{"name":"after","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"contentText","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"contentIconPath","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"border","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"fontStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontWeight","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"textDecoration","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"color","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"backgroundColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"margin","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"width","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"height","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}}]}}},{"name":"dark","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"backgroundColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"outline","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"outlineColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"outlineStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"outlineWidth","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"border","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"borderRadius","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderSpacing","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderWidth","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontWeight","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"textDecoration","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"cursor","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"color","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"opacity","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"letterSpacing","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"gutterIconPath","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"gutterIconSize","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"overviewRulerColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"before","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"contentText","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"contentIconPath","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"border","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"fontStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontWeight","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"textDecoration","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"color","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"backgroundColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"margin","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"width","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"height","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}},{"name":"after","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"contentText","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"contentIconPath","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"border","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"fontStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontWeight","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"textDecoration","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"color","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"backgroundColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"margin","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"width","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"height","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}}]}}},{"name":"backgroundColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"outline","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"outlineColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"outlineStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"outlineWidth","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"border","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"borderRadius","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderSpacing","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderWidth","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontWeight","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"textDecoration","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"cursor","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"color","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"opacity","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"letterSpacing","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"gutterIconPath","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"gutterIconSize","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"overviewRulerColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"before","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"contentText","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"contentIconPath","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"border","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"fontStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontWeight","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"textDecoration","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"color","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"backgroundColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"margin","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"width","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"height","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}},{"name":"after","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"contentText","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"contentIconPath","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"border","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"borderColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"fontStyle","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"fontWeight","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"textDecoration","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"color","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"backgroundColor","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"id","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"name":"margin","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"width","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"height","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}}]}]}, result: {"kind":"object","properties":[{"name":"key","shape":{"kind":"primitive","primitive":"string"}}]} }] as const,
	["vscode.window.showNotebookDocument", { args: {"kind":"tuple","elements":[{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"notebookType","shape":{"kind":"primitive","primitive":"string"}},{"name":"version","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}},{"name":"isDirty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"isUntitled","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"isClosed","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"metadata","shape":{"kind":"record","value":{"kind":"unknown"}}},{"name":"cellCount","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]},{"kind":"optional","inner":{"kind":"object","properties":[{"name":"viewColumn","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":-1},{"kind":"literal","value":-2},{"kind":"literal","value":1},{"kind":"literal","value":2},{"kind":"literal","value":3},{"kind":"literal","value":4},{"kind":"literal","value":5},{"kind":"literal","value":6},{"kind":"literal","value":7},{"kind":"literal","value":8},{"kind":"literal","value":9}]}},{"name":"preserveFocus","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"preview","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"selections","shape":{"kind":"optional","inner":{"kind":"array","element":{"kind":"object","properties":[{"name":"start","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"name":"end","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"name":"isEmpty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}}}}]}}]}, result: {"kind":"object","properties":[{"name":"notebook","shape":{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"notebookType","shape":{"kind":"primitive","primitive":"string"}},{"name":"version","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}},{"name":"isDirty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"isUntitled","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"isClosed","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"metadata","shape":{"kind":"record","value":{"kind":"unknown"}}},{"name":"cellCount","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]}},{"name":"selection","shape":{"kind":"object","properties":[{"name":"start","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"name":"end","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"name":"isEmpty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}},{"name":"selections","shape":{"kind":"array","element":{"kind":"object","properties":[{"name":"start","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"name":"end","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"name":"isEmpty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}}},{"name":"visibleRanges","shape":{"kind":"array","element":{"kind":"object","properties":[{"name":"start","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"name":"end","shape":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"name":"isEmpty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}}},{"name":"viewColumn","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":-1},{"kind":"literal","value":-2},{"kind":"literal","value":1},{"kind":"literal","value":2},{"kind":"literal","value":3},{"kind":"literal","value":4},{"kind":"literal","value":5},{"kind":"literal","value":6},{"kind":"literal","value":7},{"kind":"literal","value":8},{"kind":"literal","value":9}]}}]} }] as const,
	["vscode.window.showOpenDialog", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"object","properties":[{"name":"defaultUri","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}}},{"name":"openLabel","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"canSelectFiles","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"canSelectFolders","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"canSelectMany","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"filters","shape":{"kind":"optional","inner":{"kind":"record","value":{"kind":"array","element":{"kind":"primitive","primitive":"string"}}}}},{"name":"title","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}]}, result: {"kind":"optional","inner":{"kind":"array","element":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}}} }] as const,
	["vscode.window.showSaveDialog", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"object","properties":[{"name":"defaultUri","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}}},{"name":"saveLabel","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"filters","shape":{"kind":"optional","inner":{"kind":"record","value":{"kind":"array","element":{"kind":"primitive","primitive":"string"}}}}},{"name":"title","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}]}, result: {"kind":"optional","inner":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}} }] as const,
	["vscode.window.showWorkspaceFolderPick", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"object","properties":[{"name":"placeHolder","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}},{"name":"ignoreFocusOut","shape":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}}]}, result: {"kind":"optional","inner":{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"index","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]}} }] as const,
	["vscode.workspace.asRelativePath", { args: {"kind":"tuple","elements":[{"kind":"union","variants":[{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]},{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}, result: {"kind":"primitive","primitive":"string"} }] as const,
	["vscode.workspace.createFileSystemWatcher", { args: {"kind":"tuple","elements":[{"kind":"union","variants":[{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"baseUri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"base","shape":{"kind":"primitive","primitive":"string"}},{"name":"pattern","shape":{"kind":"primitive","primitive":"string"}}]}]},{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}, result: {"kind":"object","properties":[{"name":"ignoreCreateEvents","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"ignoreChangeEvents","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"ignoreDeleteEvents","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]} }] as const,
	["vscode.workspace.findFiles", { args: {"kind":"tuple","elements":[{"kind":"union","variants":[{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"baseUri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"base","shape":{"kind":"primitive","primitive":"string"}},{"name":"pattern","shape":{"kind":"primitive","primitive":"string"}}]}]},{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"null"},{"kind":"primitive","primitive":"string"},{"kind":"object","properties":[{"name":"baseUri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"base","shape":{"kind":"primitive","primitive":"string"}},{"name":"pattern","shape":{"kind":"primitive","primitive":"string"}}]}]}},{"kind":"optional","inner":{"kind":"primitive","primitive":"number","numericKind":"f64"}},{"kind":"optional","inner":{"kind":"object","properties":[{"name":"isCancellationRequested","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}}]}, result: {"kind":"array","element":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}} }] as const,
	["vscode.workspace.getConfiguration", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}},{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"null"},{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"index","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]},{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]},{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"fileName","shape":{"kind":"primitive","primitive":"string"}},{"name":"isUntitled","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"languageId","shape":{"kind":"primitive","primitive":"string"}},{"name":"encoding","shape":{"kind":"primitive","primitive":"string"}},{"name":"version","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}},{"name":"isDirty","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"isClosed","shape":{"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]}},{"name":"eol","shape":{"kind":"union","variants":[{"kind":"literal","value":1},{"kind":"literal","value":2}]}},{"name":"lineCount","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]},{"kind":"object","properties":[{"name":"uri","shape":{"kind":"optional","inner":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}}},{"name":"languageId","shape":{"kind":"primitive","primitive":"string"}}]}]}}]}, result: {"kind":"record","value":{"kind":"unknown"}} }] as const,
	["vscode.workspace.getWorkspaceFolder", { args: {"kind":"tuple","elements":[{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}, result: {"kind":"optional","inner":{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"name","shape":{"kind":"primitive","primitive":"string"}},{"name":"index","shape":{"kind":"primitive","primitive":"number","numericKind":"u32"}}]}} }] as const,
	["vscode.workspace.save", { args: {"kind":"tuple","elements":[{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}, result: {"kind":"optional","inner":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}} }] as const,
	["vscode.workspace.saveAll", { args: {"kind":"tuple","elements":[{"kind":"optional","inner":{"kind":"union","variants":[{"kind":"undefined"},{"kind":"literal","value":false},{"kind":"literal","value":true}]}}]}, result: {"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]} }] as const,
	["vscode.workspace.saveAs", { args: {"kind":"tuple","elements":[{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}]}, result: {"kind":"optional","inner":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}} }] as const,
	["vscode.workspace.updateWorkspaceFolders", { args: {"kind":"tuple","elements":[{"kind":"primitive","primitive":"number","numericKind":"f64"},{"kind":"union","variants":[{"kind":"undefined"},{"kind":"null"},{"kind":"primitive","primitive":"number","numericKind":"u32"}]},{"kind":"optional","inner":{"kind":"array","element":{"kind":"object","properties":[{"name":"uri","shape":{"kind":"object","properties":[{"name":"scheme","shape":{"kind":"primitive","primitive":"string"}},{"name":"authority","shape":{"kind":"primitive","primitive":"string"}},{"name":"path","shape":{"kind":"primitive","primitive":"string"}},{"name":"query","shape":{"kind":"primitive","primitive":"string"}},{"name":"fragment","shape":{"kind":"primitive","primitive":"string"}},{"name":"fsPath","shape":{"kind":"primitive","primitive":"string"}}]}},{"name":"name","shape":{"kind":"optional","inner":{"kind":"primitive","primitive":"string"}}}]}}}]}, result: {"kind":"union","variants":[{"kind":"literal","value":false},{"kind":"literal","value":true}]} }] as const,
] as const;

export const vscodeCodecEntries = vscodeCodecShapeEntries.map(([methodName, shape]) => [methodName, createGeneratedRpcMethodCodec(shape.args, shape.result)] as const);

export const vscodeCodecRegistry = createRpcCodecRegistry(vscodeCodecEntries as ReadonlyArray<readonly [string, RpcMethodCodec<any[], any>]>);

(vscodeRpcDefinition["vscode"]["authentication"]["getAccounts"] as any).__nrpcMethodName = "vscode.authentication.getAccounts";

(vscodeRpcDefinition["vscode"]["authentication"]["getAccounts"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["authentication"]["getAccounts"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.authentication.getAccounts") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["authentication"]["getAccounts"]>;

(vscodeRpcDefinition["vscode"]["commands"]["executeCommand"] as any).__nrpcMethodName = "vscode.commands.executeCommand";

(vscodeRpcDefinition["vscode"]["commands"]["executeCommand"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["commands"]["executeCommand"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.commands.executeCommand") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["commands"]["executeCommand"]>;

(vscodeRpcDefinition["vscode"]["commands"]["getCommands"] as any).__nrpcMethodName = "vscode.commands.getCommands";

(vscodeRpcDefinition["vscode"]["commands"]["getCommands"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["commands"]["getCommands"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.commands.getCommands") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["commands"]["getCommands"]>;

(vscodeRpcDefinition["vscode"]["debug"]["addBreakpoints"] as any).__nrpcMethodName = "vscode.debug.addBreakpoints";

(vscodeRpcDefinition["vscode"]["debug"]["addBreakpoints"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["debug"]["addBreakpoints"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.debug.addBreakpoints") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["debug"]["addBreakpoints"]>;

(vscodeRpcDefinition["vscode"]["debug"]["removeBreakpoints"] as any).__nrpcMethodName = "vscode.debug.removeBreakpoints";

(vscodeRpcDefinition["vscode"]["debug"]["removeBreakpoints"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["debug"]["removeBreakpoints"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.debug.removeBreakpoints") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["debug"]["removeBreakpoints"]>;

(vscodeRpcDefinition["vscode"]["debug"]["startDebugging"] as any).__nrpcMethodName = "vscode.debug.startDebugging";

(vscodeRpcDefinition["vscode"]["debug"]["startDebugging"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["debug"]["startDebugging"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.debug.startDebugging") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["debug"]["startDebugging"]>;

(vscodeRpcDefinition["vscode"]["debug"]["stopDebugging"] as any).__nrpcMethodName = "vscode.debug.stopDebugging";

(vscodeRpcDefinition["vscode"]["debug"]["stopDebugging"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["debug"]["stopDebugging"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.debug.stopDebugging") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["debug"]["stopDebugging"]>;

(vscodeRpcDefinition["vscode"]["env"]["asExternalUri"] as any).__nrpcMethodName = "vscode.env.asExternalUri";

(vscodeRpcDefinition["vscode"]["env"]["asExternalUri"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["env"]["asExternalUri"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.env.asExternalUri") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["env"]["asExternalUri"]>;

(vscodeRpcDefinition["vscode"]["env"]["openExternal"] as any).__nrpcMethodName = "vscode.env.openExternal";

(vscodeRpcDefinition["vscode"]["env"]["openExternal"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["env"]["openExternal"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.env.openExternal") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["env"]["openExternal"]>;

(vscodeRpcDefinition["vscode"]["extensions"]["getExtension"] as any).__nrpcMethodName = "vscode.extensions.getExtension";

(vscodeRpcDefinition["vscode"]["extensions"]["getExtension"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["extensions"]["getExtension"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.extensions.getExtension") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["extensions"]["getExtension"]>;

(vscodeRpcDefinition["vscode"]["languages"]["createDiagnosticCollection"] as any).__nrpcMethodName = "vscode.languages.createDiagnosticCollection";

(vscodeRpcDefinition["vscode"]["languages"]["createDiagnosticCollection"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["languages"]["createDiagnosticCollection"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.languages.createDiagnosticCollection") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["languages"]["createDiagnosticCollection"]>;

(vscodeRpcDefinition["vscode"]["languages"]["getLanguages"] as any).__nrpcMethodName = "vscode.languages.getLanguages";

(vscodeRpcDefinition["vscode"]["languages"]["getLanguages"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["languages"]["getLanguages"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.languages.getLanguages") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["languages"]["getLanguages"]>;

(vscodeRpcDefinition["vscode"]["languages"]["match"] as any).__nrpcMethodName = "vscode.languages.match";

(vscodeRpcDefinition["vscode"]["languages"]["match"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["languages"]["match"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.languages.match") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["languages"]["match"]>;

(vscodeRpcDefinition["vscode"]["languages"]["setTextDocumentLanguage"] as any).__nrpcMethodName = "vscode.languages.setTextDocumentLanguage";

(vscodeRpcDefinition["vscode"]["languages"]["setTextDocumentLanguage"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["languages"]["setTextDocumentLanguage"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.languages.setTextDocumentLanguage") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["languages"]["setTextDocumentLanguage"]>;

(vscodeRpcDefinition["vscode"]["lm"]["selectChatModels"] as any).__nrpcMethodName = "vscode.lm.selectChatModels";

(vscodeRpcDefinition["vscode"]["lm"]["selectChatModels"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["lm"]["selectChatModels"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.lm.selectChatModels") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["lm"]["selectChatModels"]>;

(vscodeRpcDefinition["vscode"]["window"]["createTextEditorDecorationType"] as any).__nrpcMethodName = "vscode.window.createTextEditorDecorationType";

(vscodeRpcDefinition["vscode"]["window"]["createTextEditorDecorationType"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["window"]["createTextEditorDecorationType"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.window.createTextEditorDecorationType") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["window"]["createTextEditorDecorationType"]>;

(vscodeRpcDefinition["vscode"]["window"]["showNotebookDocument"] as any).__nrpcMethodName = "vscode.window.showNotebookDocument";

(vscodeRpcDefinition["vscode"]["window"]["showNotebookDocument"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["window"]["showNotebookDocument"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.window.showNotebookDocument") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["window"]["showNotebookDocument"]>;

(vscodeRpcDefinition["vscode"]["window"]["showOpenDialog"] as any).__nrpcMethodName = "vscode.window.showOpenDialog";

(vscodeRpcDefinition["vscode"]["window"]["showOpenDialog"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["window"]["showOpenDialog"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.window.showOpenDialog") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["window"]["showOpenDialog"]>;

(vscodeRpcDefinition["vscode"]["window"]["showSaveDialog"] as any).__nrpcMethodName = "vscode.window.showSaveDialog";

(vscodeRpcDefinition["vscode"]["window"]["showSaveDialog"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["window"]["showSaveDialog"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.window.showSaveDialog") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["window"]["showSaveDialog"]>;

(vscodeRpcDefinition["vscode"]["window"]["showWorkspaceFolderPick"] as any).__nrpcMethodName = "vscode.window.showWorkspaceFolderPick";

(vscodeRpcDefinition["vscode"]["window"]["showWorkspaceFolderPick"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["window"]["showWorkspaceFolderPick"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.window.showWorkspaceFolderPick") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["window"]["showWorkspaceFolderPick"]>;

(vscodeRpcDefinition["vscode"]["workspace"]["asRelativePath"] as any).__nrpcMethodName = "vscode.workspace.asRelativePath";

(vscodeRpcDefinition["vscode"]["workspace"]["asRelativePath"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["workspace"]["asRelativePath"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.workspace.asRelativePath") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["workspace"]["asRelativePath"]>;

(vscodeRpcDefinition["vscode"]["workspace"]["createFileSystemWatcher"] as any).__nrpcMethodName = "vscode.workspace.createFileSystemWatcher";

(vscodeRpcDefinition["vscode"]["workspace"]["createFileSystemWatcher"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["workspace"]["createFileSystemWatcher"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.workspace.createFileSystemWatcher") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["workspace"]["createFileSystemWatcher"]>;

(vscodeRpcDefinition["vscode"]["workspace"]["findFiles"] as any).__nrpcMethodName = "vscode.workspace.findFiles";

(vscodeRpcDefinition["vscode"]["workspace"]["findFiles"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["workspace"]["findFiles"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.workspace.findFiles") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["workspace"]["findFiles"]>;

(vscodeRpcDefinition["vscode"]["workspace"]["getConfiguration"] as any).__nrpcMethodName = "vscode.workspace.getConfiguration";

(vscodeRpcDefinition["vscode"]["workspace"]["getConfiguration"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["workspace"]["getConfiguration"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.workspace.getConfiguration") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["workspace"]["getConfiguration"]>;

(vscodeRpcDefinition["vscode"]["workspace"]["getWorkspaceFolder"] as any).__nrpcMethodName = "vscode.workspace.getWorkspaceFolder";

(vscodeRpcDefinition["vscode"]["workspace"]["getWorkspaceFolder"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["workspace"]["getWorkspaceFolder"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.workspace.getWorkspaceFolder") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["workspace"]["getWorkspaceFolder"]>;

(vscodeRpcDefinition["vscode"]["workspace"]["save"] as any).__nrpcMethodName = "vscode.workspace.save";

(vscodeRpcDefinition["vscode"]["workspace"]["save"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["workspace"]["save"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.workspace.save") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["workspace"]["save"]>;

(vscodeRpcDefinition["vscode"]["workspace"]["saveAll"] as any).__nrpcMethodName = "vscode.workspace.saveAll";

(vscodeRpcDefinition["vscode"]["workspace"]["saveAll"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["workspace"]["saveAll"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.workspace.saveAll") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["workspace"]["saveAll"]>;

(vscodeRpcDefinition["vscode"]["workspace"]["saveAs"] as any).__nrpcMethodName = "vscode.workspace.saveAs";

(vscodeRpcDefinition["vscode"]["workspace"]["saveAs"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["workspace"]["saveAs"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.workspace.saveAs") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["workspace"]["saveAs"]>;

(vscodeRpcDefinition["vscode"]["workspace"]["updateWorkspaceFolders"] as any).__nrpcMethodName = "vscode.workspace.updateWorkspaceFolders";

(vscodeRpcDefinition["vscode"]["workspace"]["updateWorkspaceFolders"] as any)[NRPC_METHOD_REF] = true;

(vscodeRpcDefinition["vscode"]["workspace"]["updateWorkspaceFolders"] as any)[NRPC_METHOD_CODEC] = vscodeCodecRegistry("vscode.workspace.updateWorkspaceFolders") as RpcMethodCodecFromRef<typeof vscodeRpcDefinition["vscode"]["workspace"]["updateWorkspaceFolders"]>;

export const vscodeHttpRouteManifest: HttpRouteManifest = {
  "id": "vscode",
  "rootPath": [
    "vscode"
  ],
  "basePath": "",
  "protocolMode": "both",
  "routes": [
    {
      "methodName": "vscode.authentication.getAccounts",
      "pathParts": [
        "vscode",
        "authentication",
        "getAccounts"
      ],
      "httpPath": "/vscode/authentication/getAccounts",
      "codecLookupKey": "vscode.authentication.getAccounts",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.commands.executeCommand",
      "pathParts": [
        "vscode",
        "commands",
        "executeCommand"
      ],
      "httpPath": "/vscode/commands/executeCommand",
      "codecLookupKey": "vscode.commands.executeCommand",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.commands.getCommands",
      "pathParts": [
        "vscode",
        "commands",
        "getCommands"
      ],
      "httpPath": "/vscode/commands/getCommands",
      "codecLookupKey": "vscode.commands.getCommands",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.debug.addBreakpoints",
      "pathParts": [
        "vscode",
        "debug",
        "addBreakpoints"
      ],
      "httpPath": "/vscode/debug/addBreakpoints",
      "codecLookupKey": "vscode.debug.addBreakpoints",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.debug.removeBreakpoints",
      "pathParts": [
        "vscode",
        "debug",
        "removeBreakpoints"
      ],
      "httpPath": "/vscode/debug/removeBreakpoints",
      "codecLookupKey": "vscode.debug.removeBreakpoints",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.debug.startDebugging",
      "pathParts": [
        "vscode",
        "debug",
        "startDebugging"
      ],
      "httpPath": "/vscode/debug/startDebugging",
      "codecLookupKey": "vscode.debug.startDebugging",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.debug.stopDebugging",
      "pathParts": [
        "vscode",
        "debug",
        "stopDebugging"
      ],
      "httpPath": "/vscode/debug/stopDebugging",
      "codecLookupKey": "vscode.debug.stopDebugging",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.env.asExternalUri",
      "pathParts": [
        "vscode",
        "env",
        "asExternalUri"
      ],
      "httpPath": "/vscode/env/asExternalUri",
      "codecLookupKey": "vscode.env.asExternalUri",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.env.openExternal",
      "pathParts": [
        "vscode",
        "env",
        "openExternal"
      ],
      "httpPath": "/vscode/env/openExternal",
      "codecLookupKey": "vscode.env.openExternal",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.extensions.getExtension",
      "pathParts": [
        "vscode",
        "extensions",
        "getExtension"
      ],
      "httpPath": "/vscode/extensions/getExtension",
      "codecLookupKey": "vscode.extensions.getExtension",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.languages.createDiagnosticCollection",
      "pathParts": [
        "vscode",
        "languages",
        "createDiagnosticCollection"
      ],
      "httpPath": "/vscode/languages/createDiagnosticCollection",
      "codecLookupKey": "vscode.languages.createDiagnosticCollection",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.languages.getLanguages",
      "pathParts": [
        "vscode",
        "languages",
        "getLanguages"
      ],
      "httpPath": "/vscode/languages/getLanguages",
      "codecLookupKey": "vscode.languages.getLanguages",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.languages.match",
      "pathParts": [
        "vscode",
        "languages",
        "match"
      ],
      "httpPath": "/vscode/languages/match",
      "codecLookupKey": "vscode.languages.match",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.languages.setTextDocumentLanguage",
      "pathParts": [
        "vscode",
        "languages",
        "setTextDocumentLanguage"
      ],
      "httpPath": "/vscode/languages/setTextDocumentLanguage",
      "codecLookupKey": "vscode.languages.setTextDocumentLanguage",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.lm.selectChatModels",
      "pathParts": [
        "vscode",
        "lm",
        "selectChatModels"
      ],
      "httpPath": "/vscode/lm/selectChatModels",
      "codecLookupKey": "vscode.lm.selectChatModels",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.window.createTextEditorDecorationType",
      "pathParts": [
        "vscode",
        "window",
        "createTextEditorDecorationType"
      ],
      "httpPath": "/vscode/window/createTextEditorDecorationType",
      "codecLookupKey": "vscode.window.createTextEditorDecorationType",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.window.showNotebookDocument",
      "pathParts": [
        "vscode",
        "window",
        "showNotebookDocument"
      ],
      "httpPath": "/vscode/window/showNotebookDocument",
      "codecLookupKey": "vscode.window.showNotebookDocument",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.window.showOpenDialog",
      "pathParts": [
        "vscode",
        "window",
        "showOpenDialog"
      ],
      "httpPath": "/vscode/window/showOpenDialog",
      "codecLookupKey": "vscode.window.showOpenDialog",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.window.showSaveDialog",
      "pathParts": [
        "vscode",
        "window",
        "showSaveDialog"
      ],
      "httpPath": "/vscode/window/showSaveDialog",
      "codecLookupKey": "vscode.window.showSaveDialog",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.window.showWorkspaceFolderPick",
      "pathParts": [
        "vscode",
        "window",
        "showWorkspaceFolderPick"
      ],
      "httpPath": "/vscode/window/showWorkspaceFolderPick",
      "codecLookupKey": "vscode.window.showWorkspaceFolderPick",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.workspace.asRelativePath",
      "pathParts": [
        "vscode",
        "workspace",
        "asRelativePath"
      ],
      "httpPath": "/vscode/workspace/asRelativePath",
      "codecLookupKey": "vscode.workspace.asRelativePath",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.workspace.createFileSystemWatcher",
      "pathParts": [
        "vscode",
        "workspace",
        "createFileSystemWatcher"
      ],
      "httpPath": "/vscode/workspace/createFileSystemWatcher",
      "codecLookupKey": "vscode.workspace.createFileSystemWatcher",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.workspace.findFiles",
      "pathParts": [
        "vscode",
        "workspace",
        "findFiles"
      ],
      "httpPath": "/vscode/workspace/findFiles",
      "codecLookupKey": "vscode.workspace.findFiles",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.workspace.getConfiguration",
      "pathParts": [
        "vscode",
        "workspace",
        "getConfiguration"
      ],
      "httpPath": "/vscode/workspace/getConfiguration",
      "codecLookupKey": "vscode.workspace.getConfiguration",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.workspace.getWorkspaceFolder",
      "pathParts": [
        "vscode",
        "workspace",
        "getWorkspaceFolder"
      ],
      "httpPath": "/vscode/workspace/getWorkspaceFolder",
      "codecLookupKey": "vscode.workspace.getWorkspaceFolder",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.workspace.save",
      "pathParts": [
        "vscode",
        "workspace",
        "save"
      ],
      "httpPath": "/vscode/workspace/save",
      "codecLookupKey": "vscode.workspace.save",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.workspace.saveAll",
      "pathParts": [
        "vscode",
        "workspace",
        "saveAll"
      ],
      "httpPath": "/vscode/workspace/saveAll",
      "codecLookupKey": "vscode.workspace.saveAll",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.workspace.saveAs",
      "pathParts": [
        "vscode",
        "workspace",
        "saveAs"
      ],
      "httpPath": "/vscode/workspace/saveAs",
      "codecLookupKey": "vscode.workspace.saveAs",
      "protocolMode": "both"
    },
    {
      "methodName": "vscode.workspace.updateWorkspaceFolders",
      "pathParts": [
        "vscode",
        "workspace",
        "updateWorkspaceFolders"
      ],
      "httpPath": "/vscode/workspace/updateWorkspaceFolders",
      "codecLookupKey": "vscode.workspace.updateWorkspaceFolders",
      "protocolMode": "both"
    }
  ]
};
