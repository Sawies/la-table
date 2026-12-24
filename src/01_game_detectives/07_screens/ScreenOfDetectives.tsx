import { useEffect, useState } from 'react';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { linesOfPlayers } from '@/00_shared/03_functions_pure/linesOfPlayers.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ListNumbered } from '@/00_shared/05_components/ListNumbered.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';
import type { TextsOfDetectives } from '@/01_game_detectives/01_types/textsOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';
import { CARDS_OF_TABLE } from '@/01_game_detectives/02_constants/rulesOfDetectives.ts';
import { handsOfPictures } from '@/01_game_detectives/03_functions_pure/handsOfPictures.ts';
import {
  accuse,
  arePlayersRight,
  goToNextExplanation,
  goToNextPicture,
  makeStateOfDetectives,
  picturesOfPlayer,
  playOwnCard,
  playPicture,
  secretWordOfPlayers,
} from '@/01_game_detectives/03_functions_pure/stateOfDetectives.ts';
import { keepPicturesReady } from '@/01_game_detectives/04_functions_external/keepPicturesReady.ts';
import { ADDRESSES_OF_PAINTINGS } from '@/01_game_detectives/05_components/addressesOfPaintings.ts';
import { GridOfPictures } from '@/01_game_detectives/05_components/GridOfPictures.tsx';
import { HandOfPictures } from '@/01_game_detectives/05_components/HandOfPictures.tsx';

interface PropertiesOfScreenOfDetectives {
  options: ValuesOfOptions;
}

interface PropertiesOfPlayOfDetectives extends PropertiesOfScreenOfDetectives {
  round: Round;
}

function picturesWithLabels(pictures: string[], texts: TextsOfDetectives) {
  const labelled = [];
  for (const [index, picture] of pictures.entries()) {
    labelled.push({ picture, label: fillTemplate(texts.labelOfPicture, { position: index + 1 }) });
  }
  return labelled;
}

function picturesOnTheTable(state: StateOfDetectives, names: string[], texts: TextsOfDetectives) {
  const pictures = [];
  for (const { indexOfPlayer, picture } of state.picturesPlayed) {
    const name = names[indexOfPlayer];
    pictures.push({ picture, label: fillTemplate(texts.titleOfPicturePlayed, { name }), caption: name });
  }
  return pictures;
}

function dealHands(round: Round, options: ValuesOfOptions): string[][] {
  if (options.kindOfPictures === CARDS_OF_TABLE) return [];
  return handsOfPictures(round.turns.length, options.countOfPicturesInHand, randomNumber);
}

function PlayOfDetectives({ round, options }: PropertiesOfPlayOfDetectives) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_DETECTIVES[language];
  const [state, setState] = useState(() => makeStateOfDetectives(round.turns, dealHands(round, options)));
  const [choice, setChoice] = useState<number | null>(null);
  const names = namesOfPlayersFilledIn(namesOfPlayers, textsOfTable.nameOfPlayerByDefault);
  const keyOfStep = state.phase + '-' + state.indexOfTurn + '-' + state.indexOfExplanation;
  const turn = state.turns[state.indexOfTurn];
  const table = picturesOnTheTable(state, names, texts);

  const { hands } = state;
  useEffect(() => keepPicturesReady(hands.flat().map((picture) => ADDRESSES_OF_PAINTINGS[picture])), [hands]);

  function moveTo(nextState: StateOfDetectives) {
    setState(nextState);
    setChoice(null);
  }

  if (state.phase === 'choosing' && hands.length === 0) {
    return (
      <>
        <Panel
          key={keyOfStep}
          title={fillTemplate(textsOfTable.titleOfTurn, { name: names[turn.indexOfPlayer] })}
          subtitle={fillTemplate(texts.labelOfProgress, { lap: turn.lap, countOfLaps: turn.countOfLaps })}>
          <CardOfText title={texts.titleOfOwnCard} text={texts.lineOfOwnCard} />
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button label={texts.buttonAfterOwnCard} onPress={() => moveTo(playOwnCard(state))} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'choosing') {
    return (
      <>
        <Panel
          key={keyOfStep}
          title={fillTemplate(textsOfTable.titleOfTurn, { name: names[turn.indexOfPlayer] })}
          subtitle={fillTemplate(texts.labelOfProgress, { lap: turn.lap, countOfLaps: turn.countOfLaps })}>
          <p>{round.taskOfTurn}</p>
          <HandOfPictures
            pictures={picturesWithLabels(state.hands[state.indexOfTurn], texts)}
            positionChosen={choice}
            onChoose={setChoice}
          />
          {table.length === 0 ? null : (
            <Card title={texts.labelOfPicturesPlayed}>
              <GridOfPictures pictures={table} countOfColumns={3} />
            </Card>
          )}
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button
            label={choice === null ? texts.labelToChoosePicture : texts.buttonToPlayPicture}
            isDisabled={choice === null}
            onPress={() => moveTo(playPicture(state, choice ?? 0))}
          />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'showing') {
    return (
      <>
        <Panel
          key={keyOfStep}
          title={fillTemplate(texts.titleOfPicturePlayed, { name: names[turn.indexOfPlayer] })}
          subtitle={texts.hintOfPicturePlayed}>
          <GridOfPictures
            pictures={picturesWithLabels([state.picturesPlayed[state.indexOfTurn].picture], texts)}
            countOfColumns={1}
          />
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button label={textsOfTable.buttonToNextTurn} onPress={() => moveTo(goToNextPicture(state))} />
        </BarOfPlay>
      </>
    );
  }

  const nameOfPlayer = texts.roles.player.name;
  const labelOfWord = fillTemplate(texts.labelOfWordRevealed, { word: secretWordOfPlayers(round.cards, nameOfPlayer) });

  if (state.phase === 'explaining') {
    const indexOfPlayer = round.orderOfPlayers[state.indexOfExplanation];
    const pictures = picturesOfPlayer(state, indexOfPlayer);
    return (
      <>
        <Panel key={keyOfStep} title={fillTemplate(texts.titleOfExplanation, { name: names[indexOfPlayer] })}>
          <CardOfText title={labelOfWord} text={texts.lineOfExplanation} />
          <GridOfPictures
            pictures={picturesWithLabels(pictures, texts)}
            countOfColumns={pictures.length === 1 ? 1 : 2}
          />
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button
            label={textsOfTable.buttonToNextTurn}
            onPress={() => moveTo(goToNextExplanation(state, names.length))}
          />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'voting') {
    const buttons = names.map((name, index) => ({ name, isHighlighted: index === choice }));
    return (
      <>
        <Panel key={keyOfStep} title={textsOfTable.titleOfVote} subtitle={labelOfWord}>
          <CardOfText title={textsOfTable.labelOfTaskOfVote} text={round.taskOfVote} />
          <ButtonsOfPlayers buttons={buttons} onChoose={setChoice} />
          {table.length === 0 ? null : (
            <Card title={texts.labelOfPicturesPlayed}>
              <GridOfPictures pictures={table} countOfColumns={3} />
            </Card>
          )}
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          {choice === null ? (
            <Button label={texts.buttonForTie} look="quiet" onPress={() => moveTo(accuse(state, null))} />
          ) : (
            <Button
              label={fillTemplate(texts.buttonToAccuse, { name: names[choice] })}
              onPress={() => moveTo(accuse(state, choice))}
            />
          )}
        </BarOfPlay>
      </>
    );
  }

  const labelOfAccused =
    state.indexOfAccused === null
      ? texts.labelOfNobodyAccused
      : fillTemplate(texts.labelOfAccused, { name: names[state.indexOfAccused] });

  return (
    <>
      <Panel
        key={keyOfStep}
        title={
          arePlayersRight(state, round.cards, nameOfPlayer) ? texts.titleWhenPlayersWin : texts.titleWhenPlayersLose
        }
        subtitle={labelOfAccused}>
        <Card title={textsOfTable.labelOfRolesRevealed}>
          <ListNumbered lines={linesOfPlayers(round, names, textsOfTable)} />
        </Card>
      </Panel>
      <BarAfterWait key={keyOfStep + '-bar'}>
        <Button label={textsOfTable.buttonToStartNewRound} look="success" onPress={backToSetup} />
      </BarAfterWait>
    </>
  );
}

export function ScreenOfDetectives({ options }: PropertiesOfScreenOfDetectives) {
  const round = useStoreOfTable((store) => store.round);
  if (round === null) return null;
  return <PlayOfDetectives round={round} options={options} />;
}
