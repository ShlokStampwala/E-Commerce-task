const API = "http://localhost:5000/api";

async function loadCart() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/cart`, {
    headers: {
      "Authorization": token
    }
  });

  const data = await res.json();

  const container = document.getElementById("cart");

  if (!data || !data.items || data.items.length === 0) {
    container.innerHTML = "<h3>Your cart is empty</h3>";
    return;
  }

  container.innerHTML = data.items.map(item => `
    <div class="card">
      <h3>Product ID: ${item.productId}</h3>
      <p>Quantity: ${item.quantity}</p>
    </div>
  `).join("");
}

// 🧾 Place Order
async function placeOrder() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}/orders/place`, {
    method: "POST",
    headers: {
      "Authorization": token
    }
  });

  const data = await res.json();
  alert(data.msg);

  loadCart(); // refresh cart
}

loadCart();