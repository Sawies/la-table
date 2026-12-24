import { useState } from 'react';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { ButtonsOfPlayers } from '@/00_shared/05_components/ButtonsOfPlayers.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ListOfScores } from '@/00_shared/05_components/ListOfScores.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { PanelOfPass } from '@/00_shared/05_components/PanelOfPass.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { ScreenOfScores } from '@/00_shared/07_screens/ScreenOfScores.tsx';
import type { PieceOfRumor, StateOfRumor } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import type { TextsOfRumor } from '@/01_game_rumor/01_types/textsOfRumor.ts';
import { TEXTS_OF_RUMOR } from '@/01_game_rumor/02_constants/textsOfRumor.ts';
import {
  accuseAuthor,
  authorsNotAccused,
  choosePiece,
  countOfAuthorsFound,
  goToNextRumor,
  isOnLastRumor,
  readRumor,
  seeChoices,
  startAccusing,
} from '@/01_game_rumor/03_functions_pure/stateOfRumor.ts';
import { ButtonsOfPieces } from '@/01_game_rumor/05_components/ButtonsOfPieces.tsx';
import { StoryOfRumor } from '@/01_game_rumor/05_components/StoryOfRumor.tsx';
import { useStoreOfRumor } from '@/01_game_rumor/06_stores/storeOfRumor.ts';

function linesOfStory(pieces: PieceOfRumor[], nameOfStar: string, texts: TextsOfRumor) {
  const lines = [];
  for (const { kind, text } of pieces) {
    lines.push({ start: fillTemplate(texts.startsOfPieces[kind], { name: nameOfStar }), text });
  }
  return lines;
}

function buttonsOfAuthors(authors: number[], names: string[], indexOfSuspect: number | null) {
  const buttons = [];
  for (const indexOfAuthor of authors) {
    buttons.push({ name: names[indexOfAuthor], isHighlighted: indexOfAuthor === indexOfSuspect });
  }
  return buttons;
}

function rowsOfAuthors(state: StateOfRumor, names: string[], texts: TextsOfRumor) {
  const rows = [];
  for (const [position, { text, indexOfAuthor }] of state.pieces.entries()) {
    const isFound = state.accusations[position] === indexOfAuthor;
    const template = isFound ? texts.labelOfAuthorFound : texts.labelOfAuthorMissed;
    rows.push({ name: text, detail: fillTemplate(template, { name: names[indexOfAuthor] }), isHighlighted: !isFound });
  }
  return rows;
}

export function ScreenOfRumor() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const state = useStoreOfRumor((store) => store.state);
  const change = useStoreOfRumor((store) => store.change);
  const [pieceChosen, setPieceChosen] = useState<string | null>(null);
  const [indexOfSuspect, setIndexOfSuspect] = useState<number | null>(null);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_RUMOR[language];

  if (state === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, textsOfTable.nameOfPlayerByDefault);
  if (state.phase === 'finished') return <ScreenOfScores names={names} points={state.points} />;

  const rumor = state.rumors[state.indexOfRumor];
  const part = rumor.parts[state.indexOfPart];
  const star = names[rumor.indexOfStar];
  const labelOfRumor = fillTemplate(texts.labelOfRumor, {
    position: state.indexOfRumor + 1,
    count: state.rumors.length,
    name: star,
  });
  const keyOfStep = [state.phase, state.indexOfRumor, state.indexOfPart, state.accusations.length].join('-');

  function confirmPiece(piece: string) {
    change((current) => choosePiece(current, piece));
    setPieceChosen(null);
  }

  function confirmSuspect(indexOfAuthor: number) {
    change((current) => accuseAuthor(current, indexOfAuthor));
    setIndexOfSuspect(null);
  }

  if (state.phase === 'passing') {
    return (
      <>
        <PanelOfPass
          key={keyOfStep}
          title={textsOfTable.titleOfPass}
          subtitle={labelOfRumor}
          name={names[part.indexOfAuthor]}
          hint={texts.steps.choosePiece.text}
        />
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button label={texts.buttonToChoose} onPress={() => change(seeChoices)} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'choosing') {
    const start = fillTemplate(texts.startsOfPieces[part.kind], { name: star });
    return (
      <>
        <Panel
          key={keyOfStep}
          title={fillTemplate(texts.titleOfChoice, { star })}
          subtitle={fillTemplate(texts.subtitleOfChoice, { name: names[part.indexOfAuthor] })}>
          <Card title={fillTemplate(texts.labelOfStart, { start })}>
            <ButtonsOfPieces pieces={part.choices} pieceChosen={pieceChosen} onChoose={setPieceChosen} />
          </Card>
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button
            label={pieceChosen === null ? texts.buttonToChooseFirst : texts.buttonToHideAndPass}
            isDisabled={pieceChosen === null}
            onPress={() => confirmPiece(pieceChosen ?? part.choices[0])}
          />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'calling') {
    return (
      <>
        <PanelOfPass
          key={keyOfStep}
          title={textsOfTable.titleOfPass}
          subtitle={labelOfRumor}
          name={star}
          hint={texts.steps.readStory.text}
        />
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button label={texts.buttonToReadRumor} onPress={() => change(readRumor)} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'reading') {
    return (
      <>
        <Panel
          key={keyOfStep}
          title={texts.titleOfRumor}
          subtitle={fillTemplate(texts.subtitleOfRumor, { name: star })}>
          <StoryOfRumor lines={linesOfStory(state.pieces, star, texts)} />
          <CardOfText title={texts.steps.findAuthors.title} text={texts.steps.findAuthors.text} />
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button label={texts.buttonToAccuse} onPress={() => change(startAccusing)} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'accusing') {
    const position = state.accusations.length;
    const authors = authorsNotAccused(state);
    return (
      <>
        <Panel
          key={keyOfStep}
          title={texts.titleOfAccusation}
          subtitle={fillTemplate(texts.subtitleOfAccusation, { position: position + 1, count: state.pieces.length })}>
          <StoryOfRumor lines={linesOfStory([state.pieces[position]], star, texts)} />
          <Card title={fillTemplate(texts.lineOfAccusation, { name: star })}>
            <ButtonsOfPlayers
              buttons={buttonsOfAuthors(authors, names, indexOfSuspect)}
              onChoose={(positionOfAuthor) => setIndexOfSuspect(authors[positionOfAuthor])}
            />
          </Card>
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button
            label={
              indexOfSuspect === null
                ? texts.buttonToPointFirst
                : fillTemplate(texts.buttonToPoint, { name: names[indexOfSuspect] })
            }
            isDisabled={indexOfSuspect === null}
            onPress={() => confirmSuspect(indexOfSuspect ?? authors[0])}
          />
        </BarOfPlay>
      </>
    );
  }

  return (
    <>
      <Panel
        key={keyOfStep}
        title={texts.titleOfReveal}
        subtitle={fillTemplate(texts.labelOfFound, {
          name: star,
          count: countOfAuthorsFound(state),
          total: state.pieces.length,
        })}>
        <Card title={texts.labelOfAuthors}>
          <ListOfScores rows={rowsOfAuthors(state, names, texts)} />
        </Card>
      </Panel>
      <BarOfPlay key={keyOfStep + '-bar'}>
        <Button
          label={isOnLastRumor(state) ? texts.buttonToSeeResults : texts.buttonToNextRumor}
          onPress={() => change(goToNextRumor)}
        />
      </BarOfPlay>
    </>
  );
}
