import { useState } from 'react';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { namesJoined } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenOfWinners } from '@/00_shared/07_screens/ScreenOfWinners.tsx';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';
import {
  indexesOfWinners,
  makeStateOfUndercover,
  rolesOfCards,
} from '@/01_game_undercover/03_functions_pure/stateOfUndercover.ts';
import { titleOfEnd } from '@/01_game_undercover/03_functions_pure/titlesOfUndercover.ts';
import { ScreenOfPlayerOut } from '@/01_game_undercover/07_screens/ScreenOfPlayerOut.tsx';
import { ScreenToGuessWord } from '@/01_game_undercover/07_screens/ScreenToGuessWord.tsx';
import { ScreenToVote } from '@/01_game_undercover/07_screens/ScreenToVote.tsx';

interface PropertiesOfPlayOfUndercover {
  round: Round;
}

function PlayOfUndercover({ round }: PropertiesOfPlayOfUndercover) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const texts = TEXTS_OF_UNDERCOVER[language];
  const [state, setState] = useState(() =>
    makeStateOfUndercover(rolesOfCards(round.cards, texts), round.orderOfPlayers)
  );
  const names = namesOfPlayersFilledIn(namesOfPlayers, TEXTS_OF_TABLE[language].nameOfPlayerByDefault);
  const keyOfStep = state.phase + '-' + state.lap;

  if (state.phase === 'vote') {
    return <ScreenToVote key={keyOfStep} state={state} round={round} names={names} onChange={setState} />;
  }
  if (state.phase === 'guess') {
    return <ScreenToGuessWord key={keyOfStep} state={state} names={names} onChange={setState} />;
  }
  if (state.phase === 'roleShown') {
    return <ScreenOfPlayerOut key={keyOfStep} state={state} names={names} onChange={setState} />;
  }
  const labelOfWinners = fillTemplate(texts.labelOfWinners, { names: namesJoined(indexesOfWinners(state), names) });
  return (
    <ScreenOfWinners round={round} names={names} title={titleOfEnd(state, language)} labelOfWinners={labelOfWinners} />
  );
}

export function ScreenOfUndercover() {
  const round = useStoreOfTable((store) => store.round);
  if (round === null) return null;
  return <PlayOfUndercover round={round} />;
}
