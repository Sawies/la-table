import { ChipsOfChoices } from '@/00_shared/05_components/ChipsOfChoices.tsx';
import './GroupOfChoices.css';

interface ChoiceOfGroup {
  label: string;
  emoji?: string;
}

interface PropertiesOfGroupOfChoices {
  label: string;
  choices: ChoiceOfGroup[];
  indexOfChoice: number;
  onChoose: (indexOfChoice: number) => void;
}

export function GroupOfChoices({ label, choices, indexOfChoice, onChoose }: PropertiesOfGroupOfChoices) {
  return (
    <section className="group-of-choices">
      <h3 className="group-of-choices__label">{label}</h3>
      <ChipsOfChoices label={label} choices={choices} indexOfChoice={indexOfChoice} onChoose={onChoose} />
    </section>
  );
}
