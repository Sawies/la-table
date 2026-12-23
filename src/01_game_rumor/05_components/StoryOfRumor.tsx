import './StoryOfRumor.css';

interface LineOfStory {
  start: string;
  text: string;
}

interface PropertiesOfStoryOfRumor {
  lines: LineOfStory[];
}

export function StoryOfRumor({ lines }: PropertiesOfStoryOfRumor) {
  return (
    <div className="story-of-rumor">
      {lines.map((line) => (
        <p key={line.start} className="story-of-rumor__line">
          {line.start} <strong className="story-of-rumor__piece">{line.text}</strong>
        </p>
      ))}
    </div>
  );
}
