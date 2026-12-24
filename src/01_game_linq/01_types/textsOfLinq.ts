import type { StepOfGame, TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfLinq = 'partner' | 'withoutWord';

export type NameOfStepOfLinq = 'lookAtCard' | 'giveClue' | 'inventClue' | 'listenToOthers' | 'vote' | 'seeTruth';

export interface TextsOfLinq extends TextsOfGameOfRoles {
  steps: Record<NameOfStepOfLinq, StepOfGame>;
  roles: Record<IdOfRoleOfLinq, TextsOfRole>;
  missionOfPartner: string;
  missionWithoutWord: string;
}
