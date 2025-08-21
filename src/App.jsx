import { useState } from "react";

function App() {
  const [board, setBorad] = useState(Array(9).fill(null));
  const [isXturn, setIsXturn] = useState(true);

  const winningCombination = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];
  function getWinner(squares) {
    for (let comination of winningCombination) {
      const [a, b, c] = comination;
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  }
  function handleSquareClick(index) {
    if (board[index] || getWinner(board)) return;
    const upadteBoard = [...board];
    upadteBoard[index] = isXturn ? "X" : "O";
    setBorad(upadteBoard);
    setIsXturn(!isXturn);
  }
  function getGameStatus() {
    const winner = getWinner(board);
    if (winner) return `Winner: ${winner} `;
    if (board.every((square) => square !== null)) {
      return "it's a draw";
    }
    return `next player ${isXturn ? "X" : "O"}`;
  }
  function resetGame() {
    setBorad(Array(9).fill(null));
    setIsXturn(true);
  }
  return (
    <section className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="w-full max-w-[400px] mx-5 ">
        <h1 className="text-5xl font-semibold text-white mb-8 text-center">
          Tic Tac Toe
        </h1>
        <div
          className={`text-center mb-6 ${
            getWinner(board)
              ? "text-2xl font-bold text-green-500 animate-bounce"
              : "text-xl text-white"
          }`}
        >
          {getGameStatus()}
        </div>

        <div className="grid grid-cols-3 gap-1 rounded-xl overflow-hidden mb-6 ">
          {board.map((b, index) => (
            <button
              onClick={() => handleSquareClick(index)}
              className={`h-32 w-full bg-gray-800 rounded-md text-6xl font-light transition-colors duration-300 hover:bg-gray-700 ${
                b === "X" ? "text-white" : "text-slate-400"
              }`}
              key={index}
            >
              {b}
            </button>
          ))}
        </div>
        <button
          onClick={resetGame}
          className="w-full py-3 text-lg text-white border rounded-xl hover:bg-blue-400 hover:text-white transition-colors duration-300"
        >
          {" "}
          New Game
        </button>
      </div>
    </section>
  );
}

export default App;
