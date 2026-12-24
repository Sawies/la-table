import type { StepOfGame } from '@/00_shared/01_types/textsOfGame.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListOfSteps } from '@/00_shared/05_components/ListOfSteps.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfSteps {
  steps: StepOfGame[];
}

export function CardOfSteps({ steps }: PropertiesOfCardOfSteps) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_TABLE[language];

  return (
    <Card title={texts.labelOfSteps}>
      <ListOfSteps steps={steps} labelOfExample={texts.labelOfExample} />
    </Card>
  );
}
