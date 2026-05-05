// Auth check for admin pages
(function() {
    const token = localStorage.getItem('ff_admin_token');
    const user = JSON.parse(localStorage.getItem('ff_admin_user'));
    const isLoginPage = window.location.pathname.includes('login.html');

    if (!token || !user || user.role !== 'admin') {
        if (!isLoginPage) {
            window.location.href = 'login.html';
        }
    } else {
        if (isLoginPage) {
            window.location.href = 'dashboard.html';
        }
    }
})();

function logoutAdmin() {
    localStorage.removeItem('ff_admin_token');
    localStorage.removeItem('ff_admin_user');
    window.location.href = 'login.html';
}

function getAuthHeaders() {
    const token = localStorage.getItem('ff_admin_token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}
