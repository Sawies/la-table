import type { SlotOfName } from '@/01_game_flags/01_types/stateOfFlags.ts';
import './SlotsOfName.css';

interface PropertiesOfSlotsOfName {
  slots: SlotOfName[];
  label: string;
}

function classOfSlot(slot: SlotOfName): string {
  if (slot.character === ' ') return 'slots-of-name__slot slots-of-name__slot--space';
  if (slot.isHidden) return 'slots-of-name__slot slots-of-name__slot--hidden';
  return 'slots-of-name__slot';
}

export function SlotsOfName({ slots, label }: PropertiesOfSlotsOfName) {
  return (
    <p className="slots-of-name" aria-label={label}>
      {slots.map((slot, position) => (
        <span key={position} className={classOfSlot(slot)}>
          {slot.isHidden ? '' : slot.character}
        </span>
      ))}
    </p>
  );
}
