async function loadLeaderboard() {
  const tbody = document.getElementById('scores');
  if (!tbody) return;

  tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--text-muted)">Loading scores...</td></tr>';

  let entries = [];

  if (typeof db !== 'undefined') {
    try {
      const snap = await db.collection('scores').orderBy('score', 'desc').limit(20).get();
      snap.forEach(doc => entries.push(doc.data()));
    } catch(e) {
      console.warn('Firestore error, using localStorage:', e);
      entries = JSON.parse(localStorage.getItem('sa_scores') || '[]');
    }
  } else {
    entries = JSON.parse(localStorage.getItem('sa_scores') || '[]');
    entries.sort((a, b) => b.score - a.score);
  }

  tbody.innerHTML = '';

  if (entries.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--text-muted)">No scores yet — be the first!</td></tr>';
    return;
  }

  entries.forEach((e, i) => {
    const rankClass = i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : '';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="rank-badge ${rankClass}">${i + 1}</span></td>
      <td style="font-weight:600">${e.player}</td>
      <td style="text-transform:capitalize">${e.difficulty}</td>
      <td>${e.time}</td>
      <td style="color:var(--accent);font-weight:700">${e.score}</td>
    `;
    tbody.appendChild(tr);
  });
}

loadLeaderboard();
