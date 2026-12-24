import type { PointsOfCard } from '@/00_shared/01_types/textsOfGame.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { ListOfScores } from '@/00_shared/05_components/ListOfScores.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfPoints {
  pointsOfCards: PointsOfCard[];
}

function rowsOfCards(pointsOfCards: PointsOfCard[]) {
  const rows = [];
  for (const { card, points } of pointsOfCards) {
    rows.push({ name: card, detail: points, isHighlighted: false });
  }
  return rows;
}

export function CardOfPoints({ pointsOfCards }: PropertiesOfCardOfPoints) {
  const language = useStoreOfTable((store) => store.language);

  return (
    <Card title={TEXTS_OF_TABLE[language].labelOfPointsOfCards}>
      <ListOfScores rows={rowsOfCards(pointsOfCards)} />
    </Card>
  );
}
