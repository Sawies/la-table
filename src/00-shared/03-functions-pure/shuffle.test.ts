import { expect, test } from 'bun:test';
import { pickOne } from '@/00-shared/03-functions-pure/pickOne.ts';
import { shuffle } from '@/00-shared/03-functions-pure/shuffle.ts';

test('mélanger garde chaque élément une seule fois', () => {
  const shuffledItems = shuffle([1, 2, 3, 4, 5], () => 0.3);
  expect([...shuffledItems].sort()).toEqual([1, 2, 3, 4, 5]);
});

test('mélanger ne touche pas la liste de départ', () => {
  const items = [1, 2, 3];
  shuffle(items, () => 0);
  expect(items).toEqual([1, 2, 3]);
});

test('piocher prend le premier élément quand le hasard vaut 0', () => {
  expect(pickOne(['a', 'b', 'c'], () => 0)).toBe('a');
});

test('piocher prend le dernier élément quand le hasard frôle 1', () => {
  expect(pickOne(['a', 'b', 'c'], () => 0.99)).toBe('c');
});
