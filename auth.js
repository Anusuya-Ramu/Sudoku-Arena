function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function hashPassword(pass) {
  let hash = 0;
  for (let i = 0; i < pass.length; i++) {
    hash = ((hash << 5) - hash) + pass.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString(36);
}

function signup() {
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const pass    = document.getElementById('password').value;
  const confirm = document.getElementById('confirm').value;

  if (!name)                { showToast('⚠ Please enter your display name'); return; }
  if (!email.includes('@')) { showToast('⚠ Invalid email address'); return; }
  if (pass.length < 6)      { showToast('⚠ Password must be at least 6 characters'); return; }
  if (pass !== confirm)     { showToast('⚠ Passwords do not match'); return; }

  const users = JSON.parse(localStorage.getItem('sa_users') || '{}');
  if (users[email])         { showToast('⚠ Account already exists'); return; }

  // Save user with their name
  users[email] = { hash: hashPassword(pass), name: name, created: Date.now() };
  localStorage.setItem('sa_users', JSON.stringify(users));

  // Auto login after signup
  localStorage.setItem('sa_session', JSON.stringify({ email, name, loginTime: Date.now() }));
  showToast('✓ Welcome, ' + name + '! Redirecting...');
  setTimeout(() => window.location = 'index.html', 1200);
}

function login() {
  const email = document.getElementById('email').value.trim();
  const pass  = document.getElementById('password').value;

  if (!email || !pass) { showToast('⚠ Please fill in all fields'); return; }

  const users = JSON.parse(localStorage.getItem('sa_users') || '{}');
  if (!users[email] || users[email].hash !== hashPassword(pass)) {
    showToast('✗ Invalid email or password'); return;
  }

  // Get their saved name
  const name = users[email].name || email.split('@')[0];
  localStorage.setItem('sa_session', JSON.stringify({ email, name, loginTime: Date.now() }));
  showToast('✓ Welcome back, ' + name + '!');
  setTimeout(() => window.location = 'index.html', 1000);
}

function googleLogin() {
  showToast('Google login requires Firebase Auth setup');
}

function goSignup(e) {
  if (e) e.preventDefault();
  window.location = 'signup.html';
}

function logout() {
  localStorage.removeItem('sa_session');
  window.location = 'login.html';
}

function getSession() {
  return JSON.parse(localStorage.getItem('sa_session') || 'null');
}
