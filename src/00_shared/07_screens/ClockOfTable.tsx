import { useEffect, useState } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { clockOfSeconds } from '@/00_shared/03_functions_pure/clockOfSeconds.ts';
import { startTickingEverySecond } from '@/00_shared/04_functions_external/startTickingEverySecond.ts';
import { Icon } from '@/00_shared/05_components/Icon.tsx';
import pictureOfClock from '@/00_shared/05_components/assets/icons/clock.svg';
import pictureOfRefresh from '@/00_shared/05_components/assets/icons/refresh.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import './ClockOfTable.css';

export function ClockOfTable() {
  const language = useStoreOfTable((store) => store.language);
  const [secondsPassed, setSecondsPassed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const texts = TEXTS_OF_TABLE[language];
  const isStarted = isRunning || secondsPassed > 0;
  const isPaused = isStarted && !isRunning;

  useEffect(() => {
    if (!isRunning) return;
    return startTickingEverySecond(() => setSecondsPassed((seconds) => seconds + 1));
  }, [isRunning]);

  return (
    <div className="clock-of-table">
      {isPaused ? (
        <button
          type="button"
          className="clock-of-table__button"
          aria-label={texts.buttonToRestartTimer}
          onClick={() => setSecondsPassed(0)}>
          <Icon picture={pictureOfRefresh} />
        </button>
      ) : null}
      <button
        type="button"
        className={isRunning ? 'clock-of-table__button is-running' : 'clock-of-table__button'}
        aria-label={isRunning ? texts.buttonToPauseTimer : texts.buttonToStartTimer}
        onClick={() => setIsRunning(!isRunning)}>
        {isStarted ? clockOfSeconds(secondsPassed) : <Icon picture={pictureOfClock} />}
      </button>
    </div>
  );
}
