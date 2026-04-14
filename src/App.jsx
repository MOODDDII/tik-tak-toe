import { useState } from "react";

export const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xo, setXo] = useState("x")

  const doMove = (index) => {
    if (board[index] || getWinner(board)) return

    const newBoard = [...board]

    newBoard[index] = xo
    
    setBoard(newBoard)
    setXo(xo === "x" ? "o" : "x")
  }

  const getWinner = (board) => {
    const winPositions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]

    for (let [a, b, c] of winPositions) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return{
          winner: board[a],
          positions: [a, b, c],
        }
      }
    }
  }

  const winner = getWinner(board);

  return (
    <main className="game">
      <div className="board">
        {board.map((elem, index) => (
          <div key={index} onClick={() => doMove(index)} className={`${winner?.positions.includes(index) ? "winner cell" : "cell"}`}>
            {elem}
          </div>
        ))}
      </div>

      <button className="reset" onClick={() => setBoard(Array(9).fill(null))}>Reset</button>
    </main>
  )
}
