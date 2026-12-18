
const ACCOUNTS = {
  staff01: { pass: '09877890', role: 'user' },
  admin01: { pass: '12344321>', role: 'admin' },
  super01: { pass: 'KDR123123', role: 'superadmin' }
};


const FLAG_LOG_B64 = btoa('LKS26{<In1_Fl4g_BuK4n_5iH_nJ1nG>}');
const FLAG_SA_B64  = btoa('LKS26{<5uK5e5_Ju412A_5aTu_1>}');

let logTimer = null;
let alertCounter = 0;

function openLoginModal() {
  document.getElementById('loginModal').classList.remove('hidden');
}
function closeLoginModal() {
  document.getElementById('loginModal').classList.add('hidden');
  document.getElementById('loginMsg').textContent = '';
}

function handleLogin() {
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value;
  const msg = document.getElementById('loginMsg');

  if (!ACCOUNTS[u] || ACCOUNTS[u].pass !== p) {
    msg.textContent = 'Username atau password tidak valid.';
    return;
  }

  closeLoginModal();
  showRoleView(ACCOUNTS[u].role, u);
}

function showRoleView(role, username) {
  ['viewGuest', 'viewUser', 'viewAdmin', 'viewSuperadmin'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById('navGuest').classList.add('hidden');
  document.getElementById('navAuth').classList.remove('hidden');
  document.getElementById('roleBadge').textContent = `${username} (${role.toUpperCase()})`;

  if (role === 'user') {
    document.getElementById('viewUser').classList.remove('hidden');
  } else if (role === 'admin') {
    document.getElementById('viewAdmin').classList.remove('hidden');
    startLogGenerator();
  } else if (role === 'superadmin') {
    document.getElementById('viewSuperadmin').classList.remove('hidden');
    document.getElementById('saToken').textContent = FLAG_SA_B64;
  }
}

function logout() {
  if (logTimer) clearInterval(logTimer);
  logTimer = null;
  ['viewUser', 'viewAdmin', 'viewSuperadmin'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById('viewGuest').classList.remove('hidden');
  document.getElementById('navAuth').classList.add('hidden');
  document.getElementById('navGuest').classList.remove('hidden');
  document.getElementById('loginPass').value = '';
}

// Generator log real-life tiap 30 detik
function startLogGenerator() {
  const box = document.getElementById('adminLogBox');
  if (!box.innerHTML.trim()) appendLog('INFO', '10.10.1.12', 'Admin dashboard monitoring started.');
  if (logTimer) clearInterval(logTimer);

  logTimer = setInterval(() => {
    const roll = Math.random();
    if (roll < 0.55) {
      appendLog('INFO', '10.10.1.' + Math.floor(Math.random() * 40 + 10), 'GET /api/balance 200 OK');
    } else if (roll < 0.8) {
      appendLog('WARN', '192.168.50.77', 'Multiple failed POST /login attempts detected');
    } else {
      alertCounter++;
      document.getElementById('alertCount').textContent = alertCounter;
      appendLog('ALERT', '192.168.50.77', `Unauthorized access attempt — payload_ref=${FLAG_LOG_B64}`);
    }
  }, 30000);
}

function appendLog(level, ip, message) {
  const box = document.getElementById('adminLogBox');
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
  const cls = level === 'ALERT' ? 'log-alert' : (level === 'WARN' ? 'log-warn' : '');
  const line = document.createElement('div');
  line.className = cls;
  line.textContent = `[${now}] ${level.padEnd(5)} ${ip.padEnd(15)} ${message}`;
  box.appendChild(line);
  box.scrollTop = box.scrollHeight;
}
