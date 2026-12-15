/**
 * Splits a comma-separated list typed by the user into choices.
 * Surrounding spaces are removed and empty entries are dropped.
 * "active, inactive,, pending " -> ["active", "inactive", "pending"]
 */
export const parseChoices = (text: string): string[] =>
  text.split(',').map(item => item.trim()).filter(item => item !== '');

/** Text for a generated value in CSV, XML, HTML and SQL output: a list becomes "a, b, c". */
export const toCellText = (value: unknown): string =>
  Array.isArray(value) ? value.join(', ') : String(value ?? '');
