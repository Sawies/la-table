import { Badge } from '@/00_shared/05_components/Badge.tsx';
import './CardOfGame.css';

interface PropertiesOfCardOfGame {
  emoji: string;
  name: string;
  badge?: string;
  description: string;
  isChosen: boolean;
  onChoose: () => void;
}

export function CardOfGame({ emoji, name, badge, description, isChosen, onChoose }: PropertiesOfCardOfGame) {
  return (
    <button
      type="button"
      aria-pressed={isChosen}
      className={'card-of-game' + (isChosen ? ' card-of-game--chosen glow-of-choice' : '')}
      onClick={onChoose}>
      <span className="card-of-game__emoji" aria-hidden="true">
        {emoji}
      </span>
      <span className="card-of-game__texts">
        <span className="card-of-game__name">
          {name}
          {badge === undefined ? null : <Badge label={badge} />}
        </span>
        <span className="card-of-game__description">{description}</span>
      </span>
    </button>
  );
}
