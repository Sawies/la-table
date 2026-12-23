export interface OptionOfGame {
  id: string;
  values: number[];
  defaultValue: number;
  onlyWhen?: { id: string; value: number };
}

export type ValuesOfOptions = Record<string, number>;
