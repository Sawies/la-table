import type { StepOfGame, TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfDetectives = 'player' | 'wrongWord' | 'withoutWord';

export type NameOfStepOfDetectives =
  | 'lookAtCard'
  | 'choosePicture'
  | 'chooseWithoutWord'
  | 'showPicture'
  | 'seeWord'
  | 'explainPictures'
  | 'vote'
  | 'playWithRealCards';

export interface TextsOfDetectives extends TextsOfGameOfRoles {
  steps: Record<NameOfStepOfDetectives, StepOfGame>;
  roles: Record<IdOfRoleOfDetectives, TextsOfRole>;
  missionOfPlayer: string;
  missionWithoutWord: string;
  labelOfProgress: string;
  labelOfPicture: string;
  labelOfPicturesPlayed: string;
  buttonToPlayPicture: string;
  labelToChoosePicture: string;
  labelOfCountOfCards: string;
  buttonAfterOwnCard: string;
  titleOfPicturePlayed: string;
  titleOfExplanation: string;
  labelOfWordRevealed: string;
  buttonToAccuse: string;
  buttonForTie: string;
  titleWhenPlayersWin: string;
  titleWhenPlayersLose: string;
  labelOfAccused: string;
  labelOfNobodyAccused: string;
  labelOfWhoIsAccused: string;
}
