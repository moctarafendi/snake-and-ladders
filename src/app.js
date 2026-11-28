import { BOARD_SIZE, DICE, LABEL_RULES, SNAKES_LADDERS, WIN_MESSAGE } from './config.js';
import { buildBoardRows, createJumpMap } from './game/board.js';
import { createInitialState, movePawn, startGame } from './game/game.js';
import { parseRoll } from './game/parseRoll.js';
import { getPositionLabel } from './game/positionLabel.js';
import { createBoardView } from './ui/boardView.js';
import { createControlsView } from './ui/controlsView.js';
import { getStatusMessage, invalidRollMessage } from './ui/messages.js';

const NO_POSITION = '-';

/**
 * Connects the game logic to the page.
 *
 * @param {Document} doc A document containing the markup from index.html.
 */
export function createApp(doc) {
  const lastSquare = BOARD_SIZE * BOARD_SIZE;
  const rules = { lastSquare, jumps: createJumpMap(SNAKES_LADDERS, lastSquare) };
  const board = createBoardView(
    doc.getElementById('board'),
    buildBoardRows(BOARD_SIZE),
    rules.jumps,
  );
  const controls = createControlsView(doc);
  let state = createInitialState();

  function setState(nextState) {
    state = nextState;
    board.render(state.position);
    controls.render({
      status: state.status,
      positionText:
        state.position === null
          ? NO_POSITION
          : getPositionLabel(state.position, LABEL_RULES),
      message: getStatusMessage(state, lastSquare),
    });
  }

  controls.onStart(() => {
    setState(startGame(state));
    controls.focusInput();
  });

  controls.onMove((text) => {
    if (state.status !== 'playing') return;

    const roll = parseRoll(text, DICE);
    if (roll === null) {
      controls.showError(invalidRollMessage(DICE));
      return;
    }

    controls.clearInput();
    setState(movePawn(state, roll, rules));

    if (state.status === 'finished') {
      controls.showWinDialog(WIN_MESSAGE);
    } else {
      controls.focusInput();
    }
  });

  controls.onDialogClose(() => {
    controls.clearInput();
    setState(createInitialState());
    controls.focusStart();
  });

  setState(state);
}
