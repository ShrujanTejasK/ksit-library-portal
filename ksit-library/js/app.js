// ═══════════════════════════════════════════
// KSIT Library Portal — App Bootstrap
// ═══════════════════════════════════════════

// ── Global State ───────────────────────────
const State = {
  theme: localStorage.getItem('ksit-theme') || 'light',
  wishlist: JSON.parse(localStorage.getItem('ksit-wishlist') || '[]'),
  currentPage: 'home',
  notifications: [
    { id:1, text:'Your book "OS" is overdue!', time:'2h ago', read:false, type:'warning' },
    { id:2, text:'New arrivals: 150+ books added', time:'1d ago', read:false, type:'info' },
    { id:3, text:'Book Fair on May 28!', time:'2d ago', read:true, type:'event' }
  ]
};

// ── Theme ───────────────────────────────────
function initTheme() {
  document.documentElement.setAttribute('data-theme', State.theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.innerHTML = State.theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  State.theme = State.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('ksit-theme', State.theme);
  document.documentElement.setAttribute('data-theme', State.theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.innerHTML = State.theme === 'dark' ? '☀️' : '🌙';
  showToast(State.theme === 'dark' ? '🌙 Dark mode on' : '☀️ Light mode on', 'info');
}

// ── Router ──────────────────────────────────
const PAGES = ['home','books','digital','dashboard','seats','fines','ai','contact'];

function navigate(page) {
  if (!PAGES.includes(page)) page = 'home';
  State.currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) { el.classList.add('active'); el.scrollIntoView({ behavior: 'instant', block: 'start' }); }
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === page);
  });
  window.scrollTo(0,0);
  closeMobileMenu();
  initPage(page);
}

function initPage(page) {
  if (page === 'home') renderHome();
  else if (page === 'books') renderBooks();
  else if (page === 'digital') renderDigital();
  else if (page === 'dashboard') renderDashboard();
  else if (page === 'seats') renderSeats();
  else if (page === 'fines') renderFines();
  else if (page === 'ai') renderAI();
  else if (page === 'contact') renderContact();
  setTimeout(() => observeReveal(), 100);
}

// ── Mobile Menu ─────────────────────────────
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('menu-toggle');
  menu.classList.toggle('open');
  btn.innerHTML = menu.classList.contains('open') ? '✕' : '☰';
}
function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn = document.getElementById('menu-toggle');
  if (menu) { menu.classList.remove('open'); }
  if (btn) btn.innerHTML = '☰';
}

// ── Notifications ───────────────────────────
function toggleNotifications() {
  const panel = document.getElementById('notif-panel');
  panel.classList.toggle('open');
  if (panel.classList.contains('open')) renderNotifications();
}

function renderNotifications() {
  const list = document.getElementById('notif-list');
  const unread = State.notifications.filter(n => !n.read);
  State.notifications.forEach(n => n.read = true);
  updateNotifBadge();
  list.innerHTML = State.notifications.map(n => `
    <div class="notif-item ${n.type}">
      <div class="notif-icon">${n.type==='warning'?'⚠️':n.type==='info'?'ℹ️':'🎉'}</div>
      <div class="notif-body">
        <p>${n.text}</p>
        <span class="text-xs text-muted">${n.time}</span>
      </div>
    </div>`).join('');
}

function updateNotifBadge() {
  const badge = document.getElementById('notif-badge');
  const count = State.notifications.filter(n => !n.read).length;
  if (badge) { badge.textContent = count; badge.style.display = count > 0 ? 'flex' : 'none'; }
}

// ── Wishlist ────────────────────────────────
function toggleWishlist(bookId) {
  const idx = State.wishlist.indexOf(bookId);
  if (idx === -1) { State.wishlist.push(bookId); showToast('💖 Added to wishlist', 'success'); }
  else { State.wishlist.splice(idx, 1); showToast('💔 Removed from wishlist', 'info'); }
  localStorage.setItem('ksit-wishlist', JSON.stringify(State.wishlist));
  updateWishlistBadge();
  document.querySelectorAll(`.wish-btn[data-id="${bookId}"]`).forEach(btn => {
    btn.classList.toggle('active', State.wishlist.includes(bookId));
    btn.textContent = State.wishlist.includes(bookId) ? '❤️' : '🤍';
  });
}

function updateWishlistBadge() {
  const badge = document.getElementById('wish-badge');
  if (badge) { badge.textContent = State.wishlist.length; badge.style.display = State.wishlist.length > 0 ? 'flex' : 'none'; }
}

// ── Toast ────────────────────────────────────
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = { success:'✅', error:'❌', info:'ℹ️', warning:'⚠️' };
  toast.innerHTML = `<span>${icons[type]||'ℹ️'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0'; toast.style.transform='translateX(40px)'; toast.style.transition='all 0.3s'; setTimeout(()=>toast.remove(),300); }, 3000);
}

// ── Scroll Reveal ────────────────────────────
function observeReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ── Counter Animation ────────────────────────
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target.toLocaleString(); clearInterval(timer); return; }
    el.textContent = Math.floor(start).toLocaleString();
  }, 16);
}

// ── Reserve Seat ─────────────────────────────
function reserveSeat(num) {
  showToast(`🪑 Seat ${num} reserved successfully!`, 'success');
  const seat = document.querySelector(`.seat[data-num="${num}"]`);
  if (seat) { seat.className = 'seat reserved'; seat.title = 'Reserved (You)'; }
}

// ── Init ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateNotifBadge();
  updateWishlistBadge();
  navigate('home');

  // Nav links
  document.querySelectorAll('.nav-link, [data-page]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const page = el.dataset.page;
      if (page) navigate(page);
    });
  });

  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  // Notifications
  document.getElementById('notif-btn')?.addEventListener('click', (e) => { e.stopPropagation(); toggleNotifications(); });
  document.addEventListener('click', (e) => {
    const panel = document.getElementById('notif-panel');
    if (panel && !panel.contains(e.target) && e.target.id !== 'notif-btn') panel.classList.remove('open');
  });

  // Mobile menu
  document.getElementById('menu-toggle')?.addEventListener('click', toggleMobileMenu);
});
