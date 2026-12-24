import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
import { EVERY_PLAYER_IS_INSIDER } from '@/01_game_insider/02_constants/rulesOfInsider.ts';
import { TEXTS_OF_INSIDER } from '@/01_game_insider/02_constants/textsOfInsider.ts';
import { WORDS_OF_INSIDER } from '@/01_game_insider/02_constants/wordsOfInsider.ts';
import { roundOfInsider } from '@/01_game_insider/03_functions_pure/roundOfInsider.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_INSIDER, undefined);

function countOfRole(roles: string[], role: string): number {
  let count = 0;
  for (const roleOfCard of roles) {
    if (roleOfCard === role) count += 1;
  }
  return count;
}

test('Insider: one game master, one insider, the others are players', () => {
  const round = roundOfInsider(6, 'english', OPTIONS, [], () => 0.5);
  const texts = TEXTS_OF_INSIDER.english;
  const roles: string[] = [];
  for (const card of round.cards) {
    roles.push(card.role);
  }
  expect(round.cards.length).toBe(6);
  expect(countOfRole(roles, texts.roles.master.name)).toBe(1);
  expect(countOfRole(roles, texts.roles.insider.name)).toBe(1);
  expect(countOfRole(roles, texts.roles.player.name)).toBe(4);
});

test('Insider: only the game master and the insider see the word', () => {
  const round = roundOfInsider(5, 'french', OPTIONS, [], () => 0);
  for (const card of round.cards) {
    expect(card.secretWord === null).toBe(card.role === TEXTS_OF_INSIDER.french.roles.player.name);
  }
});

test('Insider: the secret word comes from the list of the chosen language', () => {
  const round = roundOfInsider(4, 'french', OPTIONS, [], () => 0);
  for (const card of round.cards) {
    if (card.secretWord !== null) expect(WORDS_OF_INSIDER.french).toContain(card.secretWord);
  }
});

test('Insider: the number of insiders follows the option, none, one or everyone', () => {
  const cases = [
    { chosen: 0, number: 0.99, expected: 0 },
    { chosen: EVERY_PLAYER_IS_INSIDER, number: 0, expected: 4 },
    { chosen: COUNT_AT_RANDOM, number: 0, expected: 0 },
    { chosen: COUNT_AT_RANDOM, number: 0.99, expected: 4 },
  ];
  for (const { chosen, number, expected } of cases) {
    const round = roundOfInsider(5, 'english', { ...OPTIONS, countOfInsiders: chosen }, [], () => number);
    const roles: string[] = [];
    for (const card of round.cards) {
      roles.push(card.role);
    }
    expect(countOfRole(roles, TEXTS_OF_INSIDER.english.roles.insider.name)).toBe(expected);
    expect(countOfRole(roles, TEXTS_OF_INSIDER.english.roles.master.name)).toBe(1);
  }
});

test('Insider: without any insider chosen, nobody is asked to look for one', () => {
  const round = roundOfInsider(5, 'english', { ...OPTIONS, countOfInsiders: 0 }, [], () => 0.5);
  const { showMaster, askQuestions, findWord } = TEXTS_OF_INSIDER.english.steps;
  expect(round.steps).toEqual([showMaster, askQuestions, findWord]);
  expect(JSON.stringify(round.steps)).not.toContain('Impostor');
  for (const card of round.cards) {
    expect(card.mission).not.toContain('Impostor');
  }
});

test('Insider: a count at random never tells what was drawn', () => {
  for (const number of [0, 0.5, 0.99]) {
    const round = roundOfInsider(5, 'english', { countOfInsiders: COUNT_AT_RANDOM }, [], () => number);
    expect(round.steps).toContain(TEXTS_OF_INSIDER.english.steps.guessCountOfInsiders);
  }
});

test('Insider: the game master never asks the first question', () => {
  for (const number of [0, 0.2, 0.4, 0.6, 0.8, 0.99]) {
    const { cards, orderOfPlayers } = roundOfInsider(5, 'english', OPTIONS, [], () => number);
    expect(cards[orderOfPlayers[0]].role).not.toBe(TEXTS_OF_INSIDER.english.roles.master.name);
  }
});

test('Insider: when everyone is an impostor, the vote is told as with a count at random', () => {
  const everyone = roundOfInsider(5, 'french', { countOfInsiders: EVERY_PLAYER_IS_INSIDER }, [], () => 0.5);
  const atRandom = roundOfInsider(5, 'french', { countOfInsiders: COUNT_AT_RANDOM }, [], () => 0.5);
  expect(everyone.steps).toEqual(atRandom.steps);
});
