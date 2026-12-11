import './ListNumbered.css';

interface PropertiesOfListNumbered {
  lines: string[];
}

export function ListNumbered({ lines }: PropertiesOfListNumbered) {
  return (
    <ol className="list-numbered">
      {lines.map((line, position) => (
        <li key={position}>{line}</li>
      ))}
    </ol>
  );
}
