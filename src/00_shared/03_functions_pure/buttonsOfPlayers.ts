export interface ButtonOfPlayer {
  name: string;
  isHighlighted: boolean;
}

export function buttonsOfPlayers(players: number[], names: string[], playersChosen: number[]): ButtonOfPlayer[] {
  const buttons: ButtonOfPlayer[] = [];
  for (const indexOfPlayer of players) {
    buttons.push({ name: names[indexOfPlayer], isHighlighted: playersChosen.includes(indexOfPlayer) });
  }
  return buttons;
}

export function namesJoined(players: number[], names: string[]): string {
  const namesOfPlayers: string[] = [];
  for (const indexOfPlayer of players) {
    namesOfPlayers.push(names[indexOfPlayer]);
  }
  return namesOfPlayers.join(', ');
}
