import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfDetectives = 'player' | 'wrongWord' | 'withoutWord';

export interface TextsOfDetectives extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfDetectives, TextsOfRole>;
  missionOfPlayer: string;
  missionWithoutWord: string;
  labelOfProgress: string;
  labelOfPicture: string;
  labelOfPicturesPlayed: string;
  buttonToPlayPicture: string;
  labelToChoosePicture: string;
  titleOfOwnCard: string;
  labelOfCountOfCards: string;
  lineOfOwnCard: string;
  buttonAfterOwnCard: string;
  titleOfPicturePlayed: string;
  hintOfPicturePlayed: string;
  titleOfExplanation: string;
  labelOfWordRevealed: string;
  lineOfExplanation: string;
  buttonToAccuse: string;
  buttonForTie: string;
  titleWhenPlayersWin: string;
  titleWhenPlayersLose: string;
  labelOfAccused: string;
  labelOfNobodyAccused: string;
}
