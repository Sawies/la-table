import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import type { TextsOfTable } from '@/00_shared/01_types/textsOfTable.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListOfRoles } from '@/00_shared/05_components/ListOfRoles.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfRoles {
  rolesInPlay: RoleInPlay[];
}

function rowsOfRoles(rolesInPlay: RoleInPlay[], texts: TextsOfTable) {
  const rows = [];
  for (const { texts: textsOfRole, count } of rolesInPlay) {
    rows.push({
      name: textsOfRole.name,
      count: count === null ? texts.labelOfAllTheOthers : fillTemplate(texts.labelOfCountOfRole, { count }),
      knows: textsOfRole.knows,
      goal: fillTemplate(texts.labelOfGoalOfRole, { goal: textsOfRole.goal }),
    });
  }
  return rows;
}

export function CardOfRoles({ rolesInPlay }: PropertiesOfCardOfRoles) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_TABLE[language];

  return (
    <Card title={texts.labelOfRolesInPlay}>
      <ListOfRoles rows={rowsOfRoles(rolesInPlay, texts)} />
    </Card>
  );
}
