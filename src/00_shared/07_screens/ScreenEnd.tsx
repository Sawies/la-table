import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import { CardOfRoles } from '@/00_shared/07_screens/CardOfRoles.tsx';
import { ClockOfTable } from '@/00_shared/07_screens/ClockOfTable.tsx';
import { ScreenVote } from '@/00_shared/07_screens/ScreenVote.tsx';

export function ScreenEnd() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const round = useStoreOfTable((store) => store.round);
  const indexOfTurn = useStoreOfTable((store) => store.indexOfTurn);
  const goToNextTurn = useStoreOfTable((store) => store.goToNextTurn);
  const playOneMoreLap = useStoreOfTable((store) => store.playOneMoreLap);
  const texts = TEXTS_OF_TABLE[language];

  if (round === null) return null;
  const taskOfTurn = <CardOfText title={texts.labelOfTaskOfTurn} text={round.taskOfTurn} />;

  if (round.turns.length === 0) {
    return (
      <ScreenVote title={texts.titleOfStart}>
        <ClockOfTable />
        {taskOfTurn}
      </ScreenVote>
    );
  }

  const turn = round.turns.at(indexOfTurn);
  if (turn === undefined) {
    return (
      <ScreenVote
        title={texts.titleOfVote}
        buttonBeforeReveal={<Button label={texts.buttonToPlayOneMoreLap} look="quiet" onPress={playOneMoreLap} />}
      />
    );
  }

  const names = namesOfPlayersFilledIn(namesOfPlayers, texts.nameOfPlayerByDefault);
  return (
    <>
      <Panel
        title={fillTemplate(texts.titleOfTurn, { name: names[turn.indexOfPlayer] })}
        subtitle={fillTemplate(texts.labelOfLap, { position: turn.lap, count: turn.countOfLaps })}>
        {taskOfTurn}
        <CardOfRoles rolesInPlay={round.rolesInPlay} />
      </Panel>
      <BarOfPlay key={indexOfTurn}>
        <Button label={texts.buttonToNextTurn} onPress={goToNextTurn} />
      </BarOfPlay>
    </>
  );
}
