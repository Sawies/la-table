import type { GameOfPlay, GameOfRoles } from '@/00_shared/01_types/game.ts';
import { INDEX_OF_PANEL_OF_PLAYERS, INDEX_OF_PANEL_OF_ROUND } from '@/00_shared/02_constants/rail.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonOfPanel } from '@/00_shared/07_screens/ButtonOfPanel.tsx';

interface PropertiesOfButtonOfStart {
  game: GameOfRoles | GameOfPlay;
}

export function ButtonOfStart({ game }: PropertiesOfButtonOfStart) {
  const language = useStoreOfTable((store) => store.language);
  const countOfPlayers = useStoreOfTable((store) => store.namesOfPlayers.length);
  const startGame = useStoreOfTable((store) => store.startGame);
  const seatPlayersUpTo = useStoreOfTable((store) => store.seatPlayersUpTo);
  const choosePanel = useStoreOfTable((store) => store.choosePanel);
  const texts = TEXTS_OF_TABLE[language];

  function seatMissingPlayers() {
    seatPlayersUpTo(game.minimumCountOfPlayers);
    choosePanel(INDEX_OF_PANEL_OF_PLAYERS);
  }

  if (countOfPlayers < game.minimumCountOfPlayers) {
    return (
      <ButtonOfPanel
        indexOfPanel={INDEX_OF_PANEL_OF_ROUND}
        label={fillTemplate(texts.buttonToAddMissingPlayers, { count: game.minimumCountOfPlayers })}
        onPress={seatMissingPlayers}
      />
    );
  }

  return (
    <ButtonOfPanel
      indexOfPanel={INDEX_OF_PANEL_OF_ROUND}
      label={fillTemplate(texts.buttonToStartRound, { count: countOfPlayers })}
      onPress={() => startGame(game)}
    />
  );
}
