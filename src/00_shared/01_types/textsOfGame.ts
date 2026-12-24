export interface TextsOfOption {
  label: string;
  values: string[];
}

export interface TextsOfRole {
  name: string;
  knows: string;
  goal: string;
}

export interface StepOfGame {
  title: string;
  text: string;
  example?: string;
}

export interface EndingOfGame {
  when: string;
  result: string;
}

export interface PointsOfCard {
  card: string;
  points: string;
}

export interface TextsOfGame {
  name: string;
  description: string;
  goal: string;
  steps: Record<string, StepOfGame>;
  endings: EndingOfGame[];
  pointsOfCards?: PointsOfCard[];
  options: Record<string, TextsOfOption>;
}

export interface TextsOfGameOfRoles extends TextsOfGame {
  roles: Record<string, TextsOfRole>;
}
