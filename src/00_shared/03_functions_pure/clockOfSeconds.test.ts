import { expect, test } from 'bun:test';
import { clockOfSeconds } from '@/00_shared/03_functions_pure/clockOfSeconds.ts';

test('the clock writes minutes and seconds with two digits', () => {
  expect(clockOfSeconds(0)).toBe('00:00');
  expect(clockOfSeconds(65)).toBe('01:05');
  expect(clockOfSeconds(300)).toBe('05:00');
});
