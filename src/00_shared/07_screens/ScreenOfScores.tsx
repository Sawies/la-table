import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import type { TextsOfTable } from '@/00_shared/01_types/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { indexesOfBestPoints } from '@/00_shared/03_functions_pure/ranksOfPoints.ts';
import { rowsOfScores } from '@/00_shared/03_functions_pure/rowsOfScores.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ListOfScores } from '@/00_shared/05_components/ListOfScores.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';

interface PropertiesOfScreenOfScores {
  names: string[];
  points: number[];
}

function labelOfWinners(names: string[], points: number[], texts: TextsOfTable): string {
  const namesOfWinners: string[] = [];
  for (const index of indexesOfBestPoints(points)) {
    namesOfWinners.push(names[index]);
  }
  const template = namesOfWinners.length > 1 ? texts.labelOfDraw : texts.labelOfWinner;
  return fillTemplate(template, { name: namesOfWinners.join(', ') });
}

export function ScreenOfScores({ names, points }: PropertiesOfScreenOfScores) {
  const language = useStoreOfTable((store) => store.language);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const texts = TEXTS_OF_TABLE[language];

  return (
    <>
      <Panel title={texts.titleOfResults} subtitle={labelOfWinners(names, points, texts)}>
        <ListOfScores rows={rowsOfScores(names, points, texts.labelOfPoints)} />
      </Panel>
      <BarAfterWait>
        <Button label={texts.buttonToLeaveResults} look="success" onPress={backToSetup} />
      </BarAfterWait>
    </>
  );
}
