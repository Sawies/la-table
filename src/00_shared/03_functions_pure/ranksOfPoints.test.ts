import { expect, test } from 'bun:test';
import { indexesByRank, indexesOfBestPoints } from '@/00_shared/03_functions_pure/ranksOfPoints.ts';

test('the ranking goes from the best points to the worst', () => {
  expect(indexesByRank([0, 3, 2])).toEqual([1, 2, 0]);
});

test('a tie at the top has several winners', () => {
  expect(indexesOfBestPoints([2, 3, 3])).toEqual([1, 2]);
});
