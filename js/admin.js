// Admin panel logic

let isAuthenticated = 1234;
let editingCakeId = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initDefaultData();
    checkAuthentication();
});

// Check authentication
function checkAuthentication() {
    const password = prompt('Enter admin password:');
    
    if (!password) {
        window.location.href = 'index.html';
        return;
    }
    
    if (verifyAdmin(password)) {
        isAuthenticated = true;
        showAdminInterface();
    } else {
        alert('Incorrect password. Access denied.');
        window.location.href = 'index.html';
    }
}

// Show admin interface
function showAdminInterface() {
    document.getElementById('password-prompt').style.display = 'none';
    document.getElementById('admin-interface').style.display = 'block';
    
    loadCakes();
    loadBookings();
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    // Cake form
    const cakeForm = document.getElementById('add-cake-form');
    if (cakeForm) {
        cakeForm.addEventListener('submit', handleAddCake);
    }
    
    // Booking filter
    const bookingFilter = document.getElementById('booking-filter');
    if (bookingFilter) {
        bookingFilter.addEventListener('change', loadBookings);
    }
}

// Load and display cakes
function loadCakes() {
    const cakes = getCakes();
    const cakesList = document.getElementById('cakes-list');
    
    if (!cakesList) return;
    
    if (cakes.length === 0) {
        cakesList.innerHTML = '<tr><td colspan="5" class="text-center">No cakes available. Add your first cake!</td></tr>';
        return;
    }
    
    cakesList.innerHTML = '';
    
    cakes.forEach(cake => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${cake.image_path || 'https://via.placeholder.com/100?text=Cake'}" 
                     alt="${escapeHtml(cake.name)}" 
                     style="width: 100px; height: 100px; object-fit: cover; border-radius: 5px;"
                     onerror="this.src='https://via.placeholder.com/100?text=Cake'"></td>
            <td>${escapeHtml(cake.name)}</td>
            <td>${escapeHtml(cake.description || '')}</td>
            <td>$${parseFloat(cake.price).toFixed(2)}</td>
            <td>
                <button class="btn btn-sm btn-edit" onclick="editCake('${cake.id}')">Edit</button>
                <button class="btn btn-sm btn-delete" onclick="deleteCake('${cake.id}')">Delete</button>
            </td>
        `;
        cakesList.appendChild(row);
    });
}

// Handle add cake form submission
function handleAddCake(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('cake-name').value.trim(),
        description: document.getElementById('cake-description').value.trim(),
        price: parseFloat(document.getElementById('cake-price').value),
        image_path: document.getElementById('cake-image').value.trim()
    };
    
    // Validation
    if (!formData.name || !formData.price || formData.price <= 0) {
        alert('Please fill in all required fields with valid values.');
        return;
    }
    
    const cakes = getCakes();
    const isEditing = !!editingCakeId;
    
    if (editingCakeId) {
        // Update existing cake
        const index = cakes.findIndex(c => c.id === editingCakeId);
        if (index !== -1) {
            cakes[index] = {
                ...cakes[index],
                name: formData.name,
                description: formData.description,
                price: formData.price,
                image_path: formData.image_path
            };
        }
        editingCakeId = null;
        document.getElementById('add-cake-form').querySelector('button[type="submit"]').textContent = 'Add Cake';
    } else {
        // Add new cake
        const newCake = {
            id: generateId(),
            name: formData.name,
            description: formData.description,
            price: formData.price,
            image_path: formData.image_path,
            created_at: new Date().toISOString()
        };
        cakes.push(newCake);
    }
    
    saveCakes(cakes);
    loadCakes();
    document.getElementById('add-cake-form').reset();
    
    alert(isEditing ? 'Cake updated successfully!' : 'Cake added successfully!');
}

// Edit cake
function editCake(cakeId) {
    const cakes = getCakes();
    const cake = cakes.find(c => c.id === cakeId);
    
    if (!cake) return;
    
    editingCakeId = cakeId;
    
    document.getElementById('cake-name').value = cake.name;
    document.getElementById('cake-description').value = cake.description || '';
    document.getElementById('cake-price').value = cake.price;
    document.getElementById('cake-image').value = cake.image_path || '';
    
    document.getElementById('add-cake-form').querySelector('button[type="submit"]').textContent = 'Update Cake';
    document.getElementById('add-cake-form').scrollIntoView({ behavior: 'smooth' });
}

// Delete cake
function deleteCake(cakeId) {
    if (!confirm('Are you sure you want to delete this cake?')) {
        return;
    }
    
    const cakes = getCakes();
    const filteredCakes = cakes.filter(c => c.id !== cakeId);
    saveCakes(filteredCakes);
    loadCakes();
    alert('Cake deleted successfully!');
}

// Load and display bookings
function loadBookings() {
    const bookings = getBookings();
    const filter = document.getElementById('booking-filter')?.value || 'all';
    const bookingsList = document.getElementById('bookings-list');
    
    if (!bookingsList) return;
    
    // Filter bookings
    let filteredBookings = bookings;
    if (filter !== 'all') {
        filteredBookings = bookings.filter(b => b.type === filter);
    }
    
    // Sort by date (newest first)
    filteredBookings.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    
    if (filteredBookings.length === 0) {
        bookingsList.innerHTML = '<tr><td colspan="6" class="text-center">No bookings found.</td></tr>';
        return;
    }
    
    bookingsList.innerHTML = '';
    
    filteredBookings.forEach(booking => {
        const row = document.createElement('tr');
        const cake = booking.cake_id ? getCakes().find(c => c.id === booking.cake_id) : null;
        const bookingDate = new Date(booking.date + 'T' + booking.time);
        const formattedDate = bookingDate.toLocaleDateString() + ' ' + bookingDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        row.innerHTML = `
            <td>${booking.type === 'cake_reservation' ? 'Cake Reservation' : 'Shop Visit'}</td>
            <td>${cake ? escapeHtml(cake.name) : (booking.purpose || 'N/A')}</td>
            <td>${escapeHtml(booking.customer_name)}</td>
            <td>${escapeHtml(booking.customer_email)}</td>
            <td>${formattedDate}</td>
            <td>
                <span class="status-badge status-${booking.status}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
            </td>
            <td>
                <button class="btn btn-sm btn-complete" onclick="markBookingComplete('${booking.id}')" 
                        ${booking.status === 'completed' ? 'disabled' : ''}>Complete</button>
                <button class="btn btn-sm btn-delete" onclick="deleteBooking('${booking.id}')">Delete</button>
                <button class="btn btn-sm btn-edit" onclick="viewBookingDetails('${booking.id}')">Details</button>
            </td>
        `;
        bookingsList.appendChild(row);
    });
}

// Mark booking as completed
function markBookingComplete(bookingId) {
    const bookings = getBookings();
    const index = bookings.findIndex(b => b.id === bookingId);
    
    if (index !== -1) {
        bookings[index].status = 'completed';
        saveBookings(bookings);
        loadBookings();
        alert('Booking marked as completed!');
    }
}

// Delete booking
function deleteBooking(bookingId) {
    if (!confirm('Are you sure you want to delete this booking?')) {
        return;
    }
    
    const bookings = getBookings();
    const filteredBookings = bookings.filter(b => b.id !== bookingId);
    saveBookings(filteredBookings);
    loadBookings();
    alert('Booking deleted successfully!');
}

// View booking details
function viewBookingDetails(bookingId) {
    const bookings = getBookings();
    const booking = bookings.find(b => b.id === bookingId);
    
    if (!booking) return;
    
    const cake = booking.cake_id ? getCakes().find(c => c.id === booking.cake_id) : null;
    const bookingDate = new Date(booking.date + 'T' + booking.time);
    const formattedDate = bookingDate.toLocaleDateString() + ' ' + bookingDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    let details = `Booking Details\n\n`;
    details += `Type: ${booking.type === 'cake_reservation' ? 'Cake Reservation' : 'Shop Visit'}\n`;
    details += `Status: ${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}\n`;
    details += `Date & Time: ${formattedDate}\n\n`;
    
    if (booking.type === 'cake_reservation') {
        details += `Cake: ${cake ? cake.name : 'N/A'}\n`;
        details += `Quantity: ${booking.quantity}\n`;
        details += `Delivery Type: ${booking.delivery_type}\n`;
    } else {
        details += `Purpose: ${booking.purpose}\n`;
    }
    
    details += `\nCustomer Details:\n`;
    details += `Name: ${booking.customer_name}\n`;
    details += `Email: ${booking.customer_email}\n`;
    details += `Phone: ${booking.customer_phone}\n`;
    details += `\nBooking ID: ${booking.id}\n`;
    details += `Created: ${new Date(booking.created_at).toLocaleString()}`;
    
    alert(details);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

