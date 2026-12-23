import type { Game } from '@/00_shared/01_types/game.ts';
import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import type { TextsOfOption } from '@/00_shared/01_types/textsOfGame.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { optionsThatMatter, valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { GroupOfChoices } from '@/00_shared/05_components/GroupOfChoices.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfOptions {
  game: Game;
}

function choicesOfOption(textsOfOption: TextsOfOption) {
  const choices = [];
  for (const label of textsOfOption.values) {
    choices.push({ label });
  }
  return choices;
}

export function CardOfOptions({ game }: PropertiesOfCardOfOptions) {
  const language = useStoreOfTable((store) => store.language);
  const optionsOfGames = useStoreOfTable((store) => store.optionsOfGames);
  const chooseOption = useStoreOfTable((store) => store.chooseOption);
  if (game.options.length === 0) return null;
  const values = valuesOfOptionsCompleted(game.options, optionsOfGames[game.id]);

  function groupOfOption(option: OptionOfGame) {
    const textsOfOption = game.texts[language].options[option.id];
    return (
      <GroupOfChoices
        key={option.id}
        label={textsOfOption.label}
        choices={choicesOfOption(textsOfOption)}
        indexOfChoice={option.values.indexOf(values[option.id])}
        onChoose={(index) => chooseOption(game.id, option.id, option.values[index])}
      />
    );
  }

  return (
    <Card title={TEXTS_OF_TABLE[language].labelOfOptions}>
      {optionsThatMatter(game.options, values).map(groupOfOption)}
    </Card>
  );
}
