import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Node, Project, ts, type FunctionDeclaration, type JSDoc, type ModuleDeclaration, type Type } from 'ts-morph';

export type OpenApiSchema = {
  $ref?: string;
  type?: string;
  title?: string;
  description?: string;
  items?: OpenApiSchema;
  properties?: Record<string, OpenApiSchema>;
  required?: string[];
  anyOf?: OpenApiSchema[];
  enum?: Array<string | number | boolean | null>;
  nullable?: boolean;
};

export type OpenApiDocument = {
  openapi: '3.1.0';
  info: {
    title: string;
    version: string;
    description?: string;
  };
  tags?: Array<{
    name: string;
    description?: string;
  }>;
  paths: Record<
    string,
    {
      post: {
        operationId: string;
        summary?: string;
        description?: string;
        tags?: string[];
        requestBody: {
          required: boolean;
          content: {
            'application/json': {
              schema: OpenApiSchema;
            };
          };
        };
        responses: {
          '200': {
            description: string;
            content: {
              'application/json': {
                schema: OpenApiSchema;
              };
            };
          };
        };
      };
    }
  >;
  components?: {
    schemas: Record<string, OpenApiSchema>;
  };
};

type OpenApiOperation = OpenApiDocument['paths'][string]['post'];

export type VscodeFunctionProjection = {
  path: string;
  namespacePath: readonly string[];
  documentationPath: string;
  summary?: string;
  description?: string;
  tags?: string[];
  params: Array<{
    name: string;
    optional: boolean;
    description?: string;
    schema: OpenApiSchema;
  }>;
  returnsDescription: string;
  responseSchema: OpenApiSchema;
  overloads?: Array<{
    params: Array<{
      name: string;
      optional: boolean;
      description?: string;
      schema: OpenApiSchema;
    }>;
    returnsDescription: string;
    responseSchema: OpenApiSchema;
  }>;
  components?: {
    schemas: Record<string, OpenApiSchema>;
  };
};

type VscodeDeclarationsContext = {
  project: Project;
  sourceFile: ReturnType<Project['createSourceFile']>;
  vscodeModule: ModuleDeclaration;
};

type SchemaBuildContext = {
  componentSchemas: Map<string, OpenApiSchema>;
  resolvingComponents: Set<string>;
};

const builtinComponentNames = new Set([
  'Array',
  'ArrayLike',
  'BigInt',
  'Boolean',
  'Date',
  'Error',
  'Function',
  'Map',
  'Number',
  'Object',
  'Promise',
  'ReadonlyArray',
  'RegExp',
  'Set',
  'String',
  'Thenable',
  'Uint8Array',
]);

export async function projectVscodeFunctionToOpenApi(targetPath: string): Promise<VscodeFunctionProjection> {
  const [projection] = await projectVscodeFunctionsToOpenApi([targetPath]);
  if (!projection) {
    throw new Error(`Could not project declaration for ${targetPath}`);
  }
  return projection;
}

export async function projectVscodeFunctionsToOpenApi(targetPaths: readonly string[]): Promise<VscodeFunctionProjection[]> {
  const declarationsContext = await loadVscodeDeclarations();
  return targetPaths.map((targetPath) => projectVscodeFunctionToOpenApiWithContext(declarationsContext, targetPath));
}

export function buildOpenApiDocument(projection: VscodeFunctionProjection): OpenApiDocument {
  const operation = buildOpenApiOperation(projection);

  return {
    openapi: '3.1.0',
    info: {
      title: 'VS Code Virtual API',
      version: '1.115.0',
    },
    ...(projection.tags?.length
      ? {
          tags: projection.tags.map((name) => ({ name })),
        }
      : {}),
    paths: {
      [`/surface/call/${projection.path}`]: {
        post: operation,
      },
    },
    ...(projection.components && Object.keys(projection.components.schemas).length > 0
      ? {
          components: projection.components,
        }
      : {}),
  };
}

export function buildOpenApiCatalogDocument(args: {
  targetPath: string;
  projections: readonly VscodeFunctionProjection[];
  title?: string;
  version?: string;
}): OpenApiDocument {
  const sortedProjections = [...args.projections].sort((left, right) => left.path.localeCompare(right.path));
  const tagNames = [...new Set(sortedProjections.flatMap((projection) => projection.tags ?? []))];
  const componentSchemas = mergeOpenApiComponentSchemas(sortedProjections);

  return {
    openapi: '3.1.0',
    info: {
      title: args.title ?? `VS Code API Catalog: ${args.targetPath}`,
      version: args.version ?? '1.115.0',
      description: `Pseudo-route documentation generated from runtime exploration and vscode.d.ts for ${args.targetPath}.`,
    },
    ...(tagNames.length > 0
      ? {
          tags: tagNames.map((name) => ({ name })),
        }
      : {}),
    paths: Object.fromEntries(
      sortedProjections.map((projection) => [
        projection.documentationPath,
        {
          post: buildOpenApiOperation(projection),
        },
      ]),
    ),
    ...(Object.keys(componentSchemas).length > 0
      ? {
          components: {
            schemas: componentSchemas,
          },
        }
      : {}),
  };
}

export async function renderScalarOpenApiHtml(document: OpenApiDocument, pageTitle = 'VS Code Function OpenAPI Prototype'): Promise<string> {
  const templatePath = resolveScalarTemplatePath();
  const template = await fs.readFile(templatePath, 'utf8');
  return template
    .replaceAll('__PAGE_TITLE__', pageTitle)
    .replace('__SCALAR_CONTENT__', JSON.stringify(document));
}

function buildProjection(args: {
  pathSegments: readonly string[];
  declarations: FunctionDeclaration[];
  schemaContext: SchemaBuildContext;
}): VscodeFunctionProjection {
  const path = args.pathSegments.join('.');
  const overloads = args.declarations.map((declaration) => buildOverloadProjection(declaration, args.schemaContext));
  const primary = overloads[0]!;
  const namespacePath = args.pathSegments.slice(0, -1);

  return {
    path,
    namespacePath,
    documentationPath: buildDocumentationPath(args.pathSegments),
    summary: overloads.map((overload) => overload.summary).find(Boolean),
    description: overloads.map((overload) => overload.description).find(Boolean),
    tags: [namespacePath.join('.')],
    params: primary.params,
    returnsDescription: primary.returnsDescription,
    responseSchema: primary.responseSchema,
    ...(overloads.length > 1
      ? {
          overloads: overloads.map(({ summary: _summary, description: _description, ...overload }) => overload),
        }
      : {}),
    ...(args.schemaContext.componentSchemas.size > 0
      ? {
          components: {
            schemas: Object.fromEntries(args.schemaContext.componentSchemas),
          },
        }
      : {}),
  };
}

function buildOverloadProjection(
  declaration: FunctionDeclaration,
  schemaContext: SchemaBuildContext = createSchemaBuildContext(),
): {
  summary?: string;
  description?: string;
  params: Array<{
    name: string;
    optional: boolean;
    description?: string;
    schema: OpenApiSchema;
  }>;
  returnsDescription: string;
  responseSchema: OpenApiSchema;
} {
  const docs = parseDocComment(declaration);
  const params = declaration.getParameters().map((parameter) => ({
    name: parameter.getName(),
    optional: parameter.isOptional(),
    ...(docs.paramDocs[parameter.getName()] ? { description: docs.paramDocs[parameter.getName()] } : {}),
    schema: mapTypeToSchema(parameter.getType(), schemaContext),
  }));

  return {
    summary: docs.summary,
    description: docs.description,
    params,
    returnsDescription: docs.returnsDescription ?? `Result of ${declaration.getName() ?? 'call'}.`,
    responseSchema: mapTypeToSchema(declaration.getReturnType(), schemaContext),
  };
}

function parseDocComment(declaration: FunctionDeclaration): {
  summary?: string;
  description?: string;
  paramDocs: Record<string, string>;
  returnsDescription?: string;
} {
  const jsDocs = declaration.getJsDocs();
  const proseLines = jsDocs
    .map((doc: JSDoc) => doc.getDescription().replaceAll(/\s+/g, ' ').trim())
    .filter(Boolean);
  const paramDocs: Record<string, string> = {};
  let returnsDescription: string | undefined;

  for (const doc of jsDocs) {
    for (const tag of doc.getTags()) {
      const tagName = tag.getTagName();
      if (tagName === 'param') {
        const match = tag.getText().replaceAll(/\s+/g, ' ').trim().match(/^@param\s+(\w+)\s+(.*)$/);
        if (match) {
          paramDocs[match[1]] = sanitizeDocText(match[2]);
        }
      }
      if (tagName === 'returns') {
        const match = tag.getText().replaceAll(/\s+/g, ' ').trim().match(/^@returns\s+(.*)$/);
        returnsDescription = sanitizeDocText(match?.[1] || tag.getCommentText()?.trim() || '');
      }
    }
  }

  const prose = proseLines.join(' ').replaceAll(/\s+/g, ' ').trim();
  const summaryMatch = prose.match(/^(.+?[.!?])(?:\s+|$)(.*)$/);
  const summary = summaryMatch?.[1]?.trim() || prose || undefined;
  const description = summaryMatch?.[2]?.trim() || undefined;

  return {
    ...(summary ? { summary } : {}),
    ...(description ? { description } : {}),
    paramDocs,
    ...(returnsDescription ? { returnsDescription } : {}),
  };
}

function mapTypeToSchema(type: Type, schemaContext: SchemaBuildContext, options: { inlineNamedType?: boolean } = {}): OpenApiSchema {
  const typeText = normalizeTypeText(type.getText());

  const thenableArg = type.getTypeArguments()[0];
  if (/^(Thenable|Promise)<.+>$/.test(typeText) && thenableArg) {
    return mapTypeToSchema(thenableArg, schemaContext, options);
  }

  if (type.isUnion()) {
    const members = dedupeSchemas(type.getUnionTypes().map((member) => mapTypeToSchema(member, schemaContext, options)));
    if (isBooleanUnionSchema(members)) {
      return { type: 'boolean' };
    }
    return members.length === 1 ? members[0]! : { anyOf: members };
  }

  if (type.isStringLiteral()) {
    const literal = type.getLiteralValue();
    if (typeof literal === 'string') {
      return { type: 'string', enum: [literal] };
    }
  }

  if (type.isNumberLiteral()) {
    const literal = type.getLiteralValue();
    if (typeof literal === 'number') {
      return { type: 'number', enum: [literal] };
    }
  }

  if (type.isString()) return { type: 'string' };
  if (type.isBoolean()) return { type: 'boolean' };
  if (type.isNumber() || type.isBigInt()) return { type: 'number' };
  if (type.isNull() || type.isUndefined() || type.isVoid()) return { type: 'null' };

  if (typeText === 'true' || typeText === 'false') {
    return {
      type: 'boolean',
      enum: [typeText === 'true'],
    };
  }

  const arrayElementType = type.getArrayElementType();
  if (arrayElementType) {
    return {
      type: 'array',
      items: mapTypeToSchema(arrayElementType, schemaContext, options),
    };
  }

  const tupleElements = type.getTupleElements();
  if (tupleElements.length > 0) {
    return {
      type: 'array',
      items: mapTypeToSchema(tupleElements[0]!, schemaContext, options),
    };
  }

  const namedTypeName = !options.inlineNamedType ? getNamedTypeComponentName(type) : undefined;
  if (namedTypeName) {
    ensureComponentSchema(type, namedTypeName, schemaContext);
    return {
      $ref: `#/components/schemas/${namedTypeName}`,
    };
  }

  const objectSchema = buildObjectSchema(type, schemaContext);
  if (objectSchema) {
    return objectSchema;
  }

  return {
    type: 'object',
    description: `Unresolved TypeScript type: ${typeText}`,
  };
}

function buildObjectSchema(type: Type, schemaContext: SchemaBuildContext): OpenApiSchema | undefined {
  const properties = type.getProperties();
  if (properties.length === 0) {
    return undefined;
  }

  const schemaProperties: Record<string, OpenApiSchema> = {};
  const required: string[] = [];

  for (const property of properties) {
    const declarations = property.getDeclarations();
    const declaration = declarations[0];
    if (!declaration) continue;

    const propertyType = property.getTypeAtLocation(declaration);
    if (propertyType.getCallSignatures().length > 0) {
      continue;
    }

    schemaProperties[property.getName()] = mapTypeToSchema(propertyType, schemaContext);
    if (!isOptionalPropertyDeclaration(declaration)) {
      required.push(property.getName());
    }
  }

  if (Object.keys(schemaProperties).length === 0) {
    return undefined;
  }

  return {
    type: 'object',
    properties: schemaProperties,
    ...(required.length > 0 ? { required } : {}),
  };
}

function resolveNamespace(rootModule: ModuleDeclaration, namespaceSegments: readonly string[]): ModuleDeclaration {
  let current = rootModule;
  for (const segment of namespaceSegments) {
    const next = current
      .getStatements()
      .find((statement) => Node.isModuleDeclaration(statement) && statement.getName() === segment);
    if (!next || !Node.isModuleDeclaration(next)) {
      throw new Error(`Could not resolve namespace ${namespaceSegments.join('.')} inside declare module 'vscode'.`);
    }
    current = next;
  }
  return current;
}

function sanitizeDocText(value: string): string {
  return value
    .replace(/\{@link\s+([^\s}]+)\s+([^}]+)\}/g, '$2')
    .replace(/\{@link\s+([^}]+)\}/g, '$1')
    .replace(/\s+\*\s+/g, ' ')
    .replaceAll(/\s+/g, ' ')
    .replace(/\s*\*\/?\s*$/, '')
    .trim();
}

function normalizeTypeText(value: string): string {
  return value
    .replaceAll(/\s+/g, ' ')
    .replace(/import\(["']vscode["']\)\./g, '')
    .trim();
}

function buildDocumentationPath(pathSegments: readonly string[]): string {
  return `/${pathSegments.join('/')}`;
}

function buildRequestSchema(
  params: Array<{
    name: string;
    optional: boolean;
    description?: string;
    schema: OpenApiSchema;
  }>,
): OpenApiSchema {
  const properties = Object.fromEntries(
    params.map((parameter) => [
      parameter.name,
      {
        ...parameter.schema,
        ...(parameter.description ? { description: parameter.description } : {}),
      },
    ]),
  );
  const required = params.filter((parameter) => !parameter.optional).map((parameter) => parameter.name);

  return {
    type: 'object',
    ...(Object.keys(properties).length > 0 ? { properties } : {}),
    ...(required.length > 0 ? { required } : {}),
  };
}

function combineSchemas(schemas: OpenApiSchema[]): OpenApiSchema {
  const unique = dedupeSchemas(schemas);
  return unique.length === 1 ? unique[0]! : { anyOf: unique };
}

function dedupeSchemas(schemas: OpenApiSchema[]): OpenApiSchema[] {
  const seen = new Set<string>();
  const unique: OpenApiSchema[] = [];
  for (const schema of schemas) {
    const key = JSON.stringify(schema);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(schema);
  }
  return unique;
}

function isBooleanUnionSchema(schemas: OpenApiSchema[]): boolean {
  if (schemas.length !== 2) return false;
  const normalized = schemas
    .map((schema) => JSON.stringify(schema))
    .sort();
  return (
    normalized[0] === JSON.stringify({ type: 'boolean', enum: [false] })
    && normalized[1] === JSON.stringify({ type: 'boolean', enum: [true] })
  );
}

function buildOpenApiOperation(projection: VscodeFunctionProjection): OpenApiOperation {
  const overloads = projection.overloads ?? [
    {
      params: projection.params,
      returnsDescription: projection.returnsDescription,
      responseSchema: projection.responseSchema,
    },
  ];
  const requestSchemas = overloads.map((overload) => buildRequestSchema(overload.params));
  const responseSchemas = overloads.map((overload) => overload.responseSchema);
  const required = overloads.some((overload) => overload.params.some((parameter) => !parameter.optional));
  const responseDescription = overloads.map((overload) => overload.returnsDescription).find(Boolean) ?? `Result of ${projection.path}.`;

  return {
    operationId: projection.path,
    ...(projection.summary ? { summary: projection.summary } : {}),
    ...(projection.description ? { description: projection.description } : {}),
    ...(projection.tags?.length ? { tags: projection.tags } : {}),
    requestBody: {
      required,
      content: {
        'application/json': {
          schema: combineSchemas(requestSchemas),
        },
      },
    },
    responses: {
      '200': {
        description: responseDescription,
        content: {
          'application/json': {
            schema: combineSchemas(responseSchemas),
          },
        },
      },
    },
  };
}

function mergeOpenApiComponentSchemas(projections: readonly VscodeFunctionProjection[]): Record<string, OpenApiSchema> {
  const merged: Record<string, OpenApiSchema> = {};
  for (const projection of projections) {
    for (const [name, schema] of Object.entries(projection.components?.schemas ?? {})) {
      merged[name] = schema;
    }
  }
  return merged;
}

function createSchemaBuildContext(): SchemaBuildContext {
  return {
    componentSchemas: new Map<string, OpenApiSchema>(),
    resolvingComponents: new Set<string>(),
  };
}

function getNamedTypeComponentName(type: Type): string | undefined {
  const symbol = type.getAliasSymbol() ?? type.getSymbol();
  if (!symbol) {
    return undefined;
  }
  const name = symbol?.getName();
  if (!name || builtinComponentNames.has(name) || name.startsWith('__')) {
    return undefined;
  }

  const declarations = symbol.getDeclarations();
  if (!declarations.some((declaration) => (
    Node.isInterfaceDeclaration(declaration)
    || Node.isClassDeclaration(declaration)
    || Node.isTypeAliasDeclaration(declaration)
    || Node.isEnumDeclaration(declaration)
  ))) {
    return undefined;
  }

  return name.replaceAll(/[^A-Za-z0-9_]/g, '_');
}

function ensureComponentSchema(type: Type, componentName: string, schemaContext: SchemaBuildContext): void {
  if (schemaContext.componentSchemas.has(componentName)) {
    return;
  }
  if (schemaContext.resolvingComponents.has(componentName)) {
    return;
  }

  schemaContext.resolvingComponents.add(componentName);
  schemaContext.componentSchemas.set(componentName, {
    title: componentName,
    type: 'object',
    description: `Resolving TypeScript type: ${componentName}`,
  });

  const schema = mapTypeToSchema(type, schemaContext, { inlineNamedType: true });
  schemaContext.componentSchemas.set(componentName, {
    title: componentName,
    ...schema,
  });
  schemaContext.resolvingComponents.delete(componentName);
}

function isOptionalPropertyDeclaration(declaration: Node): boolean {
  return (
    (Node.isPropertySignature(declaration) && declaration.hasQuestionToken())
    || (Node.isPropertyDeclaration(declaration) && declaration.hasQuestionToken())
    || (Node.isParameterDeclaration(declaration) && declaration.isOptional())
  );
}

async function loadVscodeDeclarations(): Promise<VscodeDeclarationsContext> {
  const dtsPath = await resolveVscodeTypesPath();
  const source = await fs.readFile(dtsPath, 'utf8');
  const project = new Project({
    useInMemoryFileSystem: true,
    skipAddingFilesFromTsConfig: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.NodeNext,
      moduleResolution: ts.ModuleResolutionKind.NodeNext,
      skipLibCheck: true,
    },
  });
  const sourceFile = project.createSourceFile('index.d.ts', source, { overwrite: true });
  const vscodeModule = sourceFile.getModule("'vscode'") ?? sourceFile.getModule('"vscode"');
  if (!vscodeModule) {
    throw new Error("Could not find declare module 'vscode'.");
  }

  return {
    project,
    sourceFile,
    vscodeModule,
  };
}

function projectVscodeFunctionToOpenApiWithContext(
  declarationsContext: VscodeDeclarationsContext,
  targetPath: string,
): VscodeFunctionProjection {
  const pathSegments = targetPath.split('.');
  if (pathSegments[0] !== 'vscode' || pathSegments.length < 3) {
    throw new Error(`Unsupported vscode function path: ${targetPath}`);
  }

  const namespaceSegments = pathSegments.slice(1, -1);
  const functionName = pathSegments[pathSegments.length - 1]!;
  const namespaceNode = resolveNamespace(declarationsContext.vscodeModule, namespaceSegments);
  const declarations = namespaceNode.getFunctions().filter((entry) => entry.getName() === functionName);
  if (declarations.length === 0) {
    throw new Error(`Could not find declaration for ${targetPath}`);
  }

  const schemaContext = createSchemaBuildContext();
  return buildProjection({
    pathSegments,
    declarations,
    schemaContext,
  });
}

async function resolveVscodeTypesPath(): Promise<string> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(here, '../../node_modules/@types/vscode/index.d.ts');
}

function resolveScalarTemplatePath(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(here, '../../src/shared/scalarDocsTemplate.html');
}