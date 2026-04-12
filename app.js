let timerInterval = null;
let elapsedSeconds = 0;
let currentDifficulty = 'medium';

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function setDifficulty(diff, btn) {
  currentDifficulty = diff;
  document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const label = document.getElementById('diff-label');
  if (label) label.textContent = diff.charAt(0).toUpperCase() + diff.slice(1);
}

function startGame() {
  stopTimer();
  elapsedSeconds = 0;
  updateTimerDisplay();
  window._mistakes = 0;
  const el = document.getElementById('mistakes');
  if (el) el.textContent = '0';
  const { puzzle, solved } = createPuzzle(currentDifficulty);
  loadPuzzle(puzzle, solved);
  startTimer();
}

function startTimer() {
  timerInterval = setInterval(() => { elapsedSeconds++; updateTimerDisplay(); }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function updateTimerDisplay() {
  const m = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
  const s = String(elapsedSeconds % 60).padStart(2, '0');
  const el = document.getElementById('timer');
  if (el) el.textContent = m + ':' + s;
}

async function saveScore() {
  const session = JSON.parse(localStorage.getItem('sa_session') || 'null');

  if (!session || !session.name) {
    showToast('⚠ Please login to save your score');
    setTimeout(() => window.location = 'login.html', 1500);
    return;
  }

  const mistakes  = window._mistakes || 0;
  const timeScore = Math.max(0, 1000 - elapsedSeconds * 2 - mistakes * 50);
  const entry = {
    player:     session.name,
    email:      session.email,
    difficulty: currentDifficulty,
    time:       document.getElementById('timer').textContent,
    seconds:    elapsedSeconds,
    score:      timeScore,
    date:       Date.now()
  };

  // Save to Firestore
  if (typeof db !== 'undefined') {
    try {
      await db.collection('scores').add(entry);
      showToast('✓ Score saved! ' + session.name + ': ' + timeScore + ' pts');
      return;
    } catch(e) {
      console.warn('Firestore failed, saving locally:', e);
    }
  }

  // Fallback: localStorage
  const entries = JSON.parse(localStorage.getItem('sa_scores') || '[]');
  entries.push(entry);
  entries.sort((a, b) => b.score - a.score);
  localStorage.setItem('sa_scores', JSON.stringify(entries.slice(0, 100)));
  showToast('✓ Score saved locally! ' + session.name + ': ' + timeScore + ' pts');
}

function closeModal() {
  const modal = document.getElementById('win-modal');
  if (modal) modal.classList.remove('show');
}

window.addEventListener('load', () => {
  const session = JSON.parse(localStorage.getItem('sa_session') || 'null');
  const nameEl  = document.getElementById('player-name');
  if (nameEl && session) nameEl.textContent = '👤 ' + session.name;
  startGame();
});
