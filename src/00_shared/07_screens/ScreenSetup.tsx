import { useState } from 'react';
import type { Game } from '@/00_shared/01_types/game.ts';
import type { LinkOfTable } from '@/00_shared/01_types/linkOfTable.ts';
import {
  INDEX_OF_PANEL_OF_GAMES,
  INDEX_OF_PANEL_OF_PLAYERS,
  INDEX_OF_PANEL_OF_ROUND,
} from '@/00_shared/02_constants/rail.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import pictureOfDice from '@/00_shared/05_components/assets/icons/dice.svg';
import pictureOfDocument from '@/00_shared/05_components/assets/icons/document.svg';
import pictureOfPlayers from '@/00_shared/05_components/assets/icons/players.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonOfPanel } from '@/00_shared/07_screens/ButtonOfPanel.tsx';
import { ButtonOfSettings } from '@/00_shared/07_screens/ButtonOfSettings.tsx';
import { ButtonOfStart } from '@/00_shared/07_screens/ButtonOfStart.tsx';
import { ContentOfGames } from '@/00_shared/07_screens/ContentOfGames.tsx';
import { ContentOfPlayers } from '@/00_shared/07_screens/ContentOfPlayers.tsx';
import { ContentOfRound } from '@/00_shared/07_screens/ContentOfRound.tsx';
import { NavigationOfPanels } from '@/00_shared/07_screens/NavigationOfPanels.tsx';
import { RailOfPanels } from '@/00_shared/07_screens/RailOfPanels.tsx';

interface PropertiesOfScreenSetup {
  games: Game[];
  links: LinkOfTable[];
}

export function ScreenSetup({ games, links }: PropertiesOfScreenSetup) {
  const language = useStoreOfTable((store) => store.language);
  const indexOfPanel = useStoreOfTable((store) => store.indexOfPanel);
  const choosePanel = useStoreOfTable((store) => store.choosePanel);
  const noticeLastPanelInView = useStoreOfTable((store) => store.noticeLastPanelInView);
  const idOfGame = useStoreOfTable((store) => store.idOfGame);
  const chooseGame = useStoreOfTable((store) => store.chooseGame);
  const [rail, setRail] = useState<HTMLElement | null>(null);
  const texts = TEXTS_OF_TABLE[language];
  const game = games[indexOfGameWithId(games, idOfGame)];

  function chooseAnotherGame() {
    chooseGame(games[0].id);
    choosePanel(INDEX_OF_PANEL_OF_GAMES);
  }

  const panels = [
    {
      name: texts.nameOfPanelPlayers,
      picture: pictureOfPlayers,
      content: <ContentOfPlayers />,
      button: (
        <ButtonOfPanel
          indexOfPanel={INDEX_OF_PANEL_OF_PLAYERS}
          label={texts.buttonToGames}
          onPress={() => choosePanel(INDEX_OF_PANEL_OF_GAMES)}
        />
      ),
    },
    {
      name: texts.nameOfPanelGames,
      picture: pictureOfDice,
      content: <ContentOfGames games={games} links={links} indexOfPanelAfterChoice={INDEX_OF_PANEL_OF_ROUND} />,
      button: (
        <ButtonOfPanel
          indexOfPanel={INDEX_OF_PANEL_OF_GAMES}
          label={game.kind === 'without_phone' ? texts.buttonToRules : texts.buttonToRound}
          onPress={() => choosePanel(INDEX_OF_PANEL_OF_ROUND)}
        />
      ),
    },
    {
      name: texts.nameOfPanelRound,
      picture: pictureOfDocument,
      content: <ContentOfRound game={game} />,
      button:
        game.kind === 'without_phone' ? (
          <ButtonOfPanel
            indexOfPanel={INDEX_OF_PANEL_OF_ROUND}
            label={texts.buttonToAnotherGame}
            onPress={chooseAnotherGame}
          />
        ) : (
          <ButtonOfStart game={game} />
        ),
    },
  ];

  const itemsOfNavigation = [];
  for (const panel of panels) {
    itemsOfNavigation.push({ label: panel.name, picture: panel.picture });
  }

  return (
    <>
      <ButtonOfSettings />
      <RailOfPanels indexOfPanel={indexOfPanel} onSettle={choosePanel} onView={noticeLastPanelInView} onMount={setRail}>
        {panels.map(({ name, picture, content, button }) => (
          <Panel key={name} title={name} picture={picture}>
            {content}
            {button}
          </Panel>
        ))}
      </RailOfPanels>
      <NavigationOfPanels rail={rail} items={itemsOfNavigation} indexOfPanel={indexOfPanel} onChoose={choosePanel} />
    </>
  );
}
