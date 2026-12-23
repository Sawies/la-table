import type { CSSProperties } from 'react';
import { countOfLettersOfLongestPart } from '@/00_shared/03_functions_pure/countOfLettersOfLongestPart.ts';
import './WordInBig.css';

interface PropertiesOfWordInBig {
  word: string;
}

export function WordInBig({ word }: PropertiesOfWordInBig) {
  const style = { '--count-of-letters': Math.max(1, countOfLettersOfLongestPart(word)) } as CSSProperties;

  return (
    <div className="word-in-big" style={style}>
      <p className="word-in-big__word">{word}</p>
    </div>
  );
}
