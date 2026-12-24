import type { Game } from '@/00_shared/01_types/game.ts';
import type { LinkOfTable } from '@/00_shared/01_types/linkOfTable.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';
import { CardOfBonus, CardOfLink } from '@/00_shared/05_components/CardOfBonus.tsx';
import { CardOfGame } from '@/00_shared/05_components/CardOfGame.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import './ContentOfGames.css';

interface PropertiesOfContentOfGames {
  games: Game[];
  links: LinkOfTable[];
  indexOfPanelAfterChoice: number;
}

export function ContentOfGames({ games, links, indexOfPanelAfterChoice }: PropertiesOfContentOfGames) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_TABLE[language];
  const idOfGame = useStoreOfTable((store) => store.idOfGame);
  const idOfChosenGame = games[indexOfGameWithId(games, idOfGame)].id;
  const chooseGame = useStoreOfTable((store) => store.chooseGame);
  const choosePanel = useStoreOfTable((store) => store.choosePanel);
  const gamesOfPhone = games.filter((game) => game.kind !== 'without_phone');
  const gamesWithoutPhone = games.filter((game) => game.kind === 'without_phone');

  function chooseGameAndMoveOn(id: string) {
    chooseGame(id);
    choosePanel(indexOfPanelAfterChoice);
  }

  return (
    <>
      {gamesOfPhone.map((game) => (
        <CardOfGame
          key={game.id}
          emoji={game.emoji}
          name={game.texts[language].name}
          badge={game.isInTest ? texts.labelOfTest : undefined}
          description={game.texts[language].description}
          isChosen={game.id === idOfChosenGame}
          onChoose={() => chooseGameAndMoveOn(game.id)}
        />
      ))}
      <h2 className="content-of-games__title">{texts.titleOfBonus}</h2>
      <div className="content-of-games__bonus">
        {gamesWithoutPhone.map((game) => (
          <CardOfBonus
            key={game.id}
            emoji={game.emoji}
            name={game.texts[language].name}
            badge={game.isInTest ? texts.labelOfTest : undefined}
            description={game.texts[language].description}
            isChosen={game.id === idOfChosenGame}
            onChoose={() => chooseGameAndMoveOn(game.id)}
          />
        ))}
        {links.map((link) => (
          <CardOfLink
            key={link.addresses[language]}
            emoji={link.emoji}
            name={link.texts[language].name}
            description={link.texts[language].description}
            address={link.addresses[language]}
          />
        ))}
      </div>
    </>
  );
}
