import { describe, expect, it } from 'vitest';
import { BOARD_SIZE, SNAKES_LADDERS } from '../src/config.js';
import { buildBoardRows, createJumpMap, getJumpType } from '../src/game/board.js';

describe('buildBoardRows', () => {
  const rows = buildBoardRows(BOARD_SIZE);

  it('puts 100 at the top-left and 1 at the bottom-left', () => {
    expect(rows[0][0]).toBe(100);
    expect(rows[9][0]).toBe(1);
  });

  it('runs in serpentine order', () => {
    expect(rows[9]).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(rows[8]).toEqual([20, 19, 18, 17, 16, 15, 14, 13, 12, 11]);
    expect(rows[0]).toEqual([100, 99, 98, 97, 96, 95, 94, 93, 92, 91]);
  });

  it('contains every square exactly once', () => {
    const squares = rows.flat().sort((a, b) => a - b);
    expect(squares).toEqual(Array.from({ length: 100 }, (_, i) => i + 1));
  });
});

describe('createJumpMap', () => {
  it('maps each source to its destination', () => {
    const jumps = createJumpMap(SNAKES_LADDERS, 100);
    expect(jumps.size).toBe(10);
    expect(jumps.get(2)).toBe(38);
    expect(jumps.get(99)).toBe(80);
  });

  it.each([
    ['source out of range', [[0, 5]]],
    ['destination out of range', [[5, 101]]],
    ['non-integer', [[2.5, 8]]],
    ['source on first square', [[1, 8]]],
    ['source on last square', [[100, 8]]],
    ['same source and destination', [[8, 8]]],
    [
      'duplicate source',
      [
        [5, 8],
        [5, 9],
      ],
    ],
    [
      'chain',
      [
        [5, 8],
        [8, 20],
      ],
    ],
  ])('rejects %s', (_name, pairs) => {
    expect(() => createJumpMap(pairs, 100)).toThrow(/Invalid jump/);
  });
});

describe('getJumpType', () => {
  it('classifies by direction', () => {
    expect(getJumpType(2, 38)).toBe('ladder');
    expect(getJumpType(16, 6)).toBe('snake');
  });
});
