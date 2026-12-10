import { describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { toPythonCollection, type PythonCollection } from '../../lib/pythonLiteral';

const ROWS = [
  { id: 1, name: 'John Doe', email: "john's@example.com" },
  { id: 2, name: 'Jane, Roe', email: 'jane@example.com' },
];

// Ask the real Python interpreter what type the output is, and how many items it has.
const pythonCheck = (source: string) => {
  const script = [
    'import ast, sys',
    'tree = ast.parse(sys.stdin.read())',
    'value = ast.literal_eval(tree.body[0].value)',
    'print(type(value).__name__, len(value))',
  ].join('\n');
  const run = spawnSync('python3', ['-c', script], { input: source, encoding: 'utf8' });
  if (run.error || run.status !== 0) return null;
  const [type, length] = run.stdout.trim().split(' ');
  return { type, length: Number(length) };
};

const hasPython = spawnSync('python3', ['--version']).status === 0;

describe('Python collections', () => {
  it('list: one dict per row', () => {
    const out = toPythonCollection(ROWS, 'list');
    expect(out.startsWith('data = [')).toBe(true);
    expect(out).toContain("'name': 'John Doe'");
  });

  it('tuple: one dict per row, in parentheses', () => {
    const out = toPythonCollection(ROWS, 'tuple');
    expect(out.startsWith('data = (\n')).toBe(true);
    expect(out.trimEnd().endsWith(')')).toBe(true);
  });

  it('dict: keyed by row number', () => {
    const out = toPythonCollection(ROWS, 'dict');
    expect(out).toMatch(/^data = \{\n {4}1: \{/);
    expect(out).toMatch(/\n {4}2: \{/);
  });

  it('set: a tuple of each row\'s values (dicts cannot go in a set)', () => {
    const out = toPythonCollection(ROWS, 'set');
    expect(out).toContain("(1, 'John Doe', 'john\\'s@example.com'),");
    expect(out).toContain("(2, 'Jane, Roe', 'jane@example.com'),");
  });

  it('single row: tuple and set keep the trailing comma that makes a one-item tuple', () => {
    expect(toPythonCollection([{ a: 1 }], 'set')).toContain('(1,),');
  });

  it('empty input gives an empty collection of each type', () => {
    const kinds: PythonCollection[] = ['list', 'tuple', 'dict', 'set'];
    expect(kinds.map(k => toPythonCollection([], k))).toEqual(['data = []', 'data = ()', 'data = {}', 'data = set()']);
  });

  it.skipIf(!hasPython)('parses as the chosen Python type with the right number of items', () => {
    expect(pythonCheck(toPythonCollection(ROWS, 'list'))).toEqual({ type: 'list', length: 2 });
    expect(pythonCheck(toPythonCollection(ROWS, 'tuple'))).toEqual({ type: 'tuple', length: 2 });
    expect(pythonCheck(toPythonCollection(ROWS, 'dict'))).toEqual({ type: 'dict', length: 2 });
    expect(pythonCheck(toPythonCollection(ROWS, 'set'))).toEqual({ type: 'set', length: 2 });
    expect(pythonCheck(toPythonCollection([{ a: 1 }], 'tuple'))).toEqual({ type: 'tuple', length: 1 });
  });
});
