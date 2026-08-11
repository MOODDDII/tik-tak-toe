# ❌⭕ Tic-Tac-Toe

A classic Tic-Tac-Toe game built with React + Vite. Two players take turns marking cells with X and O — first to line up three in a row, column, or diagonal wins.

## Demo

Once deployed on GitHub Pages: `https://mooddii.github.io/tik-tak-toe/`

## Tech Stack

- [React](https://react.dev/) 19
- [Vite](https://vitejs.dev/) — build tool and dev server
- [ESLint](https://eslint.org/) — linting

## Getting Started

```bash
git clone https://github.com/MOODDDII/tik-tak-toe.git
cd tik-tak-toe
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Build for Production

```bash
npm run build
```

The production-ready files will be output to the `dist/` folder.

## How It Works

- The board is a 9-cell array (`board`) stored in React state, initially filled with `null`.
- `xo` state tracks whose turn it is, alternating between `"x"` and `"o"` after every move.
- `doMove(index)` fills the clicked cell with the current player's mark, unless the cell is already taken or the game already has a winner.
- `getWinner(board)` checks all 8 possible winning lines (3 rows, 3 columns, 2 diagonals) and returns the winning mark and the winning cell positions.
- Winning cells are highlighted with the `winner` CSS class.
- The **Reset** button clears the board back to its initial empty state.

## License

MIT
