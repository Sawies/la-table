import './ChipsOfChoices.css';

interface ChoiceOfChips {
  label: string;
  emoji?: string;
}

interface PropertiesOfChipsOfChoices {
  label: string;
  choices: ChoiceOfChips[];
  indexOfChoice: number;
  onChoose: (indexOfChoice: number) => void;
}

export function ChipsOfChoices({ label, choices, indexOfChoice, onChoose }: PropertiesOfChipsOfChoices) {
  return (
    <div className="chips-of-choices" role="radiogroup" aria-label={label}>
      {choices.map((choice, index) => (
        <button
          key={choice.label}
          type="button"
          role="radio"
          aria-checked={index === indexOfChoice}
          className={index === indexOfChoice ? 'chips-of-choices__chip is-chosen' : 'chips-of-choices__chip'}
          onClick={() => onChoose(index)}>
          {choice.emoji === undefined ? null : <span aria-hidden="true">{choice.emoji}</span>}
          {choice.label}
        </button>
      ))}
    </div>
  );
}
