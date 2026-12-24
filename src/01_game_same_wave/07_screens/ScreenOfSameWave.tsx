import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenToPassPhone } from '@/00_shared/07_screens/ScreenToPassPhone.tsx';
import { TEXTS_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/textsOfSameWave.ts';
import { seeTarget } from '@/01_game_same_wave/03_functions_pure/stateOfSameWave.ts';
import { useStoreOfSameWave } from '@/01_game_same_wave/06_stores/storeOfSameWave.ts';
import { ScreenOfRevealedTarget } from '@/01_game_same_wave/07_screens/ScreenOfRevealedTarget.tsx';
import { ScreenOfVerdict } from '@/01_game_same_wave/07_screens/ScreenOfVerdict.tsx';
import { ScreenToLookAtTarget } from '@/01_game_same_wave/07_screens/ScreenToLookAtTarget.tsx';
import { ScreenToSearchTarget } from '@/01_game_same_wave/07_screens/ScreenToSearchTarget.tsx';

export function ScreenOfSameWave() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const state = useStoreOfSameWave((store) => store.state);
  const change = useStoreOfSameWave((store) => store.change);
  const texts = TEXTS_OF_SAME_WAVE[language];

  if (state === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, TEXTS_OF_TABLE[language].nameOfPlayerByDefault);
  const name = names[state.turns[state.indexOfTurn].indexOfPlayer];
  const keyOfStep = state.indexOfTurn + '-' + state.phase;

  if (state.phase === 'passing') {
    const labelOfTurn = fillTemplate(texts.labelOfTurn, { position: state.indexOfTurn + 1, count: state.turns.length });
    return (
      <ScreenToPassPhone
        key={keyOfStep}
        subtitle={labelOfTurn}
        name={name}
        hint={texts.steps.lookAtTarget.text}
        labelOfButton={texts.buttonToSeeTarget}
        onPress={() => change(seeTarget)}
      />
    );
  }
  if (state.phase === 'looking') return <ScreenToLookAtTarget key={keyOfStep} state={state} />;
  if (state.phase === 'guessing') return <ScreenToSearchTarget key={keyOfStep} state={state} name={name} />;
  if (state.phase === 'revealed') return <ScreenOfRevealedTarget key={keyOfStep} state={state} name={name} />;
  return <ScreenOfVerdict key={keyOfStep} state={state} names={names} />;
}
