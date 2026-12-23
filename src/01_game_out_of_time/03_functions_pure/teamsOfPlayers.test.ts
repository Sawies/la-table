import { expect, test } from 'bun:test';
import { indexOfPlayerInTurn, teamsOfPlayers } from '@/01_game_out_of_time/03_functions_pure/teamsOfPlayers.ts';

test('neighbors play in different teams', () => {
  expect(teamsOfPlayers([2, 3, 0, 1])).toEqual([
    [2, 0],
    [3, 1],
  ]);
});

test('the teams take turns, and so do the players of a team', () => {
  const teams = teamsOfPlayers([0, 1, 2, 3, 4]);
  const players: number[] = [];
  for (let indexOfTurn = 0; indexOfTurn < 8; indexOfTurn += 1) {
    players.push(indexOfPlayerInTurn(teams, indexOfTurn));
  }
  expect(players).toEqual([0, 1, 2, 3, 4, 1, 0, 3]);
});
