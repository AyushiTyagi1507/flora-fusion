// =============================================
// Flora Fusion - Shop Page Logic
// =============================================

let allProducts = [];

function createProductCard(product) {
  const badges = [];
  if (product.newArrival)
    badges.push('<span class="product-badge badge-new">New</span>');
  else if (product.bestSeller)
    badges.push('<span class="product-badge">Best Seller</span>');

  const inStock = product.stock > 0;
  const description = product.description || "Beautiful natural plant for your space.";
  const isLongDescription = description.length > 100;
  const shortDescription = isLongDescription ? description.substring(0, 95) + "..." : description;

  return `
  <div class="col-lg-4 col-md-6 fade-in-up">
    <div class="product-card" id="card-${product._id}">
      <div class="product-img-wrapper">
        ${badges.join("")}
        <img src="${getImageUrl(product.image)}" alt="${product.name}" class="product-card-img"
          onerror="this.src='https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400'">
        <button class="wishlist-btn" onclick="toggleWishlist(this, '${product._id}')"><i class="far fa-heart"></i></button>
      </div>
      <div class="product-card-body">
        <div class="product-category">${product.category}</div>
        <div class="product-name">
          <a href="product.html?id=${product._id}" style="text-decoration:none; color:inherit;">${product.name}</a>
        </div>
        
        <div class="product-description-container">
          <p class="product-description" data-full-desc="${description.replace(/'/g, "&#39;")}" data-short-desc="${shortDescription.replace(/'/g, "&#39;")}">
            ${shortDescription}
          </p>
          ${isLongDescription ? `<button class="description-toggle-btn" onclick="toggleDescription(this, '${product._id}')">Show More</button>` : ""}
        </div>

        <div class="d-flex justify-content-between align-items-center mb-2">
          <div class="product-price">${formatPrice(product.price)}</div>
        </div>
        <button class="add-to-cart-btn" ${!inStock ? 'disabled style="opacity:0.5;cursor:not-allowed"' : ""}
          onclick='addToCart(${JSON.stringify(product).replace(/'/g, "&#39;")})'>
          <i class="fas fa-cart-plus"></i> ${inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  </div>`;
}

function toggleDescription(btn, productId) {
  const card = document.getElementById(`card-${productId}`);
  const descEl = card.querySelector(".product-description");
  const isExpanded = descEl.classList.toggle("expanded");

  if (isExpanded) {
    descEl.textContent = descEl.getAttribute("data-full-desc");
    btn.textContent = "Show Less";
  } else {
    descEl.textContent = descEl.getAttribute("data-short-desc");
    btn.textContent = "Show More";
  }
}

function filterProducts() {
  const search = document
    .getElementById("search-input")
    .value.toLowerCase()
    .trim();
  const category =
    document.querySelector('input[name="category"]:checked')?.value || "all";
  const maxPrice = parseInt(document.getElementById("price-range").value);
  const featuredOnly = document.getElementById("filter-featured").checked;
  const newOnly = document.getElementById("filter-new").checked;
  const bestOnly = document.getElementById("filter-bestseller").checked;
  const sort = document.getElementById("sort-select").value;

  let filtered = allProducts.filter((p) => {
    if (
      search &&
      !p.name.toLowerCase().includes(search) &&
      !p.description.toLowerCase().includes(search)
    )
      return false;
    if (category !== "all" && p.category !== category) return false;
    if (p.price > maxPrice) return false;
    if (featuredOnly && !p.featured) return false;
    if (newOnly && !p.newArrival) return false;
    if (bestOnly && !p.bestSeller) return false;
    return true;
  });

  // Sort
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  else if (sort === "rating")
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  else filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  renderProducts(filtered);
}

function renderProducts(products) {
  const grid = document.getElementById("products-grid");
  const count = document.getElementById("product-count");

  count.textContent = `Showing ${products.length} product${products.length !== 1 ? "s" : ""}`;

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="col-12 no-products">
        <i class="fas fa-seedling"></i>
        <h4 style="font-family:var(--font-display)">No Plants Found</h4>
        <p style="color:var(--text-light)">Try adjusting your filters or search terms</p>
        <button onclick="resetFilters()" class="btn-primary-custom mt-2">Clear Filters</button>
      </div>`;
    return;
  }

  grid.innerHTML = products.map(createProductCard).join("");
  initScrollAnimations();
  updateWishlistIcons();
}

function resetFilters() {
  document.getElementById("search-input").value = "";
  document.querySelector('input[name="category"][value="all"]').checked = true;
  document.getElementById("price-range").value = 3000;
  document.getElementById("price-display").textContent = "₹3000";
  document.getElementById("filter-featured").checked = false;
  document.getElementById("filter-new").checked = false;
  document.getElementById("filter-bestseller").checked = false;
  document.getElementById("sort-select").value = "newest";
  filterProducts();
}

async function loadAllProducts() {
  const grid = document.getElementById("products-grid");
  try {
    const { data } = await apiRequest("/products");
    if (data.success) {
      allProducts = data.products;
      filterProducts(); // apply any URL params
    } else {
      grid.innerHTML =
        '<div class="col-12 text-center py-5" style="color:var(--text-light)">Failed to load products.</div>';
    }
  } catch {
    grid.innerHTML =
      '<div class="col-12 text-center py-5" style="color:var(--text-light)">Server not available. Please check backend.</div>';
  }
}

// Read URL params and apply filters
function applyURLParams() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category");
  const newArr = params.get("newArrival");
  const best = params.get("bestSeller");
  const searchParam = params.get("search");

  if (cat) {
    const radio = document.querySelector(
      `input[name="category"][value="${cat}"]`,
    );
    if (radio) radio.checked = true;
  }
  if (newArr === "true") document.getElementById("filter-new").checked = true;
  if (best === "true")
    document.getElementById("filter-bestseller").checked = true;
  if (searchParam) {
    document.getElementById("search-input").value = searchParam;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyURLParams();
  loadAllProducts();
});
