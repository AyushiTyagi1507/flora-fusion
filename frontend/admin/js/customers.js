let allCustomers = [];

document.addEventListener('DOMContentLoaded', async () => {
    console.log("Customer Management Initialized");
    fetchCustomers();
});

async function fetchCustomers() {
    const tbody = document.querySelector('#customersTable tbody');
    const noCustomersDiv = document.getElementById('noCustomers');
    
    // Show loading state (optional, can be improved)
    tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">Loading customers... <i class="fas fa-spinner fa-spin"></i></td></tr>';

    try {
        console.log("Fetching customers from: http://localhost:5000/api/auth/users");
        const response = await fetch('http://localhost:5000/api/auth/users', {
            headers: getAuthHeaders()
        });

        console.log("API Response Status:", response.status);

        if (response.status === 401) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--danger); padding: 20px;">Unauthorized access. Please login as admin.</td></tr>';
            return;
        }

        const data = await response.json();
        console.log("API Response Data:", data);

        if (data.success) {
            allCustomers = data.users || [];
            console.log("Total customers found:", allCustomers.length);
            renderCustomers(allCustomers);
        } else {
            console.error("API Error:", data.message);
            tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--danger); padding: 20px;">Error: ${data.message}</td></tr>`;
        }
    } catch (error) {
        console.error('Fetch Error:', error);
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--danger); padding: 20px;">Failed to connect to server. Is the backend running?</td></tr>';
    }
}

function renderCustomers(customers) {
    const tbody = document.querySelector('#customersTable tbody');
    const noCustomersDiv = document.getElementById('noCustomers');
    tbody.innerHTML = '';

    if (!customers || customers.length === 0) {
        noCustomersDiv.style.display = 'block';
        return;
    } else {
        noCustomersDiv.style.display = 'none';
    }

    customers.forEach(customer => {
        const tr = document.createElement('tr');
        
        const date = new Date(customer.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });

        tr.innerHTML = `
            <td>
                <div style="display: flex; align-items: center; gap: 12px;">
                    <div style="width: 35px; height: 35px; background: var(--secondary); color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold;">
                        ${customer.name ? customer.name.charAt(0).toUpperCase() : '?'}
                    </div>
                    <strong>${customer.name || 'N/A'}</strong>
                </div>
            </td>
            <td>${customer.email}</td>
            <td><span class="badge ${customer.role === 'admin' ? 'badge-delivered' : 'badge-primary'}">${customer.role.toUpperCase()}</span></td>
            <td>${date}</td>
            <td><span class="badge badge-delivered">Active</span></td>
        `;
        tbody.appendChild(tr);
    });
}

function filterCustomers() {
    const searchTerm = document.getElementById('customerSearch').value.toLowerCase();

    const filtered = allCustomers.filter(customer => 
        (customer.name && customer.name.toLowerCase().includes(searchTerm)) || 
        (customer.email && customer.email.toLowerCase().includes(searchTerm))
    );

    renderCustomers(filtered);
}
