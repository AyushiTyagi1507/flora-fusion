// =============================================
// Flora Fusion - Home Page Logic
// =============================================

function createProductCard(product) {
  const badges = [];
  if (product.newArrival)
    badges.push('<span class="product-badge badge-new">New</span>');
  else if (product.bestSeller)
    badges.push('<span class="product-badge">Best Seller</span>');
  else if (product.featured)
    badges.push('<span class="product-badge">Featured</span>');

  return `
  <div class="col-lg-3 col-md-4 col-sm-6 fade-in-up">
    <div class="product-card">
      <div class="product-img-wrapper">
        ${badges.join("")}
        <img src="${getImageUrl(product.image)}" alt="${product.name}" class="product-card-img" onerror="this.src='https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400'">
        <button class="wishlist-btn" onclick="toggleWishlist(this, '${product._id}')"><i class="far fa-heart"></i></button>
      </div>
      <div class="product-card-body">
        <div class="product-category">${product.category}</div>
        <div class="product-name">
          <a href="product.html?id=${product._id}" style="text-decoration:none; color:inherit;">${product.name}</a>
        </div>
        
        <div class="product-price">${formatPrice(product.price)}</div>
        <button class="add-to-cart-btn" onclick='addToCart(${JSON.stringify(product)})'>
          <i class="fas fa-cart-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  </div>`;
}

async function loadSection(endpoint, containerId, limit = 4) {
  const container = document.getElementById(containerId);
  try {
    const { data } = await apiRequest(endpoint);
    if (data.success && data.products.length > 0) {
      const items = data.products.slice(0, limit);
      container.innerHTML = items.map(createProductCard).join("");
      initScrollAnimations();
      updateWishlistIcons();
    } else {
      container.innerHTML =
        '<div class="col-12 text-center py-4" style="color:var(--text-light);">No products found.</div>';
    }
  } catch {
    container.innerHTML =
      '<div class="col-12 text-center py-4" style="color:var(--text-light);">Failed to load products.</div>';
  }
}

async function subscribeNewsletter() {
  const emailInput = document.getElementById("newsletter-email");
  const email = emailInput.value.trim();

  // Basic validation
  if (!email || !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
    showToast("Please enter a valid email address", "error");
    return;
  }

  try {
    const { ok, data } = await apiRequest("/subscribe", "POST", { email });
    if (ok) {
      showToast(data.message || "Thank you for subscribing! 🌿", "success");
      emailInput.value = "";
    } else {
      showToast(data.message || "Something went wrong", "error");
    }
  } catch (error) {
    showToast("Server error. Please try again later.", "error");
  }
}

// Load all sections
document.addEventListener("DOMContentLoaded", () => {
  loadSection("/products?newArrival=true", "new-arrivals-grid", 4);
  loadSection("/products?bestSeller=true", "best-sellers-grid", 4);
  loadSection("/products?featured=true", "featured-grid", 4);
});
