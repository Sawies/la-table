import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { rowsOfScores } from '@/00_shared/03_functions_pure/rowsOfScores.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ListOfScores } from '@/00_shared/05_components/ListOfScores.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonsOfEnd } from '@/00_shared/07_screens/ButtonsOfEnd.tsx';
import type { StateOfSameWave } from '@/01_game_same_wave/01_types/stateOfSameWave.ts';
import { TEXTS_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/textsOfSameWave.ts';
import {
  indexOfVerdict,
  maximumOfPoints,
  pointsOfPlayers,
  totalOfPoints,
} from '@/01_game_same_wave/03_functions_pure/stateOfSameWave.ts';

interface PropertiesOfScreenOfVerdict {
  state: StateOfSameWave;
  names: string[];
}

export function ScreenOfVerdict({ state, names }: PropertiesOfScreenOfVerdict) {
  const language = useStoreOfTable((store) => store.language);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_SAME_WAVE[language];
  const labelOfTotal = fillTemplate(texts.labelOfTotal, {
    points: totalOfPoints(state),
    maximum: maximumOfPoints(state),
  });

  return (
    <>
      <Panel title={textsOfTable.titleOfResults} subtitle={labelOfTotal}>
        <CardOfText title={texts.name} text={texts.verdicts[indexOfVerdict(state, texts.verdicts.length)]} />
        <Card title={texts.labelOfBestClues}>
          <ListOfScores rows={rowsOfScores(names, pointsOfPlayers(state, names.length), textsOfTable.labelOfPoints)} />
        </Card>
      </Panel>
      <ButtonsOfEnd />
    </>
  );
}
