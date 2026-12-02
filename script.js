/* ==========================================================================
   1. SAMPLE GROCERY PRODUCT DATA
   ========================================================================== */
const PRODUCTS = [
  {
    id: 1,
    name: "Organic Hass Avocados",
    category: "Fruits & Vegetables",
    weight: "2 pcs (350g)",
    price: 149,
    mrp: 189,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Farm Fresh Baby Spinach",
    category: "Fruits & Vegetables",
    weight: "250 g",
    price: 45,
    mrp: 60,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Vine Ripened Cherry Tomatoes",
    category: "Fruits & Vegetables",
    weight: "200 g",
    price: 59,
    mrp: 75,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    name: "Fresh Alphonso Mangoes",
    category: "Fruits & Vegetables",
    weight: "1 kg (4-5 pcs)",
    price: 299,
    mrp: 360,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    name: "A2 Pure Cow Milk",
    category: "Dairy & Breakfast",
    weight: "1 Litre",
    price: 78,
    mrp: 85,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    name: "Artisanal Sourdough Bread",
    category: "Dairy & Breakfast",
    weight: "400 g",
    price: 110,
    mrp: 130,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 7,
    name: "Free-Range Brown Eggs",
    category: "Dairy & Breakfast",
    weight: "Pack of 6",
    price: 89,
    mrp: 105,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 8,
    name: "Greek Natural Yogurt",
    category: "Dairy & Breakfast",
    weight: "400 g",
    price: 95,
    mrp: 110,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 9,
    name: "Durum Wheat Penne Pasta",
    category: "Pantry & Staples",
    weight: "500 g",
    price: 125,
    mrp: 150,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 10,
    name: "Extra Virgin Olive Oil",
    category: "Pantry & Staples",
    weight: "500 ml",
    price: 499,
    mrp: 620,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 11,
    name: "Himalayan Pink Salt Chips",
    category: "Snacks & Beverages",
    weight: "150 g",
    price: 60,
    mrp: 70,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 12,
    name: "Cold Pressed Valencia Orange Juice",
    category: "Snacks & Beverages",
    weight: "250 ml",
    price: 85,
    mrp: 99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=500&q=80"
  }
];

const CATEGORIES = [
  { name: "All", icon: "layout-grid" },
  { name: "Fruits & Vegetables", icon: "apple" },
  { name: "Dairy & Breakfast", icon: "milk" },
  { name: "Pantry & Staples", icon: "utensils" },
  { name: "Snacks & Beverages", icon: "coffee" }
];

/* ==========================================================================
   2. APPLICATION STATE & LOCALSTORAGE
   ========================================================================== */
const CART_STORAGE_KEY = "quickkart_ai_cart_v1";

let state = {
  selectedCategory: "All",
  searchQuery: "",
  // Load saved cart from localStorage or initialize empty array
  cart: JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || []
};

function saveCartToStorage() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
}

/* ==========================================================================
   3. INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  renderCategories();
  renderProducts();
  updateCartUI();
  setupEventListeners();
});

/* ==========================================================================
   4. RENDER CATEGORIES & PRODUCTS
   ========================================================================== */
function renderCategories() {
  const categoryList = document.getElementById("categoryList");
  categoryList.innerHTML = CATEGORIES.map(cat => `
    <button 
      class="category-pill ${state.selectedCategory === cat.name ? "active" : ""}" 
      onclick="selectCategory('${cat.name}')"
    >
      <i data-lucide="${cat.icon}"></i>
      <span>${cat.name}</span>
    </button>
  `).join("");
  lucide.createIcons();
}

function renderProducts() {
  const productGrid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");
  const countBadge = document.getElementById("productCountBadge");

  // Filter products by category AND search query
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory =
      state.selectedCategory === "All" || product.category === state.selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  countBadge.textContent = `${filteredProducts.length} items`;

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    lucide.createIcons();
    return;
  }

  emptyState.classList.add("hidden");

  productGrid.innerHTML = filteredProducts.map(product => {
    const cartItem = state.cart.find(item => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    return `
      <article class="product-card">
        <div>
          <div class="product-img-wrap">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="eta-badge">⚡ 10 MINS</span>
          </div>
          <span class="product-category-tag">${product.category}</span>
          <h3 class="product-title">${product.name}</h3>
          <div class="product-meta">
            <span>${product.weight}</span>
            <span class="rating-badge">★ ${product.rating}</span>
          </div>
        </div>

        <div class="product-bottom">
          <div class="price-box">
            <span class="price">₹${product.price}</span>
            <span class="mrp">₹${product.mrp}</span>
          </div>

          ${
            quantity === 0
              ? `<button class="add-btn" onclick="addToCart(${product.id})">ADD</button>`
              : `<div class="qty-control">
                  <button onclick="updateQuantity(${product.id}, -1)">−</button>
                  <span>${quantity}</span>
                  <button onclick="updateQuantity(${product.id}, 1)">+</button>
                </div>`
          }
        </div>
      </article>
    `;
  }).join("");
}

/* ==========================================================================
   5. FILTER & SEARCH HANDLERS
   ========================================================================== */
function selectCategory(categoryName) {
  state.selectedCategory = categoryName;
  document.getElementById("activeCategoryLabel").textContent =
    categoryName === "All" ? "Showing all fresh essentials" : `Filtered by ${categoryName}`;
  document.getElementById("productSectionTitle").textContent =
    categoryName === "All" ? "Popular Near You" : categoryName;

  renderCategories();
  renderProducts();
}

function resetFilters() {
  state.selectedCategory = "All";
  state.searchQuery = "";
  document.getElementById("searchInput").value = "";
  document.getElementById("clearSearchBtn").classList.add("hidden");
  selectCategory("All");
}

function scrollToProducts() {
  document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
}

/* ==========================================================================
   6. CART OPERATIONS & AUTOMATIC CALCULATIONS
   ========================================================================== */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingItem = state.cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  saveCartToStorage();
  renderProducts();
  updateCartUI();
  showToast(`Added "${product.name}" to cart`);
}

function updateQuantity(productId, delta) {
  const itemIndex = state.cart.findIndex(item => item.id === productId);
  if (itemIndex === -1) return;

  state.cart[itemIndex].quantity += delta;

  if (state.cart[itemIndex].quantity <= 0) {
    state.cart.splice(itemIndex, 1);
  }

  saveCartToStorage();
  renderProducts();
  updateCartUI();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCartToStorage();
  renderProducts();
  updateCartUI();
}

function calculateTotals() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // Free delivery for orders ₹199 and above
  const deliveryFee = subtotal === 0 ? 0 : subtotal >= 199 ? 0 : 25;
  const handlingFee = subtotal === 0 ? 0 : 5;
  const grandTotal = subtotal + deliveryFee + handlingFee;

  return { totalItems, subtotal, deliveryFee, handlingFee, grandTotal };
}

function updateCartUI() {
  const { totalItems, subtotal, deliveryFee, handlingFee, grandTotal } = calculateTotals();

  // Update Navbar Cart Button
  document.getElementById("navCartCount").textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;
  document.getElementById("navCartTotal").textContent = `₹${grandTotal}`;

  // Update Cart Drawer Body
  const cartContainer = document.getElementById("cartItemsContainer");
  const cartFooter = document.getElementById("cartFooter");

  if (state.cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="cart-empty-msg">
        <h4>Your cart is empty</h4>
        <p>Add fresh groceries or ask QuickKart AI for recipe ingredients!</p>
      </div>
    `;
    cartFooter.classList.add("hidden");
    return;
  }

  cartFooter.classList.remove("hidden");

  cartContainer.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>${item.weight}</span>
        <div class="cart-item-price">₹${item.price * item.quantity}</div>
        <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
      <div class="qty-control">
        <button onclick="updateQuantity(${item.id}, -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="updateQuantity(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");

  // Update Bill Breakdown
  document.getElementById("cartSubtotal").textContent = `₹${subtotal}`;
  document.getElementById("cartDelivery").textContent = deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`;
  document.getElementById("cartHandling").textContent = `₹${handlingFee}`;
  document.getElementById("cartGrandTotal").textContent = `₹${grandTotal}`;
  document.getElementById("checkoutBtnTotal").innerHTML = `₹${grandTotal} <i data-lucide="arrow-right"></i>`;
  lucide.createIcons();
}

/* ==========================================================================
   7. CHECKOUT FLOW
   ========================================================================== */
function openCheckoutModal() {
  const { subtotal, deliveryFee, handlingFee, grandTotal } = calculateTotals();
  const summaryList = document.getElementById("checkoutSummaryList");

  summaryList.innerHTML = state.cart.map(item => `
    <div class="summary-line">
      <span>${item.name} × ${item.quantity}</span>
      <strong>₹${item.price * item.quantity}</strong>
    </div>
  `).join("") + `
    <div class="summary-line">
      <span>Delivery & Handling</span>
      <span>₹${deliveryFee + handlingFee}</span>
    </div>
  `;

  document.getElementById("modalFinalTotal").textContent = `₹${grandTotal}`;
  document.getElementById("checkoutFormState").classList.remove("hidden");
  document.getElementById("orderSuccessState").classList.add("hidden");
  document.getElementById("checkoutModal").classList.remove("hidden");
  closeCartDrawer();
}

function placeOrder() {
  const randomOrderNum = Math.floor(1000 + Math.random() * 9000);
  document.getElementById("generatedOrderId").textContent = `#QK-${randomOrderNum}`;

  // Clear cart after successful order
  state.cart = [];
  saveCartToStorage();
  renderProducts();
  updateCartUI();

  document.getElementById("checkoutFormState").classList.add("hidden");
  document.getElementById("orderSuccessState").classList.remove("hidden");
  lucide.createIcons();
}

/* ==========================================================================
   8. AI SHOPPING ASSISTANT (GEMINI-READY + ONE-CLICK BASKET)
   ========================================================================== */
/**
 * Architecture Note for Future Gemini API Integration:
 * Replace the body of `fetchAIRecommendation(userPrompt)` with a fetch() call
 * to your backend endpoint or Gemini API (`gemini-2.5-flash`), passing `PRODUCTS`
 * as context so Gemini returns matching product IDs and a friendly reply.
 */
async function fetchAIRecommendation(userPrompt) {
  const query = userPrompt.toLowerCase();

  if (query.includes("pasta") || query.includes("italian") || query.includes("dinner")) {
    return {
      reply: "For a quick gourmet Italian pasta dinner, grab these essentials:",
      recommendedIds: [9, 3, 10]
    };
  }
  if (query.includes("breakfast") || query.includes("healthy") || query.includes("avocado") || query.includes("toast")) {
    return {
      reply: "Start your morning strong with avocado toast and high-protein eggs:",
      recommendedIds: [1, 6, 7]
    };
  }
  if (query.includes("snack") || query.includes("movie") || query.includes("juice") || query.includes("party")) {
    return {
      reply: "Here is a crisp, refreshing combo for movie night:",
      recommendedIds: [11, 12, 4]
    };
  }
  if (query.includes("smoothie") || query.includes("salad") || query.includes("protein") || query.includes("gym")) {
    return {
      reply: "These fresh picks are ideal for a nutrient-packed smoothie, salad, or post-workout meal:",
      recommendedIds: [2, 4, 8, 7]
    };
  }
  if (query.includes("milk") || query.includes("dairy") || query.includes("bread") || query.includes("morning")) {
    return {
      reply: "Here are your daily morning essentials:",
      recommendedIds: [5, 6, 8]
    };
  }

  return {
    reply: "Here are some of our top-rated fresh picks you can add right away:",
    recommendedIds: [1, 5, 12]
  };
}

function addAllToCart(productIds) {
  productIds.forEach(id => {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;
    const existingItem = state.cart.find(item => item.id === id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      state.cart.push({ ...product, quantity: 1 });
    }
  });

  saveCartToStorage();
  renderProducts();
  updateCartUI();
  showToast(`Added ${productIds.length} AI-recommended items to cart!`);
}

async function handleAIPrompt(promptText) {
  const chatBody = document.getElementById("aiChatBody");

  const userMsg = document.createElement("div");
  userMsg.className = "ai-message user";
  userMsg.textContent = promptText;
  chatBody.appendChild(userMsg);
  chatBody.scrollTop = chatBody.scrollHeight;

  const response = await fetchAIRecommendation(promptText);
  const validProducts = response.recommendedIds
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter(Boolean);

  const botMsg = document.createElement("div");
  botMsg.className = "ai-message bot";

  const recHTML = validProducts
    .map(
      prod => `
      <div class="ai-product-rec">
        <span><strong>${prod.name}</strong> (₹${prod.price})</span>
        <button class="ai-add-mini" onclick="addToCart(${prod.id})">+ Add</button>
      </div>
    `
    )
    .join("");

  const addAllBtnHTML = validProducts.length > 1
    ? `<button class="ai-add-mini" style="width:100%; margin-top:8px; padding:7px;" onclick="addAllToCart([${validProducts.map(p => p.id).join(",")}])">⚡ Add All ${validProducts.length} Items to Cart</button>`
    : "";

  botMsg.innerHTML = `<p>${response.reply}</p>${recHTML}${addAllBtnHTML}`;
  chatBody.appendChild(botMsg);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function sendQuickPrompt(text) {
  handleAIPrompt(text);
}

/* ==========================================================================
   9. UI DRAWERS, MODALS & EVENT LISTENERS
   ========================================================================== */
function openCartDrawer() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.remove("hidden");
}

function closeCartDrawer() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.add("hidden");
}

function toggleAIWidget(forceOpen = null) {
  const widget = document.getElementById("aiWidget");
  if (forceOpen === true) {
    widget.classList.remove("hidden");
  } else {
    widget.classList.toggle("hidden");
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2200);
}

function setupEventListeners() {
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  searchInput.addEventListener("input", e => {
    state.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", state.searchQuery === "");
    renderProducts();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    renderProducts();
  });

  document.getElementById("openCartBtn").addEventListener("click", openCartDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
  document.getElementById("cartOverlay").addEventListener("click", closeCartDrawer);

  document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);
  document.getElementById("closeCheckoutModalBtn").addEventListener("click", () => {
    document.getElementById("checkoutModal").classList.add("hidden");
  });
  document.getElementById("placeOrderBtn").addEventListener("click", placeOrder);
  document.getElementById("doneOrderBtn").addEventListener("click", () => {
    document.getElementById("checkoutModal").classList.add("hidden");
  });

  document.getElementById("aiFabBtn").addEventListener("click", () => toggleAIWidget());
  document.getElementById("openAiBtn").addEventListener("click", () => toggleAIWidget(true));
  document.getElementById("heroAiBtn").addEventListener("click", () => toggleAIWidget(true));
  document.getElementById("closeAiBtn").addEventListener("click", () => {
    document.getElementById("aiWidget").classList.add("hidden");
  });

  document.getElementById("aiChatForm").addEventListener("submit", e => {
    e.preventDefault();
    const input = document.getElementById("aiPromptInput");
    const prompt = input.value.trim();
    if (!prompt) return;
    input.value = "";
    handleAIPrompt(prompt);
  });
}
