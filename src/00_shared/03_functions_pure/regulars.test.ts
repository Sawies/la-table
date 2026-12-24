import { expect, test } from 'bun:test';
import {
  namesWithFreeSeat,
  namesWithRegular,
  namesWithSeatsUpTo,
  regularsAway,
  regularsWithPlayers,
} from '@/00_shared/03_functions_pure/regulars.ts';

test('the players of a round join the regulars once, in alphabetical order', () => {
  expect(regularsWithPlayers(['Zoé'], ['Dan', '', ' zoé ', 'Bob'])).toEqual(['Bob', 'Dan', 'Zoé']);
});

test('a regular who already sits at the table is not offered', () => {
  expect(regularsAway(['Bob', 'Dan', 'Zoé'], ['dan ', ''])).toEqual(['Bob', 'Zoé']);
});

test('a regular takes the first free seat, or a new one', () => {
  expect(namesWithRegular(['Dan', '', ''], 'Bob')).toEqual(['Dan', 'Bob', '']);
  expect(namesWithRegular(['Dan', 'Zoé'], 'Bob')).toEqual(['Dan', 'Zoé', 'Bob']);
});

test('someone who leaves takes the seat away, unless the game needs it', () => {
  expect(namesWithFreeSeat(['Dan', 'Bob', 'Zoé'], 1, 2)).toEqual(['Dan', 'Zoé']);
  expect(namesWithFreeSeat(['Dan', 'Bob', 'Zoé'], 1, 3)).toEqual(['Dan', '', 'Zoé']);
});

test('free seats are added until the table is big enough', () => {
  expect(namesWithSeatsUpTo(['Dan', 'Zoé'], 4)).toEqual(['Dan', 'Zoé', '', '']);
  expect(namesWithSeatsUpTo(['Dan', 'Zoé', 'Bob'], 2)).toEqual(['Dan', 'Zoé', 'Bob']);
});
