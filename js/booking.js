// Booking form handling

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initDefaultData();
    setupBookingForms();
    checkUrlParams();
});

// Check URL parameters for pre-selected cake
function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const cakeId = urlParams.get('cake_id');
    
    if (cakeId) {
        // Switch to cake reservation tab
        const cakeTab = document.getElementById('cake-tab');
        if (cakeTab) {
            cakeTab.click();
        }
        
        // Pre-select the cake
        const cakeSelect = document.getElementById('cake-select');
        if (cakeSelect) {
            cakeSelect.value = cakeId;
        }
    }
    
    loadCakesForBooking();
}

// Load cakes for booking dropdown
function loadCakesForBooking() {
    const cakes = getCakes();
    const cakeSelect = document.getElementById('cake-select');
    
    if (!cakeSelect) return;
    
    cakeSelect.innerHTML = '<option value="">Select a cake...</option>';
    
    cakes.forEach(cake => {
        const option = document.createElement('option');
        option.value = cake.id;
        option.textContent = `${cake.name} - $${parseFloat(cake.price).toFixed(2)}`;
        cakeSelect.appendChild(option);
    });
}

// Setup booking forms
function setupBookingForms() {
    const cakeForm = document.getElementById('cake-reservation-form');
    const visitForm = document.getElementById('shop-visit-form');
    
    if (cakeForm) {
        cakeForm.addEventListener('submit', handleCakeReservation);
    }
    
    if (visitForm) {
        visitForm.addEventListener('submit', handleShopVisit);
    }
}

// Handle cake reservation form submission
function handleCakeReservation(e) {
    e.preventDefault();
    
    const formData = {
        cakeId: document.getElementById('cake-select').value,
        quantity: parseInt(document.getElementById('quantity').value),
        deliveryType: document.querySelector('input[name="delivery-type"]:checked')?.value,
        date: document.getElementById('cake-date').value,
        time: document.getElementById('cake-time').value,
        customerName: document.getElementById('cake-name').value,
        customerEmail: document.getElementById('cake-email').value,
        customerPhone: document.getElementById('cake-phone').value
    };
    
    // Validation
    if (!validateCakeReservation(formData)) {
        return;
    }
    
    // Create booking
    const booking = {
        id: generateId(),
        type: 'cake_reservation',
        cake_id: formData.cakeId,
        quantity: formData.quantity,
        delivery_type: formData.deliveryType,
        date: formData.date,
        time: formData.time,
        customer_name: formData.customerName,
        customer_email: formData.customerEmail,
        customer_phone: formData.customerPhone,
        status: 'pending',
        created_at: new Date().toISOString()
    };
    
    // Save booking
    const bookings = getBookings();
    bookings.push(booking);
    saveBookings(bookings);
    
    // Show success message
    showSuccessMessage('cake-reservation-form', booking.id);
    
    // Reset form
    document.getElementById('cake-reservation-form').reset();
}

// Handle shop visit form submission
function handleShopVisit(e) {
    e.preventDefault();
    
    const formData = {
        date: document.getElementById('visit-date').value,
        time: document.getElementById('visit-time').value,
        purpose: document.getElementById('visit-purpose').value,
        customerName: document.getElementById('visit-name').value,
        customerEmail: document.getElementById('visit-email').value,
        customerPhone: document.getElementById('visit-phone').value
    };
    
    // Validation
    if (!validateShopVisit(formData)) {
        return;
    }
    
    // Create booking
    const booking = {
        id: generateId(),
        type: 'shop_visit',
        date: formData.date,
        time: formData.time,
        purpose: formData.purpose,
        customer_name: formData.customerName,
        customer_email: formData.customerEmail,
        customer_phone: formData.customerPhone,
        status: 'pending',
        created_at: new Date().toISOString()
    };
    
    // Save booking
    const bookings = getBookings();
    bookings.push(booking);
    saveBookings(bookings);
    
    // Show success message
    showSuccessMessage('shop-visit-form', booking.id);
    
    // Reset form
    document.getElementById('shop-visit-form').reset();
}

// Validate cake reservation
function validateCakeReservation(data) {
    if (!data.cakeId) {
        showError('Please select a cake.');
        return false;
    }
    
    if (!data.quantity || data.quantity < 1) {
        showError('Please enter a valid quantity.');
        return false;
    }
    
    if (!data.deliveryType) {
        showError('Please select delivery or pickup.');
        return false;
    }
    
    if (!data.date || !data.time) {
        showError('Please select date and time.');
        return false;
    }
    
    // Check if date is in the future
    const selectedDateTime = new Date(data.date + 'T' + data.time);
    if (selectedDateTime <= new Date()) {
        showError('Please select a future date and time.');
        return false;
    }
    
    if (!data.customerName || !data.customerEmail || !data.customerPhone) {
        showError('Please fill in all customer details.');
        return false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.customerEmail)) {
        showError('Please enter a valid email address.');
        return false;
    }
    
    return true;
}

// Validate shop visit
function validateShopVisit(data) {
    if (!data.date || !data.time) {
        showError('Please select date and time.');
        return false;
    }
    
    // Check if date is in the future
    const selectedDateTime = new Date(data.date + 'T' + data.time);
    if (selectedDateTime <= new Date()) {
        showError('Please select a future date and time.');
        return false;
    }
    
    if (!data.purpose) {
        showError('Please select a purpose for your visit.');
        return false;
    }
    
    if (!data.customerName || !data.customerEmail || !data.customerPhone) {
        showError('Please fill in all customer details.');
        return false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.customerEmail)) {
        showError('Please enter a valid email address.');
        return false;
    }
    
    return true;
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 5000);
    } else {
        alert(message);
    }
}

// Show success message
function showSuccessMessage(formId, bookingId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success success-message';
    successDiv.innerHTML = `
        <h5>Booking Successful!</h5>
        <p>Your booking has been confirmed. Booking ID: <strong>${bookingId}</strong></p>
        <p>We'll contact you soon to confirm the details.</p>
        <a href="index.html" class="btn btn-primary mt-2">Return to Home</a>
    `;
    
    form.parentNode.insertBefore(successDiv, form);
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

