import { useEffect } from 'react';
import type { StateOfTimer } from '@/00-shared/01-types/stateOfTimer.ts';
import { clockOfSeconds } from '@/00-shared/03-functions-pure/clockOfSeconds.ts';
import { startTickingEverySecond } from '@/00-shared/04-functions-external/startTickingEverySecond.ts';
import { Button } from '@/00-shared/05-components/Button.tsx';
import { Card } from '@/00-shared/05-components/Card.tsx';
import { ClockOfPhases } from '@/00-shared/05-components/ClockOfPhases.tsx';
import { ListOfOrder } from '@/00-shared/05-components/ListOfOrder.tsx';
import { useStoreOfTable } from '@/00-shared/06-stores/storeOfTable.ts';
import { useStoreOfTimer } from '@/00-shared/06-stores/storeOfTimer.ts';
import './ScreenEnd.css';

function labelOfToggle(timer: StateOfTimer, isRunning: boolean, secondsOfFirstPhase: number): string {
  if (timer.isFinished) return 'Terminé';
  if (isRunning) return 'Pause';
  const isUntouched = timer.indexOfPhase === 0 && timer.secondsLeft === secondsOfFirstPhase;
  if (isUntouched) return 'Démarrer le chrono';
  return 'Reprendre';
}

export function ScreenEnd() {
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

  useEffect(() => {
    loadPhases(round === null ? [] : round.phases);
  }, [round, loadPhases]);

  useEffect(() => {
    if (!isRunning) return;
    return startTickingEverySecond(tick);
  }, [isRunning, tick]);

  if (round === null) return null;
  const phase = phases[timer.indexOfPhase];
  const nameOfPhase = timer.isFinished ? '🏁 Fin de la partie !' : (phase?.name ?? '');

  return (
    <Card title="🎉 Distribution terminée !">
      <div className="screen-end__summary">
        <p>{round.summary}</p>
        <p className="screen-end__order">Ordre du tour :</p>
        <ListOfOrder namesOfPlayers={namesOfPlayers} />
      </div>
      {phases.length === 0 ? null : (
        <ClockOfPhases
          nameOfPhase={nameOfPhase}
          clock={clockOfSeconds(timer.secondsLeft)}
          labelOfToggle={labelOfToggle(timer, isRunning, phases[0].seconds)}
          onToggle={toggleRunning}
          onRestart={restart}
        />
      )}
      <Button label="Nouvelle manche" look="success" onPress={backToSetup} />
    </Card>
  );
}
