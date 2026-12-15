import { it, expect } from 'vitest';
import { formatPrice, isClinicalCategory } from '@/utils/format';
it.each([
  ['Clinical', true],
  ['CLINICAL', true],
  ['臨床', true],
  ['Research', false],
  ['', false],
  [undefined, false],
])('recognizes clinical category %s', (value, expected) => {
  expect(isClinicalCategory(value)).toBe(expected);
});
it.each([
  [10.99, 'en', '$10.99'],
  [59.9, 'en', '$59.90'],
  [24, 'ja', '$24.00'],
])('formats %s for %s as %s', (value, locale, expected) => {
  expect(formatPrice(value, locale)).toBe(expected);
});
