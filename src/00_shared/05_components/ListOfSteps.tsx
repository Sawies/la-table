import type { StepOfGame } from '@/00_shared/01_types/textsOfGame.ts';
import './ListOfSteps.css';

interface PropertiesOfListOfSteps {
  steps: StepOfGame[];
  labelOfExample: string;
}

export function ListOfSteps({ steps, labelOfExample }: PropertiesOfListOfSteps) {
  return (
    <ol className="list-of-steps">
      {steps.map(({ title, text, example }) => (
        <li key={title} className="list-of-steps__step">
          <p className="list-of-steps__title">{title}</p>
          <p>{text}</p>
          {example === undefined ? null : (
            <div className="list-of-steps__example">
              <p className="list-of-steps__label">{labelOfExample}</p>
              <p>{example}</p>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
