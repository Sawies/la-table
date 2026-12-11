export function writeAccentHueOfPage(accentHue: number): void {
  document.documentElement.style.setProperty('--accent-hue', String(accentHue));
}

export function readAccentColorOfPage(): string {
  return getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim();
}
