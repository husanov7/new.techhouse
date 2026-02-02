// Catalog dropdown toggle
document.addEventListener('DOMContentLoaded', function() {
    const catalogBtn = document.getElementById('catalogBtn');
    const catalogMenu = document.getElementById('catalogMenu');
    
    if (catalogBtn && catalogMenu) {
        catalogBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            catalogMenu.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!catalogBtn.contains(e.target) && !catalogMenu.contains(e.target)) {
                catalogMenu.classList.remove('active');
            }
        });
    }
    
    // Load products on homepage
    const productsContainer = document.getElementById('productsContainer');
    if (productsContainer) {
        loadProducts(productsData.slice(0, 8));
    }
});

// Load products into container
function loadProducts(products, containerId = 'productsContainer') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const favorites = getFavorites();
    
    container.innerHTML = products.map(product => {
        const isFavorite = favorites.some(fav => fav.id === product.id);
        const badgeClass = product.badgeClass || '';
        
        return `
            <div class="col-lg-3 col-md-4 col-sm-6">
                <div class="product-card" onclick="showProductModal(${product.id})">
                    ${product.badge ? `<div class="product-badge ${badgeClass}">${product.badge}</div>` : ''}
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                    <div class="product-image">
                        ${product.image ? 
                            `<img src="${product.image}" alt="${product.name}">` : 
                            `<i class="fas ${product.icon} product-placeholder-icon"></i>`
                        }
                    </div>
                    <div class="product-info">
                        <h5>${product.name}</h5>
                        <div class="product-rating">
                            ${getStarRating(product.rating)}
                            <span>(${product.reviews})</span>
                        </div>
                        <div class="product-price">
                            ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
                            <span class="current-price">${formatPrice(product.price)} so'm</span>
                        </div>
                        <div class="product-actions">
                            <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                                <i class="fas fa-shopping-cart"></i> Savatga
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Get star rating HTML
function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let html = '';
    for (let i = 0; i < fullStars; i++) {
        html += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        html += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        html += '<i class="far fa-star"></i>';
    }
    return html;
}

// Format price with thousands separator
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Add to cart
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            icon: product.icon,
            quantity: 1
        });
    }
    
    saveCart(cart);
    showNotification('Mahsulot savatga qo\'shildi!', 'success');
}

// Toggle favorite
function toggleFavorite(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    let favorites = getFavorites();
    const index = favorites.findIndex(fav => fav.id === productId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification('Sevimlilardan o\'chirildi', 'info');
    } else {
        favorites.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            icon: product.icon
        });
        showNotification('Sevimlilarga qo\'shildi!', 'success');
    }
    
    saveFavorites(favorites);
    
    // Update favorite button state
    const btn = event.target.closest('.favorite-btn');
    if (btn) {
        btn.classList.toggle('active');
    }
}

// Show product modal
let currentModalProductId = null;

function showProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    currentModalProductId = productId;
    
    // Set modal content
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductRating').innerHTML = `
        ${getStarRating(product.rating)}
        <span style="color: #6b7280; margin-left: 5px;">(${product.reviews} ta sharh)</span>
    `;
    document.getElementById('modalProductPrice').innerHTML = `
        ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
        <span>${formatPrice(product.price)} so'm</span>
    `;
    document.getElementById('modalProductDescription').textContent = product.description;
    
    // Set image
    const modalImage = document.getElementById('modalProductImage');
    if (product.image) {
        modalImage.innerHTML = `<img src="${product.image}" alt="${product.name}" style="max-width: 100%; max-height: 300px; object-fit: contain;">`;
    } else {
        modalImage.innerHTML = `<i class="fas ${product.icon}" style="font-size: 8rem; color: var(--primary-color); opacity: 0.3;"></i>`;
    }
    
    // Set features
    const featuresHtml = product.features.map(feature => `<li>${feature}</li>`).join('');
    document.getElementById('modalProductFeatures').innerHTML = featuresHtml;
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

// Add to cart from modal
function addToCartFromModal() {
    if (currentModalProductId) {
        addToCart(currentModalProductId);
    }
}

// Toggle favorite from modal
function toggleFavoriteFromModal() {
    if (currentModalProductId) {
        toggleFavorite(currentModalProductId);
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS for notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Search products
function searchProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    if (!query) return;
    
    const results = productsData.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
    );
    
    if (results.length > 0) {
        // Store results and redirect to products page
        sessionStorage.setItem('searchResults', JSON.stringify(results));
        window.location.href = 'products.html';
    } else {
        showNotification('Hech narsa topilmadi', 'error');
    }
}

// Handle Enter key in search
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
});

// Filter products by category
function filterByCategory(category) {
    if (category === 'all') {
        return productsData;
    }
    return productsData.filter(product => product.category === category);
}

// Sort products
function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch(sortBy) {
        case 'price-asc':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sorted.sort((a, b) => b.price - a.price);
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        case 'newest':
            return sorted.filter(p => p.badge === 'Yangi');
        default:
            return sorted;
    }
}

// Remove from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    
    // Reload cart page if exists
    if (typeof loadCartItems === 'function') {
        loadCartItems();
    }
    
    showNotification('Mahsulot savatdan o\'chirildi', 'info');
}

// Update cart item quantity
function updateQuantity(productId, change) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) {
            item.quantity = 1;
        }
        saveCart(cart);
        
        // Reload cart page if exists
        if (typeof loadCartItems === 'function') {
            loadCartItems();
        }
    }
}

// Calculate cart total
function calculateCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Remove from favorites
function removeFromFavorites(productId) {
    let favorites = getFavorites();
    favorites = favorites.filter(item => item.id !== productId);
    saveFavorites(favorites);
    
    // Reload favorites page if exists
    if (typeof loadFavorites === 'function') {
        loadFavorites();
    }
    
    showNotification('Sevimlilardan o\'chirildi', 'info');
}