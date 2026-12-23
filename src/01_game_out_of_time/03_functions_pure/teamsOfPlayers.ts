import { COUNT_OF_TEAMS } from '@/01_game_out_of_time/02_constants/rulesOfOutOfTime.ts';

export function teamsOfPlayers(orderOfPlayers: number[]): number[][] {
  const teams: number[][] = [];
  for (let indexOfTeam = 0; indexOfTeam < COUNT_OF_TEAMS; indexOfTeam += 1) {
    teams.push([]);
  }
  for (const [position, indexOfPlayer] of orderOfPlayers.entries()) {
    teams[position % COUNT_OF_TEAMS].push(indexOfPlayer);
  }
  return teams;
}

export function indexOfTeamInTurn(indexOfTurn: number): number {
  return indexOfTurn % COUNT_OF_TEAMS;
}

export function indexOfPlayerInTurn(teams: number[][], indexOfTurn: number): number {
  const team = teams[indexOfTeamInTurn(indexOfTurn)];
  const countOfTurnsOfTeam = Math.floor(indexOfTurn / COUNT_OF_TEAMS);
  return team[countOfTurnsOfTeam % team.length];
}
