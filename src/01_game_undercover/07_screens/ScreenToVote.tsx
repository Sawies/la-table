import { useState } from 'react';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { buttonsOfPlayers } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { CardOfSteps } from '@/00_shared/07_screens/CardOfSteps.tsx';
import type { StateOfUndercover } from '@/01_game_undercover/01_types/stateOfUndercover.ts';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';
import { eliminatePlayer, keepEveryone } from '@/01_game_undercover/03_functions_pure/stateOfUndercover.ts';

interface PropertiesOfScreenToVote {
  state: StateOfUndercover;
  round: Round;
  names: string[];
  onChange: (state: StateOfUndercover) => void;
}

export function ScreenToVote({ state, round, names, onChange }: PropertiesOfScreenToVote) {
  const language = useStoreOfTable((store) => store.language);
  const [indexOfSuspect, setIndexOfSuspect] = useState<number | null>(null);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_UNDERCOVER[language];
  const suspects = indexOfSuspect === null ? [] : [indexOfSuspect];

  return (
    <>
      <Panel
        title={fillTemplate(texts.labelOfLap, { lap: state.lap })}
        subtitle={fillTemplate(textsOfTable.labelOfFirstPlayer, { name: names[state.playersLeft[0]] })}>
        <Card title={texts.labelOfWhoLeaves}>
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(state.playersLeft, names, suspects)}
            onChoose={(position) => setIndexOfSuspect(state.playersLeft[position])}
          />
        </Card>
        <CardOfSteps steps={round.steps} />
        <CardOfRoles rolesInPlay={round.rolesInPlay} />
      </Panel>
      <BarOfPlay>
        {indexOfSuspect === null ? (
          <Button label={texts.buttonToKeepEveryone} look="quiet" onPress={() => onChange(keepEveryone(state))} />
        ) : (
          <Button
            label={fillTemplate(texts.buttonToEliminate, { name: names[indexOfSuspect] })}
            onPress={() => onChange(eliminatePlayer(state, indexOfSuspect))}
          />
        )}
      </BarOfPlay>
    </>
  );
}
