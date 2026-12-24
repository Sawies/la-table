import { useState } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { buttonsOfPlayers } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';

interface PropertiesOfScreenToChooseAccusers {
  playersAwake: number[];
  names: string[];
  countOfAccusers: number;
  onBack: () => void;
  onChoose: (accusers: number[]) => void;
}

function accusersAfterTap(accusers: number[], indexOfPlayer: number, countOfAccusers: number): number[] {
  if (accusers.includes(indexOfPlayer)) return accusers.filter((accuser) => accuser !== indexOfPlayer);
  return [...accusers, indexOfPlayer].slice(-countOfAccusers);
}

export function ScreenToChooseAccusers({
  playersAwake,
  names,
  countOfAccusers,
  onBack,
  onChoose,
}: PropertiesOfScreenToChooseAccusers) {
  const language = useStoreOfTable((store) => store.language);
  const [accusers, setAccusers] = useState<number[]>([]);
  const texts = TEXTS_OF_WINK[language];
  const isAlone = countOfAccusers === 1;

  return (
    <>
      <Panel
        title={isAlone ? texts.titleOfAccuser : texts.titleOfAccusers}
        subtitle={isAlone ? texts.lineOfAccuser : texts.lineOfAccusers}>
        <ButtonsOfPlayers
          buttons={buttonsOfPlayers(playersAwake, names, accusers)}
          onChoose={(position) => setAccusers(accusersAfterTap(accusers, playersAwake[position], countOfAccusers))}
        />
      </Panel>
      <BarOfPlay>
        <Button label={TEXTS_OF_TABLE[language].buttonToGoBack} look="quiet" onPress={onBack} />
        <Button
          label={texts.buttonToChooseSuspect}
          isDisabled={accusers.length < countOfAccusers}
          onPress={() => onChoose(accusers)}
        />
      </BarOfPlay>
    </>
  );
}
