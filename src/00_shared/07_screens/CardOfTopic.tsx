import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';
import { Button } from '@/00_shared/05_components/Button.tsx';
import { Card } from '@/00_shared/05_components/Card.tsx';
import { useStoreOfTable } from '@/00_shared/06_stores/storeOfTable.ts';

interface PropertiesOfCardOfTopic {
  topic: string;
  onChange: () => void;
}

export function CardOfTopic({ topic, onChange }: PropertiesOfCardOfTopic) {
  const language = useStoreOfTable((store) => store.language);
  const texts = TEXTS_OF_TABLE[language];

  return (
    <Card title={texts.labelOfTopic}>
      <p>{topic}</p>
      <Button label={texts.buttonToChangeTopic} look="quiet" onPress={onChange} />
    </Card>
  );
}
