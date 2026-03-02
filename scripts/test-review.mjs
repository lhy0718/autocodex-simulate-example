import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const sourcePath = new URL('../src/calculator.ts', import.meta.url);
const source = await readFile(sourcePath, 'utf8');

assert.match(source, /if\s*\(\s*right\s*===\s*0\s*\)/);
assert.match(source, /throw new Error\('Division by zero'\)/);
assert.match(source, /Object\.is\(\s*sum\s*,\s*-0\s*\)/);
assert.match(source, /Object\.is\(\s*quotient\s*,\s*-0\s*\)/);

console.log('review checks passed');
