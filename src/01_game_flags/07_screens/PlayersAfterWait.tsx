import { useEffect, useState } from 'react';
import { MILLISECONDS_BEFORE_ACTIONS } from '@/00_shared/02_constants/ticking.ts';
import { startWait } from '@/00_shared/04_functions_external/startWait.ts';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';

interface ButtonOfPlayer {
  name: string;
  detail: string;
  isHighlighted: boolean;
}

interface PropertiesOfPlayersAfterWait {
  buttons: ButtonOfPlayer[];
  isWaitingAtStart: boolean;
  onChoose: (indexOfPlayer: number) => void;
}

export function PlayersAfterWait({ buttons, isWaitingAtStart, onChoose }: PropertiesOfPlayersAfterWait) {
  const [isWaiting, setIsWaiting] = useState(isWaitingAtStart);

  useEffect(() => startWait(MILLISECONDS_BEFORE_ACTIONS, () => setIsWaiting(false)), []);

  function chooseOnceAwake(indexOfPlayer: number) {
    if (!isWaiting) onChoose(indexOfPlayer);
  }

  return <ButtonsOfPlayers buttons={buttons} onChoose={chooseOnceAwake} />;
}
