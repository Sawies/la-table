function twoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

export function clockOfSeconds(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secondsOfMinute = seconds % 60;
  return twoDigits(minutes) + ':' + twoDigits(secondsOfMinute);
}
