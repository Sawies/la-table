import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { rowsOfScores } from '@/00_shared/03_functions_pure/rowsOfScores.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ListOfScores } from '@/00_shared/05_components/ListOfScores.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfOutOfTime } from '@/01_game_out_of_time/01_types/stateOfOutOfTime.ts';
import { STEPS_OF_ROUNDS } from '@/01_game_out_of_time/02_constants/stepsOfRounds.ts';
import { TEXTS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/textsOfOutOfTime.ts';
import { startRoundOfWords } from '@/01_game_out_of_time/03_functions_pure/stateOfOutOfTime.ts';
import { useStoreOfOutOfTime } from '@/01_game_out_of_time/06_stores/storeOfOutOfTime.ts';

export function ScreenToAnnounceRound({ state }: { state: StateOfOutOfTime }) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfOutOfTime((store) => store.change);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_OUT_OF_TIME[language];
  const stepOfRound = texts.steps[STEPS_OF_ROUNDS[state.indexOfRound]];

  return (
    <>
      <Panel title={stepOfRound.title} subtitle={fillTemplate(texts.labelOfRound, { count: state.countOfRounds })}>
        <CardOfText title={textsOfTable.labelOfSteps} text={stepOfRound.text} />
        {state.indexOfRound === 0 ? null : (
          <Card title={texts.labelOfScores}>
            <ListOfScores rows={rowsOfScores(texts.namesOfTeams, state.points, textsOfTable.labelOfPoints)} />
          </Card>
        )}
      </Panel>
      <BarOfPlay>
        <Button label={texts.buttonToStartRound} onPress={() => change(startRoundOfWords)} />
      </BarOfPlay>
    </>
  );
}
