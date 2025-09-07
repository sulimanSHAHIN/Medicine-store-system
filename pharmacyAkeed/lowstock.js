// function getLowStockMedicines() {
//     const token = localStorage.getItem('token');
//     const appender = document.querySelector('.appender');
    
//     if (!token) {
//         alert('Please login first');
//         return;
//     }

//     // Show loading state
//     appender.innerHTML = '<tr><td colspan="5" class="text-center">Loading low stock items...</td></tr>';

//     fetch('http://127.0.0.1:8000/api/reports/low-stock', {
//         method: 'GET',
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//         }
//     })
//     .then(response => {
//         if (!response.ok) throw new Error('Failed to fetch low stock items');
//         return response.json();
//     })
//     .then(data => {
//         console.log('Low stock items:', data.data);
//         appender.innerHTML = ''; // Clear loading state

//         if (!data.data || data.data.length === 0) {
//             appender.innerHTML = '<tr><td colspan="5" class="text-center">No low stock items found</td></tr>';
//             return;
//         }

//         data.data.forEach(medicine => {
//             const row = `
//                 <tr class="low-stock-warning" data-medicine-id="${medicine.id}">
//                     <td>${medicine.name}</td>
//                     <td>${medicine.category || 'N/A'}</td>
//                     <td>${medicine.company}</td>
//                     <td>${medicine.quantity} <span class="text-muted">boxes</span></td>
//                     <td>
//                         <button class="btn btn-sm btn-primary add-stock-btn" 
//                                 data-bs-toggle="modal" 
//                                 data-bs-target="#addStockModal"
//                                 data-id="${medicine.id}">
//                             <i class="fas fa-plus me-1"></i>Add
//                         </button>
//                     </td>
//                 </tr>
//             `;
//             appender.insertAdjacentHTML('beforeend', row);
//         });

//         // Initialize Bootstrap tooltips
//         const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
//         tooltipTriggerList.map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

//     })
//     .catch(error => {
//         console.error('Error fetching low stock items:', error);
//         appender.innerHTML = `
//             <tr><td colspan="5" class="text-center text-danger">Error loading low stock items: ${error.message}</td></tr>
//         `;
//     });
// }

// // Call this function when the page loads or when the low stock tab is clicked
// document.addEventListener('DOMContentLoaded', function() {
//     // If on the low stock page, load immediately
//     if (document.querySelector('.appender')) {
//         getLowStockMedicines();
//     }
// });

// // Event delegation for add stock buttons
// document.addEventListener('click', function(e) {
//     if (e.target.closest('.add-stock-btn')) {
//         const button = e.target.closest('.add-stock-btn');
//         const medicineId = button.dataset.id;
//         // You can implement the add stock functionality here
//         console.log('Add stock for medicine ID:', medicineId);
        
//         // Example: Set the medicine ID in the modal
//         document.getElementById('addStockModal').dataset.medicineId = medicineId;
//     }
// });


// Get Low Stock Medicines
function getLowStockMedicines() {
    const token = localStorage.getItem('token');
    const appender = document.querySelector('.appender');
    
    if (!token) {
        alert('Please login first');
        return;
    }

    // Show loading state
    appender.innerHTML = '<tr><td colspan="5" class="text-center">Loading low stock items...</td></tr>';

    fetch('http://127.0.0.1:8000/api/reports/low-stock', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to fetch low stock items');
        return response.json();
    })
    .then(data => {
        console.log('Low stock items:', data.data);
        appender.innerHTML = ''; // Clear loading state

        if (!data.data || data.data.length === 0) {
            appender.innerHTML = '<tr><td colspan="5" class="text-center">No low stock items found</td></tr>';
            return;
        }

        data.data.forEach(medicine => {
            const row = `
                <tr class="low-stock-warning" data-medicine-id="${medicine.id}">
                    <td>${medicine.name}</td>
                    <td>${medicine.category || 'N/A'}</td>
                    <td>${medicine.company}</td>
                    <td>${medicine.quantity} <span class="text-muted">boxes</span></td>
                    <td>
                        <button class="btn btn-sm btn-primary add-stock-btn" 
                                data-bs-toggle="modal" 
                                data-bs-target="#addStockModal"
                                data-id="${medicine.id}">
                            <i class="fas fa-plus me-1"></i>Add
                        </button>
                    </td>
                </tr>
            `;
            appender.insertAdjacentHTML('beforeend', row);
        });

        // Initialize tooltips
        initTooltips();

    })
    .catch(error => {
        console.error('Error fetching low stock items:', error);
        appender.innerHTML = `
            <tr><td colspan="5" class="text-center text-danger">Error loading low stock items: ${error.message}</td></tr>
        `;
    });
}

// Add Quantity Function
function addQuantity() {
    const medicineId = document.getElementById('addStockModal').dataset.medicineId;
    const quantityToAdd = document.getElementById('quantityToAdd').value;
    const token = localStorage.getItem('token');

    if (!quantityToAdd || isNaN(quantityToAdd) || quantityToAdd <= 0) {
        alert('Please enter a valid quantity');
        return;
    }

    const requestData = {
        new_qty: parseInt(quantityToAdd)
    };

    fetch(`http://127.0.0.1:8000/api/medicines/${medicineId}/add-quantity`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestData)
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to add quantity');
        return response.json();
    })
    .then(data => {
        alert('Quantity added successfully!');
        // Close the modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('addStockModal'));
        modal.hide();
        // Refresh the low stock list
        getLowStockMedicines();
    })
    .catch(error => {
        console.error('Error adding quantity:', error);
        alert('Failed to add quantity: ' + error.message);
    });
}

// Initialize Tooltips
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Load low stock items when page loads
    if (document.querySelector('.appender')) {
        getLowStockMedicines();
    }

    // Set up add quantity button
    document.getElementById('add-quantity').addEventListener('click', addQuantity);

    // Set up modal hidden event to clear form
    const addStockModal = document.getElementById('addStockModal');
    if (addStockModal) {
        addStockModal.addEventListener('hidden.bs.modal', function() {
            document.getElementById('quantityToAdd').value = '';
            delete this.dataset.medicineId;
        });
    }
});

// Event Delegation for dynamic buttons
document.addEventListener('click', function(e) {
    // Handle add stock buttons
    if (e.target.closest('.add-stock-btn')) {
        const button = e.target.closest('.add-stock-btn');
        const medicineId = button.dataset.id;
        document.getElementById('addStockModal').dataset.medicineId = medicineId;
        
        // Optional: Set medicine name in modal title
        const medicineName = button.closest('tr').querySelector('td:first-child').textContent;
        document.querySelector('#addStockModal .modal-title').textContent = `Add Stock: ${medicineName}`;
    }
});