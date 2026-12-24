import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfSameWave } from '@/01_game_same_wave/01_types/stateOfSameWave.ts';
import { TEXTS_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/textsOfSameWave.ts';
import {
  goToNextTurn,
  isOnLastTurn,
  maximumOfPoints,
  totalOfPoints,
} from '@/01_game_same_wave/03_functions_pure/stateOfSameWave.ts';
import { zonesOfTarget } from '@/01_game_same_wave/03_functions_pure/targetOfScale.ts';
import { LineOfOpposites } from '@/01_game_same_wave/05_components/LineOfOpposites.tsx';
import { useStoreOfSameWave } from '@/01_game_same_wave/06_stores/storeOfSameWave.ts';

interface PropertiesOfScreenOfRevealedTarget {
  state: StateOfSameWave;
  name: string;
}

export function ScreenOfRevealedTarget({ state, name }: PropertiesOfScreenOfRevealedTarget) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfSameWave((store) => store.change);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_SAME_WAVE[language];
  const { left, right } = state.scales[state.indexOfTurn];
  const labelOfTotal = fillTemplate(texts.labelOfTotal, {
    points: totalOfPoints(state),
    maximum: maximumOfPoints(state),
  });

  return (
    <>
      <Panel title={texts.titlesOfPoints[state.pointsOfTurns[state.indexOfTurn]]} subtitle={labelOfTotal}>
        <LineOfOpposites
          left={left}
          right={right}
          label={fillTemplate(texts.labelOfNeedle, { left, right })}
          zones={zonesOfTarget(state.targets[state.indexOfTurn], state.widthOfZone)}
          positionOfNeedle={state.positionOfNeedle}
        />
        <CardOfText
          title={fillTemplate(texts.labelOfClueGiven, { name })}
          text={fillTemplate(texts.lineOfDefense, { name })}
        />
      </Panel>
      <BarOfPlay>
        <Button
          label={isOnLastTurn(state) ? textsOfTable.buttonToSeeResults : textsOfTable.buttonToNextTurn}
          onPress={() => change(goToNextTurn)}
        />
      </BarOfPlay>
    </>
  );
}
