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
import { CardOfTopic } from '@/00_shared/07_screens/CardOfTopic.tsx';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';

interface PropertiesOfScreenToTalk {
  playersAwake: number[];
  round: Round;
  names: string[];
  topic: string;
  onChangeTopic: () => void;
  onAccuse: () => void;
  onFallAsleep: (indexOfPlayer: number) => void;
}

export function ScreenToTalk({
  playersAwake,
  round,
  names,
  topic,
  onChangeTopic,
  onAccuse,
  onFallAsleep,
}: PropertiesOfScreenToTalk) {
  const language = useStoreOfTable((store) => store.language);
  const [indexOfSleeper, setIndexOfSleeper] = useState<number | null>(null);
  const texts = TEXTS_OF_WINK[language];
  const sleepers = indexOfSleeper === null ? [] : [indexOfSleeper];

  function sendToSleep(indexOfPlayer: number) {
    setIndexOfSleeper(null);
    onFallAsleep(indexOfPlayer);
  }

  return (
    <>
      <Panel title={texts.titleOfTalk} subtitle={fillTemplate(texts.labelOfAwake, { count: playersAwake.length })}>
        <CardOfTopic topic={topic} onChange={onChangeTopic} />
        <Card title={texts.labelOfWhoSleeps}>
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(playersAwake, names, sleepers)}
            onChoose={(position) => setIndexOfSleeper(playersAwake[position])}
          />
        </Card>
        <CardOfSteps steps={round.steps} />
        <CardOfRoles rolesInPlay={round.rolesInPlay} />
      </Panel>
      <BarOfPlay key={playersAwake.length + '-' + indexOfSleeper}>
        {indexOfSleeper === null ? (
          <Button label={texts.buttonToAccuse} onPress={onAccuse} />
        ) : (
          <>
            <Button
              label={TEXTS_OF_TABLE[language].buttonToGoBack}
              look="quiet"
              onPress={() => setIndexOfSleeper(null)}
            />
            <Button
              label={fillTemplate(texts.buttonToFallAsleep, { name: names[indexOfSleeper] })}
              onPress={() => sendToSleep(indexOfSleeper)}
            />
          </>
        )}
      </BarOfPlay>
    </>
  );
}
