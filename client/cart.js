// Cart page logic

async function loadCart() {
  const token = getToken();
  const container = document.getElementById('cart-content');
  const subtitle = document.getElementById('cart-subtitle');

  if (!token) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔒</div>
        <div class="empty-title">Sign in to view your cart</div>
        <div class="empty-desc">Your cart is waiting for you.</div>
        <a href="login.html" class="btn btn-primary">Sign In</a>
      </div>
    `;
    subtitle.textContent = '';
    return;
  }

  try {
    const res = await authFetch('/api/cart');
    const data = await res.json();
    const items = data.items || [];

    if (!items.length) {
      subtitle.textContent = 'Your cart is empty';
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🛒</div>
          <div class="empty-title">Nothing in your cart yet</div>
          <div class="empty-desc">Go add some products!</div>
          <a href="index.html" class="btn btn-primary">Browse Products</a>
        </div>
      `;
      return;
    }

    const itemCount = items.reduce((s, i) => s + i.quantity, 0);
    subtitle.textContent = `${itemCount} item${itemCount !== 1 ? 's' : ''} in your cart`;

    const total = items.reduce((s, i) => s + (i.product ? i.product.price * i.quantity : 0), 0);
    const shipping = total > 999 ? 0 : 49;

    container.innerHTML = `
      <div class="cart-layout">
        <div class="cart-items" id="cart-items-list">
          ${items.map(item => {
            if (!item.product) return '';
            const p = item.product;
            return `
              <div class="cart-item" id="cart-item-${p._id}">
                <img class="cart-item-img"
                  src="${p.image || 'https://via.placeholder.com/80x80/1c1c26/6c63ff?text=P'}"
                  alt="${p.name}"
                  onerror="this.src='https://via.placeholder.com/80x80/1c1c26/6c63ff?text=P'">
                <div class="cart-item-info">
                  <div class="cart-item-name">${p.name}</div>
                  <div class="cart-item-price">₹${p.price.toLocaleString('en-IN')}</div>
                </div>
                <div class="qty-control">
                  <button class="qty-btn" onclick="changeQty('${p._id}', ${item.quantity - 1})">−</button>
                  <span class="qty-value">${item.quantity}</span>
                  <button class="qty-btn" onclick="changeQty('${p._id}', ${item.quantity + 1})">+</button>
                </div>
                <div style="margin-left:1rem;text-align:right">
                  <div style="font-family:var(--font-mono);font-size:0.9rem;font-weight:600;margin-bottom:0.5rem">
                    ₹${(p.price * item.quantity).toLocaleString('en-IN')}
                  </div>
                  <button class="btn btn-danger btn-sm" onclick="removeItem('${p._id}')">Remove</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="cart-summary">
          <div class="summary-title">Order Summary</div>
          <div class="summary-row">
            <span>Subtotal (${itemCount} items)</span>
            <span>₹${total.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span style="color:var(--green)">${shipping === 0 ? 'FREE' : '₹' + shipping}</span>
          </div>
          ${shipping > 0 ? `
            <div style="font-size:0.75rem;color:var(--text3);margin-bottom:0.5rem">
              Add ₹${(1000 - total).toFixed(0)} more for free shipping
            </div>
          ` : ''}
          <div class="summary-total">
            <span>Total</span>
            <span>₹${(total + shipping).toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
          </div>
          <div style="margin-top:1.25rem;display:flex;flex-direction:column;gap:0.5rem">
            <button class="btn btn-primary btn-full" onclick="placeOrder()">
              Place Order →
            </button>
            <a href="index.html" class="btn btn-outline btn-full">Continue Shopping</a>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    subtitle.textContent = '';
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">⚠️</div>
        <div class="empty-title">Could not load cart</div>
        <div class="empty-desc">Check your connection and try again.</div>
      </div>
    `;
  }
}

async function changeQty(productId, newQty) {
  try {
    if (newQty <= 0) {
      await removeItem(productId);
      return;
    }
    const res = await authFetch('/api/cart/update', {
      method: 'PUT',
      body: JSON.stringify({ productId, quantity: newQty })
    });
    if (!res.ok) throw new Error('Update failed');
    loadCart();
    updateCartBadge();
  } catch {
    toast('Could not update quantity', 'error');
  }
}

async function removeItem(productId) {
  try {
    const res = await authFetch('/api/cart/remove/' + productId, { method: 'DELETE' });
    if (!res.ok) throw new Error('Remove failed');
    toast('Item removed from cart', 'info');
    loadCart();
    updateCartBadge();
  } catch {
    toast('Could not remove item', 'error');
  }
}

async function placeOrder() {
  const btn = document.querySelector('.btn-primary[onclick="placeOrder()"]');
  if (btn) { btn.disabled = true; btn.textContent = 'Placing order...'; }

  try {
    const res = await authFetch('/api/orders/place', { method: 'POST' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    toast('Order placed successfully! 🎉', 'success');
    setTimeout(() => window.location.href = 'orders.html', 1500);
  } catch (error) {
    toast(error.message || 'Order failed', 'error');
    if (btn) { btn.disabled = false; btn.textContent = 'Place Order →'; }
  }
}

loadCart();
