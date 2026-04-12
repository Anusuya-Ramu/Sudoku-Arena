// Puzzle generation using backtracking + hole punching

function generateSolved() {
  const b = Array.from({length:9}, () => Array(9).fill(0));
  fillBoard(b);
  return b;
}

function fillBoard(b) {
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (b[i][j] === 0) {
        const nums = shuffle([1,2,3,4,5,6,7,8,9]);
        for (const n of nums) {
          if (isValidPlacement(b, i, j, n)) {
            b[i][j] = n;
            if (fillBoard(b)) return true;
            b[i][j] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isValidPlacement(b, r, c, n) {
  for (let i = 0; i < 9; i++) {
    if (b[r][i] === n || b[i][c] === n) return false;
    const br = 3 * Math.floor(r / 3) + Math.floor(i / 3);
    const bc = 3 * Math.floor(c / 3) + i % 3;
    if (b[br][bc] === n) return false;
  }
  return true;
}

function createPuzzle(difficulty) {
  const solved = generateSolved();
  const puzzle = solved.map(r => [...r]);
  const holes = { easy: 30, medium: 45, hard: 55 }[difficulty] || 45;

  let removed = 0;
  const cells = shuffle([...Array(81).keys()]);
  for (const idx of cells) {
    if (removed >= holes) break;
    const r = Math.floor(idx / 9), c = idx % 9;
    const val = puzzle[r][c];
    puzzle[r][c] = 0;
    if (!hasUniqueSolution(puzzle)) {
      puzzle[r][c] = val; // restore if ambiguous
    } else {
      removed++;
    }
  }
  return { puzzle, solved };
}

function hasUniqueSolution(board) {
  const b = board.map(r => [...r]);
  let count = 0;
  function solve(b) {
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (b[i][j] === 0) {
          for (let n = 1; n <= 9; n++) {
            if (isValidPlacement(b, i, j, n)) {
              b[i][j] = n;
              solve(b);
              b[i][j] = 0;
            }
          }
          return;
        }
      }
    }
    count++;
  }
  solve(b);
  return count === 1;
}

// ---- Grid DOM ----
let solution = null;
let prefilled = [];

function buildGrid() {
  const grid = document.getElementById('grid');
  if (!grid) return;
  grid.innerHTML = '';
  prefilled = [];
  for (let i = 0; i < 81; i++) {
    const r = Math.floor(i / 9);
    const c = i % 9;
    const inp = document.createElement('input');
    inp.maxLength = 1;
    inp.setAttribute('data-idx', i);
    inp.addEventListener('input', onCellInput);
    inp.addEventListener('keydown', onCellKey);
    // thick border after cols 3 and 6 (c=2, c=5)
    if (c === 2 || c === 5) inp.classList.add('box-right');
    // thick border after rows 3 and 6 (r=2, r=5)
    if (r === 2 || r === 5) inp.classList.add('box-bottom');
    grid.appendChild(inp);
  }
}

function onCellInput(e) {
  const val = e.target.value;
  if (!/^[1-9]$/.test(val)) {
    e.target.value = '';
    return;
  }
  const idx = parseInt(e.target.getAttribute('data-idx'));
  const r = Math.floor(idx / 9), c = idx % 9;
  if (solution && parseInt(val) !== solution[r][c]) {
    e.target.classList.add('error');
    window._mistakes = (window._mistakes || 0) + 1;
    const el = document.getElementById('mistakes');
    if (el) el.textContent = window._mistakes;
    if (window._mistakes >= 3) {
      setTimeout(() => showToast('Game over! Too many mistakes.'), 100);
    }
  } else {
    e.target.classList.remove('error');
    checkWin();
  }
}

function onCellKey(e) {
  if (e.key === 'Backspace' || e.key === 'Delete') {
    e.target.value = '';
    e.target.classList.remove('error');
  }
}

function loadPuzzle(puzzle, sol) {
  solution = sol;
  window._mistakes = 0;
  const el = document.getElementById('mistakes');
  if (el) el.textContent = '0';
  const inputs = document.querySelectorAll('#grid input');
  prefilled = [];
  for (let i = 0; i < 81; i++) {
    const r = Math.floor(i / 9), c = i % 9;
    inputs[i].value = puzzle[r][c] || '';
    inputs[i].classList.remove('prefilled', 'error');
    if (puzzle[r][c]) {
      inputs[i].classList.add('prefilled');
      inputs[i].readOnly = true;
      prefilled.push(i);
    } else {
      inputs[i].readOnly = false;
    }
  }
}

function getBoard() {
  const inputs = document.querySelectorAll('#grid input');
  const b = [];
  for (let i = 0; i < 9; i++) {
    b.push([]);
    for (let j = 0; j < 9; j++) {
      b[i].push(parseInt(inputs[i*9+j].value) || 0);
    }
  }
  return b;
}

function setBoard(b) {
  const inputs = document.querySelectorAll('#grid input');
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      if (!prefilled.includes(i*9+j)) {
        inputs[i*9+j].value = b[i][j] || '';
        inputs[i*9+j].classList.remove('error');
      }
    }
  }
}

function checkWin() {
  if (!solution) return;
  const inputs = document.querySelectorAll('#grid input');
  for (let i = 0; i < 81; i++) {
    const r = Math.floor(i / 9), c = i % 9;
    if (parseInt(inputs[i].value) !== solution[r][c]) return;
  }
  stopTimer();
  const modal = document.getElementById('win-modal');
  const msg = document.getElementById('win-msg');
  if (msg) msg.textContent = 'You completed it in ' + document.getElementById('timer').textContent;
  if (modal) modal.classList.add('show');
}

function solveSudoku() {
  if (solution) {
    setBoard(solution);
    stopTimer();
  }
}

buildGrid();
