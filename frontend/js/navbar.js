// =============================================
// Flora Fusion - Shared Navbar & Footer Inject
// =============================================

function renderNavbar(activePage = "") {
  return `
  <nav class="navbar navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center gap-2" href="index.html">
        <div class="brand-logo-icon">
          <i class="fas fa-leaf"></i>
        </div>
        Flora <span>Fusion</span>
      </a>
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav mx-auto gap-2 gap-lg-3">
          <li class="nav-item"><a class="nav-link ${activePage === "home" ? "active" : ""}" href="index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link ${activePage === "shop" ? "active" : ""}" href="shop.html">Shop</a></li>
          <li class="nav-item"><a class="nav-link ${activePage === "plants" ? "active" : ""}" href="shop.html?category=plants">Plants</a></li>
          <li class="nav-item"><a class="nav-link ${activePage === "pots" ? "active" : ""}" href="shop.html?category=pots">Pots</a></li>
          <li class="nav-item"><a class="nav-link ${activePage === "accessories" ? "active" : ""}" href="shop.html?category=accessories">Accessories</a></li>
        </ul>
        <div class="d-flex align-items-center gap-3 nav-actions">
          <div class="nav-search-container">
            <i class="fas fa-search"></i>
            <input type="text" id="nav-search-input" placeholder="Search plants..." onkeydown="if(event.key==='Enter') handleNavSearch(this.value)">
          </div>
          <a id="nav-login" href="login.html" class="nav-login-btn">Login</a>
          <div id="nav-user" class="align-items-center gap-2" style="display: none;">
            <span class="nav-greeting d-none d-xl-inline">Hi, <strong id="nav-username"></strong></span>
            <a id="nav-admin" href="admin.html" class="btn-admin-nav" style="display: none;"><i class="fas fa-user-shield"></i></a>
            <button onclick="logout()" class="btn-logout-nav"><i class="fas fa-sign-out-alt"></i></button>
          </div>
          <a href="wishlist.html" class="cart-icon-wrapper me-1">
            <i class="far fa-heart"></i>
          </a>
          <a href="cart.html" class="cart-icon-wrapper">
            <i class="fas fa-shopping-bag"></i>
            <span id="cart-badge" class="cart-badge" style="display:none;">0</span>
          </a>
        </div>
      </div>
    </div>
  </nav>`;
}

function handleNavSearch(query) {
  if (!query.trim()) return;
  window.location.href = `shop.html?search=${encodeURIComponent(query.trim())}`;
}

function renderFooter() {
  return `
  <footer>
    <div class="container">
      <div class="row g-4 mb-4">
        <div class="col-lg-4 col-md-6">
          <div class="footer-brand">Flora <span>Fusion</span></div>
          <p class="footer-desc">Bringing nature indoors with premium plants, beautiful pots, and everything you need to create your green sanctuary.</p>
          <div class="footer-social">
            <a href="#" class="social-btn"><i class="fab fa-instagram"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-twitter"></i></a>
            <a href="#" class="social-btn"><i class="fab fa-pinterest-p"></i></a>
          </div>
        </div>
        <div class="col-lg-2 col-md-6 col-6">
          <h6 class="footer-heading">Shop</h6>
          <ul class="footer-links">
            <li><a href="shop.html?category=plants">Plants</a></li>
            <li><a href="shop.html?category=pots">Pots</a></li>
            <li><a href="shop.html?category=accessories">Accessories</a></li>
            <li><a href="shop.html?newArrival=true">New Arrivals</a></li>
            <li><a href="shop.html?bestSeller=true">Best Sellers</a></li>
          </ul>
        </div>
        <div class="col-lg-2 col-md-6 col-6">
          <h6 class="footer-heading">Help</h6>
          <ul class="footer-links">
            <li><a href="#">Plant Care Guide</a></li>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
        <div class="col-lg-4 col-md-6">
          <h6 class="footer-heading">Stay Connected</h6>
          <p style="font-size:0.88rem; margin-bottom:1rem;">Get plant care tips, exclusive offers, and new arrivals straight to your inbox.</p>
          <div style="display:flex; gap:0.5rem;">
            <input type="email" placeholder="your@email.com" style="flex:1; padding:0.65rem 1rem; border:1px solid rgba(255,255,255,0.15); border-radius:8px; background:rgba(255,255,255,0.08); color:white; outline:none; font-size:0.88rem;">
            <button style="background:var(--primary-light); color:white; border:none; padding:0.65rem 1rem; border-radius:8px; cursor:pointer; font-weight:600; font-size:0.85rem;">Join</button>
          </div>
          <p style="font-size:0.78rem; margin-top:0.75rem; color:rgba(255,255,255,0.45);">🌿 Join 12,000+ plant lovers</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2024 Flora Fusion. All rights reserved.</span>
        <span>Made with 💚 for plant lovers</span>
      </div>
    </div>
  </footer>`;
}

// Auto-inject navbar and footer if placeholder divs exist
document.addEventListener("DOMContentLoaded", () => {
  const navEl = document.getElementById("navbar-placeholder");
  const footerEl = document.getElementById("footer-placeholder");
  if (navEl) {
    const page = navEl.dataset.page || "";
    navEl.outerHTML = renderNavbar(page);
  }
  if (footerEl) footerEl.outerHTML = renderFooter();

  // Call updateNavbar from utils.js (if loaded) now that elements exist
  if (typeof updateNavbar === "function") {
    updateNavbar();
  }
});
