function generateBaseBoard() {
  // This is a static, valid Sudoku solution template
  return [
    [5,3,4,6,7,8,9,1,2],
    [6,7,2,1,9,5,3,4,8],
    [1,9,8,3,4,2,5,6,7],
    [8,5,9,7,6,1,4,2,3],
    [4,2,6,8,5,3,7,9,1],
    [7,1,3,9,2,4,8,5,6],
    [9,6,1,5,3,7,2,8,4],
    [2,8,7,4,1,9,6,3,5],
    [3,4,5,2,8,6,1,7,9]
  ];
}

function generateBoard(difficulty = "easy") {
  const board = generateBaseBoard().map(row => [...row]);

  // Control how many cells to blank out
  let blanks;
  if (difficulty === "easy") blanks = 30;
  else if (difficulty === "medium") blanks = 45;
  else blanks = 60; // hard

  // Randomly remove numbers
  for (let i = 0; i < blanks; i++) {
    const r = Math.floor(Math.random() * 9);
    const c = Math.floor(Math.random() * 9);
    board[r][c] = 0;
  }

  return board;
}

module.exports = { generateBoard };
