import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfDetectives = 'player' | 'impostor';

export interface TextsOfDetectives extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfDetectives, TextsOfRole>;
  missionOfPlayer: string;
  missionOfImpostor: string;
  labelOfProgress: string;
  labelOfPicture: string;
  labelOfHand: string;
  labelOfPicturesPlayed: string;
  buttonToPlayPicture: string;
  labelToChoosePicture: string;
  titleOfOwnCard: string;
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
  titleWhenImpostorWins: string;
  labelOfAccused: string;
  labelOfNobodyAccused: string;
}
