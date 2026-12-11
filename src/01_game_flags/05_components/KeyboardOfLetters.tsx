import './KeyboardOfLetters.css';

export type StateOfKey = 'free' | 'right' | 'wrong';

interface KeyOfKeyboard {
  letter: string;
  state: StateOfKey;
}

interface PropertiesOfKeyboardOfLetters {
  keys: KeyOfKeyboard[];
  isDisabled: boolean;
  onPress: (letter: string) => void;
}

export function KeyboardOfLetters({ keys, isDisabled, onPress }: PropertiesOfKeyboardOfLetters) {
  return (
    <div className="keyboard-of-letters">
      {keys.map((key) => (
        <button
          key={key.letter}
          type="button"
          disabled={isDisabled || key.state !== 'free'}
          className={'keyboard-of-letters__key keyboard-of-letters__key--' + key.state}
          onClick={() => onPress(key.letter)}>
          {key.letter}
        </button>
      ))}
    </div>
  );
}
