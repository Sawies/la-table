import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { BlockFoldable } from '@/00_shared/05_components/BlockFoldable.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { ListOfRights } from '@/00_shared/05_components/ListOfRights.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfRules {
  game: Game;
}

export function CardOfRules({ game }: PropertiesOfCardOfRules) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_TABLE[language];
  const { name, goal, steps, allowed, forbidden, endings } = game.texts[language];

  return (
    <Card title={fillTemplate(texts.labelOfRules, { name })}>
      <BlockFoldable title={texts.labelOfGoal} isOpenAtStart>
        <p>{goal}</p>
      </BlockFoldable>
      <BlockFoldable title={texts.labelOfSteps}>
        <ListNumbered lines={steps} />
      </BlockFoldable>
      <BlockFoldable title={texts.labelOfRights}>
        <ListOfRights title={texts.labelOfAllowed} lines={allowed} look="allowed" />
        <ListOfRights title={texts.labelOfForbidden} lines={forbidden} look="forbidden" />
      </BlockFoldable>
      <BlockFoldable title={texts.labelOfEndings}>
        {endings.map((ending) => (
          <p key={ending}>{ending}</p>
        ))}
      </BlockFoldable>
    </Card>
  );
}
