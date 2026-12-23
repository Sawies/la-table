import { NAME_OF_LIST_OF_TOPICS } from '@/00_shared/00_meta/keysOfStorage.ts';
import type { Language } from '@/00_shared/01_types/language.ts';
import { TOPICS_OF_TABLE } from '@/00_shared/02_constants/topicsOfTable.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { readSavedNamesSeen, writeSavedNamesSeen } from '@/00_shared/04_functions_external/storageOfNamesSeen.ts';

export function dealTopic(language: Language): string {
  const topicsSeen = readSavedNamesSeen(NAME_OF_LIST_OF_TOPICS, language);
  const { picks, namesSeen } = pickUnseen(TOPICS_OF_TABLE[language], nameOfWord, topicsSeen, 1, randomNumber);
  writeSavedNamesSeen(NAME_OF_LIST_OF_TOPICS, language, namesSeen);
  return picks[0];
}
