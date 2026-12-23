import { useEffect, useState } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { clockOfSeconds } from '@/00_shared/03_functions_pure/clockOfSeconds.ts';
import { startTickingEverySecond } from '@/00_shared/04_functions_external/startTickingEverySecond.ts';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import pictureOfPause from '@/00_shared/05_components/assets/icons/pause.svg';
import pictureOfPlay from '@/00_shared/05_components/assets/icons/play.svg';
import pictureOfRefresh from '@/00_shared/05_components/assets/icons/refresh.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import './ClockOfTable.css';

export function ClockOfTable() {
  const language = useStoreOfTable((store) => store.language);
  const [secondsPassed, setSecondsPassed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const texts = TEXTS_OF_TABLE[language];

  useEffect(() => {
    if (!isRunning) return;
    return startTickingEverySecond(() => setSecondsPassed((seconds) => seconds + 1));
  }, [isRunning]);

  function restart() {
    setSecondsPassed(0);
    setIsRunning(false);
  }

  return (
    <section className={isRunning ? 'clock-of-table is-running' : 'clock-of-table'}>
      <p className="clock-of-table__label">{texts.labelOfClockOfTable}</p>
      <p className="clock-of-table__time">{clockOfSeconds(secondsPassed)}</p>
      {secondsPassed === 0 ? null : (
        <ButtonOfIcon picture={pictureOfRefresh} label={texts.buttonToRestartTimer} onPress={restart} />
      )}
      <ButtonOfIcon
        picture={isRunning ? pictureOfPause : pictureOfPlay}
        label={isRunning ? texts.buttonToPauseTimer : texts.buttonToStartTimer}
        onPress={() => setIsRunning(!isRunning)}
      />
    </section>
  );
}
