export function shuffle<Item>(items: Item[], random: () => number): Item[] {
  const shuffledItems = [...items];
  for (let position = shuffledItems.length - 1; position > 0; position -= 1) {
    const otherPosition = Math.floor(random() * (position + 1));
    const item = shuffledItems[position];
    shuffledItems[position] = shuffledItems[otherPosition];
    shuffledItems[otherPosition] = item;
  }
  return shuffledItems;
}
