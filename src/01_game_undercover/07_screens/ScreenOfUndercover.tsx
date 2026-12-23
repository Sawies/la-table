import { useState } from 'react';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { buttonsOfPlayers, namesJoined } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { ScreenOfWinners } from '@/00_shared/07_screens/ScreenOfWinners.tsx';
import type { StateOfUndercover } from '@/01_game_undercover/01_types/stateOfUndercover.ts';
import type { TextsOfUndercover } from '@/01_game_undercover/01_types/textsOfUndercover.ts';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';
import {
  eliminatePlayer,
  goOn,
  goToNextClue,
  indexesOfWinners,
  keepEveryone,
  makeStateOfUndercover,
  rolesOfCards,
  winWithRightGuess,
} from '@/01_game_undercover/03_functions_pure/stateOfUndercover.ts';

interface PropertiesOfPlayOfUndercover {
  round: Round;
}

function titleOfEnd(state: StateOfUndercover, texts: TextsOfUndercover): string {
  if (state.winners === 'guesser') return texts.titleWhenGuessIsRight;
  if (state.winners === 'players') return texts.titleWhenPlayersWin;
  return texts.titleWhenIntrudersWin;
}

function PlayOfUndercover({ round }: PropertiesOfPlayOfUndercover) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_UNDERCOVER[language];
  const [state, setState] = useState(() =>
    makeStateOfUndercover(rolesOfCards(round.cards, texts), round.orderOfPlayers)
  );
  const [indexOfSuspect, setIndexOfSuspect] = useState<number | null>(null);
  const names = namesOfPlayersFilledIn(namesOfPlayers, textsOfTable.nameOfPlayerByDefault);
  const labelOfLap = fillTemplate(texts.labelOfLap, { lap: state.lap });
  const keyOfBar = state.phase + '-' + state.lap + '-' + state.indexOfTurn;

  function eliminateSuspect(indexOfPlayer: number) {
    setState(eliminatePlayer(state, indexOfPlayer));
    setIndexOfSuspect(null);
  }

  function keepEveryoneAtTheTable() {
    setState(keepEveryone(state));
    setIndexOfSuspect(null);
  }

  if (state.phase === 'clue') {
    const name = names[state.playersLeft[state.indexOfTurn]];
    return (
      <>
        <Panel title={fillTemplate(textsOfTable.titleOfTurn, { name })} subtitle={labelOfLap}>
          <CardOfText title={textsOfTable.labelOfTaskOfTurn} text={round.taskOfTurn} />
          <CardOfRoles rolesInPlay={round.rolesInPlay} />
        </Panel>
        <BarOfPlay key={keyOfBar}>
          <Button label={textsOfTable.buttonToNextTurn} onPress={() => setState(goToNextClue(state))} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'vote') {
    return (
      <>
        <Panel title={textsOfTable.titleOfVote} subtitle={labelOfLap}>
          <CardOfText title={textsOfTable.labelOfTaskOfVote} text={round.taskOfVote} />
          <ButtonsOfPlayers
            buttons={buttonsOfPlayers(state.playersLeft, names, indexOfSuspect === null ? [] : [indexOfSuspect])}
            onChoose={(position) => setIndexOfSuspect(state.playersLeft[position])}
          />
        </Panel>
        <BarOfPlay key={keyOfBar}>
          {indexOfSuspect === null ? (
            <Button label={texts.buttonToKeepEveryone} look="quiet" onPress={keepEveryoneAtTheTable} />
          ) : (
            <Button
              label={fillTemplate(texts.buttonToEliminate, { name: names[indexOfSuspect] })}
              onPress={() => eliminateSuspect(indexOfSuspect)}
            />
          )}
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'finished') {
    return (
      <ScreenOfWinners
        round={round}
        names={names}
        title={titleOfEnd(state, texts)}
        labelOfWinners={fillTemplate(texts.labelOfWinners, { names: namesJoined(indexesOfWinners(state), names) })}
      />
    );
  }

  const nameOfPlayerOut = names[state.indexOfPlayerOut ?? 0];
  const roleOfPlayerOut = texts.roles[state.roles[state.indexOfPlayerOut ?? 0]].name;
  const titleOfRoleShown = fillTemplate(texts.titleOfRoleShown, { name: nameOfPlayerOut, role: roleOfPlayerOut });

  if (state.phase === 'guess') {
    return (
      <>
        <Panel title={titleOfRoleShown} subtitle={texts.labelOfPlayerOut}>
          <CardOfText
            title={texts.labelOfLastChance}
            text={fillTemplate(texts.lineOfLastChance, { name: nameOfPlayerOut })}
          />
        </Panel>
        <BarOfPlay key={keyOfBar}>
          <Button label={texts.buttonWhenGuessIsWrong} look="quiet" onPress={() => setState(goOn(state))} />
          <Button label={texts.buttonWhenGuessIsRight} onPress={() => setState(winWithRightGuess(state))} />
        </BarOfPlay>
      </>
    );
  }

  return (
    <>
      <Panel title={titleOfRoleShown} subtitle={texts.labelOfPlayerOut}>
        <CardOfText
          title={texts.labelOfNext}
          text={state.winners === null ? texts.lineWhenRoundGoesOn : titleOfEnd(state, texts)}
        />
      </Panel>
      <BarOfPlay key={keyOfBar}>
        <Button label={texts.buttonToGoOn} onPress={() => setState(goOn(state))} />
      </BarOfPlay>
    </>
  );
}

export function ScreenOfUndercover() {
  const round = useStoreOfTable((store) => store.round);
  if (round === null) return null;
  return <PlayOfUndercover round={round} />;
}
