import type { RoleCard } from '@/00-shared/01-types/roleCard.ts';
import './BoxOfRole.css';

interface PropertiesOfBoxOfRole {
  card: RoleCard;
}

export function BoxOfRole({ card }: PropertiesOfBoxOfRole) {
  return (
    <div className="box-of-role">
      {card.theme === null ? null : <p className="box-of-role__theme">Thème : {card.theme}</p>}
      <p>
        Tu es <strong className="box-of-role__role">{card.role}</strong>
      </p>
      <p className="box-of-role__sentence">{card.sentence}</p>
      {card.secretWord === null ? null : <p className="box-of-role__word">{card.secretWord}</p>}
    </div>
  );
}
