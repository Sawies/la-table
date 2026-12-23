import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import { WordInBig } from '@/00_shared/05_components/WordInBig.tsx';
import './BoxOfRole.css';

interface PropertiesOfBoxOfRole {
  card: RoleCard;
  lineOfTheme: string | null;
  labelOfRole: string;
  labelOfWord: string;
  labelOfNoWord: string;
}

export function BoxOfRole({ card, lineOfTheme, labelOfRole, labelOfWord, labelOfNoWord }: PropertiesOfBoxOfRole) {
  return (
    <div className="box-of-role">
      <section>
        <p className="box-of-role__label">{labelOfRole}</p>
        <p className="box-of-role__role">{card.role}</p>
      </section>
      <section className="box-of-role__word">
        <p className="box-of-role__label">{labelOfWord}</p>
        {card.secretWord === null ? (
          <p className="box-of-role__no-word">{labelOfNoWord}</p>
        ) : (
          <WordInBig word={card.secretWord} />
        )}
        {lineOfTheme === null ? null : <p className="box-of-role__theme">{lineOfTheme}</p>}
      </section>
    </div>
  );
}
