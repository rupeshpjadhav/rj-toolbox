/**
 * Splits a comma-separated list typed by the user into choices.
 * Surrounding spaces are removed and empty entries are dropped.
 * "active, inactive,, pending " -> ["active", "inactive", "pending"]
 */
export const parseChoices = (text: string): string[] =>
  text.split(',').map(item => item.trim()).filter(item => item !== '');
