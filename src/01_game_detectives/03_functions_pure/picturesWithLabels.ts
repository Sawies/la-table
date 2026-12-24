import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';

export function picturesWithLabels(pictures: string[], labelOfPicture: string) {
  const labelled = [];
  for (const [index, picture] of pictures.entries()) {
    labelled.push({ picture, label: fillTemplate(labelOfPicture, { position: index + 1 }) });
  }
  return labelled;
}
