function getMedicine() {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryId = urlParams.get('number');
    const categoryName = urlParams.get('catName');
    console.log(categoryName)
    const token = localStorage.getItem('token');
    document.querySelector('#categoryName').textContent=categoryName;
    if (!token) {
        alert('Please login first');
        return;
    }

    fetch(`http://127.0.0.1:8000/api/categories/${categoryId}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => response.ok ? response.json() : Promise.reject('Failed to load medicines'))
    .then(data => {
        const appender = document.querySelector('.appender');
        if (!appender) return;

        appender.innerHTML = ''; // Clear existing rows

        data.data.medicines.forEach(medicine => {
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

        // Add event listeners after creating elements
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => populateEditForm(btn.dataset.id, data.data.medicines));
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => deleteMedicine(btn.dataset.id));
        });
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to load medicines');
    });
}

function populateEditForm(medicineId, medicines) {
    const medicine = medicines.find(m => m.id == medicineId);
    if (!medicine) return;

    document.getElementById('medicineModal').dataset.medicineId = medicineId;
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
}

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
        method: 'POST', // Using POST as requested
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(medicineData)
    })
    .then(response => response.ok ? response.json() : Promise.reject('Update failed'))
    .then(() => {
        alert('Medicine updated successfully');
        bootstrap.Modal.getInstance(document.getElementById('medicineModal')).hide();
        getMedicine(); // Refresh the list
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to update medicine');
    });
}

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
        alert('Medicine deleted successfully');
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to delete medicine');
    });
}

// Initialize when page loads
window.onload = getMedicine;




// 


function addNewMedicine() {
    // Get category ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryId = parseInt(urlParams.get('number'));
    const token = localStorage.getItem('token');

    // Prepare medicine data from form inputs
    const medicineData = {
        name: document.getElementById('medicineName').value,
        description: document.getElementById('medicineDescription').value,
        company: document.getElementById('medicineCompany').value,
        quantity: parseInt(document.getElementById('medicineQuantity').value),
        price: parseFloat(document.getElementById('medicinePrice').value),
        expiry_date: document.getElementById('medicineExpiry').value,
        category_id: categoryId  // Adding the required parameter
    };

    fetch('http://127.0.0.1:8000/api/medicines', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(medicineData)
    })
    .then(response => {
        if (!response.ok) throw new Error('Failed to add medicine');
        return response.json();
    })
    .then(() => {
        alert('Medicine added successfully');
        bootstrap.Modal.getInstance(document.getElementById('medicineModal')).hide();
        getMedicine(); // Refresh the medicine list
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to add medicine');
    });
}

// Set up the "Add New" button
document.getElementById('add-new-medicine').addEventListener('click', () => {
    // Clear the form for new entry
    document.getElementById('medicineModal').dataset.medicineId = '';
    document.getElementById('medicineName').value = '';
    document.getElementById('medicineDescription').value = '';
    document.getElementById('medicineCompany').value = '';
    document.getElementById('medicineQuantity').value = '';
    document.getElementById('medicinePrice').value = '';
    document.getElementById('medicineExpiry').value = '';
    
    // Change save button to trigger add function
    const saveBtn = document.getElementById('save');
    saveBtn.textContent = 'Add Medicine';
    saveBtn.onclick = addNewMedicine;
});