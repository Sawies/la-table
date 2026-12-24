import { useState } from 'react';
import type { Round } from '@/00_shared/01_types/round.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { CardOfSteps } from '@/00_shared/07_screens/CardOfSteps.tsx';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';
import {
  accuse,
  picturesOfPlayer,
  secretWordOfPlayers,
} from '@/01_game_detectives/03_functions_pure/stateOfDetectives.ts';
import { GridOfPictures } from '@/01_game_detectives/05_components/GridOfPictures.tsx';

interface PropertiesOfScreenToAccuse {
  state: StateOfDetectives;
  round: Round;
  names: string[];
  countOfLaps: number;
  onChange: (state: StateOfDetectives) => void;
}

function picturesToExplain(state: StateOfDetectives, orderOfPlayers: number[], names: string[]) {
  const pictures = [];
  for (const indexOfPlayer of orderOfPlayers) {
    const name = names[indexOfPlayer];
    for (const picture of picturesOfPlayer(state, indexOfPlayer)) {
      pictures.push({ picture, label: name, caption: name });
    }
  }
  return pictures;
}

export function ScreenToAccuse({ state, round, names, countOfLaps, onChange }: PropertiesOfScreenToAccuse) {
  const language = useStoreOfTable((store) => store.language);
  const [indexOfSuspect, setIndexOfSuspect] = useState<number | null>(null);
  const texts = TEXTS_OF_DETECTIVES[language];
  const word = secretWordOfPlayers(round.cards, texts.roles.player.name);
  const pictures = picturesToExplain(state, round.orderOfPlayers, names);
  const buttons = names.map((name, index) => ({ name, isHighlighted: index === indexOfSuspect }));

  return (
    <>
      <Panel title={texts.titleOfExplanation} subtitle={fillTemplate(texts.labelOfWordRevealed, { word })}>
        {pictures.length === 0 ? null : (
          <GridOfPictures pictures={pictures} countOfColumns={countOfLaps === 3 ? 3 : 2} />
        )}
        <Card title={texts.labelOfWhoIsAccused}>
          <ButtonsOfPlayers buttons={buttons} onChoose={setIndexOfSuspect} />
        </Card>
        <CardOfSteps steps={round.steps} />
        <CardOfRoles rolesInPlay={round.rolesInPlay} />
      </Panel>
      <BarOfPlay>
        {indexOfSuspect === null ? (
          <Button label={texts.buttonForTie} look="quiet" onPress={() => onChange(accuse(state, null))} />
        ) : (
          <Button
            label={fillTemplate(texts.buttonToAccuse, { name: names[indexOfSuspect] })}
            onPress={() => onChange(accuse(state, indexOfSuspect))}
          />
        )}
      </BarOfPlay>
    </>
  );
}
