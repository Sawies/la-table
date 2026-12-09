export function fillTemplate(template: string, values: Record<string, string | number>): string {
  let text = template;
  for (const [name, value] of Object.entries(values)) {
    text = text.replaceAll('{' + name + '}', String(value));
  }
  return text;
}
