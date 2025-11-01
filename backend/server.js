const express = require("express");
const cors = require("cors");
const { generateBoard } = require("./sudoku");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Sudoku Backend API is running!");
});

app.get("/api/new-board", (req, res) => {
  const difficulty = req.query.difficulty || "easy";
  const board = generateBoard(difficulty);
  res.json({ board, difficulty });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
