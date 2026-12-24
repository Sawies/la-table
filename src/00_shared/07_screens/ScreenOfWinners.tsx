import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { linesOfPlayers } from '@/00_shared/03_functions_pure/linesOfPlayers.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonsOfEnd } from '@/00_shared/07_screens/ButtonsOfEnd.tsx';

interface PropertiesOfScreenOfWinners {
  round: Round;
  names: string[];
  title: string;
  labelOfWinners: string;
}

export function ScreenOfWinners({ round, names, title, labelOfWinners }: PropertiesOfScreenOfWinners) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_TABLE[language];

  return (
    <>
      <Panel title={title} subtitle={labelOfWinners}>
        <Card title={texts.labelOfRolesRevealed}>
          <ListNumbered lines={linesOfPlayers(round, names, texts)} />
        </Card>
      </Panel>
      <ButtonsOfEnd />
    </>
  );
}
