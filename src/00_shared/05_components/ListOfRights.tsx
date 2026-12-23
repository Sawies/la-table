import { Icon } from '@/00_shared/05_components/Icon.tsx';
import pictureOfCheck from '@/00_shared/05_components/assets/icons/check.svg';
import pictureOfClose from '@/00_shared/05_components/assets/icons/close.svg';
import './ListOfRights.css';

type LookOfRights = 'allowed' | 'forbidden';

const PICTURES_OF_RIGHTS: Record<LookOfRights, string> = { allowed: pictureOfCheck, forbidden: pictureOfClose };

interface PropertiesOfListOfRights {
  title: string;
  lines: string[];
  look: LookOfRights;
}

export function ListOfRights({ title, lines, look }: PropertiesOfListOfRights) {
  return (
    <section className={'list-of-rights list-of-rights--' + look}>
      <h3 className="list-of-rights__title">{title}</h3>
      <ul className="list-of-rights__lines">
        {lines.map((line) => (
          <li key={line} className="list-of-rights__line">
            <span className="list-of-rights__picture">
              <Icon picture={PICTURES_OF_RIGHTS[look]} />
            </span>
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}
