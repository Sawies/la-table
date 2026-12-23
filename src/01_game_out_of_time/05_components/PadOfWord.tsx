import './PadOfWord.css';

interface PropertiesOfPadOfWord {
  label: string;
  word: string;
}

export function PadOfWord({ label, word }: PropertiesOfPadOfWord) {
  return (
    <section className="pad-of-word">
      <p className="pad-of-word__label">{label}</p>
      <p className="pad-of-word__word">{word}</p>
    </section>
  );
}
