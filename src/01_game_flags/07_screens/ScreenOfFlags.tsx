import { useEffect } from 'react';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { startTickingEverySecond } from '@/00_shared/04_functions_external/startTickingEverySecond.ts';
import { BarOfTime } from '@/00_shared/05_components/BarOfTime.tsx';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { ScreenOfScores } from '@/00_shared/07_screens/ScreenOfScores.tsx';
import type { StateOfFlags } from '@/01_game_flags/01_types/stateOfFlags.ts';
import { FLAGS } from '@/01_game_flags/02_constants/flags.ts';
import { TEXTS_OF_FLAGS } from '@/01_game_flags/02_constants/textsOfFlags.ts';
import {
  canClaimFlag,
  hasTimedLetters,
  isOnLastFlag,
  pointsOfFind,
  secondsBeforeNextHint,
  slotsOfName,
  wordsOfSlots,
} from '@/01_game_flags/03_functions_pure/stateOfFlags.ts';
import { viewOfFlag } from '@/01_game_flags/03_functions_pure/viewOfFlag.ts';
import { shapesOfFlag } from '@/01_game_flags/03_functions_pure/shapesOfFlag.ts';
import { Flag } from '@/01_game_flags/05_components/Flag.tsx';
import { SlotsOfName } from '@/01_game_flags/05_components/SlotsOfName.tsx';
import { useStoreOfFlags } from '@/01_game_flags/06_stores/storeOfFlags.ts';

function buttonsOfPlayers(state: StateOfFlags, names: string[], labelOfPoints: string) {
  const buttons = [];
  for (let index = 0; index < names.length; index++) {
    buttons.push({
      name: names[index],
      detail: fillTemplate(labelOfPoints, { count: state.points[index] }),
      isHighlighted: index === state.indexOfSolver,
    });
  }
  return buttons;
}

export function ScreenOfFlags() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const state = useStoreOfFlags((store) => store.state);
  const tick = useStoreOfFlags((store) => store.tick);
  const showLetter = useStoreOfFlags((store) => store.showLetter);
  const claim = useStoreOfFlags((store) => store.claim);
  const skip = useStoreOfFlags((store) => store.skip);
  const goToNext = useStoreOfFlags((store) => store.goToNext);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_FLAGS[language];
  const isTicking = state !== null && state.phase === 'guessing' && hasTimedLetters(state);

  useEffect(() => {
    if (!isTicking) return;
    return startTickingEverySecond(tick);
  }, [isTicking, tick]);

  if (state === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, textsOfTable.nameOfPlayerByDefault);

  if (state.phase === 'finished') return <ScreenOfScores names={names} points={state.points} />;

  const flag = state.flags[state.indexOfFlag];
  const shapes = shapesOfFlag(FLAGS[flag.code]) ?? [];
  const isRevealed = state.phase === 'revealed';
  const labelOfFlag = fillTemplate(texts.labelOfFlag, { position: state.indexOfFlag + 1, count: state.flags.length });
  const labelOfWorth = fillTemplate(texts.labelOfWorth, { count: pointsOfFind(state) });
  const labelOfSolver =
    state.indexOfSolver === null
      ? texts.labelOfNobody
      : fillTemplate(texts.labelOfSolver, { name: names[state.indexOfSolver], count: state.pointsWon });

  return (
    <>
      <Panel
        title={isRevealed ? fillTemplate(texts.labelOfAnswer, { country: flag.name }) : labelOfFlag}
        subtitle={isRevealed ? labelOfSolver : labelOfWorth}>
        <Flag shapes={shapes} view={viewOfFlag(state)} label={labelOfFlag} />
        <SlotsOfName words={wordsOfSlots(slotsOfName(flag.name, state.lettersShown, isRevealed))} label={labelOfFlag} />
        {isRevealed || !hasTimedLetters(state) ? null : (
          <BarOfTime
            secondsInTotal={state.secondsBetweenHints}
            restartKey={state.indexOfFlag + '-' + state.lettersShown.length}
            label={fillTemplate(texts.labelOfNextLetter, { count: secondsBeforeNextHint(state) })}
          />
        )}
        <Card title={state.indexOfSolver === null ? texts.labelOfWho : texts.labelOfCorrection}>
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(state, names, textsOfTable.labelOfPoints)}
            isDisabled={!canClaimFlag(state)}
            onChoose={claim}
          />
        </Card>
      </Panel>
      <BarOfPlay key={state.indexOfFlag + '-' + state.phase}>
        {isRevealed ? (
          <Button label={isOnLastFlag(state) ? texts.buttonToSeeResults : texts.buttonToNextFlag} onPress={goToNext} />
        ) : (
          <>
            <Button label={texts.buttonToShowLetter} onPress={showLetter} />
            <Button label={texts.buttonToShowAnswer} look="quiet" onPress={skip} />
          </>
        )}
      </BarOfPlay>
    </>
  );
}
