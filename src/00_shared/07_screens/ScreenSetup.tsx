import { useState } from 'react';
import type { Game } from '@/00_shared/01_types/game.ts';
import type { LinkOfTable } from '@/00_shared/01_types/linkOfTable.ts';
import { INDEX_OF_PANEL_OF_GAMES, INDEX_OF_PANEL_OF_ROUND } from '@/00_shared/02_constants/rail.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { canBeLastOnTheRight } from '@/00_shared/03_functions_pure/groupOfPanels.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';
import { ButtonOverPanel } from '@/00_shared/05_components/ButtonOverPanel.tsx';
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

interface PropertiesOfScreenSetup {
  games: Game[];
  links: LinkOfTable[];
}

export function ScreenSetup({ games, links }: PropertiesOfScreenSetup) {
  const language = useStoreOfTable((store) => store.language);
  const indexOfPanel = useStoreOfTable((store) => store.indexOfPanel);
  const choosePanel = useStoreOfTable((store) => store.choosePanel);
  const [rail, setRail] = useState<HTMLElement | null>(null);
  const [sizeOfWindow, setSizeOfWindow] = useState(1);
  const idOfGame = useStoreOfTable((store) => store.idOfGame);
  const texts = TEXTS_OF_TABLE[language];
  const game = games[indexOfGameWithId(games, idOfGame)];

  const panels = [
    {
      name: texts.nameOfPanelPlayers,
      picture: pictureOfPlayers,
      content: <ContentOfPlayers />,
      buttonToNext: { label: texts.buttonToGames, indexOfPanel: INDEX_OF_PANEL_OF_GAMES },
    },
    {
      name: texts.nameOfPanelGames,
      picture: pictureOfDice,
      content: <ContentOfGames games={games} links={links} indexOfPanelAfterChoice={INDEX_OF_PANEL_OF_ROUND} />,
      buttonToNext: {
        label: game.kind === 'without_phone' ? texts.buttonToRules : texts.buttonToRound,
        indexOfPanel: INDEX_OF_PANEL_OF_ROUND,
      },
    },
    {
      name: texts.nameOfPanelRound,
      picture: pictureOfDocument,
      content: <ContentOfRound game={game} />,
      buttonToNext: null,
    },
  ];

  const itemsOfNavigation = [];
  for (const panel of panels) {
    itemsOfNavigation.push({ label: panel.name, picture: panel.picture });
  }

  return (
    <>
      <ButtonOfSettings />
      <RailOfPanels indexOfPanel={indexOfPanel} onSettle={choosePanel} onMeasure={setSizeOfWindow} onMount={setRail}>
        {panels.map(({ name, picture, content, buttonToNext }, index) => (
          <Panel key={name} title={name} picture={picture}>
            {content}
            {buttonToNext !== null && canBeLastOnTheRight(index, indexOfPanel, sizeOfWindow, panels.length) ? (
              <ButtonOverPanel label={buttonToNext.label} onPress={() => choosePanel(buttonToNext.indexOfPanel)} />
            ) : null}
          </Panel>
        ))}
      </RailOfPanels>
      <NavigationOfPanels rail={rail} items={itemsOfNavigation} indexOfPanel={indexOfPanel} onChoose={choosePanel} />
    </>
  );
}
