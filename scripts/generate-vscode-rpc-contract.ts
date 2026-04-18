import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(repoRoot, 'src', 'generated');
const hostContractSourcePath = path.join(outDir, 'vscode-host-contract.ts');
const contractPath = path.join(outDir, 'vscode-auto-contract.ts');
const openApiArtifactsPath = path.join(outDir, 'vscode-openapi.ts');
const reportPath = path.join(outDir, 'vscode-generation-report.json');

const generationPolicies = {
	date: 'iso-string',
	map: 'object',
	set: 'array',
} as const;

const endpointGenerationOptions = {
	rootType: 'GeneratedVscodeHostContract',
	rootPath: ['vscode'],
	globalName: 'vscode',
	policies: generationPolicies,
} as const;

const dtsPath = path.join(repoRoot, 'node_modules', '@types', 'vscode', 'index.d.ts');
const vscodeProgram = ts.createProgram({
	rootNames: [dtsPath],
	options: {
		target: ts.ScriptTarget.ES2022,
		module: ts.ModuleKind.ESNext,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		strict: true,
		skipLibCheck: true,
		types: [],
	},
});

const vscodeChecker = vscodeProgram.getTypeChecker();
const maybeVscodeSourceFile = vscodeProgram.getSourceFile(dtsPath);
if (!maybeVscodeSourceFile) {
	throw new Error(`Could not load ${dtsPath}`);
}
const vscodeSourceFile = maybeVscodeSourceFile;

const structuralContractModule = await import(pathToFileURL(path.join(repoRoot, '..', '..', 'nRPC', 'dist', 'structural-contract-generator.js')).href);
const endpointSurfaceModule = await import(pathToFileURL(path.join(repoRoot, '..', '..', 'nRPC', 'dist', 'endpoint-surface-generator.js')).href);
const {
	ensureMethodStructurallyRenderable,
	isDeclarationLikelyCodecSafe,
} = structuralContractModule as {
	ensureMethodStructurallyRenderable: (symbol: string, options: {
		checker: ts.TypeChecker;
		sourceFile: ts.SourceFile;
		policies?: { date?: string; map?: string; set?: string };
		methodDeclarationResolver: (symbol: string) => ts.FunctionDeclaration;
	}) => void;
	isDeclarationLikelyCodecSafe: (statement: ts.FunctionDeclaration, checker: ts.TypeChecker) => boolean;
};

const { generateEndpointSurface } = endpointSurfaceModule as {
	generateEndpointSurface: (options: Record<string, unknown>) => {
		contractText: string;
	};
};
const docsModule = await import(pathToFileURL(path.join(repoRoot, '..', '..', 'nRPC', 'dist', 'docs.js')).href);
const { generateDocsArtifacts, renderGeneratedDocsArtifactsModule } = docsModule as {
	generateDocsArtifacts: (options: Record<string, unknown>) => {
		json: unknown;
		html: string;
		methods: unknown[];
	};
	renderGeneratedDocsArtifactsModule: (artifacts: {
		json: unknown;
		html: string;
		methods: unknown[];
	}, options?: {
		jsonExportName?: string;
		htmlExportName?: string;
		methodsExportName?: string;
	}) => string;
};

await cleanPreviousGeneratedOutputs();
const discoveredSymbols = await extractVscodeFunctionSymbols();
const generationReport: {
	discoveredCount: number;
	accepted: string[];
	rejected: Array<{ symbol: string; reason: string }>;
} = {
	discoveredCount: discoveredSymbols.length,
	accepted: [],
	rejected: [],
};

const supportedSymbols = await filterCodecCompatibleSymbols(discoveredSymbols, generationReport);
await fs.mkdir(outDir, { recursive: true });
const hostContractSourceText = renderGeneratedHostContractModule(supportedSymbols);
const virtualSources = [{ filePath: hostContractSourcePath, content: hostContractSourceText }] as const;

const generated = generateEndpointSurface({
	...endpointGenerationOptions,
	entryFile: hostContractSourcePath,
	outputImportPath: path.join(outDir, 'vscode.surface.ts'),
	virtualSources,
});
const openApiArtifacts = generateDocsArtifacts({
	...endpointGenerationOptions,
	entryFile: hostContractSourcePath,
	basePath: '/',
	title: 'VS Code API Catalog: full proxy surface',
	version: '1.115.0',
	description: 'Static OpenAPI catalog generated from the typed VS Code proxy surface.',
	virtualSources,
	scalar: {
		pageTitle: 'VS Code API Catalog: full proxy surface',
	},
});
await fs.writeFile(contractPath, generated.contractText, 'utf8');
await fs.writeFile(openApiArtifactsPath, renderGeneratedDocsArtifactsModule(openApiArtifacts, {
	jsonExportName: 'vscodeDocsJson',
	htmlExportName: 'vscodeDocsHtml',
	methodsExportName: 'vscodeDocsMethods',
}), 'utf8');
await fs.writeFile(reportPath, JSON.stringify({
	...generationReport,
	acceptedCount: generationReport.accepted.length,
	rejectedCount: generationReport.rejected.length,
	entryFile: hostContractSourcePath,
	rootType: endpointGenerationOptions.rootType,
	generatedFiles: [
		path.relative(repoRoot, contractPath).replace(/\\/g, '/'),
		path.relative(repoRoot, openApiArtifactsPath).replace(/\\/g, '/'),
	],
}, null, 2), 'utf8');

async function extractVscodeFunctionSymbols(): Promise<string[]> {
	const moduleBlock = vscodeSourceFile.statements.find(
		(statement): statement is ts.ModuleDeclaration => ts.isModuleDeclaration(statement) && statement.name.text === 'vscode',
	);
	if (!moduleBlock?.body || !ts.isModuleBlock(moduleBlock.body)) {
		throw new Error("Could not find declare module 'vscode'.");
	}

	const output: string[] = [];
	visitStatements(moduleBlock.body.statements, []);
	return output.sort((left, right) => left.localeCompare(right));

	function visitStatements(statements: readonly ts.Statement[], namespacePath: string[]): void {
		for (const statement of statements) {
			if (ts.isModuleDeclaration(statement) && statement.body && ts.isModuleBlock(statement.body)) {
				visitStatements(statement.body.statements, [...namespacePath, statement.name.text]);
				continue;
			}
			if (ts.isFunctionDeclaration(statement) && statement.name && namespacePath.length > 0) {
				if (isDeclarationLikelyCodecSafe(statement, vscodeChecker)) {
					output.push(['vscode', ...namespacePath, statement.name.text].join('.'));
				}
			}
		}
	}
}

async function filterCodecCompatibleSymbols(
	symbols: string[],
	report: { accepted: string[]; rejected: Array<{ symbol: string; reason: string }> },
): Promise<string[]> {
	const accepted: string[] = [];
	for (const symbol of symbols) {
		if (isKnownUnsafeVscodeSymbol(symbol)) {
			report.rejected.push({ symbol, reason: 'known-unsafe-symbol' });
			continue;
		}

		try {
			ensureMethodStructurallyRenderable(symbol, {
				checker: vscodeChecker,
				sourceFile: vscodeSourceFile,
				policies: generationPolicies,
				methodDeclarationResolver: getMethodDeclaration,
			});
			accepted.push(symbol);
			report.accepted.push(symbol);
		} catch (error) {
			report.rejected.push({
				symbol,
				reason: normalizeGenerationError(error),
			});
		}
	}
	return accepted;
}

function isKnownUnsafeVscodeSymbol(symbol: string): boolean {
	return new Set([
		'vscode.authentication.registerAuthenticationProvider',
		'vscode.languages.createLanguageStatusItem',
		'vscode.languages.registerDocumentSymbolProvider',
		'vscode.languages.registerOnTypeFormattingEditProvider',
		'vscode.window.createInputBox',
		'vscode.window.createQuickPick',
		'vscode.window.createWebviewPanel',
		'vscode.window.registerCustomEditorProvider',
		'vscode.window.registerWebviewViewProvider',
		'vscode.workspace.applyEdit',
	]).has(symbol);
}

function normalizeGenerationError(error: unknown): string {
	if (!(error instanceof Error)) return 'unknown-error';
	const message = error.message || 'unknown-error';
	if (message.includes('Unsupported type for codec generation:')) return message;
	if (message.includes('Discriminator')) return 'discriminator-error';
	if (message.includes('missing')) return message;
	return message;
}

async function cleanPreviousGeneratedOutputs(): Promise<void> {
	await fs.mkdir(outDir, { recursive: true });
	const staleFiles = [
		hostContractSourcePath,
		path.join(outDir, 'vscode-auto-contract.ts'),
		path.join(outDir, 'vscode.generated.export.ts'),
		path.join(outDir, 'vscode.surface.ts'),
		path.join(outDir, 'vscode.surface-definition.ts'),
		path.join(outDir, 'vscode.surface.globals.d.ts'),
		path.join(outDir, 'vscode.http-routes.ts'),
		path.join(outDir, 'vscode-openapi.ts'),
		path.join(outDir, '__vscode-structural-contract.tmp.ts'),
	];
	for (const file of staleFiles) {
		await fs.rm(file, { force: true });
	}
}

function getMethodDeclaration(symbol: string): ts.FunctionDeclaration {
	const parts = symbol.split('.').slice(1);
	const moduleBlock = vscodeSourceFile.statements.find(
		(statement): statement is ts.ModuleDeclaration => ts.isModuleDeclaration(statement) && statement.name.text === 'vscode',
	);
	if (!moduleBlock?.body || !ts.isModuleBlock(moduleBlock.body)) {
		throw new Error("Could not find declare module 'vscode'.");
	}

	let statements = moduleBlock.body.statements;
	for (let index = 0; index < parts.length - 1; index += 1) {
		const part = parts[index]!;
		const namespaceDecl = statements.find(
			(statement): statement is ts.ModuleDeclaration => ts.isModuleDeclaration(statement) && statement.name.text === part,
		);
		if (!namespaceDecl?.body || !ts.isModuleBlock(namespaceDecl.body)) {
			throw new Error(`Could not find namespace for ${symbol}.`);
		}
		statements = namespaceDecl.body.statements;
	}

	const methodName = parts[parts.length - 1]!;
	const declaration = statements.find(
		(statement): statement is ts.FunctionDeclaration => ts.isFunctionDeclaration(statement) && statement.name?.text === methodName,
	);
	if (!declaration) {
		throw new Error(`Could not find declaration for ${symbol}.`);
	}
	return declaration;
}

function renderGeneratedHostContractModule(symbols: string[]): string {
	const tree = new Map<string, unknown>();
	for (const symbol of symbols) {
		const parts = symbol.split('.').slice(1);
		let cursor = tree;
		for (let index = 0; index < parts.length - 1; index += 1) {
			const part = parts[index]!;
			const existing = cursor.get(part);
			if (!(existing instanceof Map)) {
				const next = new Map<string, unknown>();
				cursor.set(part, next);
				cursor = next;
				continue;
			}
			cursor = existing;
		}
		cursor.set(parts[parts.length - 1]!, symbol);
	}

	return [
		"// AUTO-GENERATED FILE. DO NOT EDIT.",
		"import * as vscode_ from 'vscode';",
		"",
		"export type GeneratedVscodeHostContract = {",
		`  vscode: ${renderSupportedVscodeTree(tree, 1)};`,
		"};",
		"",
	].join('\n');
}


function renderSupportedVscodeTree(tree: Map<string, unknown>, depth: number): string {
	const indent = '  '.repeat(depth);
	const childIndent = '  '.repeat(depth + 1);
	const lines = ['{'];
	for (const [key, value] of [...tree.entries()].sort(([left], [right]) => left.localeCompare(right))) {
		if (typeof value === 'string') {
			const accessor = value.split('.').slice(1).map((part, index) => index === 0 ? `vscode_.${part}` : part).join('.');
			lines.push(`${childIndent}${key}: typeof ${accessor},`);
			continue;
		}
		lines.push(`${childIndent}${key}: ${renderSupportedVscodeTree(value as Map<string, unknown>, depth + 1)},`);
	}
	lines.push(`${indent}}`);
	return lines.join('\n');
}



