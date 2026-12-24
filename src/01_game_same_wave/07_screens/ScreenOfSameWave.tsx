import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { rowsOfScores } from '@/00_shared/03_functions_pure/rowsOfScores.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { ListOfScores } from '@/00_shared/05_components/ListOfScores.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { PanelOfPass } from '@/00_shared/05_components/PanelOfPass.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarAfterWait } from '@/00_shared/07_screens/BarAfterWait.tsx';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { SCALES_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/scalesOfSameWave.ts';
import { TEXTS_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/textsOfSameWave.ts';
import {
  changeScale,
  goToNextTurn,
  hideTarget,
  indexOfVerdict,
  isOnLastTurn,
  maximumOfPoints,
  moveNeedle,
  pointsOfPlayers,
  revealTarget,
  seeTarget,
  totalOfPoints,
} from '@/01_game_same_wave/03_functions_pure/stateOfSameWave.ts';
import { zonesOfTarget } from '@/01_game_same_wave/03_functions_pure/targetOfScale.ts';
import { LineOfOpposites } from '@/01_game_same_wave/05_components/LineOfOpposites.tsx';
import { useStoreOfSameWave } from '@/01_game_same_wave/06_stores/storeOfSameWave.ts';

export function ScreenOfSameWave() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const backToSetup = useStoreOfTable((store) => store.backToSetup);
  const state = useStoreOfSameWave((store) => store.state);
  const change = useStoreOfSameWave((store) => store.change);
  const textsOfTable = TEXTS_OF_TABLE[language];
  const texts = TEXTS_OF_SAME_WAVE[language];

  if (state === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, textsOfTable.nameOfPlayerByDefault);
  const name = names[state.turns[state.indexOfTurn].indexOfPlayer];
  const { left, right } = state.scales[state.indexOfTurn];
  const zones = zonesOfTarget(state.targets[state.indexOfTurn], state.widthOfZone);
  const labelOfNeedle = fillTemplate(texts.labelOfNeedle, { left, right });
  const labelOfTurn = fillTemplate(texts.labelOfTurn, { position: state.indexOfTurn + 1, count: state.turns.length });
  const labelOfTotal = fillTemplate(texts.labelOfTotal, {
    points: totalOfPoints(state),
    maximum: maximumOfPoints(state),
  });
  const keyOfStep = state.indexOfTurn + '-' + state.phase;

  if (state.phase === 'passing') {
    return (
      <>
        <PanelOfPass
          key={keyOfStep}
          title={textsOfTable.titleOfPass}
          subtitle={labelOfTurn}
          name={name}
          hint={texts.steps.lookAtTarget.text}
        />
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button label={texts.buttonToSeeTarget} onPress={() => change(seeTarget)} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'looking') {
    return (
      <>
        <Panel key={keyOfStep} title={texts.titleOfTarget} subtitle={texts.subtitleOfTarget}>
          <LineOfOpposites left={left} right={right} label={labelOfNeedle} zones={zones} positionOfNeedle={null} />
          <CardOfText title={texts.steps.giveClue.title} text={texts.steps.giveClue.text} />
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button
            label={texts.buttonToChangeScale}
            look="quiet"
            onPress={() => change((current) => changeScale(current, SCALES_OF_SAME_WAVE[language], randomNumber))}
          />
          <Button label={texts.buttonToHideTarget} onPress={() => change(hideTarget)} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'guessing') {
    return (
      <>
        <Panel key={keyOfStep} title={texts.titleOfGuess} subtitle={fillTemplate(texts.subtitleOfGuess, { name })}>
          <LineOfOpposites
            left={left}
            right={right}
            label={labelOfNeedle}
            zones={[]}
            positionOfNeedle={state.positionOfNeedle}
            onMove={(position) => change((current) => moveNeedle(current, position))}
          />
          <CardOfText title={texts.steps.searchTarget.title} text={texts.steps.searchTarget.text} />
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button label={texts.buttonToReveal} onPress={() => change(revealTarget)} />
        </BarOfPlay>
      </>
    );
  }

  if (state.phase === 'revealed') {
    return (
      <>
        <Panel
          key={keyOfStep}
          title={texts.titlesOfPoints[state.pointsOfTurns[state.indexOfTurn]]}
          subtitle={labelOfTotal}>
          <LineOfOpposites
            left={left}
            right={right}
            label={labelOfNeedle}
            zones={zones}
            positionOfNeedle={state.positionOfNeedle}
          />
          <CardOfText
            title={fillTemplate(texts.labelOfClueGiven, { name })}
            text={fillTemplate(texts.lineOfDefense, { name })}
          />
        </Panel>
        <BarOfPlay key={keyOfStep + '-bar'}>
          <Button
            label={isOnLastTurn(state) ? texts.buttonToSeeResults : texts.buttonToNextTurn}
            onPress={() => change(goToNextTurn)}
          />
        </BarOfPlay>
      </>
    );
  }

  return (
    <>
      <Panel key={keyOfStep} title={textsOfTable.titleOfResults} subtitle={labelOfTotal}>
        <CardOfText title={texts.name} text={texts.verdicts[indexOfVerdict(state, texts.verdicts.length)]} />
        <Card title={texts.labelOfBestClues}>
          <ListOfScores rows={rowsOfScores(names, pointsOfPlayers(state, names.length), textsOfTable.labelOfPoints)} />
        </Card>
      </Panel>
      <BarAfterWait key={keyOfStep + '-bar'}>
        <Button label={textsOfTable.buttonToLeaveResults} look="success" onPress={backToSetup} />
      </BarAfterWait>
    </>
  );
}
