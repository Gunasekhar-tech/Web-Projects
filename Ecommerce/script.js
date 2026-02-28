let allProducts = [];
let cart = JSON.parse(localStorage.getItem('megaStoreCart')) || [];

// 1. Fetching Data
async function init() {
    try {
        const response = await fetch('https://dummyjson.com/products?limit=100');
        const data = await response.json();
        allProducts = data.products;

        populateCategories();
        renderUI(allProducts);
        updateCartUI();
        document.getElementById('loader').style.display = 'none';
    } catch (err) {
        console.error("Error fetching data:", err);
    }
}


function populateCategories() {
    const filter = document.getElementById('categoryFilter');
    // Extract unique categories from our product list
    const categories = ['all', ...new Set(allProducts.map(p => p.category))];

    filter.innerHTML = categories.map(cat => `
                <option value="${cat}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
            `).join('');
}

// 3. Render Product Cards
function renderUI(list) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = list.map(p => `
                <div class="card">
                    <span class="badge">${p.category}</span>
                    <img src="${p.thumbnail}" alt="${p.title}" loading="lazy">
                    <h3>${p.title}</h3>
                    <div class="rating">★ ${p.rating}</div>
                    <div class="price-row">
                        <span class="price">$${p.price}</span>
                    </div>
                    <button class="btn-add" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            `).join('');
}


function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    const inCart = cart.find(item => item.id === id);
    if (inCart) {
        inCart.qty++;
    } else {
        cart.push({
            ...product,
            qty: 1
        });
    }
    saveCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

function saveCart() {
    localStorage.setItem('megaStoreCart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const totalPrice = document.getElementById('totalPrice');

    cartCount.innerText = cart.reduce((sum, item) => sum + item.qty, 0);

    cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.thumbnail}">
                    <div style="flex:1">
                        <p style="font-size:14px; font-weight:bold;">${item.title}</p>
                        <p style="font-size:12px;">$${item.price} x ${item.qty}</p>
                    </div>
                    <button onclick="removeFromCart(${item.id})" style="color:red; border:none; background:none; cursor:pointer;">&times;</button>
                </div>
            `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    totalPrice.innerText = `$${total.toFixed(2)}`;
}


function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryTerm = document.getElementById('categoryFilter').value;

    const filtered = allProducts.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm);
        const matchesCategory = categoryTerm === 'all' || p.category === categoryTerm;
        return matchesSearch && matchesCategory;
    });

    renderUI(filtered);
}

document.getElementById('searchInput').addEventListener('input', applyFilters);
document.getElementById('categoryFilter').addEventListener('change', applyFilters);

function toggleCart() {
    document.getElementById('sidebar').classList.toggle('open');
}

init();