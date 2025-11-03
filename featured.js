// Utility to check if element exists
const getElement = (selector, context = document) => {
    const el = context.querySelector(selector);
    if (!el) console.warn(`Element not found: ${selector}`);
    return el;
};

// Utility for event delegation
const delegateEvent = (parent, selector, event, callback) => {
    parent.addEventListener(event, (e) => {
        const target = e.target.closest(selector);
        if (target) callback.call(target, e);
    });
};

// Debounce utility for performance
const debounce = (func, wait) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
};

// Notification system
const showNotification = (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content flex items-center gap-2">
            <i class="fas fa-${
                type === 'success' ? 'check-circle' :
                type === 'error' ? 'exclamation-circle' :
                'info-circle'
            }"></i>
            <span>${message}</span>
        </div>
    `;
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '30px',
        background: type === 'success' ? '#4CAF50' : type === 'error' ? '#EF4444' : '#2196F3',
        color: 'white',
        padding: '15px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: '3000',
        animation: 'slideInRight 0.3s ease',
        maxWidth: '300px'
    });
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
};

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // Initialize components
    initMobileMenu();
    initImageGallery();
    initQuantityControls();
    initTabs();
    initActionButtons();
    initModal();
    initRelatedProducts();
    initSearch();
    updateCartCount();
    initImageLoading();
});

// Mobile menu
function initMobileMenu() {
    const mobileMenuBtn = getElement('.mobile-menu-btn');
    const nav = getElement('.nav');
    if (!mobileMenuBtn || !nav) return;

    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', !isOpen);
    });

    delegateEvent(nav, 'a', 'click', function () {
        nav.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
}

// Image gallery
function initImageGallery() {
    const mainImage = getElement('#mainProductImage');
    const thumbnailsContainer = getElement('.image-thumbnails');
    if (!mainImage || !thumbnailsContainer) return;

    delegateEvent(thumbnailsContainer, '.thumbnail', 'click', function () {
        thumbnailsContainer.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        mainImage.src = this.dataset.image;
        mainImage.alt = this.querySelector('img').alt;
        mainImage.focus();
    });

    delegateEvent(thumbnailsContainer, '.thumbnail', 'keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
}

// Quantity controls
function initQuantityControls() {
    const quantityInput = getElement('#quantity');
    const decreaseBtn = getElement('#decreaseQty');
    const increaseBtn = getElement('#increaseQty');
    if (!quantityInput || !decreaseBtn || !increaseBtn) return;

    const updateQuantity = (change) => {
        let value = parseInt(quantityInput.value) || 1;
        value = Math.max(1, Math.min(10, value + change));
        quantityInput.value = value;
        quantityInput.setAttribute('aria-valuenow', value);
        if (value === 1 && change < 0) {
            showNotification('Minimum quantity is 1', 'error');
        } else if (value === 10 && change > 0) {
            showNotification('Maximum quantity is 10', 'error');
        }
    };

    decreaseBtn.addEventListener('click', () => updateQuantity(-1));
    increaseBtn.addEventListener('click', () => updateQuantity(1));

    quantityInput.addEventListener('change', () => {
        let value = parseInt(quantityInput.value);
        if (isNaN(value) || value < 1) {
            value = 1;
            showNotification('Quantity must be at least 1', 'error');
        } else if (value > 10) {
            value = 10;
            showNotification('Maximum quantity is 10', 'error');
        }
        quantityInput.value = value;
        quantityInput.setAttribute('aria-valuenow', value);
    });
}

// Tabs
function initTabs() {
    const tabsContainer = getElement('.tabs-container');
    if (!tabsContainer) return;

    delegateEvent(tabsContainer, '.tab-header', 'click', function () {
        const tabId = this.dataset.tab;
        tabsContainer.querySelectorAll('.tab-header').forEach(h => {
            h.classList.remove('active');
            h.setAttribute('aria-selected', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');

        tabsContainer.querySelectorAll('.tab-content').forEach(c => {
            c.classList.remove('active');
            c.setAttribute('aria-hidden', 'true');
        });
        const targetContent = getElement(`#${tabId}`);
        if (targetContent) {
            targetContent.classList.add('active');
            targetContent.setAttribute('aria-hidden', 'false');
        }
    });

    delegateEvent(tabsContainer, '.tab-header', 'keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
}

// Action buttons
function initActionButtons() {
    const buttons = {
        addToCart: getElement('#addToCart'),
        buyNow: getElement('#buyNow'),
        ctaBuyNow: getElement('#ctaBuyNow'),
        addToWishlist: getElement('#addToWishlist'),
        shareProduct: getElement('#shareProduct'),
        writeReview: getElement('#writeReview'),
        loadMoreReviews: getElement('#loadMoreReviews')
    };

    if (buttons.addToCart) buttons.addToCart.addEventListener('click', addToCart);
    if (buttons.buyNow) buttons.buyNow.addEventListener('click', buyNow);
    if (buttons.ctaBuyNow) buttons.ctaBuyNow.addEventListener('click', buyNow);
    if (buttons.addToWishlist) buttons.addToWishlist.addEventListener('click', toggleWishlist);
    if (buttons.shareProduct) buttons.shareProduct.addEventListener('click', shareProduct);
    if (buttons.writeReview) buttons.writeReview.addEventListener('click', showReviewForm);
    if (buttons.loadMoreReviews) buttons.loadMoreReviews.addEventListener('click', loadMoreReviews);
}

// Search functionality
function initSearch() {
    const searchInputs = [
        getElement('#products-search'),
        getElement('#products-search-mobile')
    ].filter(Boolean);
    const clearButtons = [
        getElement('#clear-search'),
        getElement('#clear-search-mobile')
    ].filter(Boolean);

    searchInputs.forEach(input => {
        input.addEventListener('input', debounce(() => {
            const query = input.value.trim();
            if (query) window.location.href = `products.html?search=${encodeURIComponent(query)}`;
        }, 300));

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const query = input.value.trim();
                if (query) window.location.href = `products.html?search=${encodeURIComponent(query)}`;
            }
        });
    });

    clearButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            if (input) {
                input.value = '';
                input.focus();
            }
        });
    });
}

// Related products
function initRelatedProducts() {
    const relatedProducts = getElement('.related-products-grid');
    if (!relatedProducts) return;

    delegateEvent(relatedProducts, '.btn', 'click', function () {
        const productCard = this.closest('.related-product');
        if (!productCard) return;
        const productName = productCard.querySelector('h4').textContent;
        const productPrice = productCard.querySelector('.price').textContent;
        const productImage = productCard.querySelector('img').src;
        showProductQuickView(productName, productPrice, productImage);
    });
}

// Modal
function initModal() {
    const modal = getElement('#orderModal');
    const closeBtn = getElement('.close-modal');
    if (!modal || !closeBtn) return;

    closeBtn.addEventListener('click', closeOrderModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeOrderModal();
    });
    modal.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeOrderModal();
    });
}

// Cart management
function addToCart() {
    const quantityInput = getElement('#quantity');
    if (!quantityInput) return;

    const quantity = parseInt(quantityInput.value) || 1;
    const product = {
        id: 'actilife-daily-flora',
        name: 'Actilife Daily Flora',
        price: 2850,
        quantity,
        image: 'assets/images/actilife-main.jpg'
    };

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`Added ${quantity} ${product.name} to cart - KSh ${(product.price * quantity).toLocaleString()}`, 'success');
}

function updateCartCount() {
    const cartCount = getElement('#cart-count');
    if (!cartCount) return;

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.setAttribute('aria-label', `Cart contains ${totalItems} items`);
}

// Wishlist management
function toggleWishlist() {
    const button = getElement('#addToWishlist');
    if (!button) return;

    const product = {
        id: 'actilife-daily-flora',
        name: 'Actilife Daily Flora',
        price: 2850,
        image: 'assets/images/actilife-main.jpg'
    };

    let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const isInWishlist = wishlist.some(item => item.id === product.id);

    if (isInWishlist) {
        wishlist = wishlist.filter(item => item.id !== product.id);
        button.innerHTML = '<i class="far fa-heart"></i> Add to Wishlist';
        button.style.color = '';
        showNotification('Removed from wishlist', 'info');
    } else {
        wishlist.push(product);
        button.innerHTML = '<i class="fas fa-heart"></i> Added to Wishlist';
        button.style.color = '#e0245e';
        showNotification('Added to wishlist!', 'success');
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Buy now
function buyNow() {
    const quantityInput = getElement('#quantity');
    if (!quantityInput) return;

    const quantity = parseInt(quantityInput.value) || 1;
    const price = 2850;
    const total = price * quantity;

    addToCart();
    showOrderModal(quantity, total);
}

// Order modal
function showOrderModal(quantity, total) {
    const modal = getElement('#orderModal');
    const modalBody = getElement('#orderModalBody');
    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
        <div class="order-modal-content">
            <h2 class="text-xl sm:text-2xl font-bold mb-4">Complete Your Order</h2>
            <div class="order-summary mb-4">
                <div class="order-item flex items-center gap-4">
                    <img src="assets/images/actilife-main.jpg" alt="Actilife Daily Flora" class="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg" loading="lazy">
                    <div class="item-details">
                        <h4 class="text-sm sm:text-base font-semibold">Actilife Daily Flora</h4>
                        <p class="text-sm sm:text-base">Quantity: ${quantity}</p>
                        <p class="item-price text-sm sm:text-base text-green-600">KSh ${total.toLocaleString()}</p>
                    </div>
                </div>
            </div>
            <div class="order-options mb-4">
                <h3 class="text-base sm:text-lg font-semibold">Choose Delivery Method:</h3>
                <div class="delivery-options space-y-2">
                    <label class="delivery-option flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="delivery" value="pickup" checked class="form-radio text-green-600">
                        <div class="option-content flex items-center gap-2">
                            <i class="fas fa-store text-green-600"></i>
                            <div>
                                <strong class="text-sm sm:text-base">Store Pickup</strong>
                                <span class="block text-xs sm:text-sm text-gray-600">Free • Ready in 2 hours</span>
                            </div>
                        </div>
                    </label>
                    <label class="delivery-option flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="delivery" value="delivery" class="form-radio text-green-600">
                        <div class="option-content flex items-center gap-2">
                            <i class="fas fa-truck text-green-600"></i>
                            <div>
                                <strong class="text-sm sm:text-base">Home Delivery</strong>
                                <span class="block text-xs sm:text-sm text-gray-600">KSh 200 • Same day available</span>
                            </div>
                        </div>
                    </label>
                </div>
            </div>
            <div class="order-actions flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button class="btn bg-green-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-green-700 text-sm sm:text-base" id="confirmOrder">
                    <i class="fas fa-lock mr-2"></i>
                    Confirm Order - KSh ${total.toLocaleString()}
                </button>
                <button class="btn bg-green-500 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-green-600 text-sm sm:text-base" onclick="window.open('https://wa.me/254700123456?text=Hi,%20I%20would%20like%20to%20order%20${quantity}%20Actilife%20Daily%20Flora%20probiotic', '_blank')">
                    <i class="fab fa-whatsapp mr-2"></i>
                    Order via WhatsApp
                </button>
            </div>
        </div>
    `;

    const confirmOrderBtn = getElement('#confirmOrder');
    if (confirmOrderBtn) {
        confirmOrderBtn.addEventListener('click', () => {
            const deliveryMethod = document.querySelector('input[name="delivery"]:checked')?.value || 'pickup';
            confirmOrder(quantity, total, deliveryMethod);
        });
    }

    modal.style.display = 'block';
    modal.focus();
}

function closeOrderModal() {
    const modal = getElement('#orderModal');
    if (modal) modal.style.display = 'none';
}

function confirmOrder(quantity, total, deliveryMethod) {
    showNotification(`Order confirmed! ${quantity} Actilife Daily Flora - KSh ${total.toLocaleString()} via ${deliveryMethod}`, 'success');
    closeOrderModal();
    setTimeout(() => alert('Redirecting to payment page...'), 1000);
}

// Review form
function showReviewForm() {
    const modal = getElement('#orderModal');
    const modalBody = getElement('#orderModalBody');
    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
        <div class="review-form-content">
            <h2 class="text-xl sm:text-2xl font-bold mb-4">Write a Review</h2>
            <form id="reviewForm" class="space-y-4">
                <div>
                    <label for="reviewerName" class="block text-sm sm:text-base font-semibold">Your Name</label>
                    <input type="text" id="reviewerName" class="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 text-sm sm:text-base" placeholder="Enter your name" required>
                </div>
                <div>
                    <label for="reviewRating" class="block text-sm sm:text-base font-semibold">Rating</label>
                    <select id="reviewRating" class="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 text-sm sm:text-base" required>
                        <option value="">Select rating</option>
                        <option value="5">5 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="2">2 Stars</option>
                        <option value="1">1 Star</option>
                    </select>
                </div>
                <div>
                    <label for="reviewText" class="block text-sm sm:text-base font-semibold">Your Review</label>
                    <textarea id="reviewText" class="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 text-sm sm:text-base" rows="4" placeholder="Share your experience..." required></textarea>
                </div>
                <div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <button type="submit" class="btn bg-green-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-green-700 text-sm sm:text-base">Submit Review</button>
                    <button type="button" class="btn bg-gray-200 text-gray-700 px-4 sm:px-6 py-2 rounded-lg hover:bg-gray-300 text-sm sm:text-base" onclick="closeOrderModal()">Cancel</button>
                </div>
            </form>
        </div>
    `;

    const reviewForm = getElement('#reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = getElement('#reviewerName')?.value.trim();
            const rating = getElement('#reviewRating')?.value;
            const text = getElement('#reviewText')?.value.trim();

            if (!name || !rating || !text) {
                showNotification('Please fill in all fields', 'error');
                return;
            }

            const reviewList = getElement('.review-list');
            if (reviewList) {
                const newReview = document.createElement('div');
                newReview.className = 'review';
                newReview.innerHTML = `
                    <div class="review-header flex justify-between items-center mb-2">
                        <div class="reviewer">
                            <strong class="text-sm sm:text-base">${name}</strong>
                            <div class="review-stars flex">
                                ${'<i class="fas fa-star text-yellow-500"></i>'.repeat(parseInt(rating))}
                                ${'<i class="far fa-star text-yellow-500"></i>'.repeat(5 - parseInt(rating))}
                            </div>
                        </div>
                        <span class="review-date text-sm sm:text-base text-gray-500">Just now</span>
                    </div>
                    <p class="text-sm sm:text-base text-gray-600">${text}</p>
                `;
                reviewList.prepend(newReview);
                showNotification('Review submitted successfully!', 'success');
                closeOrderModal();
            }
        });
    }

    modal.style.display = 'block';
    modal.focus();
}

// Quick view for related products
function showProductQuickView(name, price, image) {
    const modal = getElement('#orderModal');
    const modalBody = getElement('#orderModalBody');
    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
        <div class="quick-view-content">
            <h2 class="text-xl sm:text-2xl font-bold mb-4">${name}</h2>
            <img src="${image}" alt="${name}" class="w-full h-40 sm:h-48 object-cover rounded-lg mb-4" loading="lazy">
            <p class="text-sm sm:text-base text-green-600 font-bold mb-4">${price}</p>
            <div class="quantity-control flex items-center mb-4">
                <button class="quantity-btn minus px-2 sm:px-3 py-1 bg-gray-200 rounded-l-lg hover:bg-gray-300 text-sm sm:text-base" id="quickViewDecrease">-</button>
                <input type="number" class="quick-view-quantity w-10 sm:w-12 text-center border-t border-b border-gray-200 text-sm sm:text-base" value="1" min="1" max="10">
                <button class="quantity-btn plus px-2 sm:px-3 py-1 bg-gray-200 rounded-r-lg hover:bg-gray-300 text-sm sm:text-base" id="quickViewIncrease">+</button>
            </div>
            <div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button class="btn bg-green-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-green-700 text-sm sm:text-base" id="quickViewAddToCart">Add to Cart</button>
                <button class="btn bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-700 text-sm sm:text-base" id="quickViewBuyNow">Buy Now</button>
            </div>
        </div>
    `;

    const quickViewQuantity = getElement('.quick-view-quantity');
    const updateQuickViewQuantity = (change) => {
        let value = parseInt(quickViewQuantity.value) || 1;
        value = Math.max(1, Math.min(10, value + change));
        quickViewQuantity.value = value;
        if (value === 1 && change < 0) {
            showNotification('Minimum quantity is 1', 'error');
        } else if (value === 10 && change > 0) {
            showNotification('Maximum quantity is 10', 'error');
        }
    };

    getElement('#quickViewDecrease')?.addEventListener('click', () => updateQuickViewQuantity(-1));
    getElement('#quickViewIncrease')?.addEventListener('click', () => updateQuickViewQuantity(1));

    quickViewQuantity?.addEventListener('change', () => {
        let value = parseInt(quickViewQuantity.value);
        if (isNaN(value) || value < 1) {
            quickViewQuantity.value = 1;
            showNotification('Quantity must be at least 1', 'error');
        } else if (value > 10) {
            quickViewQuantity.value = 10;
            showNotification('Maximum quantity is 10', 'error');
        }
    });

    getElement('#quickViewAddToCart')?.addEventListener('click', () => {
        const quantity = parseInt(quickViewQuantity.value) || 1;
        const product = {
            id: name.toLowerCase().replace(/\s+/g, '-'),
            name,
            price: parseInt(price.replace('KSh ', '').replace(',', '')),
            quantity,
            image
        };
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push(product);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        showNotification(`Added ${quantity} ${name} to cart - KSh ${(product.price * quantity).toLocaleString()}`, 'success');
        closeOrderModal();
    });

    getElement('#quickViewBuyNow')?.addEventListener('click', () => {
        const quantity = parseInt(quickViewQuantity.value) || 1;
        const product = {
            id: name.toLowerCase().replace(/\s+/g, '-'),
            name,
            price: parseInt(price.replace('KSh ', '').replace(',', '')),
            quantity,
            image
        };
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push(product);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        showOrderModal(quantity, product.price * quantity);
    });

    modal.style.display = 'block';
    modal.focus();
}

// Share product
function shareProduct() {
    const productUrl = window.location.href;
    const productName = 'Actilife Daily Flora Probiotic';

    if (navigator.share) {
        navigator.share({
            title: productName,
            text: 'Check out this amazing probiotic supplement from Vastmart Pharmacy',
            url: productUrl
        }).catch(() => fallbackShare(productName, productUrl));
    } else {
        fallbackShare(productName, productUrl);
    }
}

function fallbackShare(productName, productUrl) {
    const shareText = `Check out ${productName} at Vastmart Pharmacy: ${productUrl}`;
    navigator.clipboard.writeText(shareText).then(() => {
        showNotification('Product link copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('Failed to copy link', 'error');
    });
}

// Load more reviews
function loadMoreReviews() {
    const reviewList = getElement('.review-list');
    if (!reviewList) return;

    showNotification('Loading more reviews...', 'info');
    setTimeout(() => {
        const newReview = document.createElement('div');
        newReview.className = 'review';
        newReview.innerHTML = `
            <div class="review-header flex justify-between items-center mb-2">
                <div class="reviewer">
                    <strong class="text-sm sm:text-base">New Customer</strong>
                    <div class="review-stars flex">
                        <i class="fas fa-star text-yellow-500"></i>
                        <i class="fas fa-star text-yellow-500"></i>
                        <i class="fas fa-star text-yellow-500"></i>
                        <i class="fas fa-star text-yellow-500"></i>
                        <i class="fas fa-star text-yellow-500"></i>
                    </div>
                </div>
                <span class="review-date text-sm sm:text-base text-gray-500">Just now</span>
            </div>
            <p class="text-sm sm:text-base text-gray-600">This is an additional review loaded dynamically. Great product and excellent service!</p>
        `;
        reviewList.appendChild(newReview);
        showNotification('More reviews loaded!', 'success');
    }, 1000);
}

// Image loading
function initImageLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        Object.assign(img.style, {
            opacity: '0',
            transition: 'opacity 0.3s ease'
        });
    });
}