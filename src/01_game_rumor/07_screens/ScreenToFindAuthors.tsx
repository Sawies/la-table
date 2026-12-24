import { useState } from 'react';
import { buttonsOfPlayers } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfRumor } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import { TEXTS_OF_RUMOR } from '@/01_game_rumor/02_constants/textsOfRumor.ts';
import { linesOfStory } from '@/01_game_rumor/03_functions_pure/linesOfStory.ts';
import { accuseAuthor, authorsNotAccused } from '@/01_game_rumor/03_functions_pure/stateOfRumor.ts';
import { StoryOfRumor } from '@/01_game_rumor/05_components/StoryOfRumor.tsx';
import { useStoreOfRumor } from '@/01_game_rumor/06_stores/storeOfRumor.ts';

interface PropertiesOfScreenToFindAuthors {
  state: StateOfRumor;
  names: string[];
}

export function ScreenToFindAuthors({ state, names }: PropertiesOfScreenToFindAuthors) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfRumor((store) => store.change);
  const [indexOfSuspect, setIndexOfSuspect] = useState<number | null>(null);
  const texts = TEXTS_OF_RUMOR[language];
  const star = names[state.rumors[state.indexOfRumor].indexOfStar];
  const position = state.accusations.length;
  const authors = authorsNotAccused(state);
  const suspects = indexOfSuspect === null ? [] : [indexOfSuspect];
  const labelOfButton =
    indexOfSuspect === null
      ? texts.buttonToPointFirst
      : fillTemplate(texts.buttonToPoint, { name: names[indexOfSuspect] });

  function confirmSuspect() {
    if (indexOfSuspect !== null) change((current) => accuseAuthor(current, indexOfSuspect));
  }

  return (
    <>
      <Panel
        title={texts.titleOfAccusation}
        subtitle={fillTemplate(texts.subtitleOfAccusation, { position: position + 1, count: state.pieces.length })}>
        <StoryOfRumor lines={linesOfStory([state.pieces[position]], star, texts)} />
        <Card title={fillTemplate(texts.lineOfAccusation, { name: star })}>
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(authors, names, suspects)}
            onChoose={(positionOfAuthor) => setIndexOfSuspect(authors[positionOfAuthor])}
          />
        </Card>
      </Panel>
      <BarOfPlay>
        <Button label={labelOfButton} isDisabled={indexOfSuspect === null} onPress={confirmSuspect} />
      </BarOfPlay>
    </>
  );
}
