const API = "http://localhost:5000/api";

// Load products
async function loadProducts() {
  const res = await fetch(`${API}/products`);
  const data = await res.json();

  const container = document.getElementById("products");

  container.innerHTML = data.map(p => `
    <div class="card">
      <img src="${p.image}" />
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="deleteProduct('${p._id}')">Delete</button>
    </div>
  `).join("");
}

// Add product
async function addProduct() {
  const token = localStorage.getItem("token");

  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const image = document.getElementById("image").value;
  const description = document.getElementById("desc").value;

  const res = await fetch(`${API}/products/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify({ name, price, image, description })
  });

  const data = await res.json();
  alert(data.msg);

  loadProducts();
}

// Delete product
async function deleteProduct(id) {
  const token = localStorage.getItem("token");

  await fetch(`${API}/products/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": token
    }
  });

  alert("Deleted");
  loadProducts();
}

loadProducts();