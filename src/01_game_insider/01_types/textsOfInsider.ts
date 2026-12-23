import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfInsider = 'master' | 'insider' | 'player' | 'witness';

export interface TextsOfInsider extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfInsider, TextsOfRole>;
  missionOfMaster: string;
  missionOfInsider: string;
  missionOfPlayer: string;
  missionOfPlayerWithoutInsider: string;
  missionOfWitness: string;
  taskOfVoteWithoutInsider: string;
  nameOfPhaseOfQuestions: string;
}
