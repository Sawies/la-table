import { Button } from '@/00_shared/05_components/Button.tsx';
import './ToolsOfDrawing.css';

interface PropertiesOfToolsOfDrawing {
  color: string;
  labelOfColor: string;
  labelToUndo: string;
  labelToErase: string;
  isDisabled: boolean;
  onUndo: () => void;
  onErase: () => void;
}

export function ToolsOfDrawing({
  color,
  labelOfColor,
  labelToUndo,
  labelToErase,
  isDisabled,
  onUndo,
  onErase,
}: PropertiesOfToolsOfDrawing) {
  return (
    <div className="tools-of-drawing">
      <span className="tools-of-drawing__color" style={{ background: color }} role="img" aria-label={labelOfColor} />
      <Button label={labelToUndo} look="quiet" isDisabled={isDisabled} onPress={onUndo} />
      <Button label={labelToErase} look="quiet" isDisabled={isDisabled} onPress={onErase} />
    </div>
  );
}
