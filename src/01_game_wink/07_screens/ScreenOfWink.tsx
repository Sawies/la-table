import { useState } from 'react';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { namesJoined } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { dealTopic } from '@/00_shared/04_functions_external/dealTopic.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenOfWinners } from '@/00_shared/07_screens/ScreenOfWinners.tsx';
import type { StateOfWink } from '@/01_game_wink/01_types/stateOfWink.ts';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';
import {
  accuse,
  fallAsleep,
  goOn,
  indexesOfWinners,
  makeStateOfWink,
  rolesOfCards,
} from '@/01_game_wink/03_functions_pure/stateOfWink.ts';
import { ScreenOfAnswer } from '@/01_game_wink/07_screens/ScreenOfAnswer.tsx';
import { ScreenToChooseAccusers } from '@/01_game_wink/07_screens/ScreenToChooseAccusers.tsx';
import { ScreenToChooseSuspect } from '@/01_game_wink/07_screens/ScreenToChooseSuspect.tsx';
import { ScreenToTalk } from '@/01_game_wink/07_screens/ScreenToTalk.tsx';

type StepOfAccusation = { name: 'talk' } | { name: 'accusers' } | { name: 'suspect'; accusers: number[] };

interface PropertiesOfPlayOfWink {
  round: Round;
  countOfAccusers: number;
}

function PlayOfWink({ round, countOfAccusers }: PropertiesOfPlayOfWink) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const texts = TEXTS_OF_WINK[language];
  const [state, setState] = useState(() => makeStateOfWink(rolesOfCards(round.cards, texts), round.orderOfPlayers));
  const [topic, setTopic] = useState(() => dealTopic(language));
  const [step, setStep] = useState<StepOfAccusation>({ name: 'talk' });
  const names = namesOfPlayersFilledIn(namesOfPlayers, TEXTS_OF_TABLE[language].nameOfPlayerByDefault);

  function backToTalk() {
    setStep({ name: 'talk' });
  }

  function changeState(nextState: StateOfWink) {
    setState(nextState);
    backToTalk();
  }

  if (state.phase === 'finished') {
    const title =
      state.winners === 'players' ? TEXTS_OF_TABLE[language].titleWhenPlayersWin : texts.titleWhenSandmenWin;
    const labelOfWinners = fillTemplate(texts.labelOfWinners, { names: namesJoined(indexesOfWinners(state), names) });
    return <ScreenOfWinners round={round} names={names} title={title} labelOfWinners={labelOfWinners} />;
  }
  if (state.phase === 'answer') {
    return <ScreenOfAnswer state={state} names={names} onGoOn={() => setState(goOn(state))} />;
  }
  if (step.name === 'accusers') {
    return (
      <ScreenToChooseAccusers
        playersAwake={state.playersAwake}
        names={names}
        countOfAccusers={countOfAccusers}
        onBack={backToTalk}
        onChoose={(accusers) => setStep({ name: 'suspect', accusers })}
      />
    );
  }
  if (step.name === 'suspect') {
    return (
      <ScreenToChooseSuspect
        playersAwake={state.playersAwake}
        names={names}
        accusers={step.accusers}
        onBack={backToTalk}
        onCheck={(indexOfSuspect) => changeState(accuse(state, step.accusers, indexOfSuspect))}
      />
    );
  }
  return (
    <ScreenToTalk
      playersAwake={state.playersAwake}
      round={round}
      names={names}
      topic={topic}
      onChangeTopic={() => setTopic(dealTopic(language))}
      onAccuse={() => setStep({ name: 'accusers' })}
      onFallAsleep={(indexOfPlayer) => changeState(fallAsleep(state, indexOfPlayer))}
    />
  );
}

export function ScreenOfWink({ options }: { options: ValuesOfOptions }) {
  const round = useStoreOfTable((store) => store.round);
  if (round === null) return null;
  return <PlayOfWink round={round} countOfAccusers={options.countOfAccusers} />;
}
