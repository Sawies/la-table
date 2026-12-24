import { useEffect, type ReactElement } from 'react';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { NameOfScreen } from '@/00_shared/01_types/nameOfScreen.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { writeAccentHueOfPage } from '@/00_shared/04_functions_external/accentOfPage.ts';
import { keepScreenAwake } from '@/00_shared/04_functions_external/keepScreenAwake.ts';
import { writeLanguageOfPage } from '@/00_shared/04_functions_external/languageOfPage.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenEnd } from '@/00_shared/07_screens/ScreenEnd.tsx';
import { ScreenPass } from '@/00_shared/07_screens/ScreenPass.tsx';
import { ScreenReveal } from '@/00_shared/07_screens/ScreenReveal.tsx';
import { ToolsOfPlay } from '@/00_shared/07_screens/ToolsOfPlay.tsx';
import { ScreenSetup } from '@/00_shared/07_screens/ScreenSetup.tsx';
import { GAMES_OF_TABLE } from '@/99_app/02_constants/gamesOfTable.ts';
import { LINKS_OF_TABLE } from '@/99_app/02_constants/linksOfTable.ts';
import { ScreenOfDrawing } from '@/01_game_fake_artist/07_screens/ScreenOfDrawing.tsx';
import { ScreenOfDetectives } from '@/01_game_detectives/07_screens/ScreenOfDetectives.tsx';
import { ScreenOfFlags } from '@/01_game_flags/07_screens/ScreenOfFlags.tsx';
import { ScreenOfRumor } from '@/01_game_rumor/07_screens/ScreenOfRumor.tsx';
import { ScreenOfOutOfTime } from '@/01_game_out_of_time/07_screens/ScreenOfOutOfTime.tsx';
import { ScreenOfSameWave } from '@/01_game_same_wave/07_screens/ScreenOfSameWave.tsx';
import { ScreenOfUndercover } from '@/01_game_undercover/07_screens/ScreenOfUndercover.tsx';
import { ScreenOfWink } from '@/01_game_wink/07_screens/ScreenOfWink.tsx';
import { EVENTS_OF_TAPS, MAKERS_OF_BACKGROUNDS } from '@/99_app/02_constants/makersOfBackgrounds.ts';
import { BackgroundOfCanvas } from '@/99_app/07_screens/BackgroundOfCanvas.tsx';

const SCREENS_OF_PLAY: Record<string, () => ReactElement | null> = {
  flags: ScreenOfFlags,
  same_wave: ScreenOfSameWave,
  out_of_time: ScreenOfOutOfTime,
  rumor: ScreenOfRumor,
};

type PartOfGame = (properties: { options: ValuesOfOptions }) => ReactElement | null;

const ENDS_OF_GAMES: Record<string, PartOfGame> = {
  detectives: ScreenOfDetectives,
  fake_artist: ScreenOfDrawing,
  undercover: ScreenOfUndercover,
  wink: ScreenOfWink,
};

const ID_OF_GAME_ON_BLACK_SHEET = 'fake_artist';

function EndOfChosenGame({ indexOfGame }: { indexOfGame: number }) {
  const optionsOfGames = useStoreOfTable((store) => store.optionsOfGames);
  const game = GAMES_OF_TABLE[indexOfGame];
  const options = valuesOfOptionsCompleted(game.options, optionsOfGames[game.id]);
  const End = ENDS_OF_GAMES[game.id];
  if (End !== undefined) return <End options={options} />;
  return <ScreenEnd game={game} />;
}

function screenOfPlay(keyOfScreen: string, indexOfGame: number) {
  const ScreenOfPlay = SCREENS_OF_PLAY[GAMES_OF_TABLE[indexOfGame].id];
  return <ScreenOfPlay key={keyOfScreen} />;
}

function screenOf(screen: NameOfScreen, keyOfScreen: string, indexOfGame: number) {
  if (screen === 'play') return screenOfPlay(keyOfScreen, indexOfGame);
  if (screen === 'pass') return <ScreenPass key={keyOfScreen} />;
  if (screen === 'reveal') return <ScreenReveal key={keyOfScreen} />;
  if (screen === 'end') return <EndOfChosenGame key={keyOfScreen} indexOfGame={indexOfGame} />;
  return <ScreenSetup key={keyOfScreen} games={GAMES_OF_TABLE} links={LINKS_OF_TABLE} />;
}

export function App() {
  const language = useStoreOfTable((store) => store.language);
  const screen = useStoreOfTable((store) => store.screen);
  const background = useStoreOfTable((store) => store.background);
  const idOfGame = useStoreOfTable((store) => store.idOfGame);
  const indexOfGame = indexOfGameWithId(GAMES_OF_TABLE, idOfGame);
  const indexOfPlayer = useStoreOfTable((store) => store.indexOfPlayer);
  const countOfRoundsStarted = useStoreOfTable((store) => store.countOfRoundsStarted);

  const isPlaying = screen !== 'setup';
  const areToolsShown = screen === 'end' || screen === 'play';
  const isOnBlackSheet = screen === 'end' && idOfGame === ID_OF_GAME_ON_BLACK_SHEET;

  useEffect(() => {
    if (isPlaying) return keepScreenAwake();
  }, [isPlaying]);

  useEffect(() => {
    writeLanguageOfPage(language);
  }, [language]);

  useEffect(() => {
    writeAccentHueOfPage(GAMES_OF_TABLE[indexOfGame].accentHue);
  }, [indexOfGame]);

  return (
    <>
      {background === 'none' || isOnBlackSheet ? null : (
        <BackgroundOfCanvas maker={MAKERS_OF_BACKGROUNDS[background]} eventOfTap={EVENTS_OF_TAPS[background]} />
      )}
      <div className="edge-fade edge-fade--top" aria-hidden="true" />
      <div className="edge-fade edge-fade--bottom" aria-hidden="true" />
      {areToolsShown ? <ToolsOfPlay key={countOfRoundsStarted} game={GAMES_OF_TABLE[indexOfGame]} /> : null}
      {screenOf(screen, screen + '-' + countOfRoundsStarted + '-' + indexOfPlayer, indexOfGame)}
    </>
  );
}
