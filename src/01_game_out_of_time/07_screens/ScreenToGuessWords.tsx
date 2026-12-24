import { useEffect } from 'react';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { startTickingEverySecond } from '@/00_shared/04_functions_external/startTickingEverySecond.ts';
import { BarOfTime } from '@/00_shared/05_components/BarOfTime.tsx';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfOutOfTime } from '@/01_game_out_of_time/01_types/stateOfOutOfTime.ts';
import { STEPS_OF_ROUNDS } from '@/01_game_out_of_time/02_constants/stepsOfRounds.ts';
import { TEXTS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/textsOfOutOfTime.ts';
import { canPassWord, findWord, passWord, tickTurn } from '@/01_game_out_of_time/03_functions_pure/stateOfOutOfTime.ts';
import { PadOfWord } from '@/01_game_out_of_time/05_components/PadOfWord.tsx';
import { useStoreOfOutOfTime } from '@/01_game_out_of_time/06_stores/storeOfOutOfTime.ts';

export function ScreenToGuessWords({ state }: { state: StateOfOutOfTime }) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfOutOfTime((store) => store.change);
  const texts = TEXTS_OF_OUT_OF_TIME[language];
  const word = state.pile[0];

  useEffect(() => startTickingEverySecond(() => change(tickTurn)), [change]);

  return (
    <>
      <Panel
        title={fillTemplate(texts.titleOfTime, { count: state.secondsLeft })}
        subtitle={texts.steps[STEPS_OF_ROUNDS[state.indexOfRound]].title}>
        <BarOfTime
          secondsInTotal={state.secondsOfTurn}
          restartKey={String(state.indexOfTurn)}
          label={fillTemplate(texts.labelOfTime, { count: state.secondsLeft })}
        />
        <PadOfWord label={texts.labelOfWordToGuess} word={word} />
        <p>{fillTemplate(texts.labelOfWordsLeft, { count: state.pile.length })}</p>
      </Panel>
      <BarOfPlay key={word}>
        <Button
          label={texts.buttonToPassWord}
          look="quiet"
          isDisabled={!canPassWord(state)}
          onPress={() => change(passWord)}
        />
        <Button label={texts.buttonWhenFound} onPress={() => change(findWord)} />
      </BarOfPlay>
    </>
  );
}
