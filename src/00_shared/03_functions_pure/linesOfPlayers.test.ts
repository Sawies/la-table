import { expect, test } from 'bun:test';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { linesOfPlayers } from '@/00_shared/03_functions_pure/linesOfPlayers.ts';

const ROUND: Round = {
  cards: [
    { theme: null, role: 'Player', trueRole: 'Wrong word', secretWord: 'Dog', mission: '' },
    { theme: null, role: 'No word', trueRole: 'No word', secretWord: null, mission: '' },
  ],
  taskOfTurn: '',
  taskOfVote: '',
  rolesInPlay: [],
  orderOfPlayers: [1, 0],
  turns: [],
  secondsOfTurn: 0,
  hasZoneOfGame: false,
  phases: [],
  namesSeenAfter: [],
};

test('the players come in their order, with their true role only once it is shown', () => {
  const texts = TEXTS_OF_TABLE.english;
  expect(linesOfPlayers(ROUND, ['Ann', 'Bob'], false, texts)).toEqual(['Bob', 'Ann']);
  expect(linesOfPlayers(ROUND, ['Ann', 'Bob'], true, texts)).toEqual(['Bob: No word', 'Ann: Wrong word, “Dog”']);
});
