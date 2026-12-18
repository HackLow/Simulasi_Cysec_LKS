// Konfigurasi kredensial simulasi (ganti nilai placeholder sesuai kebutuhan lokal)
const ACCOUNTS = {
  staff01: { pass: 'staff123321', role: 'user' },
  admin01: { pass: 'admin890098', role: 'admin' },
  super01: { pass: 'sa12344321', role: 'superadmin' }
};

// Flag disimpan dalam bentuk Base64
const FLAG_LOG_B64 = btoa('LKS26{<In1_Fl4g_BuK4n_5iH_nJ1nG>}');
const FLAG_SA_B64  = btoa('LKS26{<5uK5e5_Ju412A_5aTu_1>}');

let logTimer = null;
let alertCounter = 0;

function hideAllViews() {
  ['pageHome', 'pageProfile', 'pageServices', 'pageLogin', 'viewUser', 'viewAdmin', 'viewSuperadmin'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
}

function navigateGuest(page) {
  hideAllViews();
  document.getElementById('navAuth').classList.add('hidden');
  document.getElementById('navGuest').classList.remove('hidden');

  ['navHome', 'navProfile', 'navServices'].forEach(id => {
    document.getElementById(id).classList.remove('active');
  });

  if (page === 'home') {
    document.getElementById('pageHome').classList.remove('hidden');
    document.getElementById('navHome').classList.add('active');
  } else if (page === 'profile') {
    document.getElementById('pageProfile').classList.remove('hidden');
    document.getElementById('navProfile').classList.add('active');
  } else if (page === 'services') {
    document.getElementById('pageServices').classList.remove('hidden');
    document.getElementById('navServices').classList.add('active');
  } else if (page === 'login') {
    document.getElementById('pageLogin').classList.remove('hidden');
    document.getElementById('loginMsg').textContent = '';
  }
  window.scrollTo(0, 0);
}

function handleLogin() {
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value;
  const msg = document.getElementById('loginMsg');

  if (!ACCOUNTS[u] || ACCOUNTS[u].pass !== p) {
    msg.textContent = 'Username atau password tidak valid.';
    return;
  }

  showRoleView(ACCOUNTS[u].role, u);
}

function showRoleView(role, username) {
  hideAllViews();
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
  window.scrollTo(0, 0);
}

function logout() {
  if (logTimer) clearInterval(logTimer);
  logTimer = null;
  document.getElementById('loginPass').value = '';
  navigateGuest('home');
}

// Generator log real-life tiap 30 detik
// Generator log dengan riwayat awal (pre-seed) agar langsung terlihat saat dibuka
function startLogGenerator() {
  const box = document.getElementById('adminLogBox');
  if (logTimer) clearInterval(logTimer);

  // Jika kotak log masih kosong, langsung isi 10 baris riwayat dari menit-menit sebelumnya
  if (!box.innerHTML.trim()) {
    const now = Date.now();
    const initialLogs = [
      { offsetMin: 18, level: 'INFO',  ip: '10.10.1.12',    msg: 'System audit daemon initialized.' },
      { offsetMin: 15, level: 'INFO',  ip: '10.10.1.24',    msg: 'GET /api/balance 200 OK' },
      { offsetMin: 12, level: 'INFO',  ip: '10.10.1.18',    msg: 'POST /api/report/export 200 OK' },
      { offsetMin: 9,  level: 'WARN',  ip: '192.168.50.77', msg: 'Multiple failed POST /login attempts detected' },
      { offsetMin: 7,  level: 'INFO',  ip: '10.10.1.31',    msg: 'GET /dashboard/summary 200 OK' },
      { offsetMin: 5,  level: 'ALERT', ip: '192.168.50.77', msg: `Unauthorized access attempt — payload_ref=${FLAG_LOG_B64}` },
      { offsetMin: 3,  level: 'INFO',  ip: '10.10.1.15',    msg: 'GET /api/balance 200 OK' },
      { offsetMin: 1,  level: 'WARN',  ip: '192.168.50.77', msg: 'Directory probe detected on /backup/' }
    ];

    initialLogs.forEach(item => {
      const ts = new Date(now - item.offsetMin * 60000).toISOString().replace('T', ' ').substring(0, 19);
      appendLog(item.level, item.ip, item.msg, ts);
      if (item.level === 'ALERT') {
        alertCounter++;
      }
    });
    document.getElementById('alertCount').textContent = alertCounter;
    appendLog('INFO', '10.10.1.12', 'Live monitoring attached.');
  }

  // Lanjut generate log baru setiap 3 detik (3000 ms)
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
  }, 3000);
}

// Mendukung timestamp kustom untuk riwayat log awal
function appendLog(level, ip, message, customTime) {
  const box = document.getElementById('adminLogBox');
  const now = customTime || new Date().toISOString().replace('T', ' ').substring(0, 19);
  const cls = level === 'ALERT' ? 'log-alert' : (level === 'WARN' ? 'log-warn' : '');
  const line = document.createElement('div');
  line.className = cls;
  line.textContent = `[${now}] ${level.padEnd(5)} ${ip.padEnd(15)} ${message}`;
  box.appendChild(line);
  box.scrollTop = box.scrollHeight;
}
