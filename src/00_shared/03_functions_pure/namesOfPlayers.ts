import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';

export function nameOfPlayerByDefault(position: number, template: string): string {
  return fillTemplate(template, { number: position + 1 });
}

export function namesOfPlayersFilledIn(names: string[], template: string): string[] {
  const filledNames: string[] = [];
  for (const [position, name] of names.entries()) {
    const trimmedName = name.trim();
    filledNames.push(trimmedName === '' ? nameOfPlayerByDefault(position, template) : trimmedName);
  }
  return filledNames;
}
