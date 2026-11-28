/** Player-facing text, kept apart from rendering and game logic. */

export const INTRO_MESSAGE = 'Press Start to play.';
export const READY_MESSAGE = 'Enter a roll and press Move.';

export const invalidRollMessage = ({ min, max }) =>
  `Enter a whole number from ${min} to ${max}.`;

const MOVE_MESSAGES = {
  step: ({ roll, from, to }) => `Rolled ${roll}: ${from} → ${to}.`,
  ladder: ({ roll, from, landed, to }) =>
    `Rolled ${roll}: ${from} → ${landed}. Ladder up to ${to}!`,
  snake: ({ roll, from, landed, to }) =>
    `Rolled ${roll}: ${from} → ${landed}. Snake down to ${to}!`,
  overshoot: ({ roll, from }, lastSquare) =>
    `Rolled ${roll}: you need exactly ${lastSquare - from} or less. Stay on ${from}.`,
};

/**
 * @param {import('../game/game.js').GameState} state
 * @param {number} lastSquare
 * @returns {string}
 */
export function getStatusMessage({ status, lastMove }, lastSquare) {
  if (status === 'idle') return INTRO_MESSAGE;
  if (!lastMove) return READY_MESSAGE;
  return MOVE_MESSAGES[lastMove.type](lastMove, lastSquare);
}
