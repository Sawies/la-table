import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/optionsOfFakeArtist.ts';
import { THEME_HIDDEN } from '@/01_game_fake_artist/02_constants/rulesOfFakeArtist.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import { roundOfFakeArtist } from '@/01_game_fake_artist/03_functions_pure/roundOfFakeArtist.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_FAKE_ARTIST, undefined);

test('Fake Artist: one impostor, one player without a word, the others are players', () => {
  const round = roundOfFakeArtist(5, 'french', OPTIONS, [], () => 0.5);
  const { player, wrongWord, withoutWord } = TEXTS_OF_FAKE_ARTIST.french.roles;
  const roles: string[] = [];
  for (const card of round.cards) {
    roles.push(card.trueRole);
  }
  expect(roles.sort()).toEqual([player.name, player.name, player.name, wrongWord.name, withoutWord.name].sort());
});

test('Fake Artist: no turns are imposed, the table draws as it likes', () => {
  expect(roundOfFakeArtist(5, 'english', OPTIONS, [], () => 0).turns).toEqual([]);
});

test('Fake Artist: the task of the turn tells the theme in the chosen language', () => {
  const round = roundOfFakeArtist(4, 'french', OPTIONS, [], () => 0);
  expect(round.taskOfTurn.startsWith('Thème : ')).toBe(true);
});

test('Fake Artist: a hidden theme shows nowhere', () => {
  const round = roundOfFakeArtist(4, 'french', { ...OPTIONS, themeOnScreen: THEME_HIDDEN }, [], () => 0);
  expect(round.taskOfTurn).toBe(TEXTS_OF_FAKE_ARTIST.french.taskOfTurnWithoutTheme);
  for (const card of round.cards) {
    expect(card.theme).toBeNull();
  }
});

test('Fake Artist: the impostors and the players without a word follow the options, from none to three', () => {
  const { wrongWord, withoutWord } = TEXTS_OF_FAKE_ARTIST.english.roles;
  const cases = [
    { chosen: 0, number: 0.99, expected: 0 },
    { chosen: 3, number: 0, expected: 3 },
    { chosen: COUNT_AT_RANDOM, number: 0, expected: 0 },
    { chosen: COUNT_AT_RANDOM, number: 0.99, expected: 3 },
  ];
  for (const { chosen, number, expected } of cases) {
    const options = { ...OPTIONS, countOfWrongWords: chosen, countOfPlayersWithoutWord: chosen };
    const { cards } = roundOfFakeArtist(8, 'english', options, [], () => number);
    expect(cards.length).toBe(8);
    expect(cards.filter((card) => card.trueRole === wrongWord.name).length).toBe(expected);
    expect(cards.filter((card) => card.trueRole === withoutWord.name).length).toBe(expected);
  }
});

test('Fake Artist: only the word tells the card of an impostor from the card of a player', () => {
  const { player, wrongWord } = TEXTS_OF_FAKE_ARTIST.french.roles;
  const { cards } = roundOfFakeArtist(5, 'french', OPTIONS, [], () => 0.5);
  const cardOfPlayer = cards.find((card) => card.trueRole === player.name);
  const cardOfWrongWord = cards.find((card) => card.trueRole === wrongWord.name);
  expect(cardOfWrongWord?.role).toBe(player.name);
  expect(cardOfWrongWord?.mission).toBe(cardOfPlayer?.mission);
  expect(cardOfWrongWord?.theme).toBe(cardOfPlayer?.theme);
  expect(cardOfWrongWord?.secretWord).not.toBe(cardOfPlayer?.secretWord);
});
