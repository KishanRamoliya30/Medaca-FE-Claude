import { it, expect } from 'vitest';
import { isClinicalCategory } from '@/utils/format';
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
