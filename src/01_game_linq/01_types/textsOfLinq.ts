import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfLinq extends TextsOfGame {
  roleOfSpy: string;
  roleOfFooledSpy: string;
  roleOfCounterSpy: string;
  roleOfAgent: string;
  missionOfSpy: string;
  missionOfCounterSpy: string;
  missionOfAgent: string;
  summary: string;
}
