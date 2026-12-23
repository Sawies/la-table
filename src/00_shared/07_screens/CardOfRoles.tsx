import type { GameOfRoles } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { BlockFoldable } from '@/00_shared/05_components/BlockFoldable.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfRoles {
  game: GameOfRoles;
}

export function CardOfRoles({ game }: PropertiesOfCardOfRoles) {
  const language = useStoreOfTable((store) => store.language);
  const optionsOfGames = useStoreOfTable((store) => store.optionsOfGames);
  const { roles } = game.texts[language];
  const options = valuesOfOptionsCompleted(game.options, optionsOfGames[game.id]);

  return (
    <Card title={TEXTS_OF_TABLE[language].labelOfRolesInPlay}>
      {game.rolesInPlay(options).map((idOfRole) => (
        <BlockFoldable key={idOfRole} title={roles[idOfRole].name}>
          <p>{roles[idOfRole].description}</p>
        </BlockFoldable>
      ))}
    </Card>
  );
}
