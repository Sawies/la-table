import { expect, test } from 'bun:test';
import { nameOfPlayerByDefault, namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';

test('a default name counts from 1', () => {
  expect(nameOfPlayerByDefault(0, 'Player {number}')).toBe('Player 1');
  expect(nameOfPlayerByDefault(2, 'Joueur {number}')).toBe('Joueur 3');
});

test('an empty name takes its default name, a filled name loses its spaces', () => {
  expect(namesOfPlayersFilledIn(['  Léa ', '', 'Tom'], 'Player {number}')).toEqual(['Léa', 'Player 2', 'Tom']);
});

test('the same name twice gets a number, whatever the letter case', () => {
  expect(namesOfPlayersFilledIn(['Léa', 'léa', 'Léa'], 'Player {number}')).toEqual(['Léa', 'léa 2', 'Léa 3']);
});

test('a number already typed by a player is skipped', () => {
  expect(namesOfPlayersFilledIn(['Tom 2', 'Tom', 'Tom'], 'Player {number}')).toEqual(['Tom 2', 'Tom', 'Tom 3']);
});

test('a typed name can not copy a default name', () => {
  expect(namesOfPlayersFilledIn(['Player 2', ''], 'Player {number}')).toEqual(['Player 2', 'Player 2 2']);
});
