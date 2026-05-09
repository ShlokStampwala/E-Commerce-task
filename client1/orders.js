const API = "http://localhost:5000/api";

async function loadOrders() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/orders`, {
    headers: {
      "Authorization": token
    }
  });

  const data = await res.json();

  const container = document.getElementById("orders");

  if (!data || data.length === 0) {
    container.innerHTML = "<h3>No orders yet</h3>";
    return;
  }

 container.innerHTML = data.map(order => `
  <div class="card">
    <h3>Order ID: ${order._id}</h3>
    <p>Total: ₹${order.total}</p>
    <p>Status: ${order.status}</p>

    ${order.items.map(i => `
      <p>${i.name} (x${i.quantity})</p>
    `).join("")}
  </div>
`).join("");
    }

loadOrders();