let allOrders = [];
let currentPage = 1;
const limit = 10;

document.addEventListener('DOMContentLoaded', async () => {
    fetchOrders();
    setupModal();
});

async function fetchOrders(page = 1) {
    try {
        const response = await fetch(`http://localhost:5000/api/orders/all?page=${page}&limit=${limit}`, {
            headers: getAuthHeaders()
        });
        const data = await response.json();

        if (data.success) {
            allOrders = data.orders;
            renderOrders(allOrders);
            // Pagination logic could go here if needed
        }
    } catch (error) {
        console.error('Error fetching orders:', error);
    }
}

function renderOrders(orders) {
    const tbody = document.querySelector('#ordersTable tbody');
    const noOrdersDiv = document.getElementById('noOrders');
    tbody.innerHTML = '';

    if (orders.length === 0) {
        noOrdersDiv.style.display = 'block';
        return;
    } else {
        noOrdersDiv.style.display = 'none';
    }

    orders.forEach(order => {
        const tr = document.createElement('tr');
        
        const productsHtml = order.products.map(p => `
            <div class="order-product-item">
                <img src="${p.image.startsWith('http') ? p.image : 'http://localhost:5000' + p.image}" alt="${p.name}" class="order-product-img">
                <span>${p.name} (x${p.quantity})</span>
            </div>
        `).join('');

        const date = new Date(order.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });

        tr.innerHTML = `
            <td><strong style="font-size: 12px; color: var(--gray-600);">${order._id}</strong></td>
            <td>
                <div style="display: flex; flex-direction: column;">
                    <strong>${order.userId ? order.userId.name : 'Unknown User'}</strong>
                    <small style="color: var(--gray-500);">${order.userId ? order.userId.email : 'N/A'}</small>
                </div>
            </td>
            <td><div class="order-products">${productsHtml}</div></td>
            <td style="font-weight: 600;">${formatCurrency(order.totalAmount)}</td>
            <td>
                <span class="badge badge-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
            </td>
            <td>${date}</td>
            <td>
                <div class="actions">
                    <button onclick="openOrderModal('${order._id}')" class="btn-icon btn-edit" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <select onchange="updateStatus('${order._id}', this.value)" class="status-select">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                        <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function openOrderModal(id) {
    const modal = document.getElementById('orderModal');
    const modalBody = document.getElementById('modalBody');
    const loader = document.getElementById('modalLoader');

    modal.style.display = 'block';
    modalBody.innerHTML = '';
    loader.style.display = 'flex';

    try {
        const response = await fetch(`http://localhost:5000/api/orders/${id}`, {
            headers: getAuthHeaders()
        });
        const data = await response.json();

        loader.style.display = 'none';

        if (data.success) {
            const order = data.order;
            renderModalContent(order);
        } else {
            modalBody.innerHTML = `<p class="text-danger">Error: ${data.message}</p>`;
        }
    } catch (error) {
        loader.style.display = 'none';
        modalBody.innerHTML = `<p class="text-danger">Failed to fetch order details.</p>`;
    }
}

function renderModalContent(order) {
    const modalBody = document.getElementById('modalBody');
    const date = new Date(order.createdAt).toLocaleString('en-IN');

    modalBody.innerHTML = `
        <div class="detail-section">
            <h3>Customer Information</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <label>Name</label>
                    <p>${order.userId ? order.userId.name : 'N/A'}</p>
                </div>
                <div class="detail-item">
                    <label>Email</label>
                    <p>${order.userId ? order.userId.email : 'N/A'}</p>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h3>Shipping Address</h3>
            <div class="detail-grid">
                <div class="detail-item" style="grid-column: span 2;">
                    <label>Address</label>
                    <p>${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}</p>
                </div>
                <div class="detail-item">
                    <label>Phone</label>
                    <p>${order.shippingAddress.phone}</p>
                </div>
                <div class="detail-item">
                    <label>Payment Method</label>
                    <p>${order.paymentMethod.toUpperCase()}</p>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h3>Order Status</h3>
            <div style="display: flex; align-items: center; gap: 20px;">
                <span class="badge badge-${order.status}" style="font-size: 14px; padding: 8px 16px;">${order.status.toUpperCase()}</span>
                <select onchange="updateStatus('${order._id}', this.value, true)" class="status-select" style="padding: 8px;">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                    <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </div>
        </div>

        <div class="detail-section">
            <h3>Ordered Items</h3>
            <table class="modal-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.products.map(p => `
                        <tr>
                            <td>
                                <div class="order-product-item">
                                    <img src="${p.image.startsWith('http') ? p.image : 'http://localhost:5000' + p.image}" class="order-product-img">
                                    <span>${p.name}</span>
                                </div>
                            </td>
                            <td>${formatCurrency(p.price)}</td>
                            <td>${p.quantity}</td>
                            <td>${formatCurrency(p.price * p.quantity)}</td>
                        </tr>
                    `).join('')}
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="3" style="text-align: right; font-weight: bold; padding-top: 15px;">Total Amount:</td>
                        <td style="font-weight: bold; color: var(--primary); font-size: 18px; padding-top: 15px;">${formatCurrency(order.totalAmount)}</td>
                    </tr>
                </tfoot>
            </table>
        </div>

        <div class="detail-section" style="margin-bottom: 0;">
            <p style="font-size: 12px; color: var(--gray-400);">Ordered on: ${date}</p>
        </div>
    `;
}

async function updateStatus(id, newStatus, fromModal = false) {
    try {
        const response = await fetch(`http://localhost:5000/api/orders/${id}/status`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({ status: newStatus })
        });

        const data = await response.json();
        if (data.success) {
            // Update local data and re-render
            const orderIdx = allOrders.findIndex(o => o._id === id);
            if (orderIdx > -1) {
                allOrders[orderIdx].status = newStatus;
                renderOrders(allOrders);
            }
            if (fromModal) {
                // Just refresh the modal content
                openOrderModal(id);
            }
            alert('Status updated successfully!');
        } else {
            alert(data.message || 'Failed to update status');
        }
    } catch (error) {
        console.error('Error updating status:', error);
        alert('Error updating status');
    }
}

function setupModal() {
    const modal = document.getElementById('orderModal');
    const closeBtn = document.querySelector('.close-modal');

    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = 'none';
    };
}

function filterOrders() {
    const searchTerm = document.getElementById('orderSearch').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;

    const filtered = allOrders.filter(order => {
        const matchesSearch = 
            order._id.toLowerCase().includes(searchTerm) || 
            (order.userId && order.userId.name.toLowerCase().includes(searchTerm)) ||
            (order.userId && order.userId.email.toLowerCase().includes(searchTerm));
        
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    renderOrders(filtered);
}
