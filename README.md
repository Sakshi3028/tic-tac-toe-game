# Tic-Tac-Toe Web Application

A simple, responsive Tic-Tac-Toe game built with **HTML, CSS, and JavaScript**. Play against a friend locally or challenge an unbeatable AI powered by the minimax algorithm.

## Features

- Two game modes
  - Vs Computer — play against an unbeatable AI opponent
  - Vs Player 2 — classic pass-and-play with a friend
- Smart AI using the minimax algorithm (never loses)
- Win detection with a highlighted winning line
- Draw detection when the board fills up with no winner
- Scoreboard that tracks X wins, O wins, and draws across rounds
- New Game button to reset the board anytime
- Responsive design that works on desktop and mobile

# Demo

Open `index.html` in your browser — no installation or build step required.

#Project Structure

```
tic-tac-toe/
├── index.html      # Page markup and structure
├── style.css        # Styling and layout
├── script.js        # Game logic and AI
└── README.md         # Project documentation
```

#Getting Started

#Prerequisites

Just a modern web browser (Chrome, Firefox, Safari, Edge). No dependencies or build tools needed.

# Installation

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/tic-tac-toe.git
   ```
2. Navigate into the project folder
   ```bash
   cd tic-tac-toe
   ```
3. Open `index.html` in your browser
   ```bash
   open index.html      # macOS
   start index.html      # Windows
   xdg-open index.html   # Linux
   ```

# How to Play

1. Choose a mode: **Vs Computer** or **Vs Player 2**.
2. Player **X** always goes first.
3. Click any empty square to place your mark.
4. Get three of your marks in a row (horizontally, vertically, or diagonally) to win.
5. Click **New Game** to reset the board and play again.

# Built With

- HTML5 — page structure
- CSS3 — styling, layout, and animations
- JavaScript (Vanilla) — game logic, state management, and the minimax AI

# How the AI Works

The computer opponent uses the **minimax algorithm**, which recursively simulates every possible sequence of moves to determine the optimal play. This guarantees the AI will never lose — the best a human player can achieve against it is a draw.

# Contributing

Contributions are welcome! Feel free to fork this repo, open an issue, or submit a pull request with improvements.

# License

This project is open source and available under the [MIT License](LICENSE).

## Author

Made as part of a web development learning task (Task-03: Tic-Tac-Toe Web Application).
