import { DICE, START_SQUARE } from '../config.js';
import { getJumpType } from './board.js';

/**
 * @typedef {object} Move
 * @property {'step' | 'ladder' | 'snake' | 'overshoot'} type
 * @property {number} roll
 * @property {number} from Square before the move.
 * @property {number} landed Square reached by the roll.
 * @property {number} to Square after any snake or ladder.
 */

/**
 * @typedef {object} GameState
 * @property {'idle' | 'playing' | 'finished'} status
 * @property {number | null} position Null until the game starts.
 * @property {Move | null} lastMove
 */

/** @returns {GameState} */
export function createInitialState() {
  return { status: 'idle', position: null, lastMove: null };
}

/**
 * Starts a game. Has no effect unless the game is idle.
 *
 * @param {GameState} state
 * @returns {GameState}
 */
export function startGame(state) {
  if (state.status !== 'idle') return state;
  return { status: 'playing', position: START_SQUARE, lastMove: null };
}

/**
 * Applies one roll. Returns the same state object when the move is not allowed.
 *
 * @param {GameState} state
 * @param {number} roll
 * @param {{ lastSquare: number, jumps: Map<number, number> }} rules
 * @returns {GameState}
 */
export function movePawn(state, roll, { lastSquare, jumps }) {
  const isValidRoll = Number.isInteger(roll) && roll >= DICE.min && roll <= DICE.max;
  if (state.status !== 'playing' || !isValidRoll) return state;

  const from = state.position;
  const target = from + roll;

  // An exact roll is required to reach the last square.
  if (target > lastSquare) {
    return {
      ...state,
      lastMove: { type: 'overshoot', roll, from, landed: from, to: from },
    };
  }

  const to = jumps.get(target) ?? target;
  const type = to === target ? 'step' : getJumpType(target, to);

  return {
    status: to === lastSquare ? 'finished' : 'playing',
    position: to,
    lastMove: { type, roll, from, landed: target, to },
  };
}
