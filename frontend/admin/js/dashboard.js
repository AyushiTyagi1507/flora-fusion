document.addEventListener('DOMContentLoaded', async () => {
    const user = JSON.parse(localStorage.getItem('ff_admin_user'));
    if (user) {
        document.getElementById('adminName').textContent = user.name;
    }

    try {
        const response = await fetch('http://localhost:5000/api/products');
        const data = await response.json();

        if (data.success) {
            document.getElementById('totalProducts').textContent = data.count;
            renderRecentProducts(data.products.slice(0, 5));
        }
    } catch (error) {
        console.error('Error fetching products:', error);
    }

    // Fetch Total Revenue
    try {
        const response = await fetch('http://localhost:5000/api/orders/all', {
            headers: getAuthHeaders()
        });
        const data = await response.json();

        if (data.success) {
            const revenue = data.orders.reduce((sum, order) => sum + order.totalAmount, 0);
            document.getElementById('totalRevenue').textContent = formatCurrency(revenue);
            document.getElementById('totalOrdersCount').textContent = data.count;
        }
    } catch (error) {
        console.error('Error fetching revenue:', error);
    }
});

function renderRecentProducts(products) {
    const tbody = document.querySelector('#recentProductsTable tbody');
    tbody.innerHTML = '';

    products.forEach(product => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="product-cell">
                    <img src="${product.image.startsWith('http') ? product.image : 'http://localhost:5000' + product.image}" alt="${product.name}" class="product-img">
                    <span>${product.name}</span>
                </div>
            </td>
            <td><span class="badge badge-primary">${product.category}</span></td>
            <td>${formatCurrency(product.price)}</td>
            <td>${product.stock}</td>
            <td><span class="badge" style="background: ${product.stock > 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}; color: ${product.stock > 0 ? '#10b981' : '#ef4444'}">${product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></td>
        `;
        tbody.appendChild(tr);
    });
}
