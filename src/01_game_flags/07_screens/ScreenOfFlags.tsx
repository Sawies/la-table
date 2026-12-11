import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { BarOfActions } from '@/00_shared/05_components/BarOfActions.tsx';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonOfIcon } from '@/00_shared/05_components/ButtonOfIcon.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import type { StateOfFlags } from '@/01_game_flags/01_types/stateOfFlags.ts';
import type { TextsOfFlags } from '@/01_game_flags/01_types/textsOfFlags.ts';
import { FLAGS } from '@/01_game_flags/02_constants/flags.ts';
import { LETTERS_OF_KEYBOARD, LIVES_PER_PLAYER } from '@/01_game_flags/02_constants/rulesOfFlags.ts';
import { TEXTS_OF_FLAGS } from '@/01_game_flags/02_constants/textsOfFlags.ts';
import { indexesOfPlayersByRank, lettersOfName, slotsOfName } from '@/01_game_flags/03_functions_pure/stateOfFlags.ts';
import { shapesOfFlag } from '@/01_game_flags/03_functions_pure/shapesOfFlag.ts';
import { Flag } from '@/01_game_flags/05_components/Flag.tsx';
import { KeyboardOfLetters, type StateOfKey } from '@/01_game_flags/05_components/KeyboardOfLetters.tsx';
import { ListOfScores } from '@/01_game_flags/05_components/ListOfScores.tsx';
import { SlotsOfName } from '@/01_game_flags/05_components/SlotsOfName.tsx';
import { useStoreOfFlags } from '@/01_game_flags/06_stores/storeOfFlags.ts';

const HEART_FULL = '❤️';
const HEART_EMPTY = '🖤';

function heartsOf(lives: number): string {
  return HEART_FULL.repeat(lives) + HEART_EMPTY.repeat(LIVES_PER_PLAYER - lives);
}

function keysOfKeyboard(name: string, lettersTried: string[]) {
  const lettersOfAnswer = lettersOfName(name);
  const keys = [];
  for (const letter of LETTERS_OF_KEYBOARD) {
    let state: StateOfKey = 'free';
    if (lettersTried.includes(letter)) state = lettersOfAnswer.includes(letter) ? 'right' : 'wrong';
    keys.push({ letter, state });
  }
  return keys;
}

function rowsOfScores(state: StateOfFlags, names: string[], texts: TextsOfFlags, indexes: number[]) {
  const rows = [];
  for (const index of indexes) {
    const isOut = state.lives[index] <= 0;
    const points = fillTemplate(texts.labelOfPoints, { count: state.points[index] });
    rows.push({
      name: names[index],
      detail: isOut ? texts.labelOfOut + ' · ' + points : heartsOf(state.lives[index]) + ' · ' + points,
      isCurrent: index === state.indexOfPlayer && state.phase !== 'finished',
      isOut,
    });
  }
  return rows;
}

function indexesOfPlayers(count: number): number[] {
  const indexes: number[] = [];
  for (let index = 0; index < count; index++) {
    indexes.push(index);
  }
  return indexes;
}

export function ScreenOfFlags() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const state = useStoreOfFlags((store) => store.state);
  const guess = useStoreOfFlags((store) => store.guess);
  const skip = useStoreOfFlags((store) => store.skip);
  const goToNext = useStoreOfFlags((store) => store.goToNext);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_FLAGS[language];

  if (state === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, textsOfTable.nameOfPlayerByDefault);
  const leaveButton = <ButtonOfIcon picture={pictureOfClose} label={texts.buttonToLeave} onPress={backToSetup} />;

  if (state.phase === 'finished') {
    const ranking = indexesOfPlayersByRank(state);
    return (
      <>
        <Panel title={texts.titleOfResults} subtitle={fillTemplate(texts.labelOfWinner, { name: names[ranking[0]] })}>
          <ListOfScores rows={rowsOfScores(state, names, texts, ranking)} />
        </Panel>
        <BarOfActions>
          <Button label={texts.buttonToLeave} look="success" onPress={backToSetup} />
        </BarOfActions>
      </>
    );
  }

  const flag = state.flags[state.indexOfFlag];
  const shapes = shapesOfFlag(FLAGS[flag.code]) ?? [];
  const isRevealed = state.phase === 'revealed';
  const labelOfFlag = fillTemplate(texts.labelOfFlag, { position: state.indexOfFlag + 1, count: state.flags.length });
  const isLastFlag = state.indexOfFlag + 1 >= state.flags.length;
  const labelOfSolver =
    state.indexOfSolver === null
      ? texts.labelOfNobody
      : fillTemplate(texts.labelOfSolver, { name: names[state.indexOfSolver] });

  return (
    <>
      <Panel
        title={
          isRevealed
            ? fillTemplate(texts.labelOfAnswer, { country: flag.name })
            : fillTemplate(texts.labelOfTurn, { name: names[state.indexOfPlayer] })
        }
        subtitle={isRevealed ? labelOfSolver : labelOfFlag}>
        <Flag shapes={shapes} label={labelOfFlag} />
        <SlotsOfName slots={slotsOfName(flag.name, state.lettersTried, isRevealed)} label={labelOfFlag} />
        <KeyboardOfLetters
          keys={keysOfKeyboard(flag.name, state.lettersTried)}
          isDisabled={isRevealed}
          onPress={guess}
        />
        <Card title={labelOfFlag}>
          <ListOfScores rows={rowsOfScores(state, names, texts, indexesOfPlayers(names.length))} />
        </Card>
      </Panel>
      <BarOfActions>
        {leaveButton}
        {isRevealed ? (
          <Button label={isLastFlag ? texts.buttonToSeeResults : texts.buttonToNextFlag} onPress={goToNext} />
        ) : (
          <Button label={texts.buttonToSkipFlag} look="quiet" onPress={skip} />
        )}
      </BarOfActions>
    </>
  );
}
