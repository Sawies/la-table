import type { EndingOfGame } from '@/00_shared/01_types/textsOfGame.ts';
import './ListOfEndings.css';

interface PropertiesOfListOfEndings {
  endings: EndingOfGame[];
}

export function ListOfEndings({ endings }: PropertiesOfListOfEndings) {
  return (
    <ul className="list-of-endings">
      {endings.map(({ when, result }) => (
        <li key={when}>
          <p>{when}</p>
          <p className="list-of-endings__result">{result}</p>
        </li>
      ))}
    </ul>
  );
}
