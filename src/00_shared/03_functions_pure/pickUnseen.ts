export interface PicksUnseen<Item> {
  picks: Item[];
  namesSeen: string[];
}

function namesOfItems<Item>(items: Item[], nameOf: (item: Item) => string): string[] {
  const names: string[] = [];
  for (const item of items) {
    names.push(nameOf(item));
  }
  return names;
}

function itemsNotSeen<Item>(items: Item[], nameOf: (item: Item) => string, namesSeen: string[]): Item[] {
  const unseen: Item[] = [];
  for (const item of items) {
    if (!namesSeen.includes(nameOf(item))) unseen.push(item);
  }
  return unseen;
}

export function pickUnseen<Item>(
  items: Item[],
  nameOf: (item: Item) => string,
  namesSeen: string[],
  count: number,
  random: () => number
): PicksUnseen<Item> {
  const picks: Item[] = [];
  let names = namesSeen;
  while (picks.length < count) {
    const candidates = itemsNotSeen(items, nameOf, names);
    if (candidates.length === 0) {
      const namesOfPicks = namesOfItems(picks, nameOf);
      if (names.length === namesOfPicks.length) break;
      names = namesOfPicks;
      continue;
    }
    const pick = candidates[Math.floor(random() * candidates.length)];
    picks.push(pick);
    names = [...names, nameOf(pick)];
  }
  return { picks, namesSeen: names };
}
