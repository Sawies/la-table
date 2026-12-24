import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { BlockFoldable } from '@/00_shared/05_components/BlockFoldable.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListOfEndings } from '@/00_shared/05_components/ListOfEndings.tsx';
import { ListOfSteps } from '@/00_shared/05_components/ListOfSteps.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfRules {
  game: Game;
}

export function CardOfRules({ game }: PropertiesOfCardOfRules) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_TABLE[language];
  const { name, goal, steps, endings } = game.texts[language];

  return (
    <Card title={fillTemplate(texts.labelOfRules, { name })}>
      <BlockFoldable title={texts.labelOfGoal} isOpenAtStart>
        <p>{goal}</p>
      </BlockFoldable>
      <BlockFoldable title={texts.labelOfSteps}>
        <ListOfSteps steps={Object.values(steps)} labelOfExample={texts.labelOfExample} />
      </BlockFoldable>
      <BlockFoldable title={texts.labelOfEndings}>
        <ListOfEndings endings={endings} />
      </BlockFoldable>
    </Card>
  );
}
