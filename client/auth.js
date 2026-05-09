// Shared auth utilities & configuration

// ⚠️ Update this to your deployed backend URL
const API = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:5000'
  : 'https://your-render-backend-url.onrender.com'; // <-- Replace with your Render URL

function getToken() {
  return localStorage.getItem('sc_token');
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('sc_user') || '{}');
  } catch {
    return {};
  }
}

function logout() {
  localStorage.removeItem('sc_token');
  localStorage.removeItem('sc_user');

  alert("Logged out successfully");

  window.location.href = "login.html";
}

function toast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✓', error: '✕', info: 'i' };
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span style="font-weight:700;font-size:0.8rem">${icons[type]}</span> ${message}`;
  container.appendChild(t);

  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(100%)';
    t.style.transition = 'all 0.3s ease';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

async function authFetch(url, options = {}) {
  const token = getToken();
  return fetch(API + url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
      ...(options.headers || {})
    }
  });
}

// Update nav based on auth state
function initNav() {
  const token = localStorage.getItem('sc_token');
  const user = JSON.parse(localStorage.getItem('sc_user') || '{}');

  const loginBtn = document.getElementById('login-nav-btn');
  const logoutBtn = document.getElementById('logout-btn');
  const userNameNav = document.getElementById('user-name-nav');

  if (token && user.name) {
    if (loginBtn) loginBtn.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
    if (userNameNav) userNameNav.textContent = user.name;
  } else {
    if (loginBtn) loginBtn.style.display = 'inline-block';
    if (logoutBtn) logoutBtn.style.display = 'none';
  }
}
// Update cart count badge in nav
async function updateCartBadge() {
  const token = getToken();
  if (!token) return;

  try {
    const res = await authFetch('/api/cart');
    const data = await res.json();
    const count = (data.items || []).reduce((s, i) => s + i.quantity, 0);
    const badge = document.getElementById('nav-cart-count');
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  } catch {}
}

// Auto-run on every page
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  updateCartBadge();
});
// 🌗 Theme Toggle Logic

function toggleTheme() {
  const body = document.body;
  body.classList.toggle('dark');

  const isDark = body.classList.contains('dark');

  // Save preference
  localStorage.setItem('theme', isDark ? 'dark' : 'light');

  // Change icon
  const btn = document.getElementById('theme-btn');
  if (btn) btn.textContent = isDark ? '☀️' : '🌙';
}

// Load saved theme on page load
function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  const btn = document.getElementById('theme-btn');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    if (btn) btn.textContent = '☀️';
  } else {
    if (btn) btn.textContent = '🌙';
  }
}
