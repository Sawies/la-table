import { ScreenEnd } from '@/00-shared/07-screens/ScreenEnd.tsx';
import { ScreenPass } from '@/00-shared/07-screens/ScreenPass.tsx';
import { ScreenReveal } from '@/00-shared/07-screens/ScreenReveal.tsx';
import { ScreenSetup } from '@/00-shared/07-screens/ScreenSetup.tsx';
import { useStoreOfTable } from '@/00-shared/06-stores/storeOfTable.ts';
import { GAMES_OF_TABLE } from '@/99-app/02-constants/gamesOfTable.ts';

export function App() {
  const screen = useStoreOfTable((store) => store.screen);

  if (screen === 'pass') return <ScreenPass />;
  if (screen === 'reveal') return <ScreenReveal />;
  if (screen === 'end') return <ScreenEnd />;
  return <ScreenSetup games={GAMES_OF_TABLE} />;
}
