import { describe, expect, it } from 'vitest';
import { parseChoices, toCellText } from '../../lib/choices';

describe('parseChoices', () => {
  it('splits on commas and trims spaces', () => {
    expect(parseChoices('active, inactive ,pending')).toEqual(['active', 'inactive', 'pending']);
  });

  it('drops empty entries', () => {
    expect(parseChoices('active,, ,pending,')).toEqual(['active', 'pending']);
  });

  it('returns nothing for an empty or blank list', () => {
    expect(parseChoices('')).toEqual([]);
    expect(parseChoices('  ,  ')).toEqual([]);
  });

  it('keeps repeated values, so a value can be weighted', () => {
    expect(parseChoices('a,a,b')).toEqual(['a', 'a', 'b']);
  });
});

describe('toCellText', () => {
  it('writes a list as comma-separated text', () => {
    expect(toCellText(['active', 'invalid', 'inactive'])).toBe('active, invalid, inactive');
  });

  it('writes a single value and an empty value as text', () => {
    expect(toCellText('hello')).toBe('hello');
    expect(toCellText(undefined)).toBe('');
    expect(toCellText([])).toBe('');
  });
});
