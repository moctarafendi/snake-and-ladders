/**
 * Lays out a square board in serpentine order: square 1 is bottom-left and every
 * second row, counted from the bottom, runs right to left.
 *
 * @param {number} size Squares per side.
 * @returns {number[][]} Rows of square numbers, top row first.
 */
export function buildBoardRows(size) {
  return Array.from({ length: size }, (_, rowFromTop) => {
    const rowFromBottom = size - 1 - rowFromTop;
    const first = rowFromBottom * size + 1;
    const row = Array.from({ length: size }, (_, column) => first + column);
    return rowFromBottom % 2 === 0 ? row : row.reverse();
  });
}

/**
 * Validates snake and ladder pairs and indexes them by source square.
 * Chains are rejected, so one jump per move is always enough.
 *
 * @param {ReadonlyArray<ReadonlyArray<number>>} pairs [from, to] pairs.
 * @param {number} lastSquare Highest square on the board.
 * @returns {Map<number, number>} Destination keyed by source.
 * @throws {Error} If any pair is invalid.
 */
export function createJumpMap(pairs, lastSquare) {
  const jumps = new Map();
  const isOnBoard = (square) =>
    Number.isInteger(square) && square >= 1 && square <= lastSquare;

  for (const [from, to] of pairs) {
    const reject = (reason) => {
      throw new Error(`Invalid jump [${from}, ${to}]: ${reason}`);
    };
    if (!isOnBoard(from) || !isOnBoard(to)) reject('square is not on the board');
    if (from === 1 || from === lastSquare)
      reject('cannot start on the first or last square');
    if (from === to) reject('source and destination are the same');
    if (jumps.has(from)) reject('source is already used');
    jumps.set(from, to);
  }

  for (const [from, to] of jumps) {
    if (jumps.has(to)) {
      throw new Error(`Invalid jump [${from}, ${to}]: destination starts another jump`);
    }
  }

  return jumps;
}

/**
 * @param {number} from
 * @param {number} to
 * @returns {'ladder' | 'snake'}
 */
export function getJumpType(from, to) {
  return to > from ? 'ladder' : 'snake';
}
