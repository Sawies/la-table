import type { Game } from '@/00_shared/01_types/game.ts';
import { CardOfGame } from '@/00_shared/05_components/CardOfGame.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfContentOfGames {
  games: Game[];
  indexOfPanelAfterChoice: number;
}

export function ContentOfGames({ games, indexOfPanelAfterChoice }: PropertiesOfContentOfGames) {
  const language = useStoreOfTable((store) => store.language);
  const indexOfGame = useStoreOfTable((store) => store.indexOfGame);
  const chooseGame = useStoreOfTable((store) => store.chooseGame);
  const choosePanel = useStoreOfTable((store) => store.choosePanel);

  function chooseGameAndMoveOn(index: number) {
    chooseGame(index);
    choosePanel(indexOfPanelAfterChoice);
  }

  return (
    <>
      {games.map((game, index) => (
        <CardOfGame
          key={index}
          emoji={game.emoji}
          name={game.texts[language].name}
          description={game.texts[language].description}
          isChosen={index === indexOfGame}
          onChoose={() => chooseGameAndMoveOn(index)}
        />
      ))}
    </>
  );
}
