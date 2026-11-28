/**
 * Strictly parses the text typed by the player. Only plain whole numbers within
 * the dice range are accepted; "03", "3.0" and "1e0" are rejected.
 *
 * @param {string} text
 * @param {{ min: number, max: number }} dice
 * @returns {number | null} The roll, or null when the text is invalid.
 */
export function parseRoll(text, { min, max }) {
  const trimmed = text.trim();
  if (!/^[1-9]\d*$/.test(trimmed)) return null;
  const roll = Number(trimmed);
  return roll >= min && roll <= max ? roll : null;
}
