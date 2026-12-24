function positionOfName(names: string[], name: string): number {
  const nameSought = name.trim().toLowerCase();
  return names.findIndex((candidate) => candidate.trim().toLowerCase() === nameSought);
}

export function regularsWithPlayers(regulars: string[], namesOfPlayers: string[]): string[] {
  const names = [...regulars];
  for (const name of namesOfPlayers) {
    const trimmedName = name.trim();
    if (trimmedName !== '' && positionOfName(names, trimmedName) === -1) names.push(trimmedName);
  }
  return names.sort((first, second) => first.localeCompare(second));
}

export function regularsAway(regulars: string[], namesOfPlayers: string[]): string[] {
  const names: string[] = [];
  for (const name of regulars) {
    if (positionOfName(namesOfPlayers, name) === -1) names.push(name);
  }
  return names;
}

export function namesWithRegular(namesOfPlayers: string[], name: string): string[] {
  const positionOfFreeSeat = positionOfName(namesOfPlayers, '');
  if (positionOfFreeSeat === -1) return [...namesOfPlayers, name];
  return namesOfPlayers.with(positionOfFreeSeat, name);
}

export function namesWithFreeSeat(namesOfPlayers: string[], position: number, minimumOfSeats: number): string[] {
  if (namesOfPlayers.length > minimumOfSeats) return namesOfPlayers.toSpliced(position, 1);
  return namesOfPlayers.with(position, '');
}

export function namesWithSeatsUpTo(namesOfPlayers: string[], countOfSeats: number): string[] {
  const names = [...namesOfPlayers];
  while (names.length < countOfSeats) {
    names.push('');
  }
  return names;
}
