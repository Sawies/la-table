import { useState } from 'react';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfRumor } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import { TEXTS_OF_RUMOR } from '@/01_game_rumor/02_constants/textsOfRumor.ts';
import { choosePiece } from '@/01_game_rumor/03_functions_pure/stateOfRumor.ts';
import { ButtonsOfPieces } from '@/01_game_rumor/05_components/ButtonsOfPieces.tsx';
import { useStoreOfRumor } from '@/01_game_rumor/06_stores/storeOfRumor.ts';

interface PropertiesOfScreenToChoosePiece {
  state: StateOfRumor;
  names: string[];
}

export function ScreenToChoosePiece({ state, names }: PropertiesOfScreenToChoosePiece) {
  const language = useStoreOfTable((store) => store.language);
  const change = useStoreOfRumor((store) => store.change);
  const [pieceChosen, setPieceChosen] = useState<string | null>(null);
  const texts = TEXTS_OF_RUMOR[language];
  const rumor = state.rumors[state.indexOfRumor];
  const part = rumor.parts[state.indexOfPart];
  const star = names[rumor.indexOfStar];
  const start = fillTemplate(texts.startsOfPieces[part.kind], { name: star });

  function confirmPiece() {
    if (pieceChosen !== null) change((current) => choosePiece(current, pieceChosen));
  }

  return (
    <>
      <Panel
        title={fillTemplate(texts.titleOfChoice, { star })}
        subtitle={fillTemplate(texts.subtitleOfChoice, { name: names[part.indexOfAuthor] })}>
        <Card title={fillTemplate(texts.labelOfStart, { start })}>
          <ButtonsOfPieces pieces={part.choices} pieceChosen={pieceChosen} onChoose={setPieceChosen} />
        </Card>
      </Panel>
      <BarOfPlay>
        <Button
          label={pieceChosen === null ? texts.buttonToChooseFirst : texts.buttonToHideAndPass}
          isDisabled={pieceChosen === null}
          onPress={confirmPiece}
        />
      </BarOfPlay>
    </>
  );
}
