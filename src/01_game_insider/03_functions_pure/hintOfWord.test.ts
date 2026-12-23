import { expect, test } from 'bun:test';
import { hintOfWord } from '@/01_game_insider/03_functions_pure/hintOfWord.ts';

test('the hint is the first letter of the word, never of its article', () => {
  expect(hintOfWord('Une passoire')).toBe('P…');
  expect(hintOfWord('Un éléphant')).toBe('É…');
  expect(hintOfWord('An umbrella')).toBe('U…');
  expect(hintOfWord('Chewing gum')).toBe('C…');
});
