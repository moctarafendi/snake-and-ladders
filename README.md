# Snake and Ladders

A single-player Snake and Ladders game written in plain JavaScript and built with Vite.

## Run

Requires Node.js 22.22.2+, 24.15.0+ or 26+.

```bash
npm install
npm run dev        # development server
npm test           # unit and DOM tests
npm run lint
npm run format:check
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Rules

1. Press **Start**. The pawn (`*`) is placed on square 1.
2. Type a whole number from 1 to 6, then press **Move** or Enter.
3. A roll that would pass square 100 leaves the pawn where it is.
4. Landing on a snake or ladder source moves the pawn to its destination.
   Passing over one has no effect.
5. Reaching 100 opens a popup. Closing it (button or Esc) resets the game.

## Position label

All matching words are joined in ascending divisor order. If none match, the
square number is shown.

| Divisor | Word |
| ------- | ---- |
| 3       | foo  |
| 4       | baz  |
| 5       | bar  |
| 7       | jazz |
| 9       | huzz |

Examples: 9 is `foohuzz`, 15 is `foobar`, 60 is `foobazbar`.

## Decisions on unspecified behaviour

| Topic            | Decision                                                                                                        |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| Labels           | The five-word rule extends the 3/5 rule, so 60 shows `foobazbar`, not `foobar`, and `huzz` always follows `foo` |
| Starting square  | 1                                                                                                               |
| Overshooting 100 | Exact roll required                                                                                             |
| After winning    | State is reset without reloading the page; Start is required again                                              |
| Popup            | HTML `<dialog>` instead of `alert()`                                                                            |
| Mid-game restart | Not provided (not requested)                                                                                    |

## Structure

```
src/
  main.js        entry point
  app.js         connects events, game logic and views
  config.js      board size, jumps, dice, label words, win message
  game/          pure logic, no DOM access
  ui/            rendering and player-facing text
  styles.css
tests/           logic tests and DOM integration tests
```

Jumps are validated at startup: both squares must be on the board, a source
cannot be square 1 or 100 or be reused, and jumps cannot chain.

## Test coverage of the requested scenarios

| Scenario | Rolls                            | Result                         |
| -------- | -------------------------------- | ------------------------------ |
| Ladder   | 1                                | 2 to 38                        |
| Snake    | 6, 2                             | 16 to 6                        |
| Restart  | 6, 6, 6, 2, 6, 6, 4, close popup | Initial state, then replayable |

The DOM tests stub `showModal` and `close`, which jsdom does not implement.
Native popup behaviour, including Esc, should be checked in a real browser.
