import { useEffect } from 'react';
import type { StateOfTimer } from '@/00_shared/01_types/stateOfTimer.ts';
import type { TextsOfTable } from '@/00_shared/01_types/textsOfTable.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { clockOfSeconds } from '@/00_shared/03_functions_pure/clockOfSeconds.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { startTickingEverySecond } from '@/00_shared/04_functions_external/startTickingEverySecond.ts';
import { BarOfActions } from '@/00_shared/05_components/BarOfActions.tsx';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ClockOfPhases } from '@/00_shared/05_components/ClockOfPhases.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { useStoreOfTimer } from '@/00_shared/06_stores/storeOfTimer.ts';
import './ScreenEnd.css';

function labelOfToggle(
  timer: StateOfTimer,
  isRunning: boolean,
  secondsOfFirstPhase: number,
  texts: TextsOfTable
): string {
  if (timer.isFinished) return texts.labelOfFinishedTimer;
  if (isRunning) return texts.buttonToPauseTimer;
  const isUntouched = timer.indexOfPhase === 0 && timer.secondsLeft === secondsOfFirstPhase;
  if (isUntouched) return texts.buttonToStartTimer;
  return texts.buttonToResumeTimer;
}

export function ScreenEnd() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const phases = useStoreOfTimer((store) => store.phases);
  const timer = useStoreOfTimer((store) => store.timer);
  const isRunning = useStoreOfTimer((store) => store.isRunning);
  const loadPhases = useStoreOfTimer((store) => store.loadPhases);
  const toggleRunning = useStoreOfTimer((store) => store.toggleRunning);
  const restart = useStoreOfTimer((store) => store.restart);
  const tick = useStoreOfTimer((store) => store.tick);
  const texts = TEXTS_OF_TABLE[language];

  useEffect(() => {
    loadPhases(round === null ? [] : round.phases);
  }, [round, loadPhases]);

  useEffect(() => {
    if (!isRunning) return;
    return startTickingEverySecond(tick);
  }, [isRunning, tick]);

  if (round === null) return null;
  const phase = phases[timer.indexOfPhase];
  const nameOfPhase = timer.isFinished ? texts.labelOfEndOfGame : (phase?.name ?? '');

  return (
    <>
      <Panel title={texts.titleOfEnd}>
        <Card title={texts.labelOfOrder}>
          <p className="screen-end__summary">{round.summary}</p>
          <ListNumbered lines={namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault)} />
        </Card>
        {phases.length === 0 ? null : (
          <ClockOfPhases
            nameOfPhase={nameOfPhase}
            clock={clockOfSeconds(timer.secondsLeft)}
            labelOfToggle={labelOfToggle(timer, isRunning, phases[0].seconds, texts)}
            labelOfRestart={texts.buttonToRestartTimer}
            onToggle={toggleRunning}
            onRestart={restart}
          />
        )}
      </Panel>
      <BarOfActions>
        <Button label={texts.buttonToStartNewRound} look="success" onPress={backToSetup} />
      </BarOfActions>
    </>
  );
}
