import type { OptionOfGame, ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { TextsOfOption } from '@/00_shared/01_types/textsOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';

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

export function valuesThatFit(values: number[], maximum: number): number[] {
  const valuesFitting: number[] = [];
  for (const value of values) {
    if (value !== COUNT_AT_RANDOM && value <= maximum) valuesFitting.push(value);
  }
  if (values.includes(COUNT_AT_RANDOM) && valuesFitting.length > 1) valuesFitting.push(COUNT_AT_RANDOM);
  return valuesFitting;
}

export function valueThatFits(values: number[], value: number, maximum: number): number {
  const valuesFitting = valuesThatFit(values, maximum);
  if (valuesFitting.includes(value)) return value;
  return Math.max(...valuesFitting);
}

export function optionsThatFit(
  definitions: OptionOfGame[],
  values: ValuesOfOptions,
  maximums: ValuesOfOptions
): ValuesOfOptions {
  const valuesFitting = { ...values };
  for (const { id, values: allowed } of definitions) {
    if (id in maximums) valuesFitting[id] = valueThatFits(allowed, values[id], maximums[id]);
  }
  return valuesFitting;
}
