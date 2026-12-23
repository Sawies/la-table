import './ListOfRoles.css';

interface RowOfRole {
  name: string;
  count: string;
  knows: string;
  goal: string;
}

interface PropertiesOfListOfRoles {
  rows: RowOfRole[];
}

export function ListOfRoles({ rows }: PropertiesOfListOfRoles) {
  return (
    <ul className="list-of-roles">
      {rows.map((row) => (
        <li key={row.name} className="list-of-roles__role">
          <p className="list-of-roles__headline">
            <span className="list-of-roles__name">{row.name}</span>
            <span className="list-of-roles__count">{row.count}</span>
          </p>
          <p>{row.knows}</p>
          <p>{row.goal}</p>
        </li>
      ))}
    </ul>
  );
}
