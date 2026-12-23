import './CardOfBonus.css';

interface PropertiesOfCardOfBonus {
  emoji: string;
  name: string;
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

function TextsOfCard({ emoji, name, description }: { emoji: string; name: string; description: string }) {
  return (
    <>
      <span className="card-of-bonus__emoji" aria-hidden="true">
        {emoji}
      </span>
      <span className="card-of-bonus__name">{name}</span>
      <span className="card-of-bonus__description">{description}</span>
    </>
  );
}

export function CardOfBonus({ emoji, name, description, isChosen, onChoose }: PropertiesOfCardOfBonus) {
  return (
    <button
      type="button"
      aria-pressed={isChosen}
      className={'card-of-bonus' + (isChosen ? ' card-of-bonus--chosen pinned-glow' : '')}
      onClick={onChoose}>
      <TextsOfCard emoji={emoji} name={name} description={description} />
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
