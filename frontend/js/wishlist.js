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
    return createSharedProductCard(product, { isWishlistPage, colClass: "col-lg-3 col-md-4 col-sm-6" });
}

document.addEventListener("DOMContentLoaded", loadWishlist);
