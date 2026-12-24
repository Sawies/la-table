import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { useState } from 'react';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { buttonsOfPlayers, namesJoined } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { dealTopic } from '@/00_shared/04_functions_external/dealTopic.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { CardOfSteps } from '@/00_shared/07_screens/CardOfSteps.tsx';
import { ScreenOfWinners } from '@/00_shared/07_screens/ScreenOfWinners.tsx';
import { CardOfTopic } from '@/00_shared/07_screens/CardOfTopic.tsx';
import type { StateOfWink } from '@/01_game_wink/01_types/stateOfWink.ts';
import type { TextsOfWink } from '@/01_game_wink/01_types/textsOfWink.ts';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';
import {
  accuse,
  fallAsleep,
  goOn,
  indexesOfWinners,
  makeStateOfWink,
  rolesOfCards,
} from '@/01_game_wink/03_functions_pure/stateOfWink.ts';

type StepOfAccusation = 'none' | 'accusers' | 'suspect';

interface PropertiesOfPlayOfWink {
  round: Round;
  countOfAccusers: number;
}

function accusersAfterTap(accusers: number[], indexOfPlayer: number, countOfAccusers: number): number[] {
  if (accusers.includes(indexOfPlayer)) return accusers.filter((accuser) => accuser !== indexOfPlayer);
  return [...accusers, indexOfPlayer].slice(-countOfAccusers);
}

function answerOf(state: StateOfWink, names: string[], texts: TextsOfWink) {
  if (state.lastAccusation === null) return { title: '', text: '' };
  const { accusers, indexOfSuspect, isRight } = state.lastAccusation;
  const values = { suspect: names[indexOfSuspect], names: namesJoined(accusers, names) };
  if (isRight) return { title: texts.titleWhenRight, text: fillTemplate(texts.lineWhenRight, values) };
  return { title: texts.titleWhenWrong, text: fillTemplate(texts.lineWhenWrong, values) };
}

function PlayOfWink({ round, countOfAccusers }: PropertiesOfPlayOfWink) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_WINK[language];
  const [state, setState] = useState(() => makeStateOfWink(rolesOfCards(round.cards, texts), round.orderOfPlayers));
  const [topic, setTopic] = useState(() => dealTopic(language));
  const [step, setStep] = useState<StepOfAccusation>('none');
  const [accusers, setAccusers] = useState<number[]>([]);
  const [indexOfPlayerChosen, setIndexOfPlayerChosen] = useState<number | null>(null);
  const names = namesOfPlayersFilledIn(namesOfPlayers, textsOfTable.nameOfPlayerByDefault);
  const playersChosen = indexOfPlayerChosen === null ? [] : [indexOfPlayerChosen];

  function goToStep(nextStep: StepOfAccusation) {
    setStep(nextStep);
    setIndexOfPlayerChosen(null);
    if (nextStep !== 'suspect') setAccusers([]);
  }

  function changeState(nextState: StateOfWink) {
    setState(nextState);
    goToStep('none');
  }

  if (state.phase === 'finished') {
    const title = state.winners === 'players' ? texts.titleWhenPlayersWin : texts.titleWhenSandmenWin;
    const labelOfWinners = fillTemplate(texts.labelOfWinners, { names: namesJoined(indexesOfWinners(state), names) });
    return <ScreenOfWinners round={round} names={names} title={title} labelOfWinners={labelOfWinners} />;
  }

  if (state.phase === 'answer') {
    const { title, text } = answerOf(state, names, texts);
    return (
      <>
        <Panel title={title} isContentCentered>
          <CardOfText title={texts.labelOfAnswer} text={text} />
        </Panel>
        <BarOfPlay key="answer">
          <Button label={texts.buttonToGoOn} onPress={() => setState(goOn(state))} />
        </BarOfPlay>
      </>
    );
  }

  if (step === 'accusers') {
    const isAlone = countOfAccusers === 1;
    return (
      <>
        <Panel
          title={isAlone ? texts.titleOfAccuser : texts.titleOfAccusers}
          subtitle={isAlone ? texts.lineOfAccuser : texts.lineOfAccusers}>
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(state.playersAwake, names, accusers)}
            onChoose={(position) =>
              setAccusers(accusersAfterTap(accusers, state.playersAwake[position], countOfAccusers))
            }
          />
        </Panel>
        <BarOfPlay key="accusers">
          <Button label={texts.buttonToGoBack} look="quiet" onPress={() => goToStep('none')} />
          <Button
            label={texts.buttonToChooseSuspect}
            isDisabled={accusers.length < countOfAccusers}
            onPress={() => goToStep('suspect')}
          />
        </BarOfPlay>
      </>
    );
  }

  if (step === 'suspect') {
    const suspects = state.playersAwake.filter((indexOfPlayer) => !accusers.includes(indexOfPlayer));
    return (
      <>
        <Panel
          title={texts.titleOfSuspect}
          subtitle={fillTemplate(texts.lineOfSuspect, { names: namesJoined(accusers, names) })}>
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(suspects, names, playersChosen)}
            onChoose={(position) => setIndexOfPlayerChosen(suspects[position])}
          />
        </Panel>
        <BarOfPlay key="suspect">
          <Button label={texts.buttonToGoBack} look="quiet" onPress={() => goToStep('none')} />
          <Button
            label={texts.buttonToCheck}
            isDisabled={indexOfPlayerChosen === null}
            onPress={() => changeState(accuse(state, accusers, indexOfPlayerChosen ?? 0))}
          />
        </BarOfPlay>
      </>
    );
  }

  return (
    <>
      <Panel
        title={texts.titleOfTalk}
        subtitle={fillTemplate(texts.labelOfAwake, { count: state.playersAwake.length })}>
        <CardOfTopic topic={topic} onChange={() => setTopic(dealTopic(language))} />
        <Card title={texts.labelOfWhoSleeps}>
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(state.playersAwake, names, playersChosen)}
            onChoose={(position) => setIndexOfPlayerChosen(state.playersAwake[position])}
          />
        </Card>
        <CardOfSteps steps={round.steps} />
        <CardOfRoles rolesInPlay={round.rolesInPlay} />
      </Panel>
      <BarOfPlay key={'talk-' + state.playersAwake.length + '-' + indexOfPlayerChosen}>
        {indexOfPlayerChosen === null ? (
          <Button label={texts.buttonToAccuse} onPress={() => goToStep('accusers')} />
        ) : (
          <>
            <Button label={texts.buttonToGoBack} look="quiet" onPress={() => goToStep('none')} />
            <Button
              label={fillTemplate(texts.buttonToFallAsleep, { name: names[indexOfPlayerChosen] })}
              onPress={() => changeState(fallAsleep(state, indexOfPlayerChosen))}
            />
          </>
        )}
      </BarOfPlay>
    </>
  );
}

export function ScreenOfWink({ options }: { options: ValuesOfOptions }) {
  const round = useStoreOfTable((store) => store.round);
  if (round === null) return null;
  return <PlayOfWink round={round} countOfAccusers={options.countOfAccusers} />;
}
