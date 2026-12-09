export function pickOne<Item>(items: Item[], random: () => number): Item {
  const position = Math.floor(random() * items.length);
  return items[position];
}
