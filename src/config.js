/** Game settings. Change rules here rather than in the logic. */

/** Number of squares along each side of the board. */
export const BOARD_SIZE = 10;

export const START_SQUARE = 1;

export const DICE = Object.freeze({ min: 1, max: 6 });

/** [from, to] pairs. A higher destination is a ladder, a lower one a snake. */
export const SNAKES_LADDERS = Object.freeze(
  [
    [2, 38],
    [7, 14],
    [8, 31],
    [15, 26],
    [28, 84],
    [16, 6],
    [40, 11],
    [62, 19],
    [64, 60],
    [99, 80],
  ].map(Object.freeze),
);

/** [divisor, word] pairs. Matching words are joined in the order listed here. */
export const LABEL_RULES = Object.freeze(
  [
    [3, 'foo'],
    [4, 'baz'],
    [5, 'bar'],
    [7, 'jazz'],
    [9, 'huzz'],
  ].map(Object.freeze),
);

export const WIN_MESSAGE = 'Yeay you have Finished the game !!!';
