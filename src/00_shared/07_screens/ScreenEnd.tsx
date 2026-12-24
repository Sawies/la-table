import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenVote } from '@/00_shared/07_screens/ScreenVote.tsx';

interface PropertiesOfScreenEnd {
  game: Game;
}

export function ScreenEnd({ game }: PropertiesOfScreenEnd) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const texts = TEXTS_OF_TABLE[language];

  if (round === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);

  return (
    <ScreenVote
      title={texts.titleOfStart}
      subtitle={fillTemplate(texts.labelOfFirstPlayer, { name: names[round.orderOfPlayers[0]] })}
      endings={game.texts[language].endings}
    />
  );
}
