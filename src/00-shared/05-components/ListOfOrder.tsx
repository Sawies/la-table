import './ListOfOrder.css';

interface PropertiesOfListOfOrder {
  namesOfPlayers: string[];
}

export function ListOfOrder({ namesOfPlayers }: PropertiesOfListOfOrder) {
  return (
    <ol className="list-of-order">
      {namesOfPlayers.map((name, position) => (
        <li key={position}>{name}</li>
      ))}
    </ol>
  );
}
