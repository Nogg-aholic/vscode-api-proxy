import { strict as assert } from 'node:assert';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveHostMethodPath } from '../shared/callHost.js';
import { vscodeReference as vscode } from '../shared/vscodeReference.js';

type Candidate = {
  namespacePath: string[];
  methodName: string;
  sourceLine: number;
};

type Failure = {
  candidate: Candidate;
  error: string;
};

async function main(): Promise<void> {
  const dtsPath = await resolveVscodeTypesPath();
  const source = await fs.readFile(dtsPath, 'utf8');
  const candidates = extractCandidates(source);
  const countsByRoot = summarizeByRootNamespace(candidates);
  const nestedNamespaceCandidates = candidates.filter((candidate) => candidate.namespacePath.length > 1);

  const failures: Failure[] = [];
  let resolvedCount = 0;

  for (const candidate of candidates) {
    try {
      const reference = getByPath(vscode as Record<string, unknown>, [...candidate.namespacePath, candidate.methodName]);
      const resolved = resolveHostMethodPath(reference);
      const expected = [...candidate.namespacePath, candidate.methodName];
      assert.deepEqual(resolved, expected);
      resolvedCount += 1;
    } catch (error) {
      failures.push({
        candidate,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  console.log(`resolveMethods.fallrun: resolved ${resolvedCount}/${candidates.length}`);
  console.log(`resolveMethods.fallrun: roots ${JSON.stringify(countsByRoot)}`);
  console.log(`resolveMethods.fallrun: nested namespace candidates ${nestedNamespaceCandidates.length}`);
  if (failures.length) {
    console.log('resolveMethods.fallrun: failures');
    for (const failure of failures.slice(0, 50)) {
      console.log(`- ${failure.candidate.namespacePath.join('.')}.${failure.candidate.methodName} @ line ${failure.candidate.sourceLine}: ${failure.error}`);
    }
  }

  assert.equal(failures.length, 0, `Resolver broke for ${failures.length} discovered VS Code methods.`);
}

function summarizeByRootNamespace(candidates: readonly Candidate[]): Record<string, number> {
  const summary: Record<string, number> = {};
  for (const candidate of candidates) {
    const root = candidate.namespacePath[0] || '(rootless)';
    summary[root] = (summary[root] || 0) + 1;
  }
  return Object.fromEntries(Object.entries(summary).sort(([left], [right]) => left.localeCompare(right)));
}

function getByPath(root: Record<string, unknown>, pathSegments: readonly string[]): unknown {
  let current: unknown = root;
  for (const segment of pathSegments) {
    current = (current as Record<string, unknown>)[segment];
  }
  return current;
}

function extractCandidates(source: string): Candidate[] {
  const lines = source.split(/\r?\n/);
  const namespaceStack: Array<{ name: string; depth: number }> = [];
  let depth = 0;
  const candidates: Candidate[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const namespaceMatch = line.match(/^\s*export namespace (\w+) \{$/);
    if (namespaceMatch) {
      namespaceStack.push({ name: namespaceMatch[1], depth });
    }

    const functionMatch = line.match(/^\s*export function (\w+)\s*</) || line.match(/^\s*export function (\w+)\s*\(/);
    if (functionMatch && namespaceStack.length) {
      candidates.push({
        namespacePath: namespaceStack.map((entry) => entry.name),
        methodName: functionMatch[1],
        sourceLine: index + 1,
      });
    }

    const opens = countChar(line, '{');
    const closes = countChar(line, '}');
    depth += opens - closes;

    while (namespaceStack.length && depth <= namespaceStack[namespaceStack.length - 1].depth) {
      namespaceStack.pop();
    }
  }

  return dedupeCandidates(candidates);
}

function dedupeCandidates(candidates: Candidate[]): Candidate[] {
  const seen = new Set<string>();
  const output: Candidate[] = [];
  for (const candidate of candidates) {
    const key = [...candidate.namespacePath, candidate.methodName].join('.');
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    output.push(candidate);
  }
  return output;
}

function countChar(value: string, char: string): number {
  let count = 0;
  for (const current of value) {
    if (current === char) {
      count += 1;
    }
  }
  return count;
}

async function resolveVscodeTypesPath(): Promise<string> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(here, '../../node_modules/@types/vscode/index.d.ts');
}

void main();
