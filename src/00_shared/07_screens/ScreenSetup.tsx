import { useState } from 'react';
import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import pictureOfDice from '@/00_shared/05_components/assets/icons/dice.svg';
import pictureOfDocument from '@/00_shared/05_components/assets/icons/document.svg';
import pictureOfPlayers from '@/00_shared/05_components/assets/icons/players.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonOfSettings } from '@/00_shared/07_screens/ButtonOfSettings.tsx';
import { ContentOfGames } from '@/00_shared/07_screens/ContentOfGames.tsx';
import { ContentOfPlayers } from '@/00_shared/07_screens/ContentOfPlayers.tsx';
import { ContentOfRound } from '@/00_shared/07_screens/ContentOfRound.tsx';
import { NavigationOfPanels } from '@/00_shared/07_screens/NavigationOfPanels.tsx';
import { RailOfPanels } from '@/00_shared/07_screens/RailOfPanels.tsx';

const INDEX_OF_PANEL_OF_ROUND = 1;

interface PropertiesOfScreenSetup {
  games: Game[];
}

export function ScreenSetup({ games }: PropertiesOfScreenSetup) {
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
      title: texts.nameOfPanelGames,
      picture: pictureOfDice,
      content: <ContentOfGames games={games} indexOfPanelAfterChoice={INDEX_OF_PANEL_OF_ROUND} />,
    },
    {
      name: texts.nameOfPanelRound,
      title: game.emoji + ' ' + game.texts[language].name,
      picture: pictureOfDocument,
      content: <ContentOfRound game={game} />,
    },
    {
      name: texts.nameOfPanelPlayers,
      title: texts.nameOfPanelPlayers,
      picture: pictureOfPlayers,
      content: <ContentOfPlayers game={game} />,
    },
  ];

  const itemsOfNavigation = [];
  for (const panel of panels) {
    itemsOfNavigation.push({ label: panel.name, picture: panel.picture });
  }

  return (
    <>
      <ButtonOfSettings />
      <RailOfPanels indexOfPanel={indexOfPanel} onSettle={choosePanel} onMount={setRail}>
        {panels.map((panel) => (
          <Panel key={panel.name} title={panel.title} picture={panel.picture}>
            {panel.content}
          </Panel>
        ))}
      </RailOfPanels>
      <NavigationOfPanels rail={rail} items={itemsOfNavigation} indexOfPanel={indexOfPanel} onChoose={choosePanel} />
    </>
  );
}
