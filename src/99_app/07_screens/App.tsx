import { useEffect, type ReactElement } from 'react';
import type { NameOfScreen } from '@/00_shared/01_types/nameOfScreen.ts';
import { indexOfGameWithId } from '@/00_shared/03_functions_pure/indexOfGameWithId.ts';
import { writeAccentHueOfPage } from '@/00_shared/04_functions_external/accentOfPage.ts';
import { writeLanguageOfPage } from '@/00_shared/04_functions_external/languageOfPage.ts';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { ScreenEnd } from '@/00_shared/07_screens/ScreenEnd.tsx';
import { ScreenPass } from '@/00_shared/07_screens/ScreenPass.tsx';
import { ScreenReveal } from '@/00_shared/07_screens/ScreenReveal.tsx';
import { ScreenSetup } from '@/00_shared/07_screens/ScreenSetup.tsx';
import { GAMES_OF_TABLE } from '@/99_app/02_constants/gamesOfTable.ts';
import { ScreenOfFlags } from '@/01_game_flags/07_screens/ScreenOfFlags.tsx';
import { EVENTS_OF_TAPS, MAKERS_OF_BACKGROUNDS } from '@/99_app/02_constants/makersOfBackgrounds.ts';
import { BackgroundOfCanvas } from '@/99_app/07_screens/BackgroundOfCanvas.tsx';

const SCREENS_OF_PLAY: Record<string, () => ReactElement | null> = { flags: ScreenOfFlags };

function screenOfPlay(keyOfScreen: string, indexOfGame: number) {
  const ScreenOfPlay = SCREENS_OF_PLAY[GAMES_OF_TABLE[indexOfGame].id];
  return <ScreenOfPlay key={keyOfScreen} />;
}

function screenOf(screen: NameOfScreen, keyOfScreen: string, indexOfGame: number) {
  if (screen === 'play') return screenOfPlay(keyOfScreen, indexOfGame);
  if (screen === 'pass') return <ScreenPass key={keyOfScreen} />;
  if (screen === 'reveal') return <ScreenReveal key={keyOfScreen} />;
  if (screen === 'end') return <ScreenEnd key={keyOfScreen} />;
  return <ScreenSetup key={keyOfScreen} games={GAMES_OF_TABLE} />;
}

export function App() {
  const language = useStoreOfTable((store) => store.language);
  const screen = useStoreOfTable((store) => store.screen);
  const background = useStoreOfTable((store) => store.background);
  const idOfGame = useStoreOfTable((store) => store.idOfGame);
  const indexOfGame = indexOfGameWithId(GAMES_OF_TABLE, idOfGame);
  const indexOfPlayer = useStoreOfTable((store) => store.indexOfPlayer);

  useEffect(() => {
    writeLanguageOfPage(language);
  }, [language]);

  useEffect(() => {
    writeAccentHueOfPage(GAMES_OF_TABLE[indexOfGame].accentHue);
  }, [indexOfGame]);

  return (
    <>
      {background === 'none' ? null : (
        <BackgroundOfCanvas maker={MAKERS_OF_BACKGROUNDS[background]} eventOfTap={EVENTS_OF_TAPS[background]} />
      )}
      <div className="edge-fade edge-fade--top" aria-hidden="true" />
      <div className="edge-fade edge-fade--bottom" aria-hidden="true" />
      {screenOf(screen, screen + '-' + indexOfPlayer, indexOfGame)}
    </>
  );
}
