import './TabsOfChoices.css';

interface PropertiesOfTabsOfChoices {
  label: string;
  choices: string[];
  indexOfChoice: number;
  onChoose: (indexOfChoice: number) => void;
}

export function TabsOfChoices({ label, choices, indexOfChoice, onChoose }: PropertiesOfTabsOfChoices) {
  const widthOfChoice = 'calc((100% - 8px) / ' + choices.length + ')';
  const shiftOfIndicator = 'translateX(' + indexOfChoice * 100 + '%)';

  return (
    <div className="tabs-of-choices" role="radiogroup" aria-label={label}>
      <div className="tabs-of-choices__indicator" style={{ width: widthOfChoice, transform: shiftOfIndicator }} />
      {choices.map((choice, index) => (
        <button
          key={choice}
          type="button"
          role="radio"
          aria-checked={index === indexOfChoice}
          className={'tabs-of-choices__choice' + (index === indexOfChoice ? ' is-chosen' : '')}
          onClick={() => onChoose(index)}>
          {choice}
        </button>
      ))}
    </div>
  );
}
