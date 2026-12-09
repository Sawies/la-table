export function nameOfPlayerByDefault(position: number): string {
  return 'Joueur ' + (position + 1);
}

export function namesOfPlayersByDefault(countOfPlayers: number): string[] {
  const names: string[] = [];
  for (let position = 0; position < countOfPlayers; position += 1) {
    names.push(nameOfPlayerByDefault(position));
  }
  return names;
}

export function namesOfPlayersFilledIn(names: string[]): string[] {
  const filledNames: string[] = [];
  for (const [position, name] of names.entries()) {
    const trimmedName = name.trim();
    filledNames.push(trimmedName === '' ? nameOfPlayerByDefault(position) : trimmedName);
  }
  return filledNames;
}
