const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const turnIndicatorEl = document.getElementById('turnIndicator');
const resetBtn = document.getElementById('resetBtn');
const modeBtns = document.querySelectorAll('.mode-btn');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreDEl = document.getElementById('scoreD');

const WIN_LINES = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

let board = Array(9).fill(null);
let current = 'X';
let gameOver = false;
let mode = 'ai'; // 'ai' or 'human'
let scores = { X:0, O:0, D:0 };

function buildBoard(){
  boardEl.innerHTML = '';
  board.forEach((val, i) => {
    const btn = document.createElement('button');
    btn.className = 'cell';
    btn.dataset.index = i;
    btn.addEventListener('click', () => handleMove(i));
    boardEl.appendChild(btn);
  });
}

function render(winInfo){
  const cells = boardEl.querySelectorAll('.cell');
  cells.forEach((cell, i) => {
    cell.innerHTML = '';
    cell.classList.remove('x','o','win');
    if(board[i]){
      const span = document.createElement('span');
      span.textContent = board[i];
      cell.appendChild(span);
      cell.classList.add(board[i].toLowerCase());
    }
    cell.disabled = !!board[i] || gameOver;
  });
  if(winInfo){
    winInfo.line.forEach(i => cells[i].classList.add('win'));
  }
}

function checkWinner(bd){
  for(const line of WIN_LINES){
    const [a,b,c] = line;
    if(bd[a] && bd[a] === bd[b] && bd[a] === bd[c]){
      return { winner: bd[a], line };
    }
  }
  if(bd.every(c => c)) return { winner: 'draw', line: [] };
  return null;
}

function handleMove(i){
  if(gameOver || board[i]) return;
  board[i] = current;
  const result = checkWinner(board);
  if(result){
    finish(result);
    return;
  }
  current = current === 'X' ? 'O' : 'X';
  updateTurnUI();
  render();

  if(mode === 'ai' && current === 'O' && !gameOver){
    statusEl.textContent = "Computer is thinking...";
    setTimeout(() => {
      const move = bestMove(board);
      if(move !== undefined){
        board[move] = 'O';
        const r2 = checkWinner(board);
        if(r2){
          finish(r2);
        } else {
          current = 'X';
          updateTurnUI();
          render();
        }
      }
    }, 350);
  }
}

function updateTurnUI(){
  statusEl.textContent = current === 'X' ? "X's move" : "O's move";
  turnIndicatorEl.textContent = mode === 'ai'
    ? (current === 'X' ? 'Your turn' : "Computer's turn")
    : (current + "'s turn");
}

function finish(result){
  gameOver = true;
  if(result.winner === 'draw'){
    statusEl.textContent = "It's a draw";
    scores.D++;
    scoreDEl.textContent = scores.D;
  } else {
    statusEl.textContent = result.winner + ' wins!';
    scores[result.winner]++;
    (result.winner === 'X' ? scoreXEl : scoreOEl).textContent = scores[result.winner];
  }
  render(result.winner !== 'draw' ? result : null);
}

// Minimax AI, unbeatable, plays as 'O'
function bestMove(bd){
  let best = { score: -Infinity, index: undefined };
  for(let i=0;i<9;i++){
    if(!bd[i]){
      bd[i] = 'O';
      const score = minimax(bd, 0, false);
      bd[i] = null;
      if(score > best.score){
        best = { score, index: i };
      }
    }
  }
  return best.index;
}

function minimax(bd, depth, isMaximizing){
  const result = checkWinner(bd);
  if(result){
    if(result.winner === 'O') return 10 - depth;
    if(result.winner === 'X') return depth - 10;
    return 0;
  }
  if(isMaximizing){
    let best = -Infinity;
    for(let i=0;i<9;i++){
      if(!bd[i]){
        bd[i] = 'O';
        best = Math.max(best, minimax(bd, depth+1, false));
        bd[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for(let i=0;i<9;i++){
      if(!bd[i]){
        bd[i] = 'X';
        best = Math.min(best, minimax(bd, depth+1, true));
        bd[i] = null;
      }
    }
    return best;
  }
}

function newGame(){
  board = Array(9).fill(null);
  current = 'X';
  gameOver = false;
  statusEl.textContent = "Your move — pick a square";
  turnIndicatorEl.textContent = 'X goes first';
  render();
}

resetBtn.addEventListener('click', newGame);

modeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    modeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    mode = btn.dataset.mode;
    newGame();
  });
});

buildBoard();
render();
