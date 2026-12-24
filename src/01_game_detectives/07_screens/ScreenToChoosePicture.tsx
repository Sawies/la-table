import { useState } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfSteps } from '@/00_shared/07_screens/CardOfSteps.tsx';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';
import type { TextsOfDetectives } from '@/01_game_detectives/01_types/textsOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';
import { picturesWithLabels } from '@/01_game_detectives/03_functions_pure/picturesWithLabels.ts';
import { playPicture } from '@/01_game_detectives/03_functions_pure/stateOfDetectives.ts';
import { GridOfPictures } from '@/01_game_detectives/05_components/GridOfPictures.tsx';
import { HandOfPictures } from '@/01_game_detectives/05_components/HandOfPictures.tsx';

interface PropertiesOfScreenToChoosePicture {
  state: StateOfDetectives;
  names: string[];
  onChange: (state: StateOfDetectives) => void;
}

function picturesOnTheTable(state: StateOfDetectives, names: string[], texts: TextsOfDetectives) {
  const pictures = [];
  for (const { indexOfPlayer, picture } of state.picturesPlayed) {
    const name = names[indexOfPlayer];
    pictures.push({ picture, label: fillTemplate(texts.titleOfPicturePlayed, { name }), caption: name });
  }
  return pictures;
}

export function ScreenToChoosePicture({ state, names, onChange }: PropertiesOfScreenToChoosePicture) {
  const language = useStoreOfTable((store) => store.language);
  const [positionChosen, setPositionChosen] = useState<number | null>(null);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_DETECTIVES[language];
  const turn = state.turns[state.indexOfTurn];
  const table = picturesOnTheTable(state, names, texts);

  function playChosenPicture() {
    if (positionChosen !== null) onChange(playPicture(state, positionChosen));
  }

  return (
    <>
      <Panel
        title={fillTemplate(textsOfTable.titleOfTurn, { name: names[turn.indexOfPlayer] })}
        subtitle={fillTemplate(texts.labelOfProgress, { lap: turn.lap, countOfLaps: turn.countOfLaps })}>
        <HandOfPictures
          pictures={picturesWithLabels(state.hands[state.indexOfTurn], texts.labelOfPicture)}
          positionChosen={positionChosen}
          onChoose={setPositionChosen}
        />
        {table.length === 0 ? null : (
          <Card title={texts.labelOfPicturesPlayed}>
            <GridOfPictures pictures={table} countOfColumns={3} />
          </Card>
        )}
        <CardOfSteps steps={[texts.steps.choosePicture, texts.steps.chooseWithoutWord]} />
      </Panel>
      <BarOfPlay>
        <Button
          label={positionChosen === null ? texts.labelToChoosePicture : texts.buttonToPlayPicture}
          isDisabled={positionChosen === null}
          onPress={playChosenPicture}
        />
      </BarOfPlay>
    </>
  );
}
