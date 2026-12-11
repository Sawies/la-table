import { expect, test } from 'bun:test';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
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

test('Insider: one game master, one insider, the others are citizens', () => {
  const round = roundOfInsider(6, 'english', OPTIONS, [], () => 0.5);
  const texts = TEXTS_OF_INSIDER.english;
  const roles: string[] = [];
  for (const card of round.cards) {
    roles.push(card.role);
  }
  expect(round.cards.length).toBe(6);
  expect(countOfRole(roles, texts.roleOfMaster)).toBe(1);
  expect(countOfRole(roles, texts.roleOfInsider)).toBe(1);
  expect(countOfRole(roles, texts.roleOfCitizen)).toBe(4);
});

test('Insider: only the game master and the insider see the word', () => {
  const round = roundOfInsider(5, 'french', OPTIONS, [], () => 0);
  for (const card of round.cards) {
    expect(card.secretWord === null).toBe(card.role === TEXTS_OF_INSIDER.french.roleOfCitizen);
  }
});

test('Insider: the secret word comes from the list of the chosen language', () => {
  const round = roundOfInsider(4, 'french', OPTIONS, [], () => 0);
  for (const card of round.cards) {
    if (card.secretWord !== null) expect(WORDS_OF_INSIDER.french).toContain(card.secretWord);
  }
});

test('Insider: the question time follows the option', () => {
  const round = roundOfInsider(4, 'english', { secondsOfQuestions: 180 }, [], () => 0);
  expect(round.phases[0]?.seconds).toBe(180);
});
