import { useState } from 'react';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { buttonsOfPlayers, namesJoined } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { dealTopic } from '@/00_shared/04_functions_external/dealTopic.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { ScreenOfWinners } from '@/00_shared/07_screens/ScreenOfWinners.tsx';
import { CardOfTopic } from '@/00_shared/07_screens/CardOfTopic.tsx';
import type { DuoOfPlayers, StateOfSigns } from '@/01_game_signs/01_types/stateOfSigns.ts';
import type { TextsOfSigns } from '@/01_game_signs/01_types/textsOfSigns.ts';
import { TEXTS_OF_SIGNS } from '@/01_game_signs/02_constants/textsOfSigns.ts';
import { callDuo, duosOfCards, goOn, makeStateOfSigns } from '@/01_game_signs/03_functions_pure/stateOfSigns.ts';

interface PropertiesOfPlayOfSigns {
  round: Round;
}

function duoAfterTap(duo: number[], indexOfPlayer: number): number[] {
  if (duo.includes(indexOfPlayer)) return duo.filter((chosen) => chosen !== indexOfPlayer);
  return [...duo.slice(-1), indexOfPlayer];
}

function answerOf(state: StateOfSigns, round: Round, names: string[], texts: TextsOfSigns) {
  if (state.lastCall === null) return { title: '', text: '' };
  const { indexOfCaller, duo, isRight } = state.lastCall;
  const values = {
    name: names[indexOfCaller],
    first: names[duo[0]],
    second: names[duo[1]],
    gesture: round.cards[duo[0]].secretWord ?? '',
  };
  if (!isRight) return { title: texts.titleWhenWrong, text: fillTemplate(texts.lineWhenWrong, values) };
  if (duo.includes(indexOfCaller)) {
    return { title: texts.titleWhenFound, text: fillTemplate(texts.lineWhenFound, values) };
  }
  return { title: texts.titleWhenUnmasked, text: fillTemplate(texts.lineWhenUnmasked, values) };
}

function PlayOfSigns({ round }: PropertiesOfPlayOfSigns) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_SIGNS[language];
  const [state, setState] = useState(() => makeStateOfSigns(duosOfCards(round.cards, texts), round.orderOfPlayers));
  const [topic, setTopic] = useState(() => dealTopic(language));
  const [isCalling, setIsCalling] = useState(false);
  const [indexOfCaller, setIndexOfCaller] = useState<number | null>(null);
  const [duo, setDuo] = useState<number[]>([]);
  const names = namesOfPlayersFilledIn(namesOfPlayers, textsOfTable.nameOfPlayerByDefault);

  function stopCalling() {
    setIsCalling(false);
    setIndexOfCaller(null);
    setDuo([]);
  }

  function chooseCaller(indexOfPlayer: number) {
    setIndexOfCaller(indexOfPlayer);
    setDuo([]);
  }

  function checkDuo(caller: number, duoChosen: DuoOfPlayers) {
    setState(callDuo(state, caller, duoChosen));
    stopCalling();
  }

  if (state.phase === 'finished') {
    const hasWinner = state.winners.length > 0;
    const labelOfWinners = fillTemplate(texts.labelOfWinners, { names: namesJoined(state.winners, names) });
    return (
      <ScreenOfWinners
        round={round}
        names={names}
        title={texts.titleOfEnd}
        labelOfWinners={hasWinner ? labelOfWinners : texts.labelWithoutWinner}
      />
    );
  }

  if (state.phase === 'answer') {
    const { title, text } = answerOf(state, round, names, texts);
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

  if (isCalling && indexOfCaller === null) {
    return (
      <>
        <Panel title={texts.titleOfCaller} subtitle={texts.lineOfCaller}>
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(state.callersLeft, names, [])}
            onChoose={(position) => chooseCaller(state.callersLeft[position])}
          />
        </Panel>
        <BarOfPlay key="caller">
          <Button label={texts.buttonToGoBack} look="quiet" onPress={stopCalling} />
        </BarOfPlay>
      </>
    );
  }

  if (isCalling && indexOfCaller !== null) {
    const [first, second] = duo;
    return (
      <>
        <Panel title={fillTemplate(texts.titleOfDuo, { name: names[indexOfCaller] })} subtitle={texts.lineOfDuo}>
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(state.playersLeft, names, duo)}
            onChoose={(position) => setDuo(duoAfterTap(duo, state.playersLeft[position]))}
          />
        </Panel>
        <BarOfPlay key="duo">
          <Button label={texts.buttonToGoBack} look="quiet" onPress={stopCalling} />
          <Button
            label={texts.buttonToCheck}
            isDisabled={second === undefined}
            onPress={() => checkDuo(indexOfCaller, [first, second])}
          />
        </BarOfPlay>
      </>
    );
  }

  return (
    <>
      <Panel title={texts.titleOfTalk} subtitle={fillTemplate(texts.labelOfDuosLeft, { count: state.duosLeft.length })}>
        <CardOfTopic topic={topic} onChange={() => setTopic(dealTopic(language))} />
        <CardOfText title={textsOfTable.labelOfTaskOfTurn} text={round.taskOfTurn} />
        <CardOfRoles rolesInPlay={round.rolesInPlay} />
      </Panel>
      <BarOfPlay key="talk">
        <Button label={texts.buttonToCall} onPress={() => setIsCalling(true)} />
      </BarOfPlay>
    </>
  );
}

export function ScreenOfSigns() {
  const round = useStoreOfTable((store) => store.round);
  if (round === null) return null;
  return <PlayOfSigns round={round} />;
}
