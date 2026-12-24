import type { StepOfGame, TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfInsider = 'master' | 'insider' | 'player';

export type NameOfStepOfInsider =
  | 'lookAtCard'
  | 'showMaster'
  | 'askQuestions'
  | 'findWord'
  | 'lookForInsider'
  | 'guessCountOfInsiders'
  | 'vote'
  | 'seeTruth';

export interface TextsOfInsider extends TextsOfGameOfRoles {
  steps: Record<NameOfStepOfInsider, StepOfGame>;
  roles: Record<IdOfRoleOfInsider, TextsOfRole>;
  missionOfMaster: string;
  missionOfInsider: string;
  missionOfPlayer: string;
  missionOfPlayerWithoutInsider: string;
}
