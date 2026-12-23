import { expect, test } from 'bun:test';
import { rowsOfScores } from '@/00_shared/03_functions_pure/rowsOfScores.ts';

test('the best scores come first and stand out', () => {
  expect(rowsOfScores(['Ana', 'Bob', 'Zoe'], [1, 3, 3], '{count} pts')).toEqual([
    { name: 'Bob', detail: '3 pts', isHighlighted: true },
    { name: 'Zoe', detail: '3 pts', isHighlighted: true },
    { name: 'Ana', detail: '1 pts', isHighlighted: false },
  ]);
});
