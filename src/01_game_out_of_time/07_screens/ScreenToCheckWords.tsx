import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfOutOfTime, WordOfTurn } from '@/01_game_out_of_time/01_types/stateOfOutOfTime.ts';
import type { TextsOfOutOfTime } from '@/01_game_out_of_time/01_types/textsOfOutOfTime.ts';
import { TEXTS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/textsOfOutOfTime.ts';
import {
  correctWord,
  isRoundFinished,
  pointsOfTurn,
  validateTurn,
} from '@/01_game_out_of_time/03_functions_pure/stateOfOutOfTime.ts';
import { indexOfTeamInTurn } from '@/01_game_out_of_time/03_functions_pure/teamsOfPlayers.ts';
import { ButtonsOfWords } from '@/01_game_out_of_time/05_components/ButtonsOfWords.tsx';
import { useStoreOfOutOfTime } from '@/01_game_out_of_time/06_stores/storeOfOutOfTime.ts';

function buttonsOfWords(wordsOfTurn: WordOfTurn[], texts: TextsOfOutOfTime) {
  const buttons = [];
  for (const { word, isFound } of wordsOfTurn) {
    buttons.push({ word, isFound, detail: isFound ? texts.labelOfWordFound : texts.labelOfWordNotFound });
  }
  return buttons;
}

export function ScreenToCheckWords({ state }: { state: StateOfOutOfTime }) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfOutOfTime((store) => store.change);
  const texts = TEXTS_OF_OUT_OF_TIME[language];
  const team = texts.namesOfTeams[indexOfTeamInTurn(state.indexOfTurn)];

  return (
    <>
      <Panel
        title={isRoundFinished(state) ? texts.titleWhenPileIsEmpty : texts.titleWhenTimeIsOver}
        subtitle={fillTemplate(texts.labelOfPointsOfTurn, { team, count: pointsOfTurn(state) })}>
        <Card title={texts.steps.checkWords.title}>
          <p>{texts.steps.checkWords.text}</p>
          <ButtonsOfWords
            buttons={buttonsOfWords(state.wordsOfTurn, texts)}
            onCorrect={(position) => change((current) => correctWord(current, position))}
          />
        </Card>
      </Panel>
      <BarOfPlay>
        <Button
          label={texts.buttonToValidate}
          onPress={() => change((current) => validateTurn(current, randomNumber))}
        />
      </BarOfPlay>
    </>
  );
}
