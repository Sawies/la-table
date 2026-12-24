import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { linesOfPlayers } from '@/00_shared/03_functions_pure/linesOfPlayers.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ButtonsOfEnd } from '@/00_shared/07_screens/ButtonsOfEnd.tsx';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';
import { arePlayersRight } from '@/01_game_detectives/03_functions_pure/stateOfDetectives.ts';

interface PropertiesOfScreenOfVerdict {
  state: StateOfDetectives;
  round: Round;
  names: string[];
}

export function ScreenOfVerdict({ state, round, names }: PropertiesOfScreenOfVerdict) {
  const language = useStoreOfTable((store) => store.language);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_DETECTIVES[language];
  const isWon = arePlayersRight(state, round.cards, texts.roles.player.name);
  const labelOfAccused =
    state.indexOfAccused === null
      ? texts.labelOfNobodyAccused
      : fillTemplate(texts.labelOfAccused, { name: names[state.indexOfAccused] });

  return (
    <>
      <Panel title={isWon ? textsOfTable.titleWhenPlayersWin : texts.titleWhenPlayersLose} subtitle={labelOfAccused}>
        <Card title={textsOfTable.labelOfRolesRevealed}>
          <ListNumbered lines={linesOfPlayers(round, names, textsOfTable)} />
        </Card>
      </Panel>
      <ButtonsOfEnd />
    </>
  );
}
