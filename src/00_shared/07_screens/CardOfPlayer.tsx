import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { BoxOfRole } from '@/00_shared/05_components/BoxOfRole.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfPlayer {
  card: RoleCard;
}

export function CardOfPlayer({ card }: PropertiesOfCardOfPlayer) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_TABLE[language];

  return (
    <>
      <BoxOfRole
        card={card}
        lineOfTheme={card.theme === null ? null : fillTemplate(texts.labelOfTheme, { theme: card.theme })}
        labelOfRole={texts.labelOfRole}
        labelOfWord={card.labelOfWord ?? texts.labelOfWord}
        labelOfNoWord={card.labelOfNoWord ?? texts.labelOfNoWord}
      />
      <CardOfText title={texts.labelOfMission} text={card.mission} />
    </>
  );
}
