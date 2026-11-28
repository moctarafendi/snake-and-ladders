// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { SNAKES_LADDERS, WIN_MESSAGE } from '../src/config.js';

const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');

const byId = (id) => document.getElementById(id);
const cell = (square) => document.querySelector(`[data-square="${square}"]`);
const currentCells = () => document.querySelectorAll('[aria-current="location"]');
const start = () => byId('start-button').click();
const move = (text) => {
  byId('roll-input').value = text;
  byId('move-button').click();
};
const winGame = () => ['6', '6', '6', '2', '6', '6', '4'].forEach(move);

beforeEach(() => {
  document.documentElement.innerHTML = new DOMParser().parseFromString(
    html,
    'text/html',
  ).documentElement.innerHTML;

  // jsdom does not implement the modal dialog methods.
  const dialog = byId('win-dialog');
  dialog.showModal = () => {
    dialog.open = true;
  };
  dialog.close = () => {
    dialog.open = false;
    dialog.dispatchEvent(new Event('close'));
  };

  createApp(document);
});

describe('before start', () => {
  it('disables the move controls and shows no pawn', () => {
    expect(byId('roll-input').disabled).toBe(true);
    expect(byId('move-button').disabled).toBe(true);
    expect(byId('start-button').disabled).toBe(false);
    expect(currentCells()).toHaveLength(0);
  });

  it('renders 100 squares with coloured jump destinations', () => {
    expect(document.querySelectorAll('[data-square]')).toHaveLength(100);
    for (const [from, to] of SNAKES_LADDERS) {
      const jump = cell(from).querySelector('.jump');
      expect(jump.textContent).toContain(String(to));
      expect(cell(from).classList.contains(to > from ? 'ladder' : 'snake')).toBe(true);
    }
  });
});

describe('playing', () => {
  beforeEach(start);

  it('places the asterisk on square 1', () => {
    expect(cell(1).querySelector('.pawn').textContent).toBe('*');
    expect(currentCells()).toHaveLength(1);
    expect(byId('position').textContent).toBe('1');
  });

  it('moves up a ladder', () => {
    move('1');
    expect(cell(38).getAttribute('aria-current')).toBe('location');
    expect(cell(38).querySelector('.pawn').textContent).toBe('*');
    expect(cell(1).querySelector('.pawn').textContent).toBe('');
    expect(byId('message').textContent).toContain('Ladder');
  });

  it('slides down a snake', () => {
    move('6');
    move('2');
    expect(cell(6).getAttribute('aria-current')).toBe('location');
    expect(currentCells()).toHaveLength(1);
    expect(byId('position').textContent).toBe('foo');
    expect(byId('message').textContent).toContain('Snake');
  });

  it('submits through the form, as the Enter key does', () => {
    byId('roll-input').value = '3';
    byId('move-form').requestSubmit();
    expect(cell(4).getAttribute('aria-current')).toBe('location');
    expect(byId('position').textContent).toBe('baz');
  });

  it('rejects invalid input without moving', () => {
    move('9');
    expect(cell(1).getAttribute('aria-current')).toBe('location');
    expect(byId('message').textContent).toContain('1 to 6');
    expect(byId('roll-input').getAttribute('aria-invalid')).toBe('true');

    move('2');
    expect(byId('roll-input').getAttribute('aria-invalid')).toBe('false');
  });
});

describe('finish and restart', () => {
  beforeEach(() => {
    start();
    winGame();
  });

  it('shows the winning popup over the final position', () => {
    expect(byId('win-dialog').open).toBe(true);
    expect(byId('win-message').textContent).toBe(WIN_MESSAGE);
    expect(cell(100).getAttribute('aria-current')).toBe('location');
    expect(byId('move-button').disabled).toBe(true);
  });

  it('returns to the beginning when the popup closes', () => {
    byId('close-button').click();
    expect(byId('win-dialog').open).toBe(false);
    expect(currentCells()).toHaveLength(0);
    expect(byId('position').textContent).toBe('-');
    expect(byId('roll-input').value).toBe('');
    expect(byId('roll-input').disabled).toBe(true);
    expect(byId('start-button').disabled).toBe(false);
    expect(byId('message').textContent).toBe('Press Start to play.');
  });

  it('can be replayed with no leftover state', () => {
    byId('close-button').click();
    start();
    expect(cell(1).getAttribute('aria-current')).toBe('location');
    move('1');
    expect(cell(38).getAttribute('aria-current')).toBe('location');
  });
});
