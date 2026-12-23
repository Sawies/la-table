import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfInsider extends TextsOfGame {
  roleOfMaster: string;
  roleOfInsider: string;
  roleOfCitizen: string;
  roleOfWitness: string;
  missionOfMaster: string;
  missionOfInsider: string;
  missionOfCitizen: string;
  missionOfWitness: string;
  summary: string;
  nameOfPhaseOfQuestions: string;
}
