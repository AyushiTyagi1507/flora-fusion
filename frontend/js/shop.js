// =============================================
// Flora Fusion - Shop Page Logic
// =============================================

let allProducts = [];

function createProductCard(product) {
  return createSharedProductCard(product, { colClass: "col-lg-4 col-md-6" });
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
