import { namesJoined } from '@/00_shared/03_functions_pure/buttonsOfPlayers.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { CardOfText } from '@/00_shared/05_components/CardOfText.tsx';
import { Panel } from '@/00_shared/05_components/Panel.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';
import { BarOfPlay } from '@/00_shared/07_screens/BarOfPlay.tsx';
import type { StateOfWink } from '@/01_game_wink/01_types/stateOfWink.ts';
import type { TextsOfWink } from '@/01_game_wink/01_types/textsOfWink.ts';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';

interface PropertiesOfScreenOfAnswer {
  state: StateOfWink;
  names: string[];
  onGoOn: () => void;
}

function answerOf(state: StateOfWink, names: string[], texts: TextsOfWink) {
  if (state.lastAccusation === null) return { title: '', text: '' };
  const { accusers, indexOfSuspect, isRight } = state.lastAccusation;
  const values = { suspect: names[indexOfSuspect], names: namesJoined(accusers, names) };
  if (isRight) return { title: texts.titleWhenRight, text: fillTemplate(texts.lineWhenRight, values) };
  return { title: texts.titleWhenWrong, text: fillTemplate(texts.lineWhenWrong, values) };
}

export function ScreenOfAnswer({ state, names, onGoOn }: PropertiesOfScreenOfAnswer) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_WINK[language];
  const { title, text } = answerOf(state, names, texts);

  return (
    <>
      <Panel title={title} isContentCentered>
        <CardOfText title={texts.labelOfAnswer} text={text} />
      </Panel>
      <BarOfPlay>
        <Button label={texts.buttonToGoOn} onPress={onGoOn} />
      </BarOfPlay>
    </>
  );
}
