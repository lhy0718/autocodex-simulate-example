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

assert.equal(add(2, 3), 5);
const normalizedSum = add(-0, -0);
assert.equal(normalizedSum, 0);
assert.equal(Object.is(normalizedSum, -0), false);
assert.equal(divide(10, 2), 5);
assert.equal(divide(1, -5), -0.2);
assert.equal(divide(0, 5), 0);

const normalizedZero = divide(0, -5);
assert.equal(normalizedZero, 0);
assert.equal(Object.is(normalizedZero, -0), false);

assert.throws(() => divide(10, 0), /Division by zero/);

console.log('unit tests passed');
