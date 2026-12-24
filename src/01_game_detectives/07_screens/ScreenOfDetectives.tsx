import { useEffect, useState } from 'react';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { turnsOfPlayers } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import { namesOfPlayersFilledIn } from '@/00_shared/03_functions_pure/namesOfPlayers.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import type { StateOfDetectives } from '@/01_game_detectives/01_types/stateOfDetectives.ts';
import { CARDS_OF_TABLE } from '@/01_game_detectives/02_constants/rulesOfDetectives.ts';
import { handsOfPictures } from '@/01_game_detectives/03_functions_pure/handsOfPictures.ts';
import { makeStateOfDetectives } from '@/01_game_detectives/03_functions_pure/stateOfDetectives.ts';
import { keepPicturesReady } from '@/01_game_detectives/04_functions_external/keepPicturesReady.ts';
import { ADDRESSES_OF_PAINTINGS } from '@/01_game_detectives/05_components/addressesOfPaintings.ts';
import { ScreenOfVerdict } from '@/01_game_detectives/07_screens/ScreenOfVerdict.tsx';
import { ScreenToAccuse } from '@/01_game_detectives/07_screens/ScreenToAccuse.tsx';
import { ScreenToChoosePicture } from '@/01_game_detectives/07_screens/ScreenToChoosePicture.tsx';
import { ScreenToPlaceOwnCards } from '@/01_game_detectives/07_screens/ScreenToPlaceOwnCards.tsx';
import { ScreenToShowPicture } from '@/01_game_detectives/07_screens/ScreenToShowPicture.tsx';

interface PropertiesOfScreenOfDetectives {
  options: ValuesOfOptions;
}

interface PropertiesOfPlayOfDetectives extends PropertiesOfScreenOfDetectives {
  round: Round;
}

function startState(round: Round, options: ValuesOfOptions): StateOfDetectives {
  const turns = turnsOfPlayers(round.orderOfPlayers, options.countOfLaps);
  if (options.kindOfPictures === CARDS_OF_TABLE) return makeStateOfDetectives(turns, []);
  return makeStateOfDetectives(turns, handsOfPictures(turns.length, options.countOfPicturesInHand, randomNumber));
}

function PlayOfDetectives({ round, options }: PropertiesOfPlayOfDetectives) {
  const language = useStoreOfTable((store) => store.language);
  const namesOfPlayers = useStoreOfTable((store) => store.namesOfPlayers);
  const [state, setState] = useState(() => startState(round, options));
  const names = namesOfPlayersFilledIn(namesOfPlayers, TEXTS_OF_TABLE[language].nameOfPlayerByDefault);
  const keyOfStep = state.phase + '-' + state.indexOfTurn;

  const { hands } = state;
  useEffect(() => keepPicturesReady(hands.flat().map((picture) => ADDRESSES_OF_PAINTINGS[picture])), [hands]);

  if (state.phase === 'placing') {
    return (
      <ScreenToPlaceOwnCards
        key={keyOfStep}
        state={state}
        names={names}
        countOfLaps={options.countOfLaps}
        onChange={setState}
      />
    );
  }
  if (state.phase === 'choosing') {
    return <ScreenToChoosePicture key={keyOfStep} state={state} names={names} onChange={setState} />;
  }
  if (state.phase === 'showing') {
    return <ScreenToShowPicture key={keyOfStep} state={state} names={names} onChange={setState} />;
  }
  if (state.phase === 'voting') {
    return (
      <ScreenToAccuse
        key={keyOfStep}
        state={state}
        round={round}
        names={names}
        countOfLaps={options.countOfLaps}
        onChange={setState}
      />
    );
  }
  return <ScreenOfVerdict key={keyOfStep} state={state} round={round} names={names} />;
}

export function ScreenOfDetectives({ options }: PropertiesOfScreenOfDetectives) {
  const round = useStoreOfTable((store) => store.round);
  if (round === null) return null;
  return <PlayOfDetectives round={round} options={options} />;
}
