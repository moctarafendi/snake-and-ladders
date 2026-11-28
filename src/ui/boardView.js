import { getJumpType } from '../game/board.js';

const PAWN_MARK = '*';
const JUMP_ARROWS = { ladder: '↑', snake: '↓' };

function createSpan(doc, className, text = '') {
  const span = doc.createElement('span');
  span.className = className;
  span.textContent = text;
  return span;
}

function createCell(doc, square, destination) {
  const cell = doc.createElement('div');
  cell.className = square % 2 === 0 ? 'cell even' : 'cell';
  cell.dataset.square = String(square);
  cell.setAttribute('role', 'listitem');
  cell.append(createSpan(doc, 'number', String(square)), createSpan(doc, 'pawn'));

  if (destination !== undefined) {
    const type = getJumpType(square, destination);
    cell.classList.add(type);
    const label = createSpan(doc, 'jump', `${JUMP_ARROWS[type]}${destination}`);
    label.title = `${type} to ${destination}`;
    cell.append(label);
  }

  return cell;
}

/**
 * Builds the board once and returns a view that moves the pawn highlight.
 *
 * @param {HTMLElement} container
 * @param {number[][]} rows Square numbers, top row first.
 * @param {Map<number, number>} jumps
 */
export function createBoardView(container, rows, jumps) {
  const doc = container.ownerDocument;
  const cells = new Map(
    rows.flat().map((square) => [square, createCell(doc, square, jumps.get(square))]),
  );
  container.style.setProperty('--columns', String(rows.length));
  container.replaceChildren(...cells.values());

  let current = null;

  return {
    /** @param {number | null} position Null removes the pawn from the board. */
    render(position) {
      if (current) {
        current.classList.remove('current');
        current.removeAttribute('aria-current');
        current.querySelector('.pawn').textContent = '';
      }
      current = cells.get(position) ?? null;
      if (current) {
        current.classList.add('current');
        current.setAttribute('aria-current', 'location');
        current.querySelector('.pawn').textContent = PAWN_MARK;
      }
    },
  };
}
