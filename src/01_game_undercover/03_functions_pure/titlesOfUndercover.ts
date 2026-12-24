import type { Language } from '@/00_shared/01_types/language.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import type { StateOfUndercover } from '@/01_game_undercover/01_types/stateOfUndercover.ts';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';

export function titleOfEnd(state: StateOfUndercover, language: Language): string {
  const texts = TEXTS_OF_UNDERCOVER[language];
  if (state.winners === 'guesser') return texts.titleWhenGuessIsRight;
  if (state.winners === 'players') return TEXTS_OF_TABLE[language].titleWhenPlayersWin;
  return texts.titleWhenIntrudersWin;
}

export function titleOfPlayerOut(state: StateOfUndercover, names: string[], language: Language): string {
  const indexOfPlayer = state.indexOfPlayerOut ?? 0;
  const role = TEXTS_OF_UNDERCOVER[language].roles[state.roles[indexOfPlayer]].name;
  return fillTemplate(TEXTS_OF_TABLE[language].labelOfPlayerRevealed, { name: names[indexOfPlayer], role });
}
