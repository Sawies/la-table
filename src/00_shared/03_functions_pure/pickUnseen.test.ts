import { expect, test } from 'bun:test';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';

const MIDDLE = () => 0.5;
const SAME = (item: string) => item;
const ITEMS = ['a', 'b', 'c', 'd'];

test('an item that was seen is not picked while others remain', () => {
  const result = pickUnseen(ITEMS, SAME, ['a', 'b', 'c'], 1, MIDDLE);
  expect(result.picks).toEqual(['d']);
  expect(result.namesSeen).toEqual(['a', 'b', 'c', 'd']);
});

test('picking several gives different items', () => {
  const result = pickUnseen(ITEMS, SAME, [], 3, MIDDLE);
  expect(new Set(result.picks).size).toBe(3);
  expect(result.namesSeen.length).toBe(3);
});

test('when everything was seen, a new lap starts', () => {
  const result = pickUnseen(ITEMS, SAME, ITEMS, 1, MIDDLE);
  expect(result.picks.length).toBe(1);
  expect(result.namesSeen).toEqual(result.picks);
});

test('a lap that ends in the middle of a pick keeps the picks apart', () => {
  const result = pickUnseen(ITEMS, SAME, ['a', 'b', 'c'], 3, MIDDLE);
  expect(result.picks[0]).toBe('d');
  expect(new Set(result.picks).size).toBe(3);
  expect(result.namesSeen.length).toBe(3);
});

test('asking for more than exists gives every item once', () => {
  const result = pickUnseen(ITEMS, SAME, [], 10, MIDDLE);
  expect(result.picks.length).toBe(4);
});
