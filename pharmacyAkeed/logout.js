// Logout Function
function logoutUser() {
    const token = localStorage.getItem('token');
    
    // Show loading state on logout button
    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) {
        logoutBtn.disabled = true;
        const originalText = logoutBtn.innerHTML;
        logoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging out...';
    }

    // If no token exists, just redirect
    if (!token) {
        redirectToIndex();
        return;
    }

    fetch('http://127.0.0.1:8000/api/logout', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        // Always clear local storage and redirect, even if API fails
        clearAuthData();
        
        if (!response.ok) {
            throw new Error('Logout failed');
        }
        redirectToIndex();
    })
    .catch(error => {
        console.error('Logout error:', error);
        redirectToIndex();
    });
}

// Helper function to clear authentication data
function clearAuthData() {
    localStorage.removeItem('token');
    // Add any other user-related data you need to clear
}

// Helper function to redirect to index.html
function redirectToIndex() {
    window.location.href = 'index.html';
}

// Set up logout button event listener
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logoutUser);
    }
});