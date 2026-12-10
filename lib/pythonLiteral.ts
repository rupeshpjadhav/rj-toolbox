// Converts JSON-like data to a Python literal. Works on values, not on text,
// so strings such as "nulla" or "true story" are never altered.

const pyString = (s: string): string =>
  "'" + s
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t') + "'";

export const toPythonLiteral = (value: unknown, indent = 0): string => {
  const pad = '    '.repeat(indent + 1);
  const end = '    '.repeat(indent);
  if (value === null || value === undefined) return 'None';
  if (typeof value === 'boolean') return value ? 'True' : 'False';
  if (typeof value === 'number') {
    if (Number.isNaN(value)) return 'float("nan")';
    if (!Number.isFinite(value)) return value > 0 ? 'float("inf")' : 'float("-inf")';
    return String(value);
  }
  if (typeof value === 'string') return pyString(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    return '[\n' + value.map(v => pad + toPythonLiteral(v, indent + 1)).join(',\n') + '\n' + end + ']';
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return '{}';
    return '{\n' + entries
      .map(([k, v]) => `${pad}${pyString(k)}: ${toPythonLiteral(v, indent + 1)}`)
      .join(',\n') + '\n' + end + '}';
  }
  return pyString(String(value));
};

export type PythonCollection = 'list' | 'tuple' | 'dict' | 'set';

export const PYTHON_COLLECTIONS: Record<PythonCollection, string> = {
  list: 'List  [ ... ]',
  tuple: 'Tuple  ( ... )',
  dict: 'Dict  { 1: ..., 2: ... }',
  set: 'Set  { (...), ... }',
};

// A tuple of the row's values, in column order, e.g. (1, 'John', 'j@x.com').
const valuesTuple = (values: unknown[]): string => {
  if (values.length === 0) return '()';
  const inner = values.map(v => toPythonLiteral(v)).join(', ');
  return values.length === 1 ? `(${inner},)` : `(${inner})`;
};

/**
 * Writes the rows as one Python collection:
 *  - list:  a list of dicts, one per row
 *  - tuple: a tuple of dicts
 *  - dict:  a dict keyed by row number (1, 2, 3, ...) with a dict per row
 *  - set:   a set of tuples of each row's values (dicts cannot go in a set)
 */
export const toPythonCollection = (rows: Record<string, unknown>[], kind: PythonCollection): string => {
  switch (kind) {
    case 'list':
      return `data = ${toPythonLiteral(rows)}`;
    case 'tuple':
      if (rows.length === 0) return 'data = ()';
      return `data = (\n${rows.map(r => `    ${toPythonLiteral(r, 1)},`).join('\n')}\n)`;
    case 'dict':
      if (rows.length === 0) return 'data = {}';
      return `data = {\n${rows.map((r, i) => `    ${i + 1}: ${toPythonLiteral(r, 1)},`).join('\n')}\n}`;
    case 'set':
      if (rows.length === 0) return 'data = set()';
      return `data = {\n${rows.map(r => `    ${valuesTuple(Object.values(r))},`).join('\n')}\n}`;
  }
};
