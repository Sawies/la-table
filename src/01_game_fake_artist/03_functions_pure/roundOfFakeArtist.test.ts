import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM, WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/optionsOfFakeArtist.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import { roundOfFakeArtist } from '@/01_game_fake_artist/03_functions_pure/roundOfFakeArtist.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_FAKE_ARTIST, undefined);

test('Fake Artist: one impostor without a word, one wrong word, the others are players', () => {
  const round = roundOfFakeArtist(5, 'french', OPTIONS, [], () => 0.5);
  const { player, impostor, wrongWord } = TEXTS_OF_FAKE_ARTIST.french.roles;
  const roles: string[] = [];
  for (const card of round.cards) {
    roles.push(card.trueRole);
  }
  expect(roles.sort()).toEqual([player.name, player.name, player.name, impostor.name, wrongWord.name].sort());
});

test('Fake Artist: two laps of one stroke per player, without a timer', () => {
  const round = roundOfFakeArtist(5, 'english', OPTIONS, [], () => 0);
  expect(round.turns.length).toBe(10);
  expect(round.secondsOfTurn).toBe(WITHOUT_TIME);
});

test('Fake Artist: the task of the turn tells the theme in the chosen language', () => {
  const round = roundOfFakeArtist(4, 'french', OPTIONS, [], () => 0);
  expect(round.taskOfTurn.startsWith('Thème : ')).toBe(true);
});

test('Fake Artist: without the wrong word, only the impostor differs', () => {
  const round = roundOfFakeArtist(4, 'english', { ...OPTIONS, hasUndercover: 0 }, [], () => 0);
  const { player, impostor } = TEXTS_OF_FAKE_ARTIST.english.roles;
  const roles: string[] = [];
  for (const card of round.cards) {
    roles.push(card.trueRole);
  }
  expect(roles.sort()).toEqual([player.name, player.name, player.name, impostor.name].sort());
  expect(round.reminderOfRoles).toBe('Impostors: 1. Player with a wrong word: No.');
});

test('Fake Artist: the drawing time follows the option', () => {
  const round = roundOfFakeArtist(4, 'english', { ...OPTIONS, secondsOfDrawingPerPlayer: 10 }, [], () => 0);
  expect(round.secondsOfTurn).toBe(10);
});

test('Fake Artist: the number of impostors follows the option, from none to two at random', () => {
  const cases = [
    { chosen: 0, number: 0.99, expected: 0 },
    { chosen: 2, number: 0, expected: 2 },
    { chosen: COUNT_AT_RANDOM, number: 0, expected: 0 },
    { chosen: COUNT_AT_RANDOM, number: 0.99, expected: 2 },
  ];
  for (const { chosen, number, expected } of cases) {
    const round = roundOfFakeArtist(4, 'english', { ...OPTIONS, countOfImpostors: chosen }, [], () => number);
    let countOfImpostors = 0;
    for (const card of round.cards) {
      if (card.secretWord === null) countOfImpostors += 1;
    }
    expect(round.cards.length).toBe(4);
    expect(countOfImpostors).toBe(expected);
  }
});

test('Fake Artist: only the word tells the card of the wrong word from the card of a player', () => {
  const { player, wrongWord } = TEXTS_OF_FAKE_ARTIST.french.roles;
  const { cards } = roundOfFakeArtist(5, 'french', OPTIONS, [], () => 0.5);
  const cardOfPlayer = cards.find((card) => card.trueRole === player.name);
  const cardOfWrongWord = cards.find((card) => card.trueRole === wrongWord.name);
  expect(cardOfWrongWord?.role).toBe(player.name);
  expect(cardOfWrongWord?.mission).toBe(cardOfPlayer?.mission);
  expect(cardOfWrongWord?.theme).toBe(cardOfPlayer?.theme);
  expect(cardOfWrongWord?.secretWord).not.toBe(cardOfPlayer?.secretWord);
});
