import { describe, expect, it } from 'vitest';
import { BOARD_SIZE, SNAKES_LADDERS } from '../src/config.js';
import { createJumpMap } from '../src/game/board.js';
import { createInitialState, movePawn, startGame } from '../src/game/game.js';

const rules = {
  lastSquare: BOARD_SIZE * BOARD_SIZE,
  jumps: createJumpMap(SNAKES_LADDERS, BOARD_SIZE * BOARD_SIZE),
};
const playingAt = (position) => ({ status: 'playing', position, lastMove: null });
const play = (rolls) =>
  rolls.reduce(
    (state, roll) => movePawn(state, roll, rules),
    startGame(createInitialState()),
  );

describe('lifecycle', () => {
  it('begins idle with no pawn on the board', () => {
    expect(createInitialState()).toEqual({
      status: 'idle',
      position: null,
      lastMove: null,
    });
  });

  it('starts on square 1', () => {
    expect(startGame(createInitialState())).toEqual(playingAt(1));
  });

  it('ignores start during a game', () => {
    const state = playingAt(40);
    expect(startGame(state)).toBe(state);
  });

  it('ignores moves before start and after finish', () => {
    const idle = createInitialState();
    const finished = { status: 'finished', position: 100, lastMove: null };
    expect(movePawn(idle, 3, rules)).toBe(idle);
    expect(movePawn(finished, 3, rules)).toBe(finished);
  });
});

describe('movement', () => {
  it('moves forward without mutating the previous state', () => {
    const before = playingAt(20);
    const after = movePawn(before, 3, rules);
    expect(after.position).toBe(23);
    expect(after.lastMove).toEqual({
      type: 'step',
      roll: 3,
      from: 20,
      landed: 23,
      to: 23,
    });
    expect(before.position).toBe(20);
  });

  it('climbs a ladder', () => {
    const state = play([1]);
    expect(state.position).toBe(38);
    expect(state.lastMove).toEqual({
      type: 'ladder',
      roll: 1,
      from: 1,
      landed: 2,
      to: 38,
    });
  });

  it('slides down a snake', () => {
    const state = play([6, 2]);
    expect(state.position).toBe(6);
    expect(state.lastMove).toEqual({
      type: 'snake',
      roll: 2,
      from: 14,
      landed: 16,
      to: 6,
    });
  });

  it.each(SNAKES_LADDERS)('teleports from %i to %i', (from, to) => {
    expect(movePawn(playingAt(from - 1), 1, rules).position).toBe(to);
  });

  it('ignores a jump that is only passed over', () => {
    expect(movePawn(playingAt(15), 2, rules).position).toBe(17);
  });

  it.each([0, 7, 2.5, NaN, null, '3'])('ignores invalid roll %s', (roll) => {
    const state = playingAt(10);
    expect(movePawn(state, roll, rules)).toBe(state);
  });
});

describe('end of board', () => {
  it('stays put when the roll overshoots', () => {
    const state = movePawn(playingAt(96), 6, rules);
    expect(state.status).toBe('playing');
    expect(state.position).toBe(96);
    expect(state.lastMove).toEqual({
      type: 'overshoot',
      roll: 6,
      from: 96,
      landed: 96,
      to: 96,
    });
  });

  it('applies the snake on 99', () => {
    expect(movePawn(playingAt(98), 1, rules).position).toBe(80);
  });

  it('finishes a full game', () => {
    const state = play([6, 6, 6, 2, 6, 6, 4]);
    expect(state.status).toBe('finished');
    expect(state.position).toBe(100);
  });
});
