// =============================================
// Flora Fusion - Home Page Logic
// =============================================

function createProductCard(product) {
  return createSharedProductCard(product, { colClass: "col-lg-3 col-md-4 col-sm-6" });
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
