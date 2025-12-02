// localStorage utility functions for cake website

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Get cakes from localStorage
function getCakes() {
    const cakesJson = localStorage.getItem('cakes');
    return cakesJson ? JSON.parse(cakesJson) : [];
}

// Save cakes to localStorage
function saveCakes(cakes) {
    localStorage.setItem('cakes', JSON.stringify(cakes));
}

// Get bookings from localStorage
function getBookings() {
    const bookingsJson = localStorage.getItem('bookings');
    return bookingsJson ? JSON.parse(bookingsJson) : [];
}

// Save bookings to localStorage
function saveBookings(bookings) {
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

// Verify admin password
function verifyAdmin(password) {
    const storedPassword = localStorage.getItem('adminPassword');
    if (!storedPassword) {
        // Initialize default password if not set
        localStorage.setItem('adminPassword', 'admin123');
        return password === 'admin123';
    }
    return password === storedPassword;
}

// Initialize default data
function initDefaultData() {
    // Initialize admin password if not set
    if (!localStorage.getItem('adminPassword')) {
        localStorage.setItem('adminPassword', 'admin123');
    }

    // Initialize sample cakes if no cakes exist
    if (getCakes().length === 0) {
        const sampleCakes = [
            {
                id: generateId(),
                name: 'Classic Vanilla Cake',
                description: 'A timeless vanilla cake with buttercream frosting, perfect for any occasion.',
                price: 45.00,
                image_path: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
                created_at: new Date().toISOString()
            },
            {
                id: generateId(),
                name: 'Chocolate Delight',
                description: 'Rich chocolate cake layered with chocolate ganache and fresh berries.',
                price: 55.00,
                image_path: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400',
                created_at: new Date().toISOString()
            },
            {
                id: generateId(),
                name: 'Strawberry Shortcake',
                description: 'Light sponge cake with fresh strawberries and whipped cream.',
                price: 50.00,
                image_path: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400',
                created_at: new Date().toISOString()
            }
        ];
        saveCakes(sampleCakes);
    }
}

