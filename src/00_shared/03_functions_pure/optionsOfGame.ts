import type { OptionOfGame, ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';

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
