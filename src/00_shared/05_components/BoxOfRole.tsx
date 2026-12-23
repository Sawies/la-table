import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import './BoxOfRole.css';

interface PropertiesOfBoxOfRole {
  card: RoleCard;
  lineOfTheme: string | null;
  labelOfRole: string;
  labelOfWord: string;
  labelOfNoWord: string;
  labelOfMission: string;
}

export function BoxOfRole({
  card,
  lineOfTheme,
  labelOfRole,
  labelOfWord,
  labelOfNoWord,
  labelOfMission,
}: PropertiesOfBoxOfRole) {
  const classOfWord = 'box-of-role__word' + (card.secretWord === null ? ' box-of-role__word--missing' : '');

  return (
    <div className="box-of-role">
      <section>
        <p className="box-of-role__label">{labelOfRole}</p>
        <p className="box-of-role__role">{card.role}</p>
      </section>
      <section className={classOfWord}>
        <p className="box-of-role__label">{labelOfWord}</p>
        <p className="box-of-role__name-of-word">{card.secretWord ?? labelOfNoWord}</p>
        {lineOfTheme === null ? null : <p className="box-of-role__theme">{lineOfTheme}</p>}
      </section>
      <section>
        <p className="box-of-role__label">{labelOfMission}</p>
        <p className="box-of-role__mission">{card.mission}</p>
      </section>
    </div>
  );
}
