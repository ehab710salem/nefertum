// admin.js – Nefertum Admin Dashboard Script

// --------------------
// Sidebar Active Link Handling
// --------------------
document.addEventListener("DOMContentLoaded", () => {
  const sidebarLinks = document.querySelectorAll(".sidebar ul li a");
  sidebarLinks.forEach(link => {
    if (link.href === window.location.href) {
      link.parentElement.classList.add("active");
    } else {
      link.parentElement.classList.remove("active");
    }
  });
});

// --------------------
// Dashboard Stats (Simulated Dynamic Data)
// --------------------
function updateDashboardStats() {
  const orders = document.querySelector(".overview .card:nth-child(1) .num");
  const sales = document.querySelector(".overview .card:nth-child(2) .num");
  const products = document.querySelector(".overview .card:nth-child(3) .num");
  const customers = document.querySelector(".overview .card:nth-child(4) .num");

  // Example of dynamic updates
  orders.textContent = Math.floor(Math.random() * 200) + 100;
  sales.textContent = (Math.random() * 20000 + 5000).toFixed(2);
  products.textContent = Math.floor(Math.random() * 50) + 20;
  customers.textContent = Math.floor(Math.random() * 150) + 60;
}

// Refresh stats every 10 seconds
setInterval(updateDashboardStats, 10000);

// --------------------
// Product Management Page
// --------------------
if (window.location.pathname.includes("admin-products.html")) {
  const productTable = document.querySelector("#productTable tbody");
  const addProductBtn = document.querySelector("#addProductBtn");
  const productForm = document.querySelector("#productForm");

  // Load mock data
  const products = [
    { id: 1, name: "Pharaonic Lotus", price: 120, stock: 15 },
    { id: 2, name: "Royal Rose", price: 90, stock: 10 },
    { id: 3, name: "Nile Jasmine", price: 110, stock: 12 }
  ];

  function renderProducts() {
    productTable.innerHTML = "";
    products.forEach(p => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.price} EGP</td>
        <td>${p.stock}</td>
        <td>
          <button class="edit-btn" data-id="${p.id}">Edit</button>
          <button class="delete-btn" data-id="${p.id}">Delete</button>
        </td>
      `;
      productTable.appendChild(row);
    });
  }

  // Add new product
  addProductBtn?.addEventListener("click", () => {
    const name = document.querySelector("#name").value.trim();
    const price = parseFloat(document.querySelector("#price").value);
    const stock = parseInt(document.querySelector("#stock").value);

    if (!name || isNaN(price) || isNaN(stock)) {
      alert("Please fill in all fields correctly.");
      return;
    }

    const newProduct = {
      id: products.length + 1,
      name,
      price,
      stock
    };

    products.push(newProduct);
    renderProducts();
    productForm.reset();
  });

  // Delete product
  document.addEventListener("click", e => {
    if (e.target.classList.contains("delete-btn")) {
      const id = parseInt(e.target.dataset.id);
      const index = products.findIndex(p => p.id === id);
      if (index !== -1) {
        products.splice(index, 1);
        renderProducts();
      }
    }
  });

  renderProducts();
}

// --------------------
// Orders Management
// --------------------
if (window.location.pathname.includes("admin-orders.html")) {
  const ordersTable = document.querySelector("#ordersTable tbody");

  const orders = [
    { id: 101, customer: "Ahmed", total: 240, status: "Pending" },
    { id: 102, customer: "Mona", total: 320, status: "Shipped" },
    { id: 103, customer: "Sara", total: 150, status: "Delivered" }
  ];

  function renderOrders() {
    ordersTable.innerHTML = "";
    orders.forEach(o => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${o.id}</td>
        <td>${o.customer}</td>
        <td>${o.total} EGP</td>
        <td>${o.status}</td>
        <td>
          <select class="status-select" data-id="${o.id}">
            <option ${o.status === "Pending" ? "selected" : ""}>Pending</option>
            <option ${o.status === "Shipped" ? "selected" : ""}>Shipped</option>
            <option ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
          </select>
        </td>
      `;
      ordersTable.appendChild(row);
    });
  }

  document.addEventListener("change", e => {
    if (e.target.classList.contains("status-select")) {
      const id = parseInt(e.target.dataset.id);
      const newStatus = e.target.value;
      const order = orders.find(o => o.id === id);
      if (order) {
        order.status = newStatus;
      }
    }
  });

  renderOrders();
}

// --------------------
// Admin Login Simulation
// --------------------
if (window.location.pathname.includes("admin-login.html")) {
  const loginForm = document.querySelector("#loginForm");
  loginForm?.addEventListener("submit", e => {
    e.preventDefault();
    const user = document.querySelector("#username").value;
    const pass = document.querySelector("#password").value;

    if (user === "admin" && pass === "1234") {
      alert("Welcome Admin!");
      window.location.href = "admin-dashboard.html";
    } else {
      alert("Invalid credentials!");
    }
  });
}
// Reports Page - Chart.js Integration
if (document.getElementById("salesChart")) {
  const ctx = document.getElementById("salesChart");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      datasets: [{
        label: "Monthly Sales (EGP)",
        data: [900, 1200, 1500, 1700, 2000, 2300, 2500, 2800, 2600, 3000, 3200, 3500],
        backgroundColor: "rgba(39, 174, 96, 0.7)",
        borderColor: "#27ae60",
        borderWidth: 1,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Sales (EGP)"
          }
        }
      }
    }
  });
}
// ===============================
// admin.js
// ===============================

// Firebase initialization
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ===============================
// Admin Panel Logic
// ===============================

// Select DOM elements
const form = document.getElementById("productForm");
const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");
const imageInput = document.getElementById("productImage");
const descInput = document.getElementById("productDescription");
const productList = document.getElementById("productList");

// ===============================
// Add New Product
// ===============================
async function addProduct(e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const image = imageInput.value.trim();
    const description = descInput.value.trim();

    if (!name || !price || !image || !description) {
        alert("Please fill all fields.");
        return;
    }

    try {
        await addDoc(collection(db, "products"), {
            name,
            price,
            image,
            description,
            createdAt: new Date().toISOString()
        });

        alert("✅ Product added successfully!");
        form.reset();
        loadProducts();
    } catch (error) {
        console.error("Error adding product: ", error);
    }
}

// ===============================
// Load All Products
// ===============================
async function loadProducts() {
    productList.innerHTML = "<p>Loading...</p>";

    try {
        const querySnapshot = await getDocs(collection(db, "products"));
        productList.innerHTML = "";

        querySnapshot.forEach((docSnap) => {
            const product = docSnap.data();
            const id = docSnap.id;

            const item = document.createElement("div");
            item.classList.add("product-item");
            item.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p><strong>Price:</strong> $${product.price}</p>
                <button onclick="editProduct('${id}', '${product.name}', '${product.price}', '${product.image}', '${product.description}')">✏️ Edit</button>
                <button onclick="deleteProduct('${id}')">🗑️ Delete</button>
            `;
            productList.appendChild(item);
        });

    } catch (error) {
        console.error("Error loading products:", error);
    }
}

// ===============================
// Delete Product
// ===============================
async function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
        await deleteDoc(doc(db, "products", id));
        alert("🗑️ Product deleted successfully!");
        loadProducts();
    } catch (error) {
        console.error("Error deleting product:", error);
    }
}

// ===============================
// Edit Product
// ===============================
async function editProduct(id, name, price, image, description) {
    nameInput.value = name;
    priceInput.value = price;
    imageInput.value = image;
    descInput.value = description;

    const saveBtn = document.createElement("button");
    saveBtn.textContent = "💾 Save Changes";
    saveBtn.type = "button";
    saveBtn.classList.add("save-btn");
    form.appendChild(saveBtn);

    saveBtn.onclick = async () => {
        try {
            await updateDoc(doc(db, "products", id), {
                name: nameInput.value.trim(),
                price: parseFloat(priceInput.value),
                image: imageInput.value.trim(),
                description: descInput.value.trim(),
                updatedAt: new Date().toISOString()
            });

            alert("✅ Product updated successfully!");
            form.reset();
            saveBtn.remove();
            loadProducts();
        } catch (error) {
            console.error("Error updating product:", error);
        }
    };
}

// ===============================
// Initialize
// ===============================
form.addEventListener("submit", addProduct);
window.deleteProduct = deleteProduct;
window.editProduct = editProduct;

// Load products when admin page opens
loadProducts();
