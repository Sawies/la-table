import { useEffect, useState, type ReactNode } from 'react';
import type { TextsOfTable } from '@/00_shared/01_types/textsOfTable.ts';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { clockOfSeconds } from '@/00_shared/03_functions_pure/clockOfSeconds.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { linesOfPlayers } from '@/00_shared/03_functions_pure/linesOfPlayers.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { startTickingEverySecond } from '@/00_shared/04_functions_external/startTickingEverySecond.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ClockOfTurn } from '@/00_shared/05_components/ClockOfTurn.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { useStoreOfTimer } from '@/00_shared/06_stores/storeOfTimer.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { ClockOfTable } from '@/00_shared/07_screens/ClockOfTable.tsx';

interface PropertiesOfScreenEnd {
  zoneOfGame: ReactNode;
}

function labelOfToggle(secondsLeft: number, secondsOfTurn: number, isRunning: boolean, texts: TextsOfTable): string {
  if (secondsLeft === 0) return texts.labelOfFinishedTimer;
  if (isRunning) return texts.buttonToPauseTimer;
  if (secondsLeft === secondsOfTurn) return texts.buttonToStartTimer;
  return texts.buttonToResumeTimer;
}

export function ScreenEnd({ zoneOfGame }: PropertiesOfScreenEnd) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const indexOfTurn = useStoreOfTable((store) => store.indexOfTurn);
  const goToNextTurn = useStoreOfTable((store) => store.goToNextTurn);
  const playOneMoreLap = useStoreOfTable((store) => store.playOneMoreLap);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const secondsLeft = useStoreOfTimer((store) => store.secondsLeft);
  const isRunning = useStoreOfTimer((store) => store.isRunning);
  const loadSeconds = useStoreOfTimer((store) => store.loadSeconds);
  const toggleRunning = useStoreOfTimer((store) => store.toggleRunning);
  const restart = useStoreOfTimer((store) => store.restart);
  const tick = useStoreOfTimer((store) => store.tick);
  const [areRolesShown, setAreRolesShown] = useState(false);
  const texts = TEXTS_OF_TABLE[language];
  const isTurnTimed = round !== null && round.secondsOfTurn !== WITHOUT_TIME && indexOfTurn < round.turns.length;
  const secondsOfTurn = isTurnTimed ? round.secondsOfTurn : WITHOUT_TIME;
  const isClockAutomatic = isTurnTimed && (round.hasZoneOfGame || indexOfTurn > 0);

  useEffect(() => {
    loadSeconds(secondsOfTurn);
    if (isClockAutomatic) toggleRunning();
  }, [indexOfTurn, secondsOfTurn, isClockAutomatic, loadSeconds, toggleRunning]);

  useEffect(() => {
    if (!isRunning) return;
    return startTickingEverySecond(tick);
  }, [isRunning, tick]);

  if (round === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  const turn = round.turns.at(indexOfTurn) ?? null;
  const isTableFree = round.turns.length === 0;
  const isPlayingInZone = round.hasZoneOfGame && turn !== null;
  const titleWithoutTurn = isTableFree ? texts.titleOfStart : texts.titleOfVote;
  const title = turn === null ? titleWithoutTurn : fillTemplate(texts.titleOfTurn, { name: names[turn.indexOfPlayer] });
  const labelOfLap =
    turn === null ? undefined : fillTemplate(texts.labelOfLap, { position: turn.lap, count: turn.countOfLaps });
  const labelOfClock = secondsLeft === 0 ? texts.labelOfTimeOver : '⏱️ ' + clockOfSeconds(secondsLeft);
  const isListShown = areRolesShown || !isTableFree;

  return (
    <>
      <Panel
        title={title}
        subtitle={isPlayingInZone && isTurnTimed ? labelOfLap + ' · ' + labelOfClock : labelOfLap}
        isStill={isPlayingInZone}>
        {round.hasZoneOfGame ? zoneOfGame : null}
        {isTableFree ? <ClockOfTable /> : null}
        {isTurnTimed && !isPlayingInZone ? (
          <ClockOfTurn
            title={secondsLeft === 0 ? texts.labelOfTimeOver : texts.labelOfTimeOfTurn}
            clock={clockOfSeconds(secondsLeft)}
            labelOfToggle={labelOfToggle(secondsLeft, secondsOfTurn, isRunning, texts)}
            labelOfRestart={texts.buttonToRestartTimer}
            onToggle={toggleRunning}
            onRestart={restart}
          />
        ) : null}
        {isPlayingInZone ? null : (
          <>
            {turn !== null || isTableFree ? (
              <CardOfText title={texts.labelOfTaskOfTurn} text={round.taskOfTurn} />
            ) : null}
            {turn === null ? <CardOfText title={texts.labelOfTaskOfVote} text={round.taskOfVote} /> : null}
            {areRolesShown ? null : <CardOfRoles rolesInPlay={round.rolesInPlay} />}
            <Card title={isListShown && !areRolesShown ? texts.labelOfOrder : texts.labelOfRolesRevealed}>
              {isListShown ? <ListNumbered lines={linesOfPlayers(round, names, areRolesShown, texts)} /> : null}
              {areRolesShown ? null : (
                <Button label={texts.buttonToRevealRoles} look="quiet" onPress={() => setAreRolesShown(true)} />
              )}
            </Card>
          </>
        )}
      </Panel>
      {turn === null ? (
        <BarAfterWait key="finished">
          {isTableFree || areRolesShown ? null : (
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
