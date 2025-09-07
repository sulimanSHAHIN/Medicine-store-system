// Global variables
const token = localStorage.getItem('token');
let cartTotal = 0;
let cartItemsCount = 0;

// Fetch and display cart items
function getCart() {
    const appender = document.querySelector('.appender');
    const cartSummary = document.querySelector('.cart-summary');
    
    if (!token) {
        alert('Please login first');
        return;
    }

    // Show loading state
    appender.innerHTML = '<tr><td colspan="4" class="text-center">Loading cart items...</td></tr>';
    cartSummary.innerHTML = '<div class="text-center py-2">Loading cart summary...</div>';

    fetch('http://127.0.0.1:8000/api/cart', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to fetch cart');
        return response.json();
    })
    .then(data => {
        console.log('Cart data:', data.data);
        appender.innerHTML = ''; // Clear loading state

        if (!data.data || data.data.items.length === 0) {
            appender.innerHTML = '<tr><td colspan="4" class="text-center">Your cart is empty</td></tr>';
            updateCartSummary(0, 0);
            return;
        }

        // Create table rows for each cart item
        data.data.items.forEach(item => {
            const row = `
                <tr data-item-id="${item.id}">
                    <td>${item.medicine}</td>
                    <td>${item.quantity}</td>
                    <td>$${item.subtotal.toFixed(2)}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-danger remove-item-btn" data-item-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            appender.insertAdjacentHTML('beforeend', row);
        });

        // Update cart summary
        cartItemsCount = data.data.items.reduce((total, item) => total + item.quantity, 0);
        cartTotal = data.data.total;
        updateCartSummary(cartItemsCount, cartTotal);

        // Initialize tooltips
        initTooltips();
    })
    .catch(error => {
        console.error('Error:', error);
        appender.innerHTML = '<tr><td colspan="4" class="text-center text-danger">Error loading cart</td></tr>';
        cartSummary.innerHTML = '<div class="text-center py-2 text-danger">Error loading cart summary</div>';
    });
}

// Remove item from cart
function removeFromCart(itemId) {
    if (!confirm('Are you sure you want to remove this item from your cart?')) return;

    fetch(`http://127.0.0.1:8000/api/cart/${itemId}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to remove item');
        return response.json();
    })
    .then(() => {
        alert('Item removed from cart successfully');
        // Refresh cart
        getCart();
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to remove item from cart');
    });
}

// Submit order
function submitOrder() {
    if (cartItemsCount === 0) {
        alert('Your cart is empty');
        return;
    }

    if (!confirm('Proceed to checkout?')) return;

    fetch('http://127.0.0.1:8000/api/orders', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to submit order');
        return response.json();
    })
    .then(data => {
        alert('Order submitted successfully!');
        // Clear cart
        getCart();
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to submit order');
    });
}

// Update cart summary
function updateCartSummary(itemsCount, total) {
    const cartSummary = document.querySelector('.cart-summary');
    cartSummary.innerHTML = `
        <div class="summary-item">
            <span>Items:</span>
            <span class="value">${itemsCount}</span>
        </div>
        <div class="summary-item">
            <span>Total:</span>
            <span class="value">$${total.toFixed(2)}</span>
        </div>
        <button class="btn btn-primary checkout-btn" id="Submit">
            <i class="fas fa-credit-card me-2"></i>Proceed to Checkout
        </button>
    `;
}

// Initialize tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Load cart when page loads
    getCart();

    // Event delegation for remove buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.remove-item-btn')) {
            const button = e.target.closest('.remove-item-btn');
            removeFromCart(button.dataset.itemId);
        }
    });

    // Event delegation for submit order button
    document.addEventListener('click', function(e) {
        if (e.target.closest('#Submit')) {
            submitOrder();
        }
    });
});