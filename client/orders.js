// Orders page logic

const STATUS_COLORS = {
  pending:    { badge: 'badge-amber', label: 'Pending' },
  processing: { badge: 'badge-accent', label: 'Processing' },
  shipped:    { badge: 'badge-accent', label: 'Shipped' },
  delivered:  { badge: 'badge-green', label: 'Delivered' },
  cancelled:  { badge: 'badge-red', label: 'Cancelled' }
};

async function loadOrders() {
  const token = getToken();
  const container = document.getElementById('orders-content');

  if (!token) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔒</div>
        <div class="empty-title">Sign in to view your orders</div>
        <a href="login.html" class="btn btn-primary" style="margin-top:0.5rem">Sign In</a>
      </div>
    `;
    return;
  }

  try {
    const res = await authFetch('/api/orders');
    const orders = await res.json();

    if (!orders.length) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📋</div>
          <div class="empty-title">No orders yet</div>
          <div class="empty-desc">Once you place an order, it'll appear here.</div>
          <a href="index.html" class="btn btn-primary">Start Shopping</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="orders-list">
        ${orders.map(order => {
          const status = STATUS_COLORS[order.status] || STATUS_COLORS.pending;
          const date = new Date(order.createdAt).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric'
          });

          return `
            <div class="order-card">
              <div class="order-header">
                <div>
                  <div class="order-id">Order #${order._id.slice(-8).toUpperCase()}</div>
                  <div class="order-date">${date}</div>
                </div>
                <div style="display:flex;align-items:center;gap:0.75rem">
                  <span class="badge ${status.badge}">${status.label}</span>
                  <span class="order-total">₹${order.totalPrice.toLocaleString('en-IN', {minimumFractionDigits:2})}</span>
                </div>
              </div>
              <div class="order-items">
                ${order.items.map(item => `
                  <div class="order-item">
                    <span>${item.name}</span>
                    <span>×${item.quantity} &nbsp; ₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } catch (error) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">⚠️</div>
        <div class="empty-title">Could not load orders</div>
        <div class="empty-desc">Please try again later.</div>
      </div>
    `;
  }
}

loadOrders();
