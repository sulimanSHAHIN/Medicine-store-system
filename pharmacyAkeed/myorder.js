// Fetch and display user orders
function getUserOrders() {
    const token = localStorage.getItem('token');
    const appender = document.querySelector('.appender');
    
    if (!token) {
        alert('Please login first');
        return;
    }

    // Show loading state
    appender.innerHTML = '<div class="text-center py-4">Loading your orders...</div>';

    fetch('http://127.0.0.1:8000/api/orders/mine', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to fetch orders');
        return response.json();
    })
    .then(data => {
        console.log('Orders data:', data.data);
        appender.innerHTML = ''; // Clear loading state

        if (!data.data || data.data.length === 0) {
            appender.innerHTML = '<div class="text-center py-4">You have no orders yet</div>';
            return;
        }

        // Create order cards for each order
        data.data.forEach(order => {
            const orderCard = `
                <div class="order-card" data-order-id="${order.id}">
                    <div class="order-header">
                        <div class="order-info">
                            <span class="order-id">Order #${order.id}</span>
                            <span class="order-date">${formatDate(order.created_at)}</span>
                        </div>
                        <div class="order-status status-${order.status.toLowerCase()}">
                            <i class="fas ${getStatusIcon(order.status)}"></i> ${capitalizeFirstLetter(order.status)}
                        </div>
                        <div class="order-total">
                            <span class="total-label">Total:</span>
                            <span class="total-amount">$${order.total_price}</span>
                        </div>
                    </div>
                    
                    <div class="order-items">
                        <table class="table items-table">
                            <thead>
                                <tr>
                                    <th>Medicine</th>
                                    <th>Quantity</th>
                                    <th>Price</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${order.items.map(item => `
                                    <tr>
                                        <td>${item.medicine}</td>
                                        <td>${item.quantity} ${item.quantity > 1 ? 'boxes' : 'box'}</td>
                                        <td>$${item.price}</td>
                                        <td>$${item.subtotal.toFixed(2)}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
            appender.insertAdjacentHTML('beforeend', orderCard);
        });

        // Initialize tooltips
        initTooltips();
    })
    .catch(error => {
        console.error('Error:', error);
        appender.innerHTML = '<div class="text-center py-4 text-danger">Error loading your orders</div>';
    });
}

// Helper function to format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Helper function to get status icon
function getStatusIcon(status) {
    switch(status.toLowerCase()) {
        case 'completed':
            return 'fa-check-circle';
        case 'processing':
            return 'fa-spinner';
        case 'cancelled':
            return 'fa-times-circle';
        default:
            return 'fa-info-circle';
    }
}

// Helper function to capitalize first letter
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

// Helper function to initialize tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    getUserOrders();
});