/**
 * Returns the words for every rule that divides the position, or the number
 * itself when none does.
 *
 * @param {number} position A square number, 1 or higher.
 * @param {ReadonlyArray<ReadonlyArray<number | string>>} rules [divisor, word] pairs.
 * @returns {string}
 */
export function getPositionLabel(position, rules) {
  const words = rules
    .filter(([divisor]) => position % divisor === 0)
    .map(([, word]) => word)
    .join('');
  return words || String(position);
}
