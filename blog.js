// Blog Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the blog page
    initBlogPage();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Load blog posts
    loadBlogPosts();
    
    // Initialize newsletter form
    initNewsletterForm();
    
    // Initialize view options
    initViewOptions();
});

function initBlogPage() {
    console.log('Vastmart Pharmacy Blog initialized');
    
    // Add structured data for SEO
    addBlogStructuredData();
}

function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuBtn && nav) {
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
}

// Sample blog posts data
const blogPosts = [
    {
        id: 1,
        title: "Understanding Seasonal Allergies: Prevention and Natural Remedies",
        excerpt: "Learn how to manage seasonal allergies effectively with both conventional treatments and natural approaches that align with our 'New Nature Perspective'.",
        image: "assets/images/blog-post-1.jpg",
        category: "Allergies",
        date: "December 15, 2023",
        author: "Dr. Sarah Kim",
        readTime: "5 min read",
        tags: ["Allergies", "Natural Remedies", "Seasonal Health"]
    },
    {
        id: 2,
        title: "Diabetes Management: Beyond Medication",
        excerpt: "Explore comprehensive approaches to diabetes care including lifestyle modifications, diet, and monitoring techniques.",
        image: "assets/images/blog-post-2.jpg",
        category: "Chronic Conditions",
        date: "December 12, 2023",
        author: "Dr. Michael Chen",
        readTime: "7 min read",
        tags: ["Diabetes", "Chronic Conditions", "Lifestyle"]
    },
    {
        id: 3,
        title: "Boosting Your Immune System Naturally",
        excerpt: "Discover evidence-based natural methods to strengthen your immune system and prevent common illnesses.",
        image: "assets/images/blog-post-3.jpg",
        category: "Wellness",
        date: "December 8, 2023",
        author: "Grace Mwangi",
        readTime: "4 min read",
        tags: ["Immune System", "Wellness", "Natural Health"]
    },
    {
        id: 4,
        title: "The Truth About Blood Pressure Medications",
        excerpt: "Understanding how blood pressure medications work and what you need to know about side effects and alternatives.",
        image: "assets/images/blog-post-4.jpg",
        category: "Heart Health",
        date: "December 5, 2023",
        author: "Dr. Sarah Kim",
        readTime: "6 min read",
        tags: ["Blood Pressure", "Medication", "Heart Health"]
    },
    {
        id: 5,
        title: "Natural Pain Relief: Alternatives to NSAIDs",
        excerpt: "Explore natural pain management options that can reduce your reliance on conventional pain medications.",
        image: "assets/images/blog-post-5.jpg",
        category: "Natural Remedies",
        date: "December 1, 2023",
        author: "Grace Mwangi",
        readTime: "5 min read",
        tags: ["Pain Relief", "Natural Remedies", "NSAIDs"]
    },
    {
        id: 6,
        title: "Managing Stress in the Modern World",
        excerpt: "Practical strategies and natural supplements to help manage stress and improve mental wellbeing.",
        image: "assets/images/blog-post-6.jpg",
        category: "Mental Wellness",
        date: "November 28, 2023",
        author: "Dr. Michael Chen",
        readTime: "8 min read",
        tags: ["Stress", "Mental Health", "Wellness"]
    },
    {
        id: 7,
        title: "Children's Health: Building Strong Immunity",
        excerpt: "Essential tips and natural approaches to support your child's immune system development.",
        image: "assets/images/blog-post-7.jpg",
        category: "Family Health",
        date: "November 25, 2023",
        author: "Dr. Sarah Kim",
        readTime: "5 min read",
        tags: ["Children", "Immunity", "Family Health"]
    },
    {
        id: 8,
        title: "The Role of Probiotics in Gut Health",
        excerpt: "Understanding how probiotics work and which strains are most effective for different health concerns.",
        image: "assets/images/blog-post-8.jpg",
        category: "Nutrition",
        date: "November 22, 2023",
        author: "Grace Mwangi",
        readTime: "6 min read",
        tags: ["Probiotics", "Gut Health", "Nutrition"]
    },
    {
        id: 9,
        title: "Senior Health: Medication Management Tips",
        excerpt: "Important considerations for managing multiple medications safely in older adults.",
        image: "assets/images/blog-post-9.jpg",
        category: "Family Health",
        date: "November 18, 2023",
        author: "Dr. Michael Chen",
        readTime: "7 min read",
        tags: ["Senior Health", "Medication", "Safety"]
    }
];

let currentPage = 1;
const postsPerPage = 6;
let currentView = 'grid';

function loadBlogPosts(page = 1) {
    const postsContainer = document.getElementById('postsContainer');
    if (!postsContainer) return;

    const startIndex = (page - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const postsToShow = blogPosts.slice(startIndex, endIndex);

    if (page === 1) {
        postsContainer.innerHTML = '';
    }

    postsToShow.forEach(post => {
        const postElement = createPostElement(post);
        postsContainer.appendChild(postElement);
    });

    // Update load more button
    updateLoadMoreButton();
}

function createPostElement(post) {
    const postDiv = document.createElement('article');
    postDiv.className = `blog-post ${currentView}-view`;
    
    postDiv.innerHTML = `
        <div class="post-image">
            <img src="${post.image}" alt="${post.title}" loading="lazy">
            <div class="post-category">${post.category}</div>
        </div>
        <div class="post-content">
            <div class="post-meta">
                <span class="post-date"><i class="far fa-calendar"></i> ${post.date}</span>
                <span class="post-author"><i class="far fa-user"></i> ${post.author}</span>
            </div>
            <h3><a href="blog-post.html?id=${post.id}">${post.title}</a></h3>
            <p>${post.excerpt}</p>
            <div class="post-footer">
                <span class="read-time"><i class="far fa-clock"></i> ${post.readTime}</span>
                <a href="blog-post.html?id=${post.id}" class="read-more">Read More <i class="fas fa-arrow-right"></i></a>
            </div>
        </div>
    `;

    return postDiv;
}

function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;

    const totalPages = Math.ceil(blogPosts.length / postsPerPage);
    
    if (currentPage >= totalPages) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-block';
        loadMoreBtn.onclick = loadMorePosts;
    }
}

function loadMorePosts() {
    currentPage++;
    loadBlogPosts(currentPage);
    
    // Smooth scroll to newly loaded posts
    const postsContainer = document.getElementById('postsContainer');
    const newPosts = postsContainer.querySelectorAll('.blog-post');
    if (newPosts.length > 0) {
        const lastPost = newPosts[newPosts.length - 1];
        lastPost.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function initViewOptions() {
    const viewOptions = document.querySelectorAll('.view-option');
    const postsContainer = document.getElementById('postsContainer');
    
    viewOptions.forEach(option => {
        option.addEventListener('click', function() {
            const view = this.dataset.view;
            
            // Update active state
            viewOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            // Update view
            currentView = view;
            postsContainer.className = `posts-grid ${view}-view`;
            
            // Re-render posts with new view
            const currentPosts = postsContainer.querySelectorAll('.blog-post');
            currentPosts.forEach(post => {
                post.className = `blog-post ${view}-view`;
            });
        });
    });
}

function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const interest = this.querySelector('select').value;
        
        // Simulate form submission
        simulateNewsletterSignup(name, email, interest);
    });
}

function simulateNewsletterSignup(name, email, interest) {
    // Show loading state
    const submitBtn = document.querySelector('#newsletterForm .btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showNotification(`Thank you, ${name}! You've been subscribed to our newsletter.`, 'success');
        
        // Reset form
        document.getElementById('newsletterForm').reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles for notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS for animations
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
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .post-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 20px;
        padding-top: 20px;
        border-top: 1px solid var(--border-color);
    }
    
    .read-time {
        color: #888;
        font-size: 0.9rem;
        display: flex;
        align-items: center;
        gap: 5px;
    }
`;

// Add structured data for SEO
function addBlogStructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Vastmart Pharmacy Health Blog",
        "description": "Expert health insights, wellness tips, and pharmaceutical knowledge from qualified pharmacists",
        "url": "https://vastmartpharmacy.co.ke/blog.html",
        "publisher": {
            "@type": "Organization",
            "name": "Vastmart Pharmacy",
            "logo": {
                "@type": "ImageObject",
                "url": "https://vastmartpharmacy.co.ke/assets/images/logo.png"
            }
        },
        "blogPost": blogPosts.map(post => ({
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.excerpt,
            "datePublished": post.date,
            "author": {
                "@type": "Person",
                "name": post.author
            },
            "keywords": post.tags.join(", ")
        }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
}

// Initialize image lazy loading
function initImageLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
}

// Add the style to document head
document.head.appendChild(style);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initImageLoading();
});