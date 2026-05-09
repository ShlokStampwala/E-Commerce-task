const API = "http://localhost:5000/api";

async function loadProducts() {
  const res = await fetch(`${API}/products`);
  const data = await res.json();

  const container = document.getElementById("products");

  container.innerHTML = data.map(p => `
    <div class="card">
      <img src="${p.image}" />
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart('${p._id}')">Add to Cart</button>
    </div>
  `).join("");
}

async function addToCart(id) {
  const token = localStorage.getItem("token");

  await fetch(`${API}/cart/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify({
      productId: id,
      quantity: 1
    })
  });

  alert("Added to cart");
}

loadProducts();