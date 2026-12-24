import type { Game } from '@/00_shared/01_types/game.ts';
import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import type { TextsOfOption } from '@/00_shared/01_types/textsOfGame.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import {
  optionsThatFit,
  optionsThatMatter,
  valuesOfOptionsCompleted,
  valuesThatFit,
} from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { GroupOfChoices } from '@/00_shared/05_components/GroupOfChoices.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfOptions {
  game: Game;
  countOfPlayers: number;
}

function choicesOfValues(option: OptionOfGame, textsOfOption: TextsOfOption, values: number[]) {
  const choices = [];
  for (const value of values) {
    choices.push({ label: textsOfOption.values[option.values.indexOf(value)] });
  }
  return choices;
}

export function CardOfOptions({ game, countOfPlayers }: PropertiesOfCardOfOptions) {
  const language = useStoreOfTable((store) => store.language);
  const optionsOfGames = useStoreOfTable((store) => store.optionsOfGames);
  const chooseOption = useStoreOfTable((store) => store.chooseOption);
  if (game.options.length === 0) return null;
  const values = valuesOfOptionsCompleted(game.options, optionsOfGames[game.id]);
  const maximums = game.kind === 'roles' ? (game.maximumsOfOptions?.(countOfPlayers, values) ?? {}) : {};
  const valuesFitting = optionsThatFit(game.options, values, maximums);

  function groupOfOption(option: OptionOfGame) {
    const textsOfOption = game.texts[language].options[option.id];
    const valuesShown = option.id in maximums ? valuesThatFit(option.values, maximums[option.id]) : option.values;
    if (valuesShown.length < 2) return null;
    return (
      <GroupOfChoices
        key={option.id}
        label={textsOfOption.label}
        choices={choicesOfValues(option, textsOfOption, valuesShown)}
        indexOfChoice={valuesShown.indexOf(valuesFitting[option.id])}
        onChoose={(index) => chooseOption(game.id, option.id, valuesShown[index])}
      />
    );
  }

  return (
    <Card title={TEXTS_OF_TABLE[language].labelOfOptions}>
      {optionsThatMatter(game.options, values).map(groupOfOption)}
    </Card>
  );
}
