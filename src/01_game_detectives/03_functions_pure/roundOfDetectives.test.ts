import { expect, test } from 'bun:test';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/optionsOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';
import { rolesInPlayOfDetectives } from '@/01_game_detectives/03_functions_pure/rolesInPlayOfDetectives.ts';
import { roundOfDetectives } from '@/01_game_detectives/03_functions_pure/roundOfDetectives.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_DETECTIVES, undefined);

const { player, wrongWord, withoutWord } = TEXTS_OF_DETECTIVES.english.roles;

test('Detectives: the impostors and the players without a word follow the options', () => {
  for (const countOfWrongWords of [0, 1, 3]) {
    for (const countOfPlayersWithoutWord of [0, 2]) {
      const options = { ...OPTIONS, countOfWrongWords, countOfPlayersWithoutWord };
      const { cards } = roundOfDetectives(7, 'english', options, [], () => 0.5);
      expect(cards.length).toBe(7);
      expect(cards.filter((card) => card.trueRole === wrongWord.name).length).toBe(countOfWrongWords);
      expect(cards.filter((card) => card.trueRole === withoutWord.name).length).toBe(countOfPlayersWithoutWord);
      expect(cards.filter((card) => card.secretWord === null).length).toBe(countOfPlayersWithoutWord);
    }
  }
});

test('Detectives: only the word tells the card of an impostor from the card of a player', () => {
  const { cards } = roundOfDetectives(5, 'english', { ...OPTIONS, countOfWrongWords: 1 }, [], () => 0.5);
  const cardOfPlayer = cards.find((card) => card.trueRole === player.name);
  const cardOfWrongWord = cards.find((card) => card.trueRole === wrongWord.name);
  expect(cardOfWrongWord?.role).toBe(player.name);
  expect(cardOfWrongWord?.mission).toBe(cardOfPlayer?.mission);
  expect(cardOfWrongWord?.secretWord).not.toBe(cardOfPlayer?.secretWord);
});

test('Detectives: a second word is used up only when there is an impostor', () => {
  expect(roundOfDetectives(5, 'english', OPTIONS, [], () => 0.5).namesSeenAfter.length).toBe(1);
  const options = { ...OPTIONS, countOfWrongWords: 1 };
  expect(roundOfDetectives(5, 'english', options, [], () => 0.5).namesSeenAfter.length).toBe(2);
});

test('Detectives: a player without a word never plays first, and everyone plays two pictures', () => {
  for (const number of [0, 0.3, 0.6, 0.99]) {
    const { cards, turns } = roundOfDetectives(5, 'english', OPTIONS, [], () => number);
    expect(cards[turns[0].indexOfPlayer].secretWord).not.toBeNull();
    expect(turns.length).toBe(10);
  }
});

test('Detectives: the roles are explained with their number', () => {
  const roles = rolesInPlayOfDetectives('english', { ...OPTIONS, countOfPlayersWithoutWord: 2 }, 6);
  expect(roles.map((role) => role.count)).toEqual(['2', null]);
});
