import { useEffect } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { rowsOfScores } from '@/00_shared/03_functions_pure/rowsOfScores.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { startTickingEverySecond } from '@/00_shared/04_functions_external/startTickingEverySecond.ts';
import { BarOfTime } from '@/00_shared/05_components/BarOfTime.tsx';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ListOfScores } from '@/00_shared/05_components/ListOfScores.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { PanelOfPass } from '@/00_shared/05_components/PanelOfPass.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { ScreenOfScores } from '@/00_shared/07_screens/ScreenOfScores.tsx';
import type { WordOfTurn } from '@/01_game_out_of_time/01_types/stateOfOutOfTime.ts';
import type { TextsOfOutOfTime } from '@/01_game_out_of_time/01_types/textsOfOutOfTime.ts';
import { STEPS_OF_ROUNDS } from '@/01_game_out_of_time/02_constants/stepsOfRounds.ts';
import { TEXTS_OF_OUT_OF_TIME } from '@/01_game_out_of_time/02_constants/textsOfOutOfTime.ts';
import {
  canPassWord,
  correctWord,
  findWord,
  isRoundFinished,
  keepTeams,
  passWord,
  pointsOfTurn,
  shuffleTeams,
  startRoundOfWords,
  startTurn,
  tickTurn,
  validateTurn,
} from '@/01_game_out_of_time/03_functions_pure/stateOfOutOfTime.ts';
import { indexOfPlayerInTurn, indexOfTeamInTurn } from '@/01_game_out_of_time/03_functions_pure/teamsOfPlayers.ts';
import { ButtonsOfWords } from '@/01_game_out_of_time/05_components/ButtonsOfWords.tsx';
import { PadOfWord } from '@/01_game_out_of_time/05_components/PadOfWord.tsx';
import { useStoreOfOutOfTime } from '@/01_game_out_of_time/06_stores/storeOfOutOfTime.ts';

function namesOfTeam(team: number[], names: string[]): string {
  const namesInTeam: string[] = [];
  for (const indexOfPlayer of team) {
    namesInTeam.push(names[indexOfPlayer]);
  }
  return namesInTeam.join(', ');
}

function buttonsOfWords(wordsOfTurn: WordOfTurn[], texts: TextsOfOutOfTime) {
  const buttons = [];
  for (const { word, isFound } of wordsOfTurn) {
    buttons.push({ word, isFound, detail: isFound ? texts.labelOfWordFound : texts.labelOfWordNotFound });
  }
  return buttons;
}

export function ScreenOfOutOfTime() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const state = useStoreOfOutOfTime((store) => store.state);
  const change = useStoreOfOutOfTime((store) => store.change);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_OUT_OF_TIME[language];
  const isTicking = state?.phase === 'guessing';

  useEffect(() => {
    if (!isTicking) return;
    return startTickingEverySecond(() => change(tickTurn));
  }, [isTicking, change]);

  if (state === null) return null;
  if (state.phase === 'finished') return <ScreenOfScores names={texts.namesOfTeams} points={state.points} />;

  const names = namesOfPlayersFilledIn(namesOfPlayers, textsOfTable.nameOfPlayerByDefault);
  const nameOfTeam = texts.namesOfTeams[indexOfTeamInTurn(state.indexOfTurn)];
  const stepOfRound = texts.steps[STEPS_OF_ROUNDS[state.indexOfRound]];
  const labelOfRound = fillTemplate(texts.labelOfRound, {
    count: state.countOfRounds,
  });
  const keyOfStep = state.phase + '-' + state.indexOfTurn;

  if (state.phase === 'teams') {
    return (
      <>
        <Panel key={keyOfStep} title={texts.titleOfTeams}>
          {state.teams.map((team, indexOfTeam) => (
            <CardOfText key={indexOfTeam} title={texts.namesOfTeams[indexOfTeam]} text={namesOfTeam(team, names)} />
          ))}
          <CardOfText title={texts.steps.makeTeams.title} text={texts.steps.makeTeams.text} />
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button
            label={texts.buttonToShuffleTeams}
            look="quiet"
            onPress={() => change((current) => shuffleTeams(current, randomNumber))}
          />
          <Button label={texts.buttonToKeepTeams} onPress={() => change(keepTeams)} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'announcing') {
    return (
      <>
        <Panel key={keyOfStep} title={stepOfRound.title} subtitle={labelOfRound}>
          <CardOfText title={textsOfTable.labelOfSteps} text={stepOfRound.text} />
          {state.indexOfRound === 0 ? null : (
            <Card title={texts.labelOfScores}>
              <ListOfScores rows={rowsOfScores(texts.namesOfTeams, state.points, textsOfTable.labelOfPoints)} />
            </Card>
          )}
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button label={texts.buttonToStartRound} onPress={() => change(startRoundOfWords)} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'passing') {
    return (
      <>
        <PanelOfPass
          key={keyOfStep}
          title={textsOfTable.titleOfPass}
          subtitle={fillTemplate(texts.labelOfTeamInTurn, { team: nameOfTeam })}
          name={names[indexOfPlayerInTurn(state.teams, state.indexOfTurn)]}
          hint={texts.steps.guessWord.text}
        />
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button label={texts.buttonToStartTurn} onPress={() => change(startTurn)} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'guessing') {
    const word = state.pile[0];
    return (
      <>
        <Panel
          key={keyOfStep}
          title={fillTemplate(texts.titleOfTime, { count: state.secondsLeft })}
          subtitle={stepOfRound.title}>
          <BarOfTime
            secondsInTotal={state.secondsOfTurn}
            restartKey={keyOfStep}
            label={fillTemplate(texts.labelOfTime, { count: state.secondsLeft })}
          />
          <PadOfWord label={texts.labelOfWordToGuess} word={word} />
          <p>{fillTemplate(texts.labelOfWordsLeft, { count: state.pile.length })}</p>
        </Panel>
        <BarOfPlay key={keyOfStep + '-' + word}>
          <Button
            label={texts.buttonToPassWord}
            look="quiet"
            isDisabled={!canPassWord(state)}
            onPress={() => change(passWord)}
          />
          <Button label={texts.buttonWhenFound} onPress={() => change(findWord)} />
        </BarOfPlay>
      </>
    );
  }

  return (
    <>
      <Panel
        key={keyOfStep}
        title={isRoundFinished(state) ? texts.titleWhenPileIsEmpty : texts.titleWhenTimeIsOver}
        subtitle={fillTemplate(texts.labelOfPointsOfTurn, { team: nameOfTeam, count: pointsOfTurn(state) })}>
        <Card title={texts.steps.checkWords.title}>
          <p>{texts.steps.checkWords.text}</p>
          <ButtonsOfWords
            buttons={buttonsOfWords(state.wordsOfTurn, texts)}
            onCorrect={(position) => change((current) => correctWord(current, position))}
          />
        </Card>
      </Panel>
      <BarOfPlay key={keyOfStep + '-bar'}>
        <Button
          label={texts.buttonToValidate}
          onPress={() => change((current) => validateTurn(current, randomNumber))}
        />
      </BarOfPlay>
    </>
  );
}
