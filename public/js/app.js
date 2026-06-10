// ── State ──────────────────────────────────────────────────
let allProducts = [];
let cart = JSON.parse(localStorage.getItem('shopiq_cart') || '[]');
let currentCategory = 'all';
let currentSort = '';
let currentSearch = '';
let chatHistory = [];
let isTyping = false;

// ── Init ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  fetchProducts();
  updateCartUI();
});

// ── Products ────────────────────────────────────────────────
async function fetchProducts(category = 'all', sort = '', search = '') {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = `<div class="loading-state"><div class="spinner"></div><p>Loading products...</p></div>`;

  let url = `/api/products?`;
  if (category !== 'all') url += `category=${category}&`;
  if (sort) url += `sort=${sort}&`;
  if (search) url += `search=${encodeURIComponent(search)}&`;

  try {
    const res = await fetch(url);
    allProducts = await res.json();
    renderProducts(allProducts);
  } catch (e) {
    grid.innerHTML = `<div class="loading-state"><p>Failed to load products. Is the server running?</p></div>`;
  }
}

function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!products.length) {
    grid.innerHTML = `<div class="loading-state"><p>No products found.</p></div>`;
    return;
  }

  grid.innerHTML = products.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.04}s" onclick="viewProduct(${p.id})">
      <div class="card-img-wrap">
        <img class="card-img" src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <p class="card-category">${p.category} · ${p.subcategory || ''}</p>
        <p class="card-name">${p.name}</p>
        <div class="card-rating">
          <span class="stars">${starRating(p.rating)}</span>
          <span>${p.rating} (${p.reviews})</span>
        </div>
        <div class="card-footer">
          <div class="card-price">
            <span class="price-current">Rs. ${p.price.toLocaleString()}</span>
            ${p.originalPrice ? `<span class="price-original">Rs. ${p.originalPrice.toLocaleString()}</span>` : ''}
          </div>
          <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${p.id})" title="Add to cart">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function starRating(r) {
  const full = Math.floor(r);
  const half = r % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
}

function filterCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  fetchProducts(cat, currentSort, currentSearch);
}

function sortProducts(sort) {
  currentSort = sort;
  fetchProducts(currentCategory, sort, currentSearch);
}

function searchProducts(q) {
  currentSearch = q;
  clearTimeout(window._searchTimer);
  window._searchTimer = setTimeout(() => {
    fetchProducts(currentCategory, currentSort, q);
  }, 300);
}

function viewProduct(id) {
  const p = allProducts.find(x => x.id === id);
  if (!p) return;
  // Highlight and scroll to product, or just add to cart with a toast
  showToast(`Viewing: ${p.name}`);
}

// ── Cart ────────────────────────────────────────────────────
function addToCart(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`✓ ${product.name} added to bag`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) return removeFromCart(id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('shopiq_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const countEl = document.getElementById('cartCount');
  if (total > 0) {
    countEl.textContent = total;
    countEl.style.display = 'flex';
  } else {
    countEl.style.display = 'none';
  }
  document.getElementById('cartItemCount').textContent = `${total} item${total !== 1 ? 's' : ''}`;
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  const isOpen = sidebar.classList.contains('open');

  if (isOpen) {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  } else {
    renderCartItems();
    sidebar.classList.add('open');
    overlay.classList.add('open');
  }
}

function renderCartItems() {
  const el = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const freeShip = document.getElementById('freeShipping');

  if (!cart.length) {
    el.innerHTML = `<div class="cart-empty"><span>🛍</span><p>Your bag is empty</p><small>Add some items to get started</small></div>`;
    footer.style.display = 'none';
    return;
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">Rs. ${item.price.toLocaleString()}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join('');

  document.getElementById('cartSubtotal').textContent = `Rs. ${subtotal.toLocaleString()}`;
  freeShip.style.display = subtotal >= 3000 ? 'block' : 'none';
  footer.style.display = 'block';
}

function checkout() {
  cart = [];
  saveCart();
  updateCartUI();
  toggleCart();
  document.getElementById('checkoutOverlay').classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkoutOverlay').classList.remove('open');
}

// ── Chat ────────────────────────────────────────────────────
function openChat() {
  document.getElementById('chatWindow').classList.add('open');
  document.getElementById('chatOverlay').classList.add('open');
  document.getElementById('chatFab').style.display = 'none';
  document.getElementById('chatInput').focus();
}

function closeChat() {
  document.getElementById('chatWindow').classList.remove('open');
  document.getElementById('chatOverlay').classList.remove('open');
  document.getElementById('chatFab').style.display = 'flex';
}

function sendSuggestion(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg || isTyping) return;

  input.value = '';
  appendMsg(msg, 'user');

  chatHistory.push({ role: 'user', content: msg });

  showTyping();
  isTyping = true;
  document.getElementById('sendBtn').disabled = true;

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: msg, history: chatHistory.slice(-10) })
    });

    const data = await res.json();

    removeTyping();
    isTyping = false;
    document.getElementById('sendBtn').disabled = false;

    if (data.error) {
      appendMsg('Sorry, something went wrong. Please try again.', 'bot');
      return;
    }

    const reply = data.reply;
    chatHistory.push({ role: 'assistant', content: reply });
    appendMsg(reply, 'bot', true);

  } catch (e) {
    removeTyping();
    isTyping = false;
    document.getElementById('sendBtn').disabled = false;
    appendMsg('Connection error. Please check the server.', 'bot');
  }
}

function appendMsg(text, role, parseProducts = false) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';

  if (parseProducts && role === 'bot') {
    bubble.innerHTML = formatBotMessage(text);
  } else {
    bubble.textContent = text;
  }

  div.appendChild(bubble);
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function formatBotMessage(text) {
  // Parse [PRODUCT:ID:Name] tags into clickable chips
  const regex = /\[PRODUCT:(\d+):([^\]]+)\]/g;
  let formatted = text.replace(/\n/g, '<br>');

  const productIds = [];
  let match;
  const tempRegex = /\[PRODUCT:(\d+):([^\]]+)\]/g;
  while ((match = tempRegex.exec(text)) !== null) {
    productIds.push({ id: parseInt(match[1]), name: match[2] });
  }

  // Replace tags with chips
  formatted = formatted.replace(regex, (full, id, name) => {
    const product = allProducts.find(p => p.id === parseInt(id));
    if (product) {
      return `<a class="product-chip" onclick="scrollToProduct(${id}); addToCart(${id})">
        <img class="chip-img" src="${product.image}" alt="${product.name}">
        <span class="chip-name">${product.name}</span>
        <span class="chip-price">Rs.${product.price.toLocaleString()}</span>
      </a>`;
    }
    return `<strong>${name}</strong>`;
  });

  return formatted;
}

function scrollToProduct(id) {
  closeChat();
  setTimeout(() => {
    const cards = document.querySelectorAll('.product-card');
    const idx = allProducts.findIndex(p => p.id === id);
    if (cards[idx]) {
      cards[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
      cards[idx].style.borderColor = 'var(--accent)';
      setTimeout(() => { cards[idx].style.borderColor = ''; }, 2000);
    }
  }, 300);
}

function showTyping() {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg bot typing-indicator';
  div.id = 'typingIndicator';
  div.innerHTML = `<div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

// ── Toast ────────────────────────────────────────────────────
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}
