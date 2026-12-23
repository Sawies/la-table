import type { SlotOfName } from '@/01_game_flags/01_types/stateOfFlags.ts';
import './SlotsOfName.css';

interface PropertiesOfSlotsOfName {
  words: SlotOfName[][];
  label: string;
}

const LETTER = /\p{L}/u;

function classOfSlot(slot: SlotOfName): string {
  if (slot.isHidden) return 'slots-of-name__slot slots-of-name__slot--hidden';
  if (!LETTER.test(slot.character)) return 'slots-of-name__slot slots-of-name__slot--sign';
  return 'slots-of-name__slot';
}

export function SlotsOfName({ words, label }: PropertiesOfSlotsOfName) {
  return (
    <div className="slots-of-name" role="group" aria-label={label}>
      {words.map((word, indexOfWord) => (
        <p key={indexOfWord} className="slots-of-name__word">
          {word.map((slot, position) => (
            <span key={position} className={classOfSlot(slot)}>
              {slot.isHidden ? '' : slot.character}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
