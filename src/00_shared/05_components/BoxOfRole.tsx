import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import './BoxOfRole.css';

interface PropertiesOfBoxOfRole {
  card: RoleCard;
  lineOfTheme: string | null;
  labelBeforeRole: string;
}

export function BoxOfRole({ card, lineOfTheme, labelBeforeRole }: PropertiesOfBoxOfRole) {
  return (
    <div className="box-of-role">
      {lineOfTheme === null ? null : <p className="box-of-role__theme">{lineOfTheme}</p>}
      <p className="box-of-role__before">{labelBeforeRole}</p>
      <p className="box-of-role__role">{card.role}</p>
      <p className="box-of-role__sentence">{card.sentence}</p>
      {card.secretWord === null ? null : <p className="box-of-role__word">{card.secretWord}</p>}
    </div>
  );
}
