import { Card } from '@/00_shared/05_components/Card.tsx';
import './CardOfText.css';

interface PropertiesOfCardOfText {
  title: string;
  text: string;
}

export function CardOfText({ title, text }: PropertiesOfCardOfText) {
  return (
    <Card title={title}>
      {text.split('\n').map((line) => (
        <p key={line} className="card-of-text__text">
          {line}
        </p>
      ))}
    </Card>
  );
}
