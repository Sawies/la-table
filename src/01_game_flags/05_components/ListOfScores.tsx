import './ListOfScores.css';

interface RowOfScores {
  name: string;
  detail: string;
  isCurrent: boolean;
  isOut: boolean;
}

interface PropertiesOfListOfScores {
  rows: RowOfScores[];
}

function classOfRow(row: RowOfScores): string {
  if (row.isOut) return 'list-of-scores__row list-of-scores__row--out';
  if (row.isCurrent) return 'list-of-scores__row list-of-scores__row--current';
  return 'list-of-scores__row';
}

export function ListOfScores({ rows }: PropertiesOfListOfScores) {
  return (
    <ul className="list-of-scores">
      {rows.map((row, position) => (
        <li key={position} className={classOfRow(row)}>
          <span className="list-of-scores__name">{row.name}</span>
          <span className="list-of-scores__detail">{row.detail}</span>
        </li>
      ))}
    </ul>
  );
}
