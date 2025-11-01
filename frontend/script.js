const boardContainer = document.getElementById("board");
const statusText = document.getElementById("status");
document.getElementById("new-game-btn").addEventListener("click", newGame);
document.getElementById("reset-btn").addEventListener("click", resetBoard);
document.getElementById("check-btn").addEventListener("click", checkBoard);

let currentBoard = [];

async function newGame() {
  const difficulty = document.getElementById("difficulty-select").value;
  statusText.textContent = `Loading a ${difficulty} Sudoku...`;

  try {
    const res = await fetch(`http://localhost:3000/api/new-board?difficulty=${difficulty}`);
    const data = await res.json();
    currentBoard = data.board;
    renderBoard(currentBoard);
    statusText.textContent = `New ${difficulty} board loaded! 🧩`;
  } catch (err) {
    console.error(err);
    statusText.textContent = "❌ Could not load board. Is the server running?";
  }
}


function renderBoard(board) {
  boardContainer.innerHTML = "";
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const cell = document.createElement("input");
      cell.type = "number";
      cell.min = 1;
      cell.max = 9;
      cell.classList.add("cell");

      if (board[r][c] !== 0) {
        cell.value = board[r][c];
        cell.disabled = true;
      }

      boardContainer.appendChild(cell);
    }
  }
}

function resetBoard() {
  const cells = boardContainer.querySelectorAll(".cell");
  cells.forEach((cell, index) => {
    if (!cell.disabled) cell.value = "";
    cell.style.background = "#fafafa";
  });
  statusText.textContent = "Board reset!";
}

function checkBoard() {
  const cells = boardContainer.querySelectorAll(".cell");
  let valid = true;

  cells.forEach((cell) => {
    if (cell.value && (cell.value < 1 || cell.value > 9)) {
      valid = false;
      cell.style.background = "#ffcccc";
    } else {
      cell.style.background = "#fafafa";
    }
  });

  statusText.textContent = valid ? "✅ All inputs look valid!" : "❌ Invalid numbers found.";
}
