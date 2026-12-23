import type { Round } from '@/00_shared/01_types/round.ts';
import type { TextsOfTable } from '@/00_shared/01_types/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';

export function linesOfPlayers(round: Round, names: string[], areRolesShown: boolean, texts: TextsOfTable): string[] {
  const lines: string[] = [];
  for (const indexOfPlayer of round.orderOfPlayers) {
    const { trueRole: role, secretWord } = round.cards[indexOfPlayer];
    const name = names[indexOfPlayer];
    if (!areRolesShown) lines.push(name);
    else if (secretWord === null) lines.push(fillTemplate(texts.labelOfPlayerRevealed, { name, role }));
    else lines.push(fillTemplate(texts.labelOfPlayerRevealedWithWord, { name, role, word: secretWord }));
  }
  return lines;
}
