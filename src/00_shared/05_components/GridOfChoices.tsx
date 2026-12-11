import './GridOfChoices.css';

interface ChoiceOfGrid {
  emoji: string;
  label: string;
}

interface PropertiesOfGridOfChoices {
  label: string;
  choices: ChoiceOfGrid[];
  indexOfChoice: number;
  onChoose: (indexOfChoice: number) => void;
}

export function GridOfChoices({ label, choices, indexOfChoice, onChoose }: PropertiesOfGridOfChoices) {
  return (
    <div className="grid-of-choices" role="radiogroup" aria-label={label}>
      {choices.map((choice, index) => (
        <button
          key={choice.label}
          type="button"
          role="radio"
          aria-checked={index === indexOfChoice}
          className={'grid-of-choices__choice' + (index === indexOfChoice ? ' is-chosen pinned-glow' : '')}
          onClick={() => onChoose(index)}>
          <span className="grid-of-choices__emoji" aria-hidden="true">
            {choice.emoji}
          </span>
          <span className="grid-of-choices__label">{choice.label}</span>
        </button>
      ))}
    </div>
  );
}
