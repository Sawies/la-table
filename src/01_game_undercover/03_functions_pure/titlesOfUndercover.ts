import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import type { StateOfUndercover } from '@/01_game_undercover/01_types/stateOfUndercover.ts';
import type { TextsOfUndercover } from '@/01_game_undercover/01_types/textsOfUndercover.ts';

export function titleOfEnd(state: StateOfUndercover, texts: TextsOfUndercover): string {
  if (state.winners === 'guesser') return texts.titleWhenGuessIsRight;
  if (state.winners === 'players') return texts.titleWhenPlayersWin;
  return texts.titleWhenIntrudersWin;
}

export function titleOfPlayerOut(state: StateOfUndercover, names: string[], texts: TextsOfUndercover): string {
  const indexOfPlayer = state.indexOfPlayerOut ?? 0;
  const role = texts.roles[state.roles[indexOfPlayer]].name;
  return fillTemplate(texts.titleOfRoleShown, { name: names[indexOfPlayer], role });
}
