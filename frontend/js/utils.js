// =============================================
// Flora Fusion - Shared Utility Functions
// =============================================

const API_BASE = "http://localhost:5000/api";
const SERVER_URL = "http://localhost:5000";

function getImageUrl(imagePath) {
  if (!imagePath) return "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400";
  if (imagePath.startsWith("http")) return imagePath;
  return `${SERVER_URL}${imagePath}`;
}

// ===== API HELPER =====
async function apiRequest(endpoint, method = "GET", body = null) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const config = { method, headers };
  if (body) config.body = JSON.stringify(body);

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return {
      ok: false,
      data: { message: "Network error. Is the server running?" },
    };
  }
}

// ===== AUTH =====
function getToken() {
  return localStorage.getItem("ff_token");
}
function getUser() {
  const u = localStorage.getItem("ff_user");
  return u ? JSON.parse(u) : null;
}
function setAuth(token, user) {
  localStorage.setItem("ff_token", token);
  localStorage.setItem("ff_user", JSON.stringify(user));
}
function clearAuth() {
  localStorage.removeItem("ff_token");
  localStorage.removeItem("ff_user");
}
function isLoggedIn() {
  return !!getToken();
}
function isAdmin() {
  const u = getUser();
  return u && u.role === "admin";
}

// ===== CART =====
function getCart() {
  const c = localStorage.getItem("ff_cart");
  return c ? JSON.parse(c) : [];
}
function saveCart(cart) {
  localStorage.setItem("ff_cart", JSON.stringify(cart));
}
function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.quantity, 0);
}
function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);
}

function addToCart(product) {
  const cart = getCart();
  const idx = cart.findIndex((i) => i.productId === product._id);
  if (idx > -1) {
    cart[idx].quantity += 1;
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: getImageUrl(product.image),
      category: product.category,
      quantity: 1,
      stock: product.stock,
    });
  }
  saveCart(cart);
  updateCartBadge();
  showToast(`${product.name} added to cart! 🛒`, "success");
}

function removeFromCart(productId) {
  const cart = getCart().filter((i) => i.productId !== productId);
  saveCart(cart);
  updateCartBadge();
}

function updateQuantity(productId, qty) {
  const cart = getCart();
  const idx = cart.findIndex((i) => i.productId === productId);
  if (idx > -1) {
    if (qty <= 0) {
      cart.splice(idx, 1);
    } else {
      cart[idx].quantity = Math.min(qty, cart[idx].stock || 99);
    }
  }
  saveCart(cart);
  updateCartBadge();
}

function clearCart() {
  saveCart([]);
  updateCartBadge();
}

// ===== WISHLIST =====
async function toggleWishlist(btn, productId) {
  if (!isLoggedIn()) {
    showToast("Please login to manage your wishlist", "info");
    setTimeout(() => (window.location.href = "login.html"), 1500);
    return;
  }

  const icon = btn.querySelector("i");
  const isAdding = icon.classList.contains("far"); // unfilled -> adding

  try {
    if (isAdding) {
      const { ok, data } = await apiRequest("/wishlist", "POST", { productId });
      if (ok) {
        icon.classList.replace("far", "fas");
        btn.style.color = "#e74c3c";
        showToast("Added to wishlist! ❤️", "success");
      } else {
        showToast(data.message || "Failed to add", "error");
      }
    } else {
      const { ok, data } = await apiRequest(`/wishlist/${productId}`, "DELETE");
      if (ok) {
        icon.classList.replace("fas", "far");
        btn.style.color = "";
        showToast("Removed from wishlist", "info");
      } else {
        showToast(data.message || "Failed to remove", "error");
      }
    }
  } catch (error) {
    showToast("Error updating wishlist", "error");
  }
}

function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (badge) {
    const count = getCartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  }
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container-custom";
    document.body.appendChild(container);
  }
  const icons = { success: "✓", error: "✕", info: "ℹ" };
  const toast = document.createElement("div");
  toast.className = `toast-custom ${type}`;
  toast.innerHTML = `<span>${icons[type] || "•"}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Global state for wishlist
let userWishlistIds = [];

async function loadUserWishlist() {
  if (!isLoggedIn()) return;
  try {
    const { ok, data } = await apiRequest("/wishlist", "GET");
    if (ok && data.success) {
      userWishlistIds = data.wishlist.map(item => item.product._id || item.product);
      updateWishlistIcons();
    }
  } catch (err) {
    console.error("Failed to load wishlist", err);
  }
}

function updateWishlistIcons() {
  document.querySelectorAll(".wishlist-btn").forEach(btn => {
    const productId = btn.getAttribute("data-product-id") || btn.onclick?.toString().match(/'([^']+)'/)?.[1];
    if (userWishlistIds.includes(productId)) {
      btn.querySelector("i").classList.replace("far", "fas");
      btn.style.color = "#e74c3c";
    }
  });
}

// ===== NAVBAR: Update auth state =====
function updateNavbar() {
  const loginLink = document.getElementById("nav-login");
  const userMenu = document.getElementById("nav-user");
  const userName = document.getElementById("nav-username");
  const adminLink = document.getElementById("nav-admin");

  if (isLoggedIn()) {
    const user = getUser();
    if (loginLink) loginLink.style.display = "none";
    if (userMenu) userMenu.style.display = "flex";
    if (userName) userName.textContent = (user && user.name) ? user.name.split(" ")[0] : "User";
    if (adminLink) adminLink.style.display = isAdmin() ? "block" : "none";
    loadUserWishlist(); // Fetch wishlist after login/on load
  } else {
    if (loginLink) loginLink.style.display = "block";
    if (userMenu) userMenu.style.display = "none";
    if (adminLink) adminLink.style.display = "none";
  }
  updateCartBadge();
}

// ===== LOGOUT =====
function logout() {
  clearAuth();
  showToast("Logged out successfully", "info");
  setTimeout(() => (window.location.href = "index.html"), 800);
}

// ===== FORMAT CURRENCY =====
function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

// ===== RENDER STAR RATING =====
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < 5; i++) {
    if (i < full) stars += '<i class="fas fa-star"></i>';
    else if (i === full && half)
      stars += '<i class="fas fa-star-half-alt"></i>';
    else stars += '<i class="far fa-star"></i>';
  }
  return stars;
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.1 },
  );
  document
    .querySelectorAll(".fade-in-up")
    .forEach((el) => observer.observe(el));
}

// ===== NAVBAR SCROLL EFFECT =====
function initNavbarScroll() {
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 50);
  });
}

// ===== INIT on DOM ready =====
document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
  initNavbarScroll();
});
