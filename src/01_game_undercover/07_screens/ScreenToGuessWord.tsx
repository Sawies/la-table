import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfUndercover } from '@/01_game_undercover/01_types/stateOfUndercover.ts';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';
import { goOn, winWithRightGuess } from '@/01_game_undercover/03_functions_pure/stateOfUndercover.ts';
import { titleOfPlayerOut } from '@/01_game_undercover/03_functions_pure/titlesOfUndercover.ts';

interface PropertiesOfScreenToGuessWord {
  state: StateOfUndercover;
  names: string[];
  onChange: (state: StateOfUndercover) => void;
}

export function ScreenToGuessWord({ state, names, onChange }: PropertiesOfScreenToGuessWord) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_UNDERCOVER[language];
  const name = names[state.indexOfPlayerOut ?? 0];

  return (
    <>
      <Panel title={titleOfPlayerOut(state, names, language)} subtitle={texts.labelOfPlayerOut}>
        <CardOfText title={texts.labelOfLastChance} text={fillTemplate(texts.lineOfLastChance, { name })} />
      </Panel>
      <BarOfPlay>
        <Button label={texts.buttonWhenGuessIsWrong} look="quiet" onPress={() => onChange(goOn(state))} />
        <Button label={texts.buttonWhenGuessIsRight} onPress={() => onChange(winWithRightGuess(state))} />
      </BarOfPlay>
    </>
  );
}
