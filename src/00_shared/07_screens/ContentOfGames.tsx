import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';
import { CardOfGame } from '@/00_shared/05_components/CardOfGame.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfContentOfGames {
  games: Game[];
  indexOfPanelAfterChoice: number;
}

export function ContentOfGames({ games, indexOfPanelAfterChoice }: PropertiesOfContentOfGames) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_TABLE[language];
  const idOfGame = useStoreOfTable((store) => store.idOfGame);
  const idOfChosenGame = games[indexOfGameWithId(games, idOfGame)].id;
  const chooseGame = useStoreOfTable((store) => store.chooseGame);
  const choosePanel = useStoreOfTable((store) => store.choosePanel);

  function chooseGameAndMoveOn(id: string) {
    chooseGame(id);
    choosePanel(indexOfPanelAfterChoice);
  }

  return (
    <>
      {games.map((game) => (
        <CardOfGame
          key={game.id}
          emoji={game.emoji}
          name={game.texts[language].name}
          badge={game.stage === undefined ? undefined : texts.labelsOfStages[game.stage]}
          description={game.texts[language].description}
          isChosen={game.id === idOfChosenGame}
          onChoose={() => chooseGameAndMoveOn(game.id)}
        />
      ))}
    </>
  );
}
