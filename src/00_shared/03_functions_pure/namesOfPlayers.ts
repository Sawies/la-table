import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';

export function nameOfPlayerByDefault(position: number, template: string): string {
  return fillTemplate(template, { number: position + 1 });
}

function nameWithoutDuplicate(name: string, namesTaken: Set<string>): string {
  let candidate = name;
  let number = 2;
  while (namesTaken.has(candidate.toLowerCase())) {
    candidate = name + ' ' + number;
    number += 1;
  }
  return candidate;
}

export function namesOfPlayersFilledIn(names: string[], template: string): string[] {
  const filledNames: string[] = [];
  const namesTaken = new Set<string>();
  for (const [position, name] of names.entries()) {
    const trimmedName = name.trim();
    const filledName = trimmedName === '' ? nameOfPlayerByDefault(position, template) : trimmedName;
    const uniqueName = nameWithoutDuplicate(filledName, namesTaken);
    namesTaken.add(uniqueName.toLowerCase());
    filledNames.push(uniqueName);
  }
  return filledNames;
}
