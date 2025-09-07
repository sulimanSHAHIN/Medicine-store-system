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


// Get Expiring Medicines Report
function getExpiringMedicines() {
    const token = localStorage.getItem('token');
    const appender = document.querySelector('.appender'); // Using generic appender class
    
    if (!token) {
        alert('Please login first');
        return;
    }

    // Show loading state
    appender.innerHTML = '<tr><td colspan="6" class="text-center">Loading expiring medicines...</td></tr>';

    fetch('http://127.0.0.1:8000/api/reports/expiring', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to fetch expiring medicines');
        return response.json();
    })
    .then(data => {
        console.log('Expiring medicines:', data.data);
        appender.innerHTML = ''; // Clear loading state

        if (!data.data || data.data.length === 0) {
            appender.innerHTML = '<tr><td colspan="6" class="text-center">No expiring medicines found</td></tr>';
            return;
        }

        // Create table rows for each expiring medicine
        data.data.forEach(medicine => {
            const row = `
                <tr class="expired-row" data-medicine-id="${medicine.id}">
                    <td>${medicine.name}</td>
                    <td>${medicine.category || 'N/A'}</td>
                    <td>${medicine.company}</td>
                    <td>${medicine.expiry_date}</td>
                    <td>${medicine.quantity} <span class="text-muted">boxes</span></td>
                    <td>
                        <button class="btn btn-sm btn-outline-danger discard-btn" data-id="${medicine.id}">
                            <i class="fas fa-trash"></i> Discard
                        </button>
                    </td>
                </tr>
            `;
            appender.insertAdjacentHTML('beforeend', row);
        });
    })
    .catch(error => {
        console.error('Error:', error);
        appender.innerHTML = `
            <tr><td colspan="6" class="text-center text-danger">Error loading expiring medicines</td></tr>
        `;
    });
}

// Delete/Discard Medicine Function
function discardMedicine(medicineId) {
    if (!confirm('Are you sure you want to discard this expired medicine?')) return;

    const token = localStorage.getItem('token');
    
    fetch(`http://127.0.0.1:8000/api/medicines/${medicineId}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Discard failed');
        // Remove the medicine row from table
        document.querySelector(`tr[data-medicine-id="${medicineId}"]`).remove();
        alert('Medicine discarded successfully');
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to discard medicine');
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Load expiring medicines
    getExpiringMedicines();
    
    // Event delegation for discard buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.discard-btn')) {
            const btn = e.target.closest('.discard-btn');
            discardMedicine(btn.dataset.id);
        }
    });
});