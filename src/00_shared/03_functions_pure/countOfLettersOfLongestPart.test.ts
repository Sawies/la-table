import { expect, test } from 'bun:test';
import { countOfLettersOfLongestPart } from '@/00_shared/03_functions_pure/countOfLettersOfLongestPart.ts';

test('counts the letters of the longest part, cut at the spaces and the hyphens', () => {
  expect(countOfLettersOfLongestPart('Chat')).toBe(4);
  expect(countOfLettersOfLongestPart('Un porc-épic')).toBe(4);
  expect(countOfLettersOfLongestPart('Une montgolfière bleue')).toBe(12);
  expect(countOfLettersOfLongestPart('')).toBe(0);
});
