import type { TurnOfPlayer } from '@/00_shared/01_types/turnOfPlayer.ts';
import type { PictureOfDream } from '@/01_game_detectives/01_types/pictureOfDream.ts';

export interface PicturePlayed {
  indexOfPlayer: number;
  picture: PictureOfDream;
}

export interface StateOfDetectives {
  phase: 'choosing' | 'showing' | 'explaining' | 'voting' | 'finished';
  turns: TurnOfPlayer[];
  hands: PictureOfDream[][];
  picturesPlayed: PicturePlayed[];
  indexOfTurn: number;
  indexOfExplanation: number;
  indexOfAccused: number | null;
}
