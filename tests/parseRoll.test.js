import { describe, expect, it } from 'vitest';
import { DICE } from '../src/config.js';
import { parseRoll } from '../src/game/parseRoll.js';

describe('parseRoll', () => {
  it.each(['1', '2', '3', '4', '5', '6', ' 4 '])('accepts "%s"', (text) => {
    expect(parseRoll(text, DICE)).toBe(Number(text));
  });

  it.each([
    '',
    ' ',
    '0',
    '7',
    '-1',
    '+2',
    '2.5',
    '3.0',
    '1e0',
    '0x1',
    '03',
    'abc',
    '1 2',
  ])('rejects "%s"', (text) => {
    expect(parseRoll(text, DICE)).toBeNull();
  });
});
