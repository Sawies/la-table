import { expect, test } from 'bun:test';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import { turnsOfPlayers } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';
import { handsOfPictures } from '@/01_game_detectives/03_functions_pure/handsOfPictures.ts';
import {
  accuse,
  goToNextExplanation,
  goToNextPicture,
  isImpostorCaught,
  makeStateOfDetectives,
  picturesOfPlayer,
  playOwnCard,
  playPicture,
  secretWordOfCards,
} from '@/01_game_detectives/03_functions_pure/stateOfDetectives.ts';

const WITH_WORD: RoleCard = { theme: null, role: '', trueRole: '', secretWord: 'Dream', mission: '' };
const CARDS: RoleCard[] = [{ ...WITH_WORD, secretWord: null }, WITH_WORD, WITH_WORD, WITH_WORD];
const ORDER = [1, 2, 3, 0];

function start(): StateOfDetectives {
  return makeStateOfDetectives(
    turnsOfPlayers(ORDER, 2),
    handsOfPictures(8, 4, () => 0.5)
  );
}

function stateAtVote(): StateOfDetectives {
  let state = start();
  while (state.phase === 'choosing') {
    state = goToNextPicture(playPicture(state, 1));
  }
  while (state.phase === 'explaining') {
    state = goToNextExplanation(state, CARDS.length);
  }
  return state;
}

test('Detectives: a chosen picture is shown to all before the next player', () => {
  const shown = playPicture(start(), 2);
  expect(shown.phase).toBe('showing');
  expect(shown.picturesPlayed[0]).toEqual({ indexOfPlayer: 1, picture: shown.hands[0][2] });
  const next = goToNextPicture(shown);
  expect(next.phase).toBe('choosing');
  expect(next.indexOfTurn).toBe(1);
});

test('Detectives: everyone plays, everyone explains, then the table votes', () => {
  const state = stateAtVote();
  expect(state.phase).toBe('voting');
  expect(state.picturesPlayed.length).toBe(8);
  expect(picturesOfPlayer(state, 0).length).toBe(2);
});

test('Detectives: with real cards, everyone plays then the explanations start', () => {
  let state = makeStateOfDetectives(turnsOfPlayers(ORDER, 2), []);
  for (let turn = 0; turn < 8; turn += 1) {
    expect(state.phase).toBe('choosing');
    state = playOwnCard(state);
  }
  expect(state.phase).toBe('explaining');
  expect(state.picturesPlayed).toEqual([]);
});

test('Detectives: the players win only when an impostor is accused', () => {
  expect(isImpostorCaught(accuse(stateAtVote(), 0), CARDS)).toBe(true);
  expect(isImpostorCaught(accuse(stateAtVote(), 2), CARDS)).toBe(false);
  expect(isImpostorCaught(accuse(stateAtVote(), null), CARDS)).toBe(false);
});

test('Detectives: the word is read from a player who has it', () => {
  expect(secretWordOfCards(CARDS)).toBe('Dream');
});
