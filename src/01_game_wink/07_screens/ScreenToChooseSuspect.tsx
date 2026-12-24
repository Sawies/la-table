import { useState } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { buttonsOfPlayers, namesJoined } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';

interface PropertiesOfScreenToChooseSuspect {
  playersAwake: number[];
  names: string[];
  accusers: number[];
  onBack: () => void;
  onCheck: (indexOfSuspect: number) => void;
}

export function ScreenToChooseSuspect({
  playersAwake,
  names,
  accusers,
  onBack,
  onCheck,
}: PropertiesOfScreenToChooseSuspect) {
  const language = useStoreOfTable((store) => store.language);
  const [indexOfSuspect, setIndexOfSuspect] = useState<number | null>(null);
  const texts = TEXTS_OF_WINK[language];
  const suspects = playersAwake.filter((indexOfPlayer) => !accusers.includes(indexOfPlayer));

  function checkSuspect() {
    if (indexOfSuspect !== null) onCheck(indexOfSuspect);
  }

  return (
    <>
      <Panel
        title={texts.titleOfSuspect}
        subtitle={fillTemplate(texts.lineOfSuspect, { names: namesJoined(accusers, names) })}>
        <ButtonsOfPlayers
          buttons={buttonsOfPlayers(suspects, names, indexOfSuspect === null ? [] : [indexOfSuspect])}
          onChoose={(position) => setIndexOfSuspect(suspects[position])}
        />
      </Panel>
      <BarOfPlay>
        <Button label={TEXTS_OF_TABLE[language].buttonToGoBack} look="quiet" onPress={onBack} />
        <Button label={texts.buttonToCheck} isDisabled={indexOfSuspect === null} onPress={checkSuspect} />
      </BarOfPlay>
    </>
  );
}
