import { useEffect, useState, type ReactNode } from 'react';
import type { PhaseOfTimer } from '@/00_shared/01_types/phaseOfTimer.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import type { StateOfTimer } from '@/00_shared/01_types/stateOfTimer.ts';
import type { TextsOfTable } from '@/00_shared/01_types/textsOfTable.ts';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { clockOfSeconds } from '@/00_shared/03_functions_pure/clockOfSeconds.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { startTickingEverySecond } from '@/00_shared/04_functions_external/startTickingEverySecond.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ClockOfPhases } from '@/00_shared/05_components/ClockOfPhases.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { useStoreOfTimer } from '@/00_shared/06_stores/storeOfTimer.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';

interface PropertiesOfScreenEnd {
  zoneOfGame: ReactNode;
}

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

function phasesOfTurn(round: Round | null, indexOfTurn: number, nameOfPhase: string): PhaseOfTimer[] {
  if (round === null) return [];
  if (round.secondsOfTurn === WITHOUT_TIME) return round.phases;
  if (indexOfTurn >= round.turns.length) return [];
  return [{ name: nameOfPhase, seconds: round.secondsOfTurn }];
}

function linesOfPlayers(round: Round, names: string[], areRolesShown: boolean, texts: TextsOfTable): string[] {
  const lines: string[] = [];
  for (const indexOfPlayer of round.orderOfPlayers) {
    const { trueRole: role, secretWord } = round.cards[indexOfPlayer];
    const name = names[indexOfPlayer];
    if (!areRolesShown) lines.push(name);
    else if (secretWord === null) lines.push(fillTemplate(texts.labelOfPlayerRevealed, { name, role }));
    else lines.push(fillTemplate(texts.labelOfPlayerRevealedWithWord, { name, role, word: secretWord }));
  }
  return lines;
}

export function ScreenEnd({ zoneOfGame }: PropertiesOfScreenEnd) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const indexOfTurn = useStoreOfTable((store) => store.indexOfTurn);
  const goToNextTurn = useStoreOfTable((store) => store.goToNextTurn);
  const playOneMoreLap = useStoreOfTable((store) => store.playOneMoreLap);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const phases = useStoreOfTimer((store) => store.phases);
  const timer = useStoreOfTimer((store) => store.timer);
  const isRunning = useStoreOfTimer((store) => store.isRunning);
  const loadPhases = useStoreOfTimer((store) => store.loadPhases);
  const toggleRunning = useStoreOfTimer((store) => store.toggleRunning);
  const restart = useStoreOfTimer((store) => store.restart);
  const tick = useStoreOfTimer((store) => store.tick);
  const [areRolesShown, setAreRolesShown] = useState(false);
  const texts = TEXTS_OF_TABLE[language];
  const isTurnTimed = round !== null && round.secondsOfTurn !== WITHOUT_TIME;
  const indexOfTimedTurn = isTurnTimed ? indexOfTurn : 0;
  const isClockAutomatic = isTurnTimed && (round.hasZoneOfGame || indexOfTurn > 0);

  useEffect(() => {
    loadPhases(phasesOfTurn(round, indexOfTimedTurn, texts.nameOfPhaseOfTurn));
    if (isClockAutomatic) toggleRunning();
  }, [round, indexOfTimedTurn, isClockAutomatic, texts, loadPhases, toggleRunning]);

  useEffect(() => {
    if (!isRunning) return;
    return startTickingEverySecond(tick);
  }, [isRunning, tick]);

  if (round === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  const nameOfPhase = timer.isFinished ? texts.labelOfTimeOver : (phases[timer.indexOfPhase]?.name ?? '');
  const turn = round.turns.at(indexOfTurn) ?? null;
  const isTimeToPlay = turn !== null || round.turns.length === 0;
  const isTimeToVote = turn === null;
  const isPlayingInZone = round.hasZoneOfGame && turn !== null;
  const titleWithoutTurn = round.turns.length === 0 ? texts.titleOfStart : texts.titleOfVote;
  const title = turn === null ? titleWithoutTurn : fillTemplate(texts.titleOfTurn, { name: names[turn.indexOfPlayer] });
  const labelOfLap =
    turn === null ? undefined : fillTemplate(texts.labelOfLap, { position: turn.lap, count: turn.countOfLaps });

  const labelOfClock = timer.isFinished ? texts.labelOfTimeOver : '⏱️ ' + clockOfSeconds(timer.secondsLeft);
  const isClockInSubtitle = isPlayingInZone && phases.length > 0;

  return (
    <>
      <Panel
        title={title}
        subtitle={isClockInSubtitle ? labelOfLap + ' · ' + labelOfClock : labelOfLap}
        isStill={isPlayingInZone}>
        {round.hasZoneOfGame ? zoneOfGame : null}
        {phases.length === 0 || isPlayingInZone ? null : (
          <ClockOfPhases
            nameOfPhase={nameOfPhase}
            clock={clockOfSeconds(timer.secondsLeft)}
            labelOfToggle={labelOfToggle(timer, isRunning, phases[0].seconds, texts)}
            labelOfRestart={texts.buttonToRestartTimer}
            onToggle={toggleRunning}
            onRestart={restart}
          />
        )}
        {isPlayingInZone ? null : (
          <>
            {isTimeToPlay ? <CardOfText title={texts.labelOfTaskOfTurn} text={round.taskOfTurn} /> : null}
            {isTimeToVote ? <CardOfText title={texts.labelOfTaskOfVote} text={round.taskOfVote} /> : null}
            {areRolesShown ? null : <CardOfRoles rolesInPlay={round.rolesInPlay} />}
            <Card title={areRolesShown ? texts.labelOfRolesRevealed : texts.labelOfOrder}>
              <ListNumbered lines={linesOfPlayers(round, names, areRolesShown, texts)} />
              {areRolesShown ? null : (
                <Button label={texts.buttonToRevealRoles} look="quiet" onPress={() => setAreRolesShown(true)} />
              )}
            </Card>
          </>
        )}
      </Panel>
      {turn === null ? (
        <BarAfterWait key="finished">
          {round.turns.length === 0 || areRolesShown ? null : (
            <Button label={texts.buttonToPlayOneMoreLap} look="quiet" onPress={playOneMoreLap} />
          )}
          <Button label={texts.buttonToStartNewRound} look="success" onPress={backToSetup} />
        </BarAfterWait>
      ) : (
        <BarOfPlay key={indexOfTurn}>
          <Button label={texts.buttonToNextTurn} onPress={goToNextTurn} />
        </BarOfPlay>
      )}
    </>
  );
}
