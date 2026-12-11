import type { Game } from '@/00_shared/01_types/game.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfContentOfRules {
  games: Game[];
}

export function ContentOfRules({ games }: PropertiesOfContentOfRules) {
  const language = useStoreOfTable((store) => store.language);
  const indexOfGame = useStoreOfTable((store) => store.indexOfGame);
  const game = games[indexOfGame];
  const texts = game.texts[language];

  return (
    <Card title={game.emoji + ' ' + texts.name}>
      <ListNumbered lines={texts.rules} />
    </Card>
  );
}
