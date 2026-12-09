import './ChoiceField.css';

interface PropertiesOfChoiceField {
  choices: string[];
  indexOfChoice: number;
  onChoose: (indexOfChoice: number) => void;
}

export function ChoiceField({ choices, indexOfChoice, onChoose }: PropertiesOfChoiceField) {
  return (
    <select className="choice-field" value={indexOfChoice} onChange={(event) => onChoose(Number(event.target.value))}>
      {choices.map((choice, index) => (
        <option key={choice} value={index}>
          {choice}
        </option>
      ))}
    </select>
  );
}
