export interface TextsOfOption {
  label: string;
  values: string[];
}

export interface TextsOfGame {
  name: string;
  description: string;
  rules: string[];
  options: Record<string, TextsOfOption>;
}
