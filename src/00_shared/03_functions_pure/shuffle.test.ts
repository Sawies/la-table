import { expect, test } from 'bun:test';
import { pickOne } from '@/00_shared/03_functions_pure/pickOne.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';

test('shuffling keeps every item exactly once', () => {
  const shuffledItems = shuffle([1, 2, 3, 4, 5], () => 0.3);
  expect([...shuffledItems].sort()).toEqual([1, 2, 3, 4, 5]);
});

test('shuffling leaves the starting list untouched', () => {
  const items = [1, 2, 3];
  shuffle(items, () => 0);
  expect(items).toEqual([1, 2, 3]);
});

test('picking takes the first item when the random number is 0', () => {
  expect(pickOne(['a', 'b', 'c'], () => 0)).toBe('a');
});

test('picking takes the last item when the random number is almost 1', () => {
  expect(pickOne(['a', 'b', 'c'], () => 0.99)).toBe('c');
});
