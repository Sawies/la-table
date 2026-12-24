import { Badge } from '@/00_shared/05_components/Badge.tsx';
import './CardOfBonus.css';

interface PropertiesOfCardOfBonus {
  emoji: string;
  name: string;
  badge?: string;
  description: string;
  isChosen: boolean;
  onChoose: () => void;
}

interface PropertiesOfCardOfLink {
  emoji: string;
  name: string;
  description: string;
  address: string;
}

interface PropertiesOfTextsOfCard {
  emoji: string;
  name: string;
  badge?: string;
  description: string;
}

function TextsOfCard({ emoji, name, badge, description }: PropertiesOfTextsOfCard) {
  return (
    <>
      <span className="card-of-bonus__emoji" aria-hidden="true">
        {emoji}
      </span>
      <span className="card-of-bonus__name">
        {name}
        {badge === undefined ? null : <Badge label={badge} />}
      </span>
      <span className="card-of-bonus__description">{description}</span>
    </>
  );
}

export function CardOfBonus({ emoji, name, badge, description, isChosen, onChoose }: PropertiesOfCardOfBonus) {
  return (
    <button
      type="button"
      aria-pressed={isChosen}
      className={'card-of-bonus' + (isChosen ? ' card-of-bonus--chosen glow-of-choice' : '')}
      onClick={onChoose}>
      <TextsOfCard emoji={emoji} name={name} badge={badge} description={description} />
    </button>
  );
}

export function CardOfLink({ emoji, name, description, address }: PropertiesOfCardOfLink) {
  return (
    <a className="card-of-bonus" href={address} target="_blank" rel="noopener noreferrer">
      <TextsOfCard emoji={emoji} name={name + ' ↗'} description={description} />
    </a>
  );
}
