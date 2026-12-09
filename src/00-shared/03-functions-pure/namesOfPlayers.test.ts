import { expect, test } from 'bun:test';
import { namesOfPlayersByDefault, namesOfPlayersFilledIn } from '@/00-shared/03-functions-pure/namesOfPlayers.ts';

test('les noms par défaut comptent à partir de 1', () => {
  expect(namesOfPlayersByDefault(3)).toEqual(['Joueur 1', 'Joueur 2', 'Joueur 3']);
});

test('un nom vide reprend son nom par défaut, un nom plein perd ses espaces', () => {
  expect(namesOfPlayersFilledIn(['  Léa ', '', 'Tom'])).toEqual(['Léa', 'Joueur 2', 'Tom']);
});
