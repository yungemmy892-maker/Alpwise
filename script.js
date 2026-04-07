
// ── UTILITIES ──
const fmt = n => '₦' + Math.round(n).toLocaleString();

// ── VALIDATION ──
const validation = {
  email: (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),
  password: (p) => p.length >= 8,
  passwordStrength: (p) => {
    let strength = 0;
    if (/[a-z]/.test(p)) strength++;
    if (/[A-Z]/.test(p)) strength++;
    if (/[0-9]/.test(p)) strength++;
    if (/[^a-zA-Z0-9]/.test(p)) strength++;
    return strength;
  },
  amount: (a) => !isNaN(a) && parseFloat(a) > 0,
  name: (n) => n.trim().length >= 2
};

// ── STORAGE ──
const storage = {
  save: () => {
    try {
      localStorage.setItem('alpwise-state', JSON.stringify(state));
    } catch (err) {
      console.error('Storage save error:', err);
    }
  },
  load: () => {
    try {
      const saved = localStorage.getItem('alpwise-state');
      if (saved) {
        const parsed = JSON.parse(saved);
        state.user = parsed.user || state.user;
        state.transactions = parsed.transactions || state.transactions;
        state.nextId = parsed.nextId || state.nextId;
        state.filter = parsed.filter || state.filter;
      }
    } catch (err) {
      console.error('Storage load error:', err);
    }
  },
  clear: () => {
    try {
      localStorage.removeItem('alpwise-state');
    } catch (err) {
      console.error('Storage clear error:', err);
    }
  }
};

// ── STATE ──
let state = {
  user: { firstName: 'Chidi', lastName: 'Okafor', email: 'chidi@business.com' },
  transactions: [
    { id: 1, type: 'income',  amount: 150000, desc: 'Client Invoice #043', category: 'Consulting', date: '2026-04-07' },
    { id: 2, type: 'expense', amount: 85000,  desc: 'Office Rent',         category: 'Rent',       date: '2026-04-06' },
    { id: 3, type: 'expense', amount: 12500,  desc: 'NEPA Bill',           category: 'Utilities',  date: '2026-04-05' },
    { id: 4, type: 'income',  amount: 200000, desc: 'Consulting Fee',      category: 'Consulting', date: '2026-04-04' },
    { id: 5, type: 'expense', amount: 35000,  desc: 'Staff Salary',        category: 'Salaries',   date: '2026-04-03' },
    { id: 6, type: 'income',  amount: 75000,  desc: 'Product Sales',       category: 'Sales',      date: '2026-03-28' },
    { id: 7, type: 'expense', amount: 18000,  desc: 'Transport',           category: 'Transport',  date: '2026-03-25' },
    { id: 8, type: 'income',  amount: 120000, desc: 'Freelance Project',   category: 'Freelance',  date: '2026-03-20' },
  ],
  filter: 'all',
  nextId: 9,
  charts: {}
};
 
// ── NAVIGATION ──
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
  closeSidebar();

  // Mobile nav highlight
  const appPages = ['dashboard','transactions','reports','settings'];
  const isApp = appPages.includes(id);
  const mobileNav = document.querySelector('.mobile-nav');
  if (mobileNav) mobileNav.style.display = isApp ? 'block' : 'none';
  document.querySelectorAll('.mob-nav-item').forEach(b => b.classList.remove('active'));
  const mobMap = {dashboard:'mob-dash',transactions:'mob-txn',reports:'mob-rep',settings:'mob-set'};
  if (mobMap[id]) {
    const navEl = document.getElementById(mobMap[id]);
    if (navEl) navEl.classList.add('active');
  }

  if (id === 'dashboard') renderDashboard();
  if (id === 'transactions') renderTransactions();
  if (id === 'reports') renderReports();
}

function toggleSidebar() {
  document.querySelectorAll('.sidebar').forEach(s => s.classList.toggle('open'));
  const overlay = document.getElementById('sidebar-overlay');
  if (overlay) overlay.classList.toggle('open');
}

function closeSidebar() {
  document.querySelectorAll('.sidebar').forEach(s => s.classList.remove('open'));
  const overlay = document.getElementById('sidebar-overlay');
  if (overlay) overlay.classList.remove('open');
}

// ── MODALS ──
function openModal(id) {
  document.getElementById(id).classList.add('open');
  if (id === 'add-txn-modal') {
    const dateEl = document.getElementById('txn-date');
    if (dateEl) dateEl.valueAsDate = new Date();
  }
}

function closeModal(id) { 
  document.getElementById(id).classList.remove('open');
  if (id === 'add-txn-modal') {
    const alert = document.getElementById('txn-alert');
    if (alert) alert.classList.remove('show');
  }
  if (id === 'delete-confirm-modal') {
    document.getElementById('delete-confirm-text').value = '';
  }
}

document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); });
});

// ── LOADING STATES ──
function setLoading(btnElement, isLoading) {
  if (!btnElement) return;
  if (isLoading) {
    btnElement.setAttribute('disabled', 'true');
    btnElement.setAttribute('data-original-text', btnElement.textContent);
    btnElement.textContent = '⏳ Loading...';
  } else {
    btnElement.removeAttribute('disabled');
    btnElement.textContent = btnElement.getAttribute('data-original-text') || 'Submit';
  }
}

// ── FORM VALIDATION ──
function validateEmail(el, msg = '') {
  const email = el.value.trim();
  const isValid = validation.email(email);
  showFieldError(el, isValid ? '' : msg || 'Invalid email address');
  return isValid;
}

function validatePassword(el, msg = '') {
  const pass = el.value;
  const isValid = validation.password(pass);
  showFieldError(el, isValid ? '' : msg || 'Password must be at least 8 characters');
  return isValid;
}

function validateAmount(el) {
  const amount = el.value;
  const isValid = validation.amount(amount);
  showFieldError(el, isValid ? '' : 'Must be a positive number');
  return isValid;
}

function validateName(el) {
  const name = el.value;
  const isValid = validation.name(name);
  showFieldError(el, isValid ? '' : 'Name must be at least 2 characters');
  return isValid;
}

function showFieldError(el, error) {
  if (!el) return; // Exit silently if element doesn't exist
  if (error) {
    el.style.borderColor = 'var(--red)';
    el.setAttribute('title', error);
  } else {
    el.style.borderColor = '';
    el.removeAttribute('title');
  }
}

function createAlertElement(id, container) {
  const alertEl = document.createElement('div');
  alertEl.id = id;
  alertEl.className = 'alert';
  const modal = document.getElementById(container);
  if (modal) {
    const modalContent = modal.querySelector('.modal');
    if (modalContent) modalContent.insertBefore(alertEl, modalContent.firstChild);
  }
  return alertEl;
}
 
// ── TRANSACTIONS ──
function addTransaction() {
  const typeEl = document.getElementById('txn-type');
  const amountEl = document.getElementById('txn-amount');
  const descEl = document.getElementById('txn-desc');
  const categoryEl = document.getElementById('txn-category');
  const dateEl = document.getElementById('txn-date');
  let alertEl = document.getElementById('txn-alert');
  if (!alertEl) alertEl = createAlertElement('txn-alert', 'add-txn-modal');

  const type = typeEl.value;
  const amount = amountEl.value;
  const desc = descEl.value.trim();
  const category = categoryEl.value;
  const date = dateEl.value;

  let isValid = true;
  if (!validateAmount(amountEl)) isValid = false;
  if (!desc) { showFieldError(descEl, 'Description is required'); isValid = false; }
  if (!date) { showFieldError(dateEl, 'Date is required'); isValid = false; }

  if (!isValid) {
    showAlert(alertEl, 'error', 'Please fill in all fields correctly.');
    return;
  }

  state.transactions.unshift({ 
    id: state.nextId++, 
    type, 
    amount: parseFloat(amount), 
    desc, 
    category, 
    date 
  });
  storage.save();

  amountEl.value = '';
  descEl.value = '';
  closeModal('add-txn-modal');
  renderDashboard();
  renderTransactions();
  showAlert(alertEl, 'success', 'Transaction added!');
}

function deleteTransaction(id) {
  state.transactions = state.transactions.filter(t => t.id !== id);
  storage.save();
  renderDashboard();
  renderTransactions();
  renderReports();
}
 
// ── DASHBOARD ──
function renderDashboard() {
  try {
    const income = state.transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
    const expenses = state.transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
    const balance = income - expenses;

    const statBalanceEl = document.getElementById('stat-balance');
    const statIncomeEl = document.getElementById('stat-income');
    const statExpensesEl = document.getElementById('stat-expenses');
    
    if (statBalanceEl) statBalanceEl.textContent = fmt(balance);
    if (statIncomeEl) statIncomeEl.textContent = fmt(income);
    if (statExpensesEl) statExpensesEl.textContent = fmt(expenses);

    // Recent
    const el = document.getElementById('recent-txns');
    const recent = state.transactions.slice(0,5);
    if (!el) return;
    
    if (!recent.length) { 
      el.innerHTML = '<div class="empty-state"><div class="es-icon">💳</div><p>No transactions yet.</p></div>'; 
      return; 
    }
    el.innerHTML = recent.map(t => `
      <div class="mini-txn" style="padding:12px 0;border-bottom:1px solid var(--border);margin:0 4px;">
        <div class="mini-txn-icon" style="background:${t.type==='income'?'var(--accent-dim)':'var(--red-dim)'};">
          ${t.type==='income'?'💰':'💸'}
        </div>
        <div class="mini-txn-info">
          <div class="mini-txn-name">${t.desc}</div>
          <div class="mini-txn-date">${t.category} · ${t.date}</div>
        </div>
        <div class="mini-txn-amt ${t.type==='income'?'c-green':'c-red'}">${t.type==='income'?'+':'-'}${fmt(t.amount)}</div>
      </div>`).join('');

    // Bar chart
    if (window.Chart && state.transactions.length > 0) {
      renderDashboardChart(income, expenses, balance);
    } else {
      const maxVal = Math.max(income, expenses, 1);
      const chartEl = document.getElementById('dash-bar-chart');
      if (chartEl) {
        chartEl.innerHTML = `
          <div class="bar-row"><div class="bar-label" style="font-size:11px;color:var(--accent);">Income</div><div class="bar-track"><div class="bar-fill" style="width:${income/maxVal*100}%;background:var(--accent);"></div></div><div class="bar-val">${fmt(income)}</div></div>
          <div class="bar-row"><div class="bar-label" style="font-size:11px;color:var(--red);">Exp.</div><div class="bar-track"><div class="bar-fill" style="width:${expenses/maxVal*100}%;background:var(--red);"></div></div><div class="bar-val">${fmt(expenses)}</div></div>
          <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;color:var(--text2);">Net profit</span>
            <span style="font-size:16px;font-weight:700;color:${balance>=0?'var(--accent)':'var(--red)'};">${fmt(balance)}</span>
          </div>`;
      }
    }

    const greetingEl = document.getElementById('dash-greeting');
    if (greetingEl) {
      const hour = new Date().getHours();
      const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
      greetingEl.textContent = `${greet}, ${state.user.firstName || 'there'} 👋`;
    }
  } catch (err) {
    console.error('renderDashboard error:', err);
  }
}
// ── CHART.JS INTEGRATION ──
function renderDashboardChart(income, expenses, balance) {
  const chartContainer = document.getElementById('dash-bar-chart');
  chartContainer.innerHTML = '<canvas id="dashboard-chart" style="max-height:300px;"></canvas>';
  const canvas = document.getElementById('dashboard-chart');
  if (!canvas || !window.Chart) return;
  
  // Destroy previous chart if exists
  if (state.charts.dashboard) {
    state.charts.dashboard.destroy();
  }

  const ctx = canvas.getContext('2d');
  state.charts.dashboard = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Income', 'Expenses'],
      datasets: [{
        label: 'Amount',
        data: [income, expenses],
        backgroundColor: ['#00e5a0', '#ff5f5f'],
        borderColor: ['#00ffb3', '#ff7f7f'],
        borderWidth: 2,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (v) => fmt(v),
            color: '#8a92a6'
          },
          grid: { color: 'rgba(255,255,255,0.07)', drawBorder: false }
        },
        x: {
          ticks: { color: '#8a92a6' },
          grid: { display: false }
        }
      }
    }
  });
}
 
// ── TRANSACTIONS LIST ──
function filterTxns(f, btn) {
  state.filter = f;
  storage.save();
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTransactions();
}
 
function renderTransactions() {
  const search = (document.getElementById('txn-search')?.value || '').toLowerCase();
  let txns = state.transactions.filter(t => {
    if (state.filter !== 'all' && t.type !== state.filter) return false;
    if (search && !t.desc.toLowerCase().includes(search) && !t.category.toLowerCase().includes(search)) return false;
    return true;
  });
 
  const countEl = document.getElementById('txn-count');
  if (countEl) countEl.textContent = txns.length + ' record' + (txns.length !== 1 ? 's' : '');
 
  const isMobile = window.innerWidth <= 768;
 
  // Table view (desktop)
  const el = document.getElementById('txn-list');
  // Card view (mobile)
  const cardsEl = document.getElementById('txn-cards');
 
  if (el) el.style.display = isMobile ? 'none' : 'block';
  if (cardsEl) cardsEl.style.display = isMobile ? 'block' : 'none';
 
  if (!txns.length) {
    const empty = '<div class="empty-state"><div class="es-icon">💸</div><p>No transactions found.</p></div>';
    if (el) el.innerHTML = empty;
    if (cardsEl) cardsEl.innerHTML = empty;
    return;
  }
 
  if (el) {
    el.innerHTML = `<table class="txn-table" style="width:100%;">
      <thead><tr>
        <th>Description</th><th>Type</th><th>Category</th><th>Date</th><th style="text-align:right;">Amount</th><th></th>
      </tr></thead>
      <tbody>${txns.map(t=>`<tr>
        <td style="font-weight:500;">${t.desc}</td>
        <td><span class="txn-type-badge ${t.type}">${t.type==='income'?'↑ Income':'↓ Expense'}</span></td>
        <td><span class="category-badge">${t.category}</span></td>
        <td style="color:var(--text2);font-size:13px;">${t.date}</td>
        <td style="text-align:right;font-weight:600;color:${t.type==='income'?'var(--accent)':'var(--red)'};">${t.type==='income'?'+':'-'}${fmt(t.amount)}</td>
        <td><button class="btn-icon" onclick="deleteTransaction(${t.id})" title="Delete">🗑</button></td>
      </tr>`).join('')}</tbody>
    </table>`;
  }
 
  if (cardsEl) {
    cardsEl.innerHTML = txns.map(t=>`
      <div style="display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid var(--border);">
        <div style="width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;background:${t.type==='income'?'var(--accent-dim)':'var(--red-dim)'};">
          ${t.type==='income'?'💰':'💸'}
        </div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.desc}</div>
          <div style="font-size:11px;color:var(--text2);margin-top:2px;">${t.category} · ${t.date}</div>
        </div>
        <div style="text-align:right;flex-shrink:0;">
          <div style="font-size:14px;font-weight:700;color:${t.type==='income'?'var(--accent)':'var(--red)'};">${t.type==='income'?'+':'-'}${fmt(t.amount)}</div>
          <button class="btn-icon" onclick="deleteTransaction(${t.id})" style="margin-top:4px;padding:4px 6px;font-size:12px;">🗑</button>
        </div>
      </div>`).join('');
  }
}
 
// ── REPORTS ──
function initReportMonths() {
  const sel = document.getElementById('report-month');
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const now = new Date();
  sel.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const val = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
    const label = `${months[d.getMonth()]} ${d.getFullYear()}`;
    sel.innerHTML += `<option value="${val}">${label}</option>`;
  }
}
 
function renderReports() {
  const month = document.getElementById('report-month')?.value || '';
  const txns = state.transactions.filter(t => t.date.startsWith(month));
  const income = txns.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
  const expenses = txns.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
  const profit = income - expenses;
 
  document.getElementById('rep-income').textContent = fmt(income);
  document.getElementById('rep-expenses').textContent = fmt(expenses);
  const profEl = document.getElementById('rep-profit');
  profEl.textContent = fmt(profit);
  profEl.style.color = profit >= 0 ? 'var(--accent)' : 'var(--red)';
 
  // Category breakdown
  const catEl = document.getElementById('rep-categories');
  const expTxns = txns.filter(t=>t.type==='expense');
  if (!expTxns.length) { catEl.innerHTML = '<div class="empty-state"><div class="es-icon">📂</div><p>No expense data.</p></div>'; }
  else {
    const cats = {};
    expTxns.forEach(t => { cats[t.category] = (cats[t.category]||0) + t.amount; });
    const sorted = Object.entries(cats).sort((a,b)=>b[1]-a[1]);
    const maxCat = sorted[0][1];
    catEl.innerHTML = sorted.map(([cat,amt]) => `
      <div class="bar-row">
        <div class="bar-label" style="width:80px;text-align:left;font-size:12px;">${cat}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${amt/maxCat*100}%;background:var(--red);"></div></div>
        <div class="bar-val">${fmt(amt)}</div>
      </div>`).join('');
  }
 
  // Txn list for month
  const repTxnEl = document.getElementById('rep-txn-list');
  if (!txns.length) { repTxnEl.innerHTML = '<div class="empty-state"><div class="es-icon">📋</div><p>No transactions this month.</p></div>'; }
  else {
    repTxnEl.innerHTML = txns.map(t=>`
      <div class="mini-txn" style="padding:10px 0;border-bottom:1px solid var(--border);">
        <div class="mini-txn-icon" style="background:${t.type==='income'?'var(--accent-dim)':'var(--red-dim)'};">${t.type==='income'?'💰':'💸'}</div>
        <div class="mini-txn-info"><div class="mini-txn-name">${t.desc}</div><div class="mini-txn-date">${t.category} · ${t.date}</div></div>
        <div class="mini-txn-amt ${t.type==='income'?'c-green':'c-red'}">${t.type==='income'?'+':'-'}${fmt(t.amount)}</div>
      </div>`).join('');
  }
}
 
// ── AUTH ──
function doSignup() {
  try {
    const fnEl = document.getElementById('signup-fname');
    const lnEl = document.getElementById('signup-lname');
    const emailEl = document.getElementById('signup-email');
    const passEl = document.getElementById('signup-pass');
    const pass2El = document.getElementById('signup-pass2');
    const alertEl = document.getElementById('signup-alert');

    if (!fnEl || !lnEl || !emailEl || !passEl || !pass2El) {
      console.error('Form elements not found');
      return;
    }

    const fn = fnEl.value.trim();
    const ln = lnEl.value.trim();
    const email = emailEl.value.trim();
    const pass = passEl.value;
    const pass2 = pass2El.value;

    let isValid = true;
    if (!fn) { showFieldError(fnEl, 'First name required'); isValid = false; }
    if (!ln) { showFieldError(lnEl, 'Last name required'); isValid = false; }
    if (!email) { showFieldError(emailEl, 'Email required'); isValid = false; }
    if (!pass) { showFieldError(passEl, 'Password required'); isValid = false; }
    if (!pass2) { showFieldError(pass2El, 'Confirm password required'); isValid = false; }

    if (isValid) {
      if (!validation.email(email)) { showFieldError(emailEl, 'Invalid email'); isValid = false; }
      if (!validation.password(pass)) { showFieldError(passEl, 'Min 8 characters'); isValid = false; }
      if (pass !== pass2) { showFieldError(pass2El, 'Passwords must match'); isValid = false; }
    }

    if (!isValid) {
      showAlert(alertEl, 'error', 'Please correct the errors above.');
      return;
    }

    state.user = { firstName: fn, lastName: ln, email };
    storage.save();
    updateUserUI();
    showPage('dashboard');
  } catch (err) {
    console.error('Signup error:', err);
    alert('Error during signup: ' + err.message);
  }
}

function doLogin() {
  try {
    const emailEl = document.getElementById('login-email');
    const passEl = document.getElementById('login-pass');
    const alertEl = document.getElementById('login-alert');

    if (!emailEl || !passEl) {
      console.error('Form elements not found');
      return;
    }

    const email = emailEl.value.trim();
    const pass = passEl.value;

    if (!email || !pass) { 
      showAlert(alertEl, 'error', 'Please enter your email and password.');
      return; 
    }

    if (!validation.email(email)) {
      showFieldError(emailEl, 'Invalid email');
      showAlert(alertEl, 'error', 'Invalid email format.');
      return;
    }

    state.user.email = email;
    storage.save();
    updateUserUI();
    showPage('dashboard');
  } catch (err) {
    console.error('Login error:', err);
    alert('Error during login: ' + err.message);
  }
}

function requestPasswordReset() {
  const emailEl = document.getElementById('reset-email');
  const alertEl = document.getElementById('reset-alert');
  const email = emailEl.value.trim();

  if (!validateEmail(emailEl)) {
    showAlert(alertEl, 'error', 'Please enter a valid email.');
    return;
  }

  showAlert(alertEl, 'success', 'Reset link sent! Check your email.');
  setTimeout(() => showPage('login'), 2000);
}

function changePassword() {
  const currentEl = document.getElementById('set-current-pass');
  const newEl = document.getElementById('set-new-pass');
  const confirmEl = document.getElementById('set-confirm-pass');
  const alertEl = document.getElementById('pwd-alert');

  const current = currentEl.value;
  const newPass = newEl.value;
  const confirm = confirmEl.value;

  let isValid = true;
  if (!current) { showFieldError(currentEl, 'Required'); isValid = false; }
  if (!validatePassword(newEl)) isValid = false;
  if (!confirm) { showFieldError(confirmEl, 'Required'); isValid = false; }

  if (!isValid) {
    showAlert(alertEl, 'error', 'Please correct the errors above.');
    return;
  }

  if (newPass !== confirm) {
    showFieldError(confirmEl, 'Passwords must match');
    showAlert(alertEl, 'error', 'New passwords do not match.');
    return;
  }

  showAlert(alertEl, 'success', 'Password updated successfully!');
  currentEl.value = '';
  newEl.value = '';
  confirmEl.value = '';
  setTimeout(() => alertEl.classList.remove('show'), 3000);
}

function doLogout() {
  storage.clear();
  state.transactions = [];
  state.nextId = 1;
  showPage('landing');
}

function confirmDeleteAccount() {
  const confirmText = document.getElementById('delete-confirm-text').value.trim().toUpperCase();
  if (confirmText !== 'DELETE') {
    alert('Please type "DELETE" to confirm.');
    return;
  }
  storage.clear();
  state = { user: {}, transactions: [], filter: 'all', nextId: 1, charts: {} };
  closeModal('delete-confirm-modal');
  showPage('landing');
}

function saveProfile() {
  const fnEl = document.getElementById('set-fname');
  const lnEl = document.getElementById('set-lname');
  const emailEl = document.getElementById('set-email');

  if (!validateName(fnEl) || !validateName(lnEl) || !validateEmail(emailEl)) {
    return;
  }

  state.user.firstName = fnEl.value.trim();
  state.user.lastName = lnEl.value.trim();
  state.user.email = emailEl.value.trim();
  storage.save();
  updateUserUI();

  const s = document.getElementById('settings-success');
  s.classList.add('show');
  setTimeout(()=>s.classList.remove('show'), 3000);
}

function updateUserUI() {
  const initials = (state.user.firstName?.[0] || '') + (state.user.lastName?.[0] || '');
  document.querySelectorAll('.avatar').forEach(a => a.textContent = initials.toUpperCase() || '?');
  document.querySelectorAll('.user-name').forEach(e => e.textContent = (state.user.firstName || 'User') + ' ' + (state.user.lastName || ''));
  document.querySelectorAll('.user-email').forEach(e => e.textContent = state.user.email || '');
}

function showAlert(el, type, msg) {
  if (!el) return; // Exit silently if element doesn't exist
  el.className = `alert ${type} show`;
  el.textContent = msg;
  setTimeout(()=>el.classList.remove('show'), 4000);
}
 
// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  try {
    storage.load();
    
    // Only initialize if elements exist
    if (document.getElementById('report-month')) {
      initReportMonths();
    }
    
    if (document.getElementById('stat-balance')) {
      renderDashboard();
    }
    
    if (document.getElementById('txn-list')) {
      renderTransactions();
    }
    
    if (document.getElementById('rep-income')) {
      renderReports();
    }
    
    updateUserUI();

    // Hide mobile nav on landing initially
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileNav) mobileNav.style.display = 'none';

    // Re-render transactions on resize (table ↔ cards)
    window.addEventListener('resize', () => {
      const activePage = document.querySelector('.page.active');
      if (activePage?.id === 'transactions') renderTransactions();
    });

    // Add transaction modal alert element if missing
    if (!document.getElementById('txn-alert')) {
      createAlertElement('txn-alert', 'add-txn-modal');
    }
  } catch (err) {
    console.error('Initialization error:', err);
  }
});