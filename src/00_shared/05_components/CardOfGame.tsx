import type { ReactNode } from 'react';
import { Badge } from '@/00_shared/05_components/Badge.tsx';
import './CardOfGame.css';

interface PropertiesOfFaceOfCard {
  emoji: string;
  mark: ReactNode;
  name: string;
  description: string;
}

interface PropertiesOfCardOfGame {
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

function FaceOfCard({ emoji, mark, name, description }: PropertiesOfFaceOfCard) {
  return (
    <>
      <span className="card-of-game__head">
        <span className="card-of-game__emoji" aria-hidden="true">
          {emoji}
        </span>
        <span className="card-of-game__name">{name}</span>
      </span>
      <span className="card-of-game__description">{description}</span>
      {mark === null ? null : <span className="card-of-game__mark">{mark}</span>}
    </>
  );
}

export function CardOfGame({ emoji, name, badge, description, isChosen, onChoose }: PropertiesOfCardOfGame) {
  const mark = badge === undefined ? null : <Badge label={badge} />;

  return (
    <button
      type="button"
      aria-pressed={isChosen}
      className={'card-of-game' + (isChosen ? ' card-of-game--chosen glow-of-choice' : '')}
      onClick={onChoose}>
      <FaceOfCard emoji={emoji} mark={mark} name={name} description={description} />
    </button>
  );
}

export function CardOfLink({ emoji, name, description, address }: PropertiesOfCardOfLink) {
  const mark = (
    <span aria-hidden="true">
      <Badge label="↗" />
    </span>
  );

  return (
    <a className="card-of-game" href={address} target="_blank" rel="noopener noreferrer">
      <FaceOfCard emoji={emoji} mark={mark} name={name} description={description} />
    </a>
  );
}
