import { expect, test } from 'bun:test';
import { clockOfSeconds } from '@/00-shared/03-functions-pure/clockOfSeconds.ts';

test('le chrono écrit les minutes et les secondes sur deux chiffres', () => {
  expect(clockOfSeconds(0)).toBe('00:00');
  expect(clockOfSeconds(65)).toBe('01:05');
  expect(clockOfSeconds(300)).toBe('05:00');
});
