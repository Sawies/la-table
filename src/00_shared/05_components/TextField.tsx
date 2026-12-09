import './TextField.css';

interface PropertiesOfTextField {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}

export function TextField({ value, placeholder, onChange }: PropertiesOfTextField) {
  return (
    <input
      className="text-field"
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
