// Get URL parameters
const urlParams = new URLSearchParams(window.location.search);
const categoryId = urlParams.get('number');
const categoryName = urlParams.get('catName');
const token = localStorage.getItem('token');

// Set category name in the page
if (categoryName) {
    document.querySelector('#categoryName').textContent = categoryName;
}

// Fetch medicines for the category
function getMedicines() {
    const appender = document.querySelector('.appender');
    
    if (!token) {
        alert('Please login first');
        return;
    }

    // Show loading state
    appender.innerHTML = '<tr><td colspan="6" class="text-center">Loading medicines...</td></tr>';

    fetch(`http://127.0.0.1:8000/api/categories/${categoryId}`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to fetch medicines');
        return response.json();
    })
    .then(data => {
        console.log('Medicines data:', data.data);
        appender.innerHTML = ''; // Clear loading state

        if (!data.data || data.data.medicines.length === 0) {
            appender.innerHTML = '<tr><td colspan="6" class="text-center">No medicines found in this category</td></tr>';
            return;
        }

        // Create table rows for each medicine
        data.data.medicines.forEach(medicine => {
            const row = `
                <tr data-medicine-id="${medicine.id}">
                    <td>${medicine.name}</td>
                    <td>${medicine.description}</td>
                    <td>${medicine.company}</td>
                    <td>$${medicine.price}</td>
                    <td>${medicine.expiry_date}</td>
                    <td>
                        <div class="quantity-selector">
                            <select class="form-select form-select-sm quantity-select" data-medicine-id="${medicine.id}">
                                ${Array.from({length: 10}, (_, i) => 
                                    `<option value="${i+1}">${i+1}</option>`
                                ).join('')}
                            </select>
                            <button class="btn btn-sm btn-primary add-btn" data-medicine-id="${medicine.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
            appender.insertAdjacentHTML('beforeend', row);
        });

        // Initialize tooltips
        initTooltips();
    })
    .catch(error => {
        console.error('Error:', error);
        appender.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Error loading medicines</td></tr>';
    });
}

// Add to cart function
function addToCart(medicineId, quantity) {
    if (!token) {
        alert('Please login first');
        return;
    }

    fetch('http://127.0.0.1:8000/api/cart', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            medicine_id: medicineId,
            quantity: quantity
        })
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to add to cart');
        return response.json();
    })
    .then(data => {
        alert('Item added to cart successfully!');
        // You might want to update cart counter here if you have one
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to add item to cart');
    });
}

// Event delegation for add to cart buttons
document.addEventListener('click', function(e) {
    // Handle add to cart button clicks
    if (e.target.closest('.add-btn')) {
        const button = e.target.closest('.add-btn');
        const medicineId = button.dataset.medicineId;
        const quantity = document.querySelector(`.quantity-select[data-medicine-id="${medicineId}"]`).value;
        
        addToCart(medicineId, parseInt(quantity));
    }
});

// Helper function to initialize tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    getMedicines();
});