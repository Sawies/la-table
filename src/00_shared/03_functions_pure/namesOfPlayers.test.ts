import { expect, test } from 'bun:test';
import { nameOfPlayerByDefault, namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';

test('a default name counts from 1', () => {
  expect(nameOfPlayerByDefault(0, 'Player {number}')).toBe('Player 1');
  expect(nameOfPlayerByDefault(2, 'Joueur {number}')).toBe('Joueur 3');
});

test('an empty name takes its default name, a filled name loses its spaces', () => {
  expect(namesOfPlayersFilledIn(['  Léa ', '', 'Tom'], 'Player {number}')).toEqual(['Léa', 'Player 2', 'Tom']);
});
