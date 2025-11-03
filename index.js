document.addEventListener('DOMContentLoaded', function() {
    // Initialize hero slider
    initHeroSlider();
   
    // Initialize mobile menu
    initMobileMenu();
   
    // Add active class to current page in navigation
    highlightCurrentPage();
   
    // Initialize product card interactions
    initProductCards();
   
    // Initialize smooth scrolling for anchor links
    initSmoothScrolling();
   
    // Initialize image loading animation
    initImageLoading();

    // Update copyright year dynamically
    updateCopyrightYear();

    // Initialize simple cart system
    initCartSystem();
});

function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.querySelector('.slider-dots');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
   
    let currentSlide = 0;
    let slideInterval;
    let touchStartX = 0;
    let touchEndX = 0;
   
    // Create dots for each slide
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
   
    const dots = document.querySelectorAll('.dot');
   
    // Function to go to specific slide
    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
       
        currentSlide = (n + slides.length) % slides.length;
       
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
   
    // Next slide function
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
   
    // Previous slide function
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
   
    // Event listeners for buttons
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
   
    // Auto slide every 4 seconds
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 3000);
    }
   
    // Pause slideshow when hovering over slider
    const heroSection = document.querySelector('.hero');
    heroSection.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
   
    heroSection.addEventListener('mouseleave', startSlideShow);
   
    // Add touch swipe support
    heroSection.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    heroSection.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) {
            nextSlide();
        } else if (touchEndX - touchStartX > 50) {
            prevSlide();
        }
    });

    // Ensure buttons in hero slider work by pausing slideshow on click
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    heroButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Stop the slideshow to prevent interference
            clearInterval(slideInterval);
            // Allow default link behavior (navigate to href)
            const href = button.getAttribute('href');
            if (href) {
                window.location.href = href;
            }
        });
    });
   
    // Start the slideshow
    startSlideShow();
}

function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
   
    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
    });
   
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            nav.classList.remove('active');
        });
    });
}

function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav a');
   
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    // Updated drug details with accurate information
    const drugDetails = {
        'Paracetamol 500mg': {
            name: 'Paracetamol 500mg',
            description: 'Effective relief from pain and fever.',
            usage: 'Take by mouth with or without food as directed by your doctor.',
            dosage: 'Adults and children over 12: 500-1000 mg every 4-6 hours as needed. Do not exceed 4000 mg per day.',
            sideEffects: 'Rare, but may include rash, nausea, or liver damage if overdosed.',
            precautions: 'Consult doctor if you have liver disease. Do not exceed recommended dose.',
            storage: 'Store at room temperature away from light and heat. Do not freeze.'
        },
        'Amoxicillin 500mg': {
            name: 'Amoxicillin 500mg',
            description: 'Broad-spectrum antibiotic for bacterial infections.',
            usage: 'Take every 8-12 hours with a full glass of water. Complete the full course.',
            dosage: 'Adults: 500 mg every 8 hours or 875 mg every 12 hours, depending on the infection.',
            sideEffects: 'Nausea, vomiting, diarrhea, allergic reactions (rash).',
            precautions: 'Inform doctor if allergic to penicillin. Use caution if you have kidney disease.',
            storage: 'Store at room temperature away from moisture and heat.'
        },
        'Vitamin C 1000mg': {
            name: 'Vitamin C 1000mg',
            description: 'Immune system support and antioxidant.',
            usage: 'Take daily with food to reduce stomach upset.',
            dosage: 'Adults: 500-1000 mg daily. Do not exceed 2000 mg per day without medical advice.',
            sideEffects: 'High doses may cause diarrhea, nausea, abdominal cramps.',
            precautions: 'Consult doctor if you have kidney stones or hemochromatosis.',
            storage: 'Store in a closed container at room temperature, away from heat, moisture, and direct light.'
        },
        'Blood Glucose Meter': {
            name: 'Blood Glucose Meter',
            description: 'Accurate diabetes monitoring device.',
            usage: 'Wash hands, insert test strip, prick finger with lancet, apply blood to strip, read result on meter.',
            dosage: 'N/A',
            sideEffects: 'N/A',
            precautions: 'Follow manufacturer instructions. Use only with compatible test strips. Consult doctor for interpretation of results.',
            storage: 'Store in its case at room temperature (4-30°C). Avoid extreme temperatures and humidity.'
        }
    };

    // Create modal element
    const modal = document.createElement('div');
    modal.classList.add('modal');
    modal.style.display = 'none';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('tabindex', '-1'); // For focus

    const modalContent = document.createElement('div');
    modalContent.classList.add('modal-content');

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close';
    closeBtn.classList.add('btn', 'btn-secondary'); // Use existing button classes

    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    productCards.forEach(card => {
        const viewDetailsBtn = card.querySelector('.btn.btn-outline');
        if (viewDetailsBtn) {
            viewDetailsBtn.addEventListener('click', function() {
                const productName = card.querySelector('h3').textContent;
                const details = drugDetails[productName] || {
                    name: productName,
                    description: 'No additional details available.',
                    usage: 'N/A',
                    dosage: 'N/A',
                    sideEffects: 'N/A',
                    precautions: 'N/A',
                    storage: 'N/A'
                };

                // Populate modal content
                modalContent.innerHTML = `
                    <h2>${details.name}</h2>
                    <h3>Description</h3>
                    <p>${details.description}</p>
                    <h3>Usage</h3>
                    <p>${details.usage}</p>
                    <h3>Dosage</h3>
                    <p>${details.dosage}</p>
                    <h3>Side Effects</h3>
                    <p>${details.sideEffects}</p>
                    <h3>Precautions</h3>
                    <p>${details.precautions}</p>
                    <h3>Storage</h3>
                    <p>${details.storage}</p>
                `;
                modalContent.appendChild(closeBtn);
                modal.style.display = 'flex';
                closeBtn.focus(); // Focus on close button for accessibility
            });
        }
    });

    // Close modal when clicking the close button
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside the modal content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Close modal on Esc key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
        }
    });
}

function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
   
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
           
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
           
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initImageLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
   
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
       
        // Set initial opacity for fade-in effect
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
}

function updateCopyrightYear() {
    const copyrightElement = document.querySelector('.footer-bottom p');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        copyrightElement.innerHTML = `&copy; ${currentYear} Vastmart Pharmacy Ltd. All rights reserved.`;
    }
}

function initCartSystem() {
    // Create cart container for icon and clear button
    const cartContainer = document.createElement('div');
    cartContainer.classList.add('cart-container');
    
    // Create cart icon
    const cartIcon = document.createElement('div');
    cartIcon.classList.add('cart-icon');
    cartIcon.innerHTML = '<i class="fas fa-shopping-cart"></i> <span class="cart-count">0</span>';
    
    // Create clear cart button
    const clearCartBtn = document.createElement('button');
    clearCartBtn.classList.add('btn', 'btn-secondary', 'clear-cart-btn');
    clearCartBtn.textContent = 'Clear Cart';
    clearCartBtn.style.display = 'none'; // Hidden by default
    
    // Append cart icon and clear button to container
    cartContainer.appendChild(cartIcon);
    cartContainer.appendChild(clearCartBtn);
    document.querySelector('.header .container').appendChild(cartContainer);

    // Get cart from localStorage or initialize empty
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Update cart count and clear button visibility
    function updateCartCount() {
        const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
        document.querySelector('.cart-count').textContent = cartCount;
        clearCartBtn.style.display = cartCount > 0 ? 'inline-block' : 'none';
    }

    // Add to cart function
    function addToCart(productName, price) {
        const existingItem = cart.find(item => item.name === productName);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name: productName, price: price, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${productName} added to cart!`);
    }

    // Clear cart function
    function clearCart() {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert('Cart cleared!');
    }

    // Add "Add to Cart" buttons to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const productName = card.querySelector('h3').textContent;
        const productPrice = parseFloat(card.querySelector('.product-price').textContent.replace('KSh ', '').replace(',', ''));

        const addToCartBtn = document.createElement('button');
        addToCartBtn.classList.add('btn', 'btn-primary');
        addToCartBtn.textContent = 'Add to Cart';
        addToCartBtn.style.marginLeft = '10px'; // Space from View Details
        addToCartBtn.addEventListener('click', () => addToCart(productName, productPrice));

        const productInfo = card.querySelector('.product-info');
        productInfo.appendChild(addToCartBtn);
    });

    // Event listener for clear cart button
    clearCartBtn.addEventListener('click', clearCart);

    // View cart on click (simple alert for now)
    cartIcon.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty.');
        } else {
            const cartItems = cart.map(item => `${item.name} - Quantity: ${item.quantity} - Price: KSh ${item.price * item.quantity}`).join('\n');
            alert(`Cart Items:\n${cartItems}`);
        }
    });

    // Initial update
    updateCartCount();
}