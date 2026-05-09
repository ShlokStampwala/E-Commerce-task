// Product listing page logic

async function loadProducts() {
  try {
    const res = await fetch(API + '/api/products');
    const products = await res.json();

    const grid = document.getElementById('products-grid');
    const user = getUser();

    // Hide hero register btn if logged in
    if (getToken()) {
      const heroBtn = document.getElementById('hero-register-btn');
      if (heroBtn) heroBtn.style.display = 'none';
    }

    if (!products.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-icon">📦</div>
          <div class="empty-title">No products yet</div>
          <div class="empty-desc">Check back soon, or add some as admin!</div>
        </div>
      `;
      return;
    }

    grid.innerHTML = products.map(p => `
      <div class="product-card">
        <img class="product-img" src="${p.image || 'https://via.placeholder.com/300x200/1c1c26/6c63ff?text=Product'}"
          alt="${p.name}" loading="lazy"
          onerror="this.src='https://via.placeholder.com/300x200/1c1c26/6c63ff?text=Product'">
        <div class="product-body">
          <div class="product-category">${p.category || 'General'}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.description || 'Quality product, great value.'}</div>
          <div class="product-footer">
            <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
            <button class="btn btn-primary btn-sm" onclick="addToCart('${p._id}', '${p.name.replace(/'/g, "\\'")}')">
              + Cart
            </button>
          </div>
        </div>
      </div>
    `).join('');

  } catch (error) {
    document.getElementById('products-grid').innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">⚠️</div>
        <div class="empty-title">Failed to load products</div>
        <div class="empty-desc">Make sure the backend server is running.</div>
      </div>
    `;
  }
}

async function addToCart(productId, productName) {
  const token = localStorage.getItem('sc_token');

  if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  try {
    const res = await fetch(API + '/api/cart/add', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify({
        productId,
        quantity: 1
      })
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    alert(productName + " added to cart");
  } catch (err) {
    console.log(err);
    alert("Error adding to cart");
  }
}
// Initialize
loadProducts();
