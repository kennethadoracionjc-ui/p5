// ============================================
// HARVEST LINK PH - JavaScript Application
// ============================================

// Global State
let currentRole = null;
let cart = [];
let currentScreen = 'splash-screen';

// Sample Data
const products = [
    {
        id: 1,
        name: 'Tomatoes',
        price: 70,
        unit: 'kg',
        category: 'veggies',
        image: 'https://images.unsplash.com/photo-1546470427-227c7369a9b8?w=300',
        seller: 'Chace M.',
        sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chace',
        description: 'Freshly picked and carefully selected, these locally grown vine tomatoes are harvested at peak ripeness to ensure excellent flavor and quality.'
    },
    {
        id: 2,
        name: 'Potato',
        price: 200,
        unit: 'kg',
        category: 'veggies',
        image: 'https://images.unsplash.com/photo-1518977676601-b53f82ber95?w=300',
        seller: 'Maria S.',
        sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
        description: 'Fresh organic potatoes from local farms. Perfect for all your cooking needs.'
    },
    {
        id: 3,
        name: 'Grapes',
        price: 280,
        unit: 'kg',
        category: 'fruits',
        image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=300',
        seller: 'Juan D.',
        sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=juan',
        description: 'Sweet and juicy grapes, freshly harvested from Iloilo vineyards.'
    },
    {
        id: 4,
        name: 'Apple',
        price: 150,
        unit: 'kg',
        category: 'fruits',
        image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300',
        seller: 'Ana L.',
        sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ana',
        description: 'Crisp and delicious apples, perfect for snacking or baking.'
    },
    {
        id: 5,
        name: 'Cabbage',
        price: 45,
        unit: 'kg',
        category: 'veggies',
        image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=300',
        seller: 'Pedro R.',
        sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pedro',
        description: 'Fresh green cabbage, locally grown using sustainable farming practices.'
    },
    {
        id: 6,
        name: 'Carrots',
        price: 60,
        unit: 'kg',
        category: 'veggies',
        image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300',
        seller: 'Rosa M.',
        sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rosa',
        description: 'Organic carrots, rich in vitamins and perfect for salads or cooking.'
    }
];

const farmers = [
    { id: 1, name: 'Chace M.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chace&top=hat' },
    { id: 2, name: 'Maria S.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria' },
    { id: 3, name: 'Juan D.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=juan&top=hat' },
    { id: 4, name: 'Ana L.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ana' },
    { id: 5, name: 'Pedro R.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pedro&top=hat' }
];

const surplusItems = [
    { id: 1, name: 'Surplus Tomatoes', quantity: '50kg', location: 'Jaro, Iloilo', image: 'https://images.unsplash.com/photo-1546470427-227c7369a9b8?w=100' },
    { id: 2, name: 'Extra Rice Harvest', quantity: '100kg', location: 'Pavia, Iloilo', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=100' },
    { id: 3, name: 'Mixed Vegetables', quantity: '30kg', location: 'Santa Barbara', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=100' }
];

const organizations = [
    { id: 1, name: 'Iloilo City Food Bank', type: 'Food Bank', image: 'https://api.dicebear.com/7.x/identicon/svg?seed=foodbank' },
    { id: 2, name: 'School Feeding Program', type: 'Education', image: 'https://api.dicebear.com/7.x/identicon/svg?seed=school' },
    { id: 3, name: 'Community Kitchen PH', type: 'Community', image: 'https://api.dicebear.com/7.x/identicon/svg?seed=community' }
];

// ============================================
// SCREEN NAVIGATION
// ============================================

function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenId;
        
        // Load content based on screen
        if (screenId === 'buyer-home') {
            loadProducts();
            loadFarmers();
        } else if (screenId === 'donation-screen') {
            loadSurplusItems();
            loadOrganizations();
        } else if (screenId === 'cart-screen') {
            loadCartItems();
        }
    }
}

function goBack() {
    if (currentRole === 'farmer') {
        showScreen('farmer-home');
    } else {
        showScreen('buyer-home');
    }
}

// ============================================
// ROLE SELECTION
// ============================================

function selectRole(role, element) {
    currentRole = role;
    
    // Update UI
    document.querySelectorAll('.role-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    if (element) element.classList.add("selected"); else console.warn("selectRole called without element");
    
    // Enable continue button
    document.querySelector('.btn-continue').classList.add('active');
}

function continueWithRole() {
    if (currentRole === 'farmer') {
        showScreen('farmer-home');
    } else if (currentRole === 'buyer') {
        showScreen('buyer-home');
    }
}

// ============================================
// PRODUCT FUNCTIONS
// ============================================

function loadProducts(category = 'veggies') {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;
    
    const filteredProducts = products.filter(p => p.category === category);
    
    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <span class="product-name">${product.name}</span>
                <div class="product-price-row">
                    <span class="product-price">₱${product.price} ${product.unit}</span>
                    <button class="btn-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('detail-image').src = product.image;
    document.getElementById('detail-title').textContent = `5Kg Lately Harvested Local ${product.name}`;
    document.getElementById('detail-price').textContent = `₱${product.price} ${product.unit}`;
    document.getElementById('seller-name').textContent = product.seller;
    document.getElementById('seller-avatar').src = product.sellerAvatar;
    document.getElementById('detail-description').textContent = product.description;
    document.getElementById('total-price').textContent = `₱${product.price * 2}`;
    
    showScreen('product-detail');
}

// ============================================
// FARMERS FUNCTIONS
// ============================================

function loadFarmers() {
    const farmersList = document.getElementById('farmers-list');
    if (!farmersList) return;
    
    farmersList.innerHTML = farmers.map(farmer => `
        <div class="farmer-avatar" title="${farmer.name}">
            <img src="${farmer.avatar}" alt="${farmer.name}">
        </div>
    `).join('');
}

// ============================================
// DONATION FUNCTIONS
// ============================================

function loadSurplusItems() {
    const surplusList = document.getElementById('surplus-list');
    if (!surplusList) return;
    
    surplusList.innerHTML = surplusItems.map(item => `
        <div class="surplus-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-info">
                <span class="item-name">${item.name}</span>
                <span class="item-detail">${item.quantity} • ${item.location}</span>
            </div>
            <button class="btn-claim" onclick="claimSurplus(${item.id})">Claim</button>
        </div>
    `).join('');
}

function loadOrganizations() {
    const orgList = document.getElementById('org-list');
    if (!orgList) return;
    
    orgList.innerHTML = organizations.map(org => `
        <div class="org-item">
            <img src="${org.image}" alt="${org.name}">
            <div class="item-info">
                <span class="item-name">${org.name}</span>
                <span class="item-detail">${org.type}</span>
            </div>
            <button class="btn-claim" onclick="connectOrg(${org.id})">Connect</button>
        </div>
    `).join('');
}

function claimSurplus(itemId) {
    showToast('Claim request sent successfully!');
}

function connectOrg(orgId) {
    showToast('Connection request sent!');
}

// ============================================
// CART FUNCTIONS
// ============================================

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    showToast(`${product.name} added to cart!`);
    updateCartCount();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = `${totalItems} items`;
    });
}

function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--text-gray); padding: 40px;">Your cart is empty</p>';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <span class="cart-item-name">${item.name}</span>
                <span class="cart-item-price">₱${item.price * item.quantity}</span>
            </div>
            <div class="cart-item-qty">
                <button class="qty-control" onclick="updateCartQty(${item.id}, -1)">-</button>
                <span>${item.quantity}kg</span>
                <button class="qty-control" onclick="updateCartQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateCartQty(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    
    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    
    loadCartItems();
    updateCartCount();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = cart.length > 0 ? 50 : 0;
    const total = subtotal + deliveryFee;
    
    document.getElementById('subtotal').textContent = `₱${subtotal}`;
    document.getElementById('delivery-fee').textContent = `₱${deliveryFee}`;
    document.getElementById('cart-total').textContent = `₱${total}`;
}

// ============================================
// MODAL FUNCTIONS
// ============================================

function showSearchModal() {
    document.getElementById('search-modal').classList.add('active');
    document.getElementById('search-input').focus();
}

function showAddProductModal() {
    document.getElementById('add-product-modal').classList.add('active');
}

function showDonateModal() {
    document.getElementById('donate-modal').classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Close modal when clicking outside
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// ============================================
// CATEGORY TABS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            loadProducts(tab.dataset.category);
        });
    });
    
    // Quantity selector
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.qty-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const qty = parseInt(btn.textContent);
            const pricePerKg = 70; // Example price
            document.getElementById('total-price').textContent = `₱${qty * pricePerKg}`;
        });
    });
    
    // Form submissions
    document.getElementById('add-product-form')?.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('add-product-name')?.value.trim();
        const category = document.getElementById('add-product-category')?.value;
        const price = parseFloat(document.getElementById('add-product-price')?.value || 0);
        const description = document.getElementById('add-product-description')?.value.trim();

        if (!name || !category || !price || !description) {
            showToast('Please complete all product fields.');
            return;
        }

        const newProduct = {
            id: Date.now(),
            name,
            price,
            unit: 'kg',
            category,
            image: 'https://images.unsplash.com/photo-1546470427-227c7369a9b8?w=300',
            seller: 'You',
            sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=farmer',
            description
        };

        products.unshift(newProduct);
        showToast('Product listed successfully!');
        closeModal('add-product-modal');
        document.getElementById('add-product-form')?.reset();

        if (currentScreen === 'buyer-home') {
            loadProducts();
        }
    });
    
    document.getElementById('donate-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Donation submitted successfully!');
        closeModal('donate-modal');
    });
    
    // Search functionality
    document.getElementById('search-input')?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const resultsContainer = document.getElementById('search-results');
        
        if (query.length > 0) {
            const matchedProducts = products.filter(p => 
                p.name.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );
            
            if (matchedProducts.length > 0) {
                resultsContainer.innerHTML = `
                    <h4>Search Results</h4>
                    <div class="search-product-list">
                        ${matchedProducts.map(p => `
                            <div class="search-result-item" onclick="closeModal('search-modal'); showProductDetail(${p.id})">
                                <img src="${p.image}" alt="${p.name}" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover;">
                                <span>${p.name} - ₱${p.price}/${p.unit}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
            } else {
                resultsContainer.innerHTML = '<p style="color: var(--text-gray); padding: 20px;">No results found</p>';
            }
        } else {
            resultsContainer.innerHTML = `
                <h4>Popular Searches</h4>
                <div class="popular-tags">
                    <span class="tag">Tomatoes</span>
                    <span class="tag">Rice</span>
                    <span class="tag">Organic</span>
                    <span class="tag">Fresh Vegetables</span>
                </div>
            `;
        }
    });
    
    // Add to cart button
    document.querySelector('.btn-add-cart')?.addEventListener('click', () => {
        addToCart(1); // Default to first product for demo
    });
});

// ============================================
// TOAST NOTIFICATION
// ============================================

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// NAVIGATION
// ============================================

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set initial screen
    showScreen('splash-screen');

    document.querySelectorAll('.nav-item:not(.add-btn)').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');

            const screen = this.dataset.screen;
            if (screen) {
                showScreen(screen);
            }
        });
    });
});
