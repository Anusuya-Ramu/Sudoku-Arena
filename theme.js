// Run immediately - applies theme before page renders to avoid flash
(function() {
  if (localStorage.getItem('sa_theme') === 'light') {
    document.body ? document.body.classList.add('light') : 
    document.addEventListener('DOMContentLoaded', () => document.body.classList.add('light'));
  }
})();

function toggleTheme() {
  const isLight = document.body.classList.toggle('light');
  localStorage.setItem('sa_theme', isLight ? 'light' : 'dark');
  updateToggleLabel();
}

function updateToggleLabel() {
  const btn = document.getElementById('theme-btn');
  if (!btn) return;
  btn.innerHTML = document.body.classList.contains('light') ? '🌙 Dark' : '☀️ Light';
}

document.addEventListener('DOMContentLoaded', updateToggleLabel);
