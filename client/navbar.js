// navbar.js

async function loadNavbar() {
  const res = await fetch('navbar.html');
  const data = await res.text();
  document.getElementById('navbar-container').innerHTML = data;

  // After loading → init auth
  initNav();
  updateCartBadge();
}