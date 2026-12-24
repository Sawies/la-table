import type { StepOfGame, TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';
import type { KindOfPiece } from '@/01_game_rumor/01_types/kindOfPiece.ts';

export type NameOfStepOfRumor = 'findStar' | 'choosePiece' | 'readStory' | 'findAuthors' | 'seeTruth';

export interface TextsOfRumor extends TextsOfGame {
  steps: Record<NameOfStepOfRumor, StepOfGame>;
  startsOfPieces: Record<KindOfPiece, string>;
  labelOfRumor: string;
  buttonToChoose: string;
  titleOfChoice: string;
  subtitleOfChoice: string;
  labelOfStart: string;
  buttonToChooseFirst: string;
  buttonToHideAndPass: string;
  buttonToReadRumor: string;
  titleOfRumor: string;
  subtitleOfRumor: string;
  buttonToAccuse: string;
  titleOfAccusation: string;
  subtitleOfAccusation: string;
  lineOfAccusation: string;
  buttonToPointFirst: string;
  buttonToPoint: string;
  titleOfReveal: string;
  labelOfFound: string;
  labelOfAuthors: string;
  labelOfAuthorFound: string;
  labelOfAuthorMissed: string;
  buttonToNextRumor: string;
  buttonToSeeResults: string;
}
