import { useState } from 'react';
import type { Game } from '@/00_shared/01_types/game.ts';
import type { LinkOfTable } from '@/00_shared/01_types/linkOfTable.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import pictureOfDice from '@/00_shared/05_components/assets/icons/dice.svg';
import pictureOfDocument from '@/00_shared/05_components/assets/icons/document.svg';
import pictureOfPlayers from '@/00_shared/05_components/assets/icons/players.svg';
import pictureOfStar from '@/00_shared/05_components/assets/icons/star.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonOfSettings } from '@/00_shared/07_screens/ButtonOfSettings.tsx';
import { ContentOfGames } from '@/00_shared/07_screens/ContentOfGames.tsx';
import { ContentOfPlayers } from '@/00_shared/07_screens/ContentOfPlayers.tsx';
import { ContentOfRegulars } from '@/00_shared/07_screens/ContentOfRegulars.tsx';
import { ContentOfRound } from '@/00_shared/07_screens/ContentOfRound.tsx';
import { NavigationOfPanels } from '@/00_shared/07_screens/NavigationOfPanels.tsx';
import { RailOfPanels } from '@/00_shared/07_screens/RailOfPanels.tsx';

const INDEX_OF_PANEL_OF_ROUND = 1;

interface PropertiesOfScreenSetup {
  games: Game[];
  links: LinkOfTable[];
}

export function ScreenSetup({ games, links }: PropertiesOfScreenSetup) {
  const language = useStoreOfTable((store) => store.language);
  const indexOfPanel = useStoreOfTable((store) => store.indexOfPanel);
  const choosePanel = useStoreOfTable((store) => store.choosePanel);
  const [rail, setRail] = useState<HTMLElement | null>(null);
  const idOfGame = useStoreOfTable((store) => store.idOfGame);
  const texts = TEXTS_OF_TABLE[language];
  const game = games[indexOfGameWithId(games, idOfGame)];

  const panels = [
    {
      name: texts.nameOfPanelGames,
      picture: pictureOfDice,
      content: <ContentOfGames games={games} links={links} indexOfPanelAfterChoice={INDEX_OF_PANEL_OF_ROUND} />,
    },
    {
      name: texts.nameOfPanelRound,
      picture: pictureOfDocument,
      content: <ContentOfRound game={game} />,
    },
  ];
  if (game.kind !== 'without_phone') {
    panels.push(
      {
        name: texts.nameOfPanelPlayers,
        picture: pictureOfPlayers,
        content: <ContentOfPlayers game={game} />,
      },
      {
        name: texts.nameOfPanelRegulars,
        picture: pictureOfStar,
        content: <ContentOfRegulars game={game} />,
      }
    );
  }

  const itemsOfNavigation = [];
  for (const panel of panels) {
    itemsOfNavigation.push({ label: panel.name, picture: panel.picture });
  }

  return (
    <>
      <ButtonOfSettings />
      <RailOfPanels countOfPanels={panels.length} indexOfPanel={indexOfPanel} onSettle={choosePanel} onMount={setRail}>
        {panels.map((panel) => (
          <Panel key={panel.name} title={panel.name} picture={panel.picture}>
            {panel.content}
          </Panel>
        ))}
      </RailOfPanels>
      <NavigationOfPanels rail={rail} items={itemsOfNavigation} indexOfPanel={indexOfPanel} onChoose={choosePanel} />
    </>
  );
}
