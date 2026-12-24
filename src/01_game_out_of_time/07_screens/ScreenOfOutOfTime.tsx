import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenOfScores } from '@/00_shared/07_screens/ScreenOfScores.tsx';
import { ScreenToPassPhone } from '@/00_shared/07_screens/ScreenToPassPhone.tsx';
import { TEXTS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/textsOfOutOfTime.ts';
import { startTurn } from '@/01_game_out_of_time/03_functions_pure/stateOfOutOfTime.ts';
import { indexOfPlayerInTurn, indexOfTeamInTurn } from '@/01_game_out_of_time/03_functions_pure/teamsOfPlayers.ts';
import { useStoreOfOutOfTime } from '@/01_game_out_of_time/06_stores/storeOfOutOfTime.ts';
import { ScreenToAnnounceRound } from '@/01_game_out_of_time/07_screens/ScreenToAnnounceRound.tsx';
import { ScreenToCheckWords } from '@/01_game_out_of_time/07_screens/ScreenToCheckWords.tsx';
import { ScreenToGuessWords } from '@/01_game_out_of_time/07_screens/ScreenToGuessWords.tsx';
import { ScreenToMakeTeams } from '@/01_game_out_of_time/07_screens/ScreenToMakeTeams.tsx';

export function ScreenOfOutOfTime() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const state = useStoreOfOutOfTime((store) => store.state);
  const change = useStoreOfOutOfTime((store) => store.change);
  const texts = TEXTS_OF_OUT_OF_TIME[language];

  if (state === null) return null;
  if (state.phase === 'finished') return <ScreenOfScores names={texts.namesOfTeams} points={state.points} />;

  const names = namesOfPlayersFilledIn(namesOfPlayers, TEXTS_OF_TABLE[language].nameOfPlayerByDefault);
  const keyOfStep = state.phase + '-' + state.indexOfTurn;

  if (state.phase === 'passing') {
    const team = texts.namesOfTeams[indexOfTeamInTurn(state.indexOfTurn)];
    return (
      <ScreenToPassPhone
        key={keyOfStep}
        subtitle={fillTemplate(texts.labelOfTeamInTurn, { team })}
        name={names[indexOfPlayerInTurn(state.teams, state.indexOfTurn)]}
        hint={texts.steps.guessWord.text}
        labelOfButton={texts.buttonToStartTurn}
        onPress={() => change(startTurn)}
      />
    );
  }
  if (state.phase === 'teams') return <ScreenToMakeTeams key={keyOfStep} state={state} names={names} />;
  if (state.phase === 'announcing') return <ScreenToAnnounceRound key={keyOfStep} state={state} />;
  if (state.phase === 'guessing') return <ScreenToGuessWords key={keyOfStep} state={state} />;
  return <ScreenToCheckWords key={keyOfStep} state={state} />;
}
