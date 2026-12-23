import { expect, test } from 'bun:test';
import { buttonsOfPlayers, namesJoined } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';

const NAMES = ['Ana', 'Bob', 'Cléo'];

test('one button per player, in the given order, lit when chosen', () => {
  expect(buttonsOfPlayers([2, 0], NAMES, [0])).toEqual([
    { name: 'Cléo', isHighlighted: false },
    { name: 'Ana', isHighlighted: true },
  ]);
});

test('names of players are joined for a sentence', () => {
  expect(namesJoined([1, 2], NAMES)).toBe('Bob, Cléo');
  expect(namesJoined([], NAMES)).toBe('');
});
