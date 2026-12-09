import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfLinq extends TextsOfGame {
  roleOfSpy: string;
  roleOfCounterSpy: string;
  sentenceOfSpy: string;
  sentenceOfCounterSpy: string;
  summary: string;
}
