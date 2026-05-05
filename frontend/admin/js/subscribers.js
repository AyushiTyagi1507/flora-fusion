let allSubscribers = [];

async function loadSubscribers() {
    const tableBody = document.querySelector("#subscribersTable tbody");
    const noSubscribers = document.getElementById("noSubscribers");
    
    // Show loading state
    tableBody.innerHTML = '<tr><td colspan="3" style="text-align: center; padding: 20px;">Loading subscribers... <i class="fas fa-spinner fa-spin"></i></td></tr>';

    try {
        const response = await fetch('http://localhost:5000/api/subscribe', {
            headers: getAuthHeaders()
        });

        if (response.status === 401 || response.status === 403) {
            showToast("Session expired or unauthorized. Please login again.", "error");
            setTimeout(() => window.location.href = 'login.html', 1500);
            return;
        }

        const data = await response.json();
        if (data.success) {
            allSubscribers = data.subscribers;
            renderSubscribers(allSubscribers);
        } else {
            console.error("Failed to load subscribers", data);
            tableBody.innerHTML = '';
            noSubscribers.style.display = "block";
            noSubscribers.innerHTML = `<i class="fas fa-exclamation-circle" style="font-size: 48px; margin-bottom: 16px; opacity: 0.3; color: red;"></i><p style="color:red">Error: ${data.message || "Failed to load"}</p>`;
        }
    } catch (error) {
        console.error("Error fetching subscribers:", error);
        tableBody.innerHTML = '';
        noSubscribers.style.display = "block";
        noSubscribers.innerHTML = `<i class="fas fa-wifi" style="font-size: 48px; margin-bottom: 16px; opacity: 0.3;"></i><p>Server error. Is the backend running?</p>`;
    }
}

// Simple toast for admin if utils.js is not available or to be safe
function showToast(msg, type) {
    if (window.showToast) {
        window.showToast(msg, type);
    } else {
        alert(msg);
    }
}

function renderSubscribers(subscribers) {
    const tableBody = document.querySelector("#subscribersTable tbody");
    const noSubscribers = document.getElementById("noSubscribers");
    
    if (subscribers.length === 0) {
        tableBody.innerHTML = "";
        noSubscribers.style.display = "block";
        return;
    }
    
    noSubscribers.style.display = "none";
    tableBody.innerHTML = subscribers.map((sub, index) => `
        <tr>
            <td>${index + 1}</td>
            <td><strong>${sub.email}</strong></td>
            <td>${new Date(sub.subscribedAt).toLocaleString('en-IN')}</td>
        </tr>
    `).join("");
}

function filterSubscribers() {
    const query = document.getElementById("subscriberSearch").value.toLowerCase().trim();
    const filtered = allSubscribers.filter(sub => 
        sub.email.toLowerCase().includes(query)
    );
    renderSubscribers(filtered);
}

document.addEventListener("DOMContentLoaded", () => {
    // Check if admin is logged in (handled by admin auth.js, but we ensure apiRequest works)
    loadSubscribers();
});
