// console.log("DONE");
// const registerForm = document.querySelector('#start-search');

// registerForm.addEventListener('click', (event) => {

// event.preventDefault();
// const type = document.querySelector('#select-type').value;
// const query = document.querySelector('#search').value;
// token=localStorage.getItem('token');
//     // const data = {
//     // type,
//     // query
//     // };
//     fetch(`http://127.0.0.1:8000/api/medicines/search`, {
//     method: 'POST',
//     headers: {
//         // 'Content-Type':'application/json'
//         // ,"Accept":'application/json'
//         // ,
//         'Authorization': `Bearer ${token}`,
        
//     },
//     // body: JSON.stringify(data)
//     redirect:"follow"
//     })
//     .then(response => response.json())
//     .then(data => {
//     console.log(data);
//     })
//     .catch(error => {
//     console.error(error);
//     });
// }
// );

// document.getElementById('start-search').addEventListener('click', function() {
//     const searchType = document.getElementById('select-type').value;
//     const searchQuery = document.getElementById('search').value;
//     const token = localStorage.getItem('token');

//     if (!searchQuery) {
//         alert('Please enter a search term');
//         return;
//     }

//     fetch(`http://127.0.0.1:8000/api/medicines/search?type=${searchType}&query=${encodeURIComponent(searchQuery)}`, {
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//         }
//     })
//     .then(response => {
//         if (!response.ok) throw new Error('Search failed');
//         return response.json();
//     })
//     .then(data => {
//         console.log(data.data);
//          const appender = document.querySelector('.appender');
//         if (!appender) return;

//         appender.innerHTML = ''; // Clear existing rows

//         data.data.forEach(medicine => {
//             const row = `
//                 <tr data-medicine-id="${medicine.id}">
//                     <td>${medicine.name}</td>
//                     <td>${medicine.description}</td>
//                     <td>${medicine.company}</td>
//                     <td>${medicine.quantity} <span class="text-muted">boxes</span></td>
//                     <td>$${medicine.price}</td>
//                     <td>${medicine.expiry_date}</td>
//                     <td>
//                         <button class="btn btn-sm btn-outline-primary edit-btn" 
//                                 data-bs-toggle="modal" 
//                                 data-bs-target="#medicineModal"
//                                 data-id="${medicine.id}">
//                             <i class="fas fa-edit"></i>
//                         </button>
//                         <button class="btn btn-sm btn-outline-danger delete-btn" 
//                                 data-id="${medicine.id}">
//                             <i class="fas fa-trash"></i>
//                         </button>
//                     </td>
//                 </tr>
//             `;
//             appender.insertAdjacentHTML('beforeend', row);
//         });

//         // Add event listeners after creating elements
//         document.querySelectorAll('.edit-btn').forEach(btn => {
//             btn.addEventListener('click', () => populateEditForm(btn.dataset.id, data.data.medicines));
//         });

//         document.querySelectorAll('.delete-btn').forEach(btn => {
//             btn.addEventListener('click', () => deleteMedicine(btn.dataset.id));
//         });
        
//     })
//     .catch(error => {
//         console.error('Search error:', error);
//         document.querySelector('.appender').innerHTML = `
//             <tr><td colspan="7" class="text-center text-danger">Error loading search results</td></tr>
//         `;
//     });
// });



// function deleteMedicine(medicineId) {
//     if (!confirm('Are you sure you want to delete this medicine?')) return;

//     const token = localStorage.getItem('token');
    
//     fetch(`http://127.0.0.1:8000/api/medicines/${medicineId}`, {
//         method: 'DELETE',
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//         }
//     })
//     .then(response => {
//         if (!response.ok) throw new Error('Delete failed');
//         document.querySelector(`tr[data-medicine-id="${medicineId}"]`).remove();
//         alert('Medicine deleted successfully');
//     })
//     .catch(error => {
//         console.error('Error:', error);
//         alert('Failed to delete medicine');
//     });
// }

// function updateMedicine() {
//     const medicineId = document.getElementById('medicineModal').dataset.medicineId;
//     const token = localStorage.getItem('token');

//     const medicineData = {
//         name: document.getElementById('medicineName').value,
//         description: document.getElementById('medicineDescription').value,
//         company: document.getElementById('medicineCompany').value,
//         quantity: parseInt(document.getElementById('medicineQuantity').value),
//         price: parseFloat(document.getElementById('medicinePrice').value),
//         expiry_date: document.getElementById('medicineExpiry').value
//     };

//     fetch(`http://127.0.0.1:8000/api/medicines/${medicineId}`, {
//         method: 'POST', // Using POST as requested
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(medicineData)
//     })
//     .then(response => response.ok ? response.json() : Promise.reject('Update failed'))
//     .then(() => {
//         alert('Medicine updated successfully');
//         bootstrap.Modal.getInstance(document.getElementById('medicineModal')).hide();
//         getMedicine(); // Refresh the list
//     })
//     .catch(error => {
//         console.error('Error:', error);
//         alert('Failed to update medicine');
//     });
// }

// function populateEditForm(medicineId, medicines) {
//     const medicine = medicines.find(m => m.id == medicineId);
//     if (!medicine) return;

//     document.getElementById('medicineModal').dataset.medicineId = medicineId;
//     document.getElementById('medicineName').value = medicine.name;
//     document.getElementById('medicineDescription').value = medicine.description;
//     document.getElementById('medicineCompany').value = medicine.company;
//     document.getElementById('medicineQuantity').value = medicine.quantity;
//     document.getElementById('medicinePrice').value = medicine.price;
//     document.getElementById('medicineExpiry').value = medicine.expiry_date;

//     // Set up save button
//     const saveBtn = document.getElementById('save');
//     saveBtn.textContent = 'Update Medicine';
//     saveBtn.onclick = updateMedicine;
// }



// Search Functionality
document.getElementById('start-search').addEventListener('click', function() {
    const searchType = document.getElementById('select-type').value;
    const searchQuery = document.getElementById('search').value;
    const token = localStorage.getItem('token');

    if (!searchQuery) {
        alert('Please enter a search term');
        return;
    }

    fetch(`http://127.0.0.1:8000/api/medicines/search?type=${searchType}&query=${encodeURIComponent(searchQuery)}`, {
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
        const appender = document.querySelector('.appender');
        if (!appender) return;

        appender.innerHTML = ''; // Clear existing rows

        if (!data.data || data.data.length === 0) {
            appender.innerHTML = '<tr><td colspan="7" class="text-center">No medicines found</td></tr>';
            return;
        }

        data.data.forEach(medicine => {
            const row = `
                <tr data-medicine-id="${medicine.id}">
                    <td>${medicine.name}</td>
                    <td>${medicine.description}</td>
                    <td>${medicine.company}</td>
                    <td>${medicine.quantity}</td>
                    <td>$${medicine.price}</td>
                    <td>${medicine.expiry_date}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary edit-btn" 
                                data-bs-toggle="modal" 
                                data-bs-target="#medicineModal"
                                data-id="${medicine.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger delete-btn" 
                                data-id="${medicine.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            appender.insertAdjacentHTML('beforeend', row);
        });

        // Initialize Bootstrap tooltips (if needed)
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });

    })
    .catch(error => {
        console.error('Search error:', error);
        document.querySelector('.appender').innerHTML = `
            <tr><td colspan="7" class="text-center text-danger">Error loading search results: ${error.message}</td></tr>
        `;
    });
});

// Delete Medicine Function
function deleteMedicine(medicineId) {
    if (!confirm('Are you sure you want to delete this medicine?')) return;

    const token = localStorage.getItem('token');
    
    fetch(`http://127.0.0.1:8000/api/medicines/${medicineId}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Delete failed');
        document.querySelector(`tr[data-medicine-id="${medicineId}"]`).remove();
        showAlert('Medicine deleted successfully', 'success');
    })
    .catch(error => {
        console.error('Error:', error);
        showAlert('Failed to delete medicine', 'danger');
    });
}

// Update Medicine Function
function updateMedicine() {
    const medicineId = document.getElementById('medicineModal').dataset.medicineId;
    const token = localStorage.getItem('token');

    const medicineData = {
        name: document.getElementById('medicineName').value,
        description: document.getElementById('medicineDescription').value,
        company: document.getElementById('medicineCompany').value,
        quantity: parseInt(document.getElementById('medicineQuantity').value),
        price: parseFloat(document.getElementById('medicinePrice').value),
        expiry_date: document.getElementById('medicineExpiry').value
    };

    fetch(`http://127.0.0.1:8000/api/medicines/${medicineId}`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(medicineData)
    })
    .then(response => {
        if (!response.ok) throw new Error('Update failed');
        return response.json();
    })
    .then(() => {
        showAlert('Medicine updated successfully', 'success');
        const modalEl = document.getElementById('medicineModal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
        
        // Refresh the search results
        document.getElementById('start-search').click();
    })
    .catch(error => {
        console.error('Error:', error);
        showAlert('Failed to update medicine', 'danger');
    });
}

// Populate Edit Form
function populateEditForm(medicineId) {
    const token = localStorage.getItem('token');
    
    // Fetch the specific medicine details
    fetch(`http://127.0.0.1:8000/api/medicines/${medicineId}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to fetch medicine details');
        return response.json();
    })
    .then(data => {
        const medicine = data.data;
        const modal = document.getElementById('medicineModal');
        modal.dataset.medicineId = medicine.id;
        
        document.getElementById('medicineName').value = medicine.name;
        document.getElementById('medicineDescription').value = medicine.description;
        document.getElementById('medicineCompany').value = medicine.company;
        document.getElementById('medicineQuantity').value = medicine.quantity;
        document.getElementById('medicinePrice').value = medicine.price;
        document.getElementById('medicineExpiry').value = medicine.expiry_date;

        // Set up save button
        const saveBtn = document.getElementById('save');
        saveBtn.textContent = 'Update Medicine';
        saveBtn.onclick = updateMedicine;
    })
    .catch(error => {
        console.error('Error fetching medicine details:', error);
        showAlert('Failed to load medicine details', 'danger');
    });
}

// Helper function to show alerts
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.role = 'alert';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    const container = document.querySelector('.alert-container') || document.body;
    container.prepend(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Event Delegation for dynamic buttons
document.addEventListener('click', function(e) {
    // Handle edit buttons
    if (e.target.closest('.edit-btn')) {
        const btn = e.target.closest('.edit-btn');
        const medicineId = btn.dataset.id;
        populateEditForm(medicineId);
    }
    
    // Handle delete buttons
    if (e.target.closest('.delete-btn')) {
        const btn = e.target.closest('.delete-btn');
        const medicineId = btn.dataset.id;
        deleteMedicine(medicineId);
    }
});

// Initialize the modal
const medicineModal = document.getElementById('medicineModal');
if (medicineModal) {
    medicineModal.addEventListener('hidden.bs.modal', function () {
        // Clear form when modal is closed
        this.querySelector('form').reset();
        delete this.dataset.medicineId;
        
        // Reset save button
        const saveBtn = document.getElementById('save');
        saveBtn.textContent = 'Save';
        saveBtn.onclick = null;
    });
}