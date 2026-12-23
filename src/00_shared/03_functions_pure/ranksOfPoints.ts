export function indexesByRank(points: number[]): number[] {
  const indexes: number[] = [];
  for (let index = 0; index < points.length; index += 1) {
    indexes.push(index);
  }
  return indexes.sort((first, second) => points[second] - points[first]);
}

export function indexesOfBestPoints(points: number[]): number[] {
  const indexes: number[] = [];
  const bestPoints = Math.max(...points);
  for (let index = 0; index < points.length; index += 1) {
    if (points[index] === bestPoints) indexes.push(index);
  }
  return indexes;
}
