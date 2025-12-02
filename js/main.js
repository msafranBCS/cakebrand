// Homepage logic for cake catalog

// Initialize data on page load
document.addEventListener('DOMContentLoaded', function() {
    initDefaultData();
    loadCakes();
});

// Load and display cakes from localStorage
function loadCakes() {
    const cakes = getCakes();
    const catalogContainer = document.getElementById('cake-catalog');
    
    if (!catalogContainer) return;
    
    if (cakes.length === 0) {
        catalogContainer.innerHTML = `
            <div class="empty-state">
                <h3>No cakes available at the moment</h3>
                <p>Check back soon for our delicious cake collection!</p>
            </div>
        `;
        return;
    }
    
    catalogContainer.innerHTML = '';
    
    cakes.forEach(cake => {
        const cakeCard = createCakeCard(cake);
        catalogContainer.appendChild(cakeCard);
    });
}

// Create a cake card element
function createCakeCard(cake) {
    const col = document.createElement('div');
    col.className = 'col-md-4 col-sm-6 mb-4';
    
    col.innerHTML = `
        <div class="card cake-card">
            <img src="${cake.image_path || 'https://via.placeholder.com/400x250?text=Cake'}" 
                 class="card-img-top" 
                 alt="${cake.name}"
                 onerror="this.src='https://via.placeholder.com/400x250?text=Cake'">
            <div class="card-body">
                <h5 class="card-title">${escapeHtml(cake.name)}</h5>
                <p class="card-text">${escapeHtml(cake.description || '')}</p>
                <div class="cake-price">$${parseFloat(cake.price).toFixed(2)}</div>
                <a href="booking.html?cake_id=${cake.id}" class="btn btn-book w-100">Book Now</a>
            </div>
        </div>
    `;
    
    return col;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

