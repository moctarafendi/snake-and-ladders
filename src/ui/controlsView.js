/**
 * Wraps the controls, status text and winning popup.
 *
 * @param {Document} doc
 */
export function createControlsView(doc) {
  const startButton = doc.getElementById('start-button');
  const form = doc.getElementById('move-form');
  const input = doc.getElementById('roll-input');
  const moveButton = doc.getElementById('move-button');
  const position = doc.getElementById('position');
  const message = doc.getElementById('message');
  const dialog = doc.getElementById('win-dialog');
  const winMessage = doc.getElementById('win-message');
  const closeButton = doc.getElementById('close-button');

  closeButton.addEventListener('click', () => dialog.close());

  const setInvalid = (isInvalid) => input.setAttribute('aria-invalid', String(isInvalid));

  return {
    onStart(handler) {
      startButton.addEventListener('click', handler);
    },
    /** @param {(text: string) => void} handler */
    onMove(handler) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        handler(input.value);
      });
    },
    /** Fires however the popup is closed, including with the Esc key. */
    onDialogClose(handler) {
      dialog.addEventListener('close', handler);
    },
    /**
     * @param {{ status: string, positionText: string, message: string }} view
     */
    render({ status, positionText, message: text }) {
      const isPlaying = status === 'playing';
      startButton.disabled = status !== 'idle';
      input.disabled = !isPlaying;
      moveButton.disabled = !isPlaying;
      position.textContent = positionText;
      message.textContent = text;
    },
    showError(text) {
      setInvalid(true);
      message.textContent = text;
      input.select();
    },
    clearInput() {
      setInvalid(false);
      input.value = '';
    },
    focusInput() {
      input.focus();
    },
    focusStart() {
      startButton.focus();
    },
    showWinDialog(text) {
      winMessage.textContent = text;
      dialog.showModal();
    },
  };
}
