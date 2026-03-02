import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadCalculator() {
  const sourcePath = new URL('../src/calculator.ts', import.meta.url);
  const source = await readFile(sourcePath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;

  const moduleUrl = `data:text/javascript;base64,${Buffer.from(transpiled).toString('base64')}`;
  return import(moduleUrl);
}

const { add, divide } = await loadCalculator();

const subtotal = add(8, 2);
const normalizedOffset = add(-0, -0);
const normalizedZero = divide(0, -subtotal);
const ratio = divide(subtotal, 4);

assert.equal(subtotal, 10);
assert.equal(normalizedOffset, 0);
assert.equal(1 / normalizedOffset, Infinity);
assert.equal(ratio, 2.5);
assert.equal(normalizedZero, 0);
assert.equal(1 / normalizedZero, Infinity);

console.log('e2e tests passed');
