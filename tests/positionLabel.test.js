import { describe, expect, it } from 'vitest';
import { LABEL_RULES } from '../src/config.js';
import { getPositionLabel } from '../src/game/positionLabel.js';

describe('getPositionLabel', () => {
  it.each([
    [1, '1'],
    [2, '2'],
    [3, 'foo'],
    [4, 'baz'],
    [5, 'bar'],
    [7, 'jazz'],
    [9, 'foohuzz'],
    [12, 'foobaz'],
    [15, 'foobar'],
    [36, 'foobazhuzz'],
    [60, 'foobazbar'],
    [84, 'foobazjazz'],
    [100, 'bazbar'],
  ])('labels %i as %s', (position, label) => {
    expect(getPositionLabel(position, LABEL_RULES)).toBe(label);
  });
});
