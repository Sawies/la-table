import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenOfScores } from '@/00_shared/07_screens/ScreenOfScores.tsx';
import { ScreenToPassPhone } from '@/00_shared/07_screens/ScreenToPassPhone.tsx';
import { TEXTS_OF_RUMOR } from '@/01_game_rumor/02_constants/textsOfRumor.ts';
import { readRumor, seeChoices } from '@/01_game_rumor/03_functions_pure/stateOfRumor.ts';
import { useStoreOfRumor } from '@/01_game_rumor/06_stores/storeOfRumor.ts';
import { ScreenOfAuthors } from '@/01_game_rumor/07_screens/ScreenOfAuthors.tsx';
import { ScreenToChoosePiece } from '@/01_game_rumor/07_screens/ScreenToChoosePiece.tsx';
import { ScreenToFindAuthors } from '@/01_game_rumor/07_screens/ScreenToFindAuthors.tsx';
import { ScreenToReadRumor } from '@/01_game_rumor/07_screens/ScreenToReadRumor.tsx';

export function ScreenOfRumor() {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const state = useStoreOfRumor((store) => store.state);
  const change = useStoreOfRumor((store) => store.change);
  const texts = TEXTS_OF_RUMOR[language];

  if (state === null) return null;
  const names = namesOfPlayersFilledIn(namesOfPlayers, TEXTS_OF_TABLE[language].nameOfPlayerByDefault);
  if (state.phase === 'finished') return <ScreenOfScores names={names} points={state.points} />;

  const rumor = state.rumors[state.indexOfRumor];
  const star = names[rumor.indexOfStar];
  const labelOfRumor = fillTemplate(texts.labelOfRumor, {
    position: state.indexOfRumor + 1,
    count: state.rumors.length,
    name: star,
  });
  const keyOfStep = [state.phase, state.indexOfRumor, state.indexOfPart, state.accusations.length].join('-');

  if (state.phase === 'passing') {
    return (
      <ScreenToPassPhone
        key={keyOfStep}
        subtitle={labelOfRumor}
        name={names[rumor.parts[state.indexOfPart].indexOfAuthor]}
        hint={texts.steps.choosePiece.text}
        labelOfButton={texts.buttonToChoose}
        onPress={() => change(seeChoices)}
      />
    );
  }
  if (state.phase === 'calling') {
    return (
      <ScreenToPassPhone
        key={keyOfStep}
        subtitle={labelOfRumor}
        name={star}
        hint={texts.steps.readStory.text}
        labelOfButton={texts.buttonToReadRumor}
        onPress={() => change(readRumor)}
      />
    );
  }
  if (state.phase === 'choosing') return <ScreenToChoosePiece key={keyOfStep} state={state} names={names} />;
  if (state.phase === 'reading') return <ScreenToReadRumor key={keyOfStep} state={state} names={names} />;
  if (state.phase === 'accusing') return <ScreenToFindAuthors key={keyOfStep} state={state} names={names} />;
  return <ScreenOfAuthors key={keyOfStep} state={state} names={names} />;
}
