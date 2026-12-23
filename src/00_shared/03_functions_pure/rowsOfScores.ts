import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { indexesByRank, indexesOfBestPoints } from '@/00_shared/03_functions_pure/ranksOfPoints.ts';

interface RowOfScores {
  name: string;
  detail: string;
  isHighlighted: boolean;
}

export function rowsOfScores(names: string[], points: number[], labelOfPoints: string): RowOfScores[] {
  const best = indexesOfBestPoints(points);
  const rows: RowOfScores[] = [];
  for (const index of indexesByRank(points)) {
    rows.push({
      name: names[index],
      detail: fillTemplate(labelOfPoints, { count: points[index] }),
      isHighlighted: best.includes(index),
    });
  }
  return rows;
}
