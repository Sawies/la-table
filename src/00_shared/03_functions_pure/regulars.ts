function isNameIn(names: string[], name: string): boolean {
  const nameSought = name.trim().toLowerCase();
  for (const candidate of names) {
    if (candidate.trim().toLowerCase() === nameSought) return true;
  }
  return false;
}

export function regularsWithPlayers(regulars: string[], namesOfPlayers: string[]): string[] {
  const names = [...regulars];
  for (const name of namesOfPlayers) {
    const trimmedName = name.trim();
    if (trimmedName !== '' && !isNameIn(names, trimmedName)) names.push(trimmedName);
  }
  return names.sort((first, second) => first.localeCompare(second));
}

export function regularsAway(regulars: string[], namesOfPlayers: string[]): string[] {
  const names: string[] = [];
  for (const name of regulars) {
    if (!isNameIn(namesOfPlayers, name)) names.push(name);
  }
  return names;
}

export function namesWithRegular(namesOfPlayers: string[], name: string): string[] {
  const positionOfFreeSeat = namesOfPlayers.findIndex((nameOfPlayer) => nameOfPlayer.trim() === '');
  if (positionOfFreeSeat === -1) return [...namesOfPlayers, name];
  return namesOfPlayers.with(positionOfFreeSeat, name);
}
