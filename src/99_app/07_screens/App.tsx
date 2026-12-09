import { useEffect } from 'react';
import { writeLanguageOfPage } from '@/00_shared/04_functions_external/languageOfPage.ts';
import { ScreenEnd } from '@/00_shared/07_screens/ScreenEnd.tsx';
import { ScreenPass } from '@/00_shared/07_screens/ScreenPass.tsx';
import { ScreenReveal } from '@/00_shared/07_screens/ScreenReveal.tsx';
import { ScreenSetup } from '@/00_shared/07_screens/ScreenSetup.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { GAMES_OF_TABLE } from '@/99_app/02_constants/gamesOfTable.ts';

export function App() {
  const language = useStoreOfTable((store) => store.language);
  const screen = useStoreOfTable((store) => store.screen);

  useEffect(() => {
    writeLanguageOfPage(language);
  }, [language]);

  if (screen === 'pass') return <ScreenPass />;
  if (screen === 'reveal') return <ScreenReveal />;
  if (screen === 'end') return <ScreenEnd />;
  return <ScreenSetup games={GAMES_OF_TABLE} />;
}
