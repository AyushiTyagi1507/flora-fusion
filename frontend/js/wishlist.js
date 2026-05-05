// =============================================
// Flora Fusion - Wishlist Page Logic
// =============================================

async function loadWishlist() {
    const grid = document.getElementById("wishlist-grid");
    const emptyMsg = document.getElementById("empty-wishlist");

    if (!isLoggedIn()) {
        window.location.href = "login.html";
        return;
    }

    try {
        const { ok, data } = await apiRequest("/wishlist", "GET");
        
        if (ok && data.success) {
            const items = data.wishlist;
            
            if (items.length === 0) {
                grid.style.display = "none";
                emptyMsg.style.display = "block";
            } else {
                grid.style.display = "flex";
                emptyMsg.style.display = "none";
                grid.innerHTML = items.map(item => createProductCard(item.product, true)).join("");
                initScrollAnimations();
            }
        } else {
            grid.innerHTML = `<div class="col-12 text-center py-5 text-danger">Failed to load wishlist: ${data.message}</div>`;
        }
    } catch (error) {
        grid.innerHTML = `<div class="col-12 text-center py-5 text-danger">Server error. Please try again later.</div>`;
    }
}

function createProductCard(product, isWishlistPage = false) {
    const badges = [];
    if (product.newArrival)
      badges.push('<span class="product-badge badge-new">New</span>');
    else if (product.bestSeller)
      badges.push('<span class="product-badge">Best Seller</span>');
  
    const inStock = product.stock > 0;
    
    // On wishlist page, the heart should be filled by default
    const heartIcon = isWishlistPage ? 'fas fa-heart' : 'far fa-heart';
    const heartStyle = isWishlistPage ? 'style="color: #e74c3c;"' : '';
  
    return `
    <div class="col-lg-3 col-md-4 col-sm-6 fade-in-up">
      <div class="product-card">
        <div class="product-img-wrapper">
          ${badges.join("")}
          <img src="${getImageUrl(product.image)}" alt="${product.name}" class="product-card-img" 
            onerror="this.src='https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400'">
          <button class="wishlist-btn" ${heartStyle} onclick="handleWishlistToggle(this, '${product._id}', ${isWishlistPage})">
            <i class="${heartIcon}"></i>
          </button>
        </div>
        <div class="product-card-body">
          <div class="product-category">${product.category}</div>
          <div class="product-name">
            <a href="product.html?id=${product._id}" style="text-decoration:none; color:inherit;">${product.name}</a>
          </div>
          <div class="product-price">${formatPrice(product.price)}</div>
          <button class="add-to-cart-btn" ${!inStock ? 'disabled style="opacity:0.5;cursor:not-allowed"' : ""}
            onclick='addToCart(${JSON.stringify(product).replace(/'/g, "&#39;")})'>
            <i class="fas fa-cart-plus"></i> ${inStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>`;
}

async function handleWishlistToggle(btn, productId, isWishlistPage) {
    await toggleWishlist(btn, productId);
    if (isWishlistPage) {
        // If we're on the wishlist page and remove an item, reload to reflect changes
        const icon = btn.querySelector("i");
        if (icon.classList.contains("far")) {
            // Item was removed
            loadWishlist(); 
        }
    }
}

document.addEventListener("DOMContentLoaded", loadWishlist);
