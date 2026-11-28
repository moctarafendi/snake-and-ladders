Act as a Senior JavaScript Developer

TASK:
Develop a Snake and Ladders game
using JavaScript that focus on functionality.

This is a technical assessment.
Code quality, correctness, and
maintainability are important.

FIRST: REQUIREMENT ANALYSIS

Before implementation:
1. Analyze the game requirements.
2. Identify missing requirements.
3. Define the game rules.
4. Identify edge cases.
5. Propose a simple architecture.

GAME REQUIREMENTS:
- Grid 10x10
- The grid is in serpentine-like order (if grid like an array, when player at 10th position(9 on array), the next array number is continue from above the 10th grid not continue from left like number 1st). Square 1 is on the bottom left corner, square
100 is on the top left corner. 
- Single player. The current pawn position should be highlighted (can be use asterisk) on the board.
- The snakes and ladders are defined between some two squares to “teleport” the
pawn from source to destination square. A snake takes it to some square behind,
a ladder takes it forward.
- The snakes and ladders are provided as an array below, each tuple is in the form
of [from, to] indicating the squares indices. The destination index “to” should be
displayed inside the “from” square by red text for snakes and green text for
ladders.
SnakesLadders = [[2, 38], [7, 14], [8, 31], [15, 26], [28, 84],
[16, 6], [40, 11], [62, 19], [64, 60], [99, 80]];
- The user makes a move by entering any number between 1 and 6 in a text box,
then clicking the “Move” button. The pawn should move forward by the number
indicated, and traverse the snakes or ladders at the destination if any
- Position display
a. Display the index of the current pawn position as a text below the board.
b. If the index is divisible by 3, display “foo” instead of the index.
c. If the index is divisible by 5, display “bar” instead of the index.
d. If the index is divisible both by 3 and 5, display “foobar” instead of the
index.
e. With the same divisible logic as above, use the following rules
3 : "foo"
4 : "baz"
5 : "bar"
7 : "jazz"
9 : "huzz"
- to play the game, click start button first
- when player is finished show pop up "Yeay you have Finished the game !!!", and when close the pop up, the page is from beginning.

TECHNICAL REQUIREMENTS:
- use vite
- No UI assets are provided. You are encouraged to focus on functionality, not
looks.


UI/UX REQUIREMENTS:
- Focus on functionality
- Make the board easy to understand.
- Provide clear player indicators.
- Use engaging but consistent colors.


Test:
- Snake movement.
- Ladder movement.
- Restart functionality.

IMPORTANT:

Do not immediately implement.

Present the proposed architecture
and implementation plan first.

Wait for approval before coding.