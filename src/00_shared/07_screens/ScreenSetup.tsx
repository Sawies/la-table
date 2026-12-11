import type { Game } from '@/00_shared/01_types/game.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { NavBar } from '@/00_shared/05_components/NavBar.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import pictureOfDice from '@/00_shared/05_components/assets/icons/dice.svg';
import pictureOfDocument from '@/00_shared/05_components/assets/icons/document.svg';
import pictureOfPlayers from '@/00_shared/05_components/assets/icons/players.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ContentOfGames } from '@/00_shared/07_screens/ContentOfGames.tsx';
import { ContentOfPlayers } from '@/00_shared/07_screens/ContentOfPlayers.tsx';
import { ContentOfRules } from '@/00_shared/07_screens/ContentOfRules.tsx';
import { RailOfPanels } from '@/00_shared/07_screens/RailOfPanels.tsx';

interface PropertiesOfScreenSetup {
  games: Game[];
}

export function ScreenSetup({ games }: PropertiesOfScreenSetup) {
  const language = useStoreOfTable((store) => store.language);
  const indexOfPanel = useStoreOfTable((store) => store.indexOfPanel);
  const choosePanel = useStoreOfTable((store) => store.choosePanel);
  const texts = TEXTS_OF_TABLE[language];

  const panels = [
    { name: texts.nameOfPanelGames, picture: pictureOfDice, content: <ContentOfGames games={games} /> },
    { name: texts.nameOfPanelPlayers, picture: pictureOfPlayers, content: <ContentOfPlayers games={games} /> },
    { name: texts.nameOfPanelRules, picture: pictureOfDocument, content: <ContentOfRules games={games} /> },
  ];

  const itemsOfNavigation = [];
  for (const panel of panels) {
    itemsOfNavigation.push({ label: panel.name, picture: panel.picture });
  }

  return (
    <>
      <RailOfPanels indexOfPanel={indexOfPanel} onSettle={choosePanel}>
        {panels.map((panel) => (
          <Panel key={panel.name} title={panel.name} picture={panel.picture}>
            {panel.content}
          </Panel>
        ))}
      </RailOfPanels>
      <NavBar items={itemsOfNavigation} indexOfItem={indexOfPanel} onChoose={choosePanel} />
    </>
  );
}
