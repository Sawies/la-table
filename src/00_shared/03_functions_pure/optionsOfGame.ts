import type { OptionOfGame, ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { TextsOfOption } from '@/00_shared/01_types/textsOfGame.ts';

export function valuesOfOptionsCompleted(
  definitions: OptionOfGame[],
  saved: ValuesOfOptions | undefined
): ValuesOfOptions {
  const values: ValuesOfOptions = {};
  for (const definition of definitions) {
    const savedValue = saved?.[definition.id];
    const isAllowed = savedValue !== undefined && definition.values.includes(savedValue);
    values[definition.id] = isAllowed ? savedValue : definition.defaultValue;
  }
  return values;
}

export function labelsOfOptionsChosen(
  definitions: OptionOfGame[],
  texts: Record<string, TextsOfOption>,
  values: ValuesOfOptions
): Record<string, string> {
  const labels: Record<string, string> = {};
  for (const definition of definitions) {
    const indexOfValue = definition.values.indexOf(values[definition.id]);
    labels[definition.id] = texts[definition.id].values[indexOfValue];
  }
  return labels;
}

export function optionsThatMatter(definitions: OptionOfGame[], values: ValuesOfOptions): OptionOfGame[] {
  const options: OptionOfGame[] = [];
  for (const definition of definitions) {
    const { onlyWhen } = definition;
    if (onlyWhen === undefined || values[onlyWhen.id] === onlyWhen.value) options.push(definition);
  }
  return options;
}
