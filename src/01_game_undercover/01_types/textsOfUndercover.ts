import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfUndercover = 'player' | 'wrongWord' | 'withoutWord';

export interface TextsOfUndercover extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfUndercover, TextsOfRole>;
  missionOfPlayer: string;
  missionWithoutWord: string;
  labelOfLap: string;
  buttonToEliminate: string;
  buttonToKeepEveryone: string;
  titleOfRoleShown: string;
  labelOfPlayerOut: string;
  labelOfNext: string;
  lineWhenRoundGoesOn: string;
  buttonToGoOn: string;
  labelOfLastChance: string;
  lineOfLastChance: string;
  buttonWhenGuessIsWrong: string;
  buttonWhenGuessIsRight: string;
  titleWhenPlayersWin: string;
  titleWhenIntrudersWin: string;
  titleWhenGuessIsRight: string;
  labelOfWinners: string;
}
