// Search Medicines Function
function searchMedicines() {
    const token = localStorage.getItem('token');
    const searchType = document.getElementById('select-type').value;
    const searchQuery = document.getElementById('search').value;
    const appender = document.querySelector('.appender');

    if (!searchQuery) {
        alert('Please enter a search term');
        return;
    }

    if (!token) {
        alert('Please login first');
        return;
    }

    // Show loading state
    appender.innerHTML = '<tr><td colspan="6" class="text-center">Searching medicines...</td></tr>';

    fetch(`http://127.0.0.1:8000/api/medicines/search?type=${searchType}&query=${encodeURIComponent(searchQuery)}`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Search failed');
        return response.json();
    })
    .then(data => {
        console.log('Search results:', data.data);
        appender.innerHTML = ''; // Clear loading state

        if (!data.data || data.data.length === 0) {
            appender.innerHTML = '<tr><td colspan="6" class="text-center">No medicines found</td></tr>';
            return;
        }

        // Create table rows for each medicine
        data.data.forEach(medicine => {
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
        appender.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Error searching medicines</td></tr>';
    });
}

// Add to Cart Function
function addToCart(medicineId, quantity) {
    const token = localStorage.getItem('token');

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
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to add item to cart');
    });
}

// Initialize tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Search button click handler
    document.getElementById('start-search').addEventListener('click', searchMedicines);

    // Add to cart button click handler (event delegation)
    document.addEventListener('click', function(e) {
        if (e.target.closest('.add-btn')) {
            const button = e.target.closest('.add-btn');
            const medicineId = button.dataset.medicineId;
            const quantity = document.querySelector(`.quantity-select[data-medicine-id="${medicineId}"]`).value;
            addToCart(medicineId, parseInt(quantity));
        }
    });
});