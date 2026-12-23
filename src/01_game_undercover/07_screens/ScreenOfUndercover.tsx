import { useState } from 'react';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { linesOfPlayers } from '@/00_shared/03_functions_pure/linesOfPlayers.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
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

function buttonsOfVote(playersLeft: number[], names: string[], indexOfSuspect: number | null) {
  const buttons = [];
  for (const indexOfPlayer of playersLeft) {
    buttons.push({ name: names[indexOfPlayer], isHighlighted: indexOfPlayer === indexOfSuspect });
  }
  return buttons;
}

function namesOfWinners(state: StateOfUndercover, names: string[]): string {
  const winners: string[] = [];
  for (const indexOfPlayer of indexesOfWinners(state)) {
    winners.push(names[indexOfPlayer]);
  }
  return winners.join(', ');
}

function titleOfEnd(state: StateOfUndercover, texts: TextsOfUndercover): string {
  if (state.winners === 'guesser') return texts.titleWhenGuessIsRight;
  if (state.winners === 'players') return texts.titleWhenPlayersWin;
  return texts.titleWhenIntrudersWin;
}

function PlayOfUndercover({ round }: PropertiesOfPlayOfUndercover) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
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
            buttons={buttonsOfVote(state.playersLeft, names, indexOfSuspect)}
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
      <>
        <Panel
          title={titleOfEnd(state, texts)}
          subtitle={fillTemplate(texts.labelOfWinners, { names: namesOfWinners(state, names) })}>
          <Card title={textsOfTable.labelOfRolesRevealed}>
            <ListNumbered lines={linesOfPlayers(round, names, true, textsOfTable)} />
          </Card>
        </Panel>
        <BarAfterWait key={keyOfBar}>
          <Button label={textsOfTable.buttonToStartNewRound} look="success" onPress={backToSetup} />
        </BarAfterWait>
      </>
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
