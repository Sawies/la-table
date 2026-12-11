import './ListOfScores.css';

interface RowOfScores {
  name: string;
  detail: string;
  isHighlighted: boolean;
}

interface PropertiesOfListOfScores {
  rows: RowOfScores[];
}

function classOfRow(row: RowOfScores): string {
  if (row.isHighlighted) return 'list-of-scores__row list-of-scores__row--highlighted';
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
