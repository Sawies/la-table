import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/optionsOfUndercover.ts';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';
import { roundOfUndercover } from '@/01_game_undercover/03_functions_pure/roundOfUndercover.ts';
import { rolesOfCards } from '@/01_game_undercover/03_functions_pure/stateOfUndercover.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_UNDERCOVER, undefined);
const TEXTS = TEXTS_OF_UNDERCOVER.english;

test('Undercover: one wrong word, all the others share the same word', () => {
  const { cards } = roundOfUndercover(6, 'english', OPTIONS, [], () => 0.5);
  expect(rolesOfCards(cards, TEXTS).sort()).toEqual(['player', 'player', 'player', 'player', 'player', 'wrongWord']);
  const words = new Set<string | null>();
  for (const card of cards) {
    words.add(card.secretWord);
  }
  expect(words.size).toBe(2);
});

test('Undercover: only the word tells the card of the wrong word from the card of a player', () => {
  const { cards } = roundOfUndercover(5, 'english', OPTIONS, [], () => 0.5);
  for (const card of cards) {
    expect(card.role).toBe(TEXTS.roles.player.name);
    expect(card.mission).toBe(TEXTS.missionOfPlayer);
  }
});

test('Undercover: the player without a word never speaks first', () => {
  const options = { ...OPTIONS, hasPlayerWithoutWord: 1 };
  for (const number of [0, 0.2, 0.4, 0.6, 0.8, 0.99]) {
    const { cards, orderOfPlayers } = roundOfUndercover(5, 'french', options, [], () => number);
    expect(cards[orderOfPlayers[0]].secretWord).not.toBeNull();
    expect([...orderOfPlayers].sort()).toEqual([0, 1, 2, 3, 4]);
  }
});

test('Undercover: at least two players always share the word', () => {
  for (const countOfWrongWords of [1, 2, COUNT_AT_RANDOM]) {
    const options = { countOfWrongWords, hasPlayerWithoutWord: 1 };
    const { cards } = roundOfUndercover(4, 'english', options, [], () => 0.99);
    const players = rolesOfCards(cards, TEXTS).filter((role) => role === 'player');
    expect(players.length).toBe(2);
  }
});
