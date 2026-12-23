import './PaletteOfColors.css';

interface PropertiesOfPaletteOfColors {
  colors: string[];
  colorChosen: string;
  label: string;
  onChoose: (color: string) => void;
}

export function PaletteOfColors({ colors, colorChosen, label, onChoose }: PropertiesOfPaletteOfColors) {
  return (
    <div className="palette-of-colors" role="radiogroup" aria-label={label}>
      {colors.map((color, index) => (
        <button
          key={color}
          type="button"
          role="radio"
          aria-label={label + ' ' + (index + 1)}
          aria-checked={color === colorChosen}
          className={color === colorChosen ? 'palette-of-colors__color is-chosen' : 'palette-of-colors__color'}
          onClick={() => onChoose(color)}>
          <span className="palette-of-colors__ink" style={{ background: color }} />
        </button>
      ))}
    </div>
  );
}
