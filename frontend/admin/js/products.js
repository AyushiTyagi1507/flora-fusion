let allProducts = [];

document.addEventListener('DOMContentLoaded', async () => {
    fetchProducts();
});

async function fetchProducts() {
    try {
        const response = await fetch('http://localhost:5000/api/products');
        const data = await response.json();

        if (data.success) {
            allProducts = data.products;
            renderProducts(allProducts);
        }
    } catch (error) {
        console.error('Error fetching products:', error);
    }
}

function renderProducts(products) {
    const tbody = document.querySelector('#productsTable tbody');
    tbody.innerHTML = '';

    products.forEach(product => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="product-cell">
                    <img src="${product.image.startsWith('http') ? product.image : 'http://localhost:5000' + product.image}" alt="${product.name}" class="product-img">
                    <div>
                        <strong>${product.name}</strong>
                        <br>
                        <small class="text-gray">${product._id}</small>
                    </div>
                </div>
            </td>
            <td><span class="badge badge-primary">${product.category}</span></td>
            <td>${formatCurrency(product.price)}</td>
            <td>${product.stock}</td>
            <td>
                <i class="fas ${product.featured ? 'fa-check-circle text-success' : 'fa-times-circle text-danger'}" style="color: ${product.featured ? '#10b981' : '#ef4444'}"></i>
            </td>
            <td>
                <div class="actions">
                    <button onclick="editProduct('${product._id}')" class="btn-icon btn-edit" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteProduct('${product._id}')" class="btn-icon btn-delete" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function filterProducts() {
    const searchTerm = document.getElementById('productSearch').value.toLowerCase();
    const filtered = allProducts.filter(p => 
        p.name.toLowerCase().includes(searchTerm) || 
        p.category.toLowerCase().includes(searchTerm)
    );
    renderProducts(filtered);
}

async function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        try {
            const response = await fetch(`http://localhost:5000/api/products/${id}`, {
                method: 'DELETE',
                headers: getAuthHeaders()
            });

            const data = await response.json();
            if (data.success) {
                alert('Product deleted successfully');
                fetchProducts();
            } else {
                alert(data.message || 'Failed to delete product');
            }
        } catch (error) {
            console.error('Error deleting product:', error);
            alert('Error deleting product');
        }
    }
}

function editProduct(id) {
    window.location.href = `edit-product.html?id=${id}`;
}
