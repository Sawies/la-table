export function writeAccentHueOfPage(accentHue: number): void {
  document.documentElement.style.setProperty('--accent-hue', String(accentHue));
}
