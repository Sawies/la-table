import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import type { PieceOfRumor } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import type { TextsOfRumor } from '@/01_game_rumor/01_types/textsOfRumor.ts';

export function linesOfStory(pieces: PieceOfRumor[], nameOfStar: string, texts: TextsOfRumor) {
  const lines = [];
  for (const { kind, text } of pieces) {
    lines.push({ start: fillTemplate(texts.startsOfPieces[kind], { name: nameOfStar }), text });
  }
  return lines;
}
