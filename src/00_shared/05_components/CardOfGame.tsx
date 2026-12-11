import './CardOfGame.css';

interface PropertiesOfCardOfGame {
  emoji: string;
  name: string;
  description: string;
  isChosen: boolean;
  onChoose: () => void;
}

export function CardOfGame({ emoji, name, description, isChosen, onChoose }: PropertiesOfCardOfGame) {
  return (
    <button
      type="button"
      aria-pressed={isChosen}
      className={'card-of-game' + (isChosen ? ' card-of-game--chosen pinned-glow' : '')}
      onClick={onChoose}>
      <span className="card-of-game__emoji" aria-hidden="true">
        {emoji}
      </span>
      <span className="card-of-game__texts">
        <span className="card-of-game__name">{name}</span>
        <span className="card-of-game__description">{description}</span>
      </span>
    </button>
  );
}
