import { WordInBig } from '@/00_shared/05_components/WordInBig.tsx';
import './PadOfWord.css';

interface PropertiesOfPadOfWord {
  label: string;
  word: string;
}

export function PadOfWord({ label, word }: PropertiesOfPadOfWord) {
  return (
    <section className="pad-of-word">
      <p className="pad-of-word__label">{label}</p>
      <WordInBig word={word} />
    </section>
  );
}
