// Services Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    initServicesPage();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize service interactions
    initServiceInteractions();
    
    // Initialize FAQ accordion
    initFAQAccordion();
});

function initServicesPage() {
    // Set up service modal
    initServiceModal();
    
    // Initialize image loading
    initImageLoading();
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

function initServiceInteractions() {
    const learnMoreBtns = document.querySelectorAll('.learn-more-btn');
    
    learnMoreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceType = this.dataset.service;
            showServiceDetails(serviceType);
        });
    });
}

function initServiceModal() {
    const modal = document.getElementById('serviceModal');
    const closeBtn = document.querySelector('.close-modal');
    
    closeBtn.addEventListener('click', closeServiceModal);
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeServiceModal();
        }
    });
}

function initFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            this.classList.toggle('active');
            const answer = this.nextElementSibling;
            answer.classList.toggle('active');
        });
    });
}

// Service details data
const serviceDetails = {
    prescription: {
        title: "Prescription Services",
        icon: "fas fa-prescription",
        description: "Comprehensive prescription management and medication therapy services",
        features: [
            "Quick and accurate prescription filling",
            "Medication therapy management",
            "Drug interaction screening",
            "Chronic disease medication support",
            "Prescription synchronization",
            "Medication adherence packaging"
        ],
        process: [
            "Bring your prescription or have your doctor send it directly",
            "Our pharmacists review for accuracy and potential interactions",
            "We fill your prescription with quality medications",
            "Receive personalized counseling on proper usage",
            "Schedule automatic refills for convenience"
        ],
        benefits: [
            "Reduced medication errors",
            "Improved treatment outcomes",
            "Cost-effective options",
            "Ongoing medication monitoring"
        ],
        contact: "Call us at +254 700 123 456 or visit our pharmacy"
    },
    consultation: {
        title: "Free Health Consultation",
        icon: "fas fa-user-md",
        description: "Professional health advice and screening services from qualified pharmacists",
        features: [
            "No appointment necessary",
            "Private consultation area",
            "Blood pressure monitoring",
            "Blood glucose testing",
            "Cholesterol screening",
            "Medication reviews"
        ],
        process: [
            "Walk in during business hours",
            "Consult with our qualified pharmacists",
            "Receive health screening if needed",
            "Get personalized recommendations",
            "Follow-up as necessary"
        ],
        benefits: [
            "Early detection of health issues",
            "Personalized health advice",
            "Cost-effective healthcare access",
            "Continuity of care"
        ],
        contact: "Visit us anytime during business hours"
    },
    delivery: {
        title: "Home Delivery Service",
        icon: "fas fa-truck",
        description: "Convenient medication delivery to your home or office",
        features: [
            "Same-day delivery available",
            "Free delivery for orders over KSh 3,000",
            "Temperature-controlled transport",
            "Secure packaging",
            "Delivery tracking",
            "Flexible delivery times"
        ],
        process: [
            "Place your order by phone, WhatsApp, or online",
            "We prepare your medications with care",
            "Package is securely prepared for transport",
            "Delivery to your specified address",
            "Receive notification of delivery"
        ],
        benefits: [
            "Saves time and transportation costs",
            "Ideal for elderly or mobility-challenged",
            "Maintains medication schedule",
            "Contactless delivery option"
        ],
        contact: "Order via WhatsApp: +254 700 123 456"
    },
    wellness: {
        title: "Wellness Programs",
        icon: "fas fa-heartbeat",
        description: "Comprehensive health and wellness programs for optimal living",
        features: [
            "Weight management programs",
            "Smoking cessation support",
            "Diabetes management",
            "Senior health programs",
            "Nutrition counseling",
            "Exercise guidance"
        ],
        process: [
            "Initial health assessment",
            "Personalized program development",
            "Regular progress monitoring",
            "Lifestyle modification support",
            "Ongoing motivation and guidance"
        ],
        benefits: [
            "Improved overall health",
            "Reduced healthcare costs",
            "Enhanced quality of life",
            "Long-term health maintenance"
        ],
        contact: "Schedule a consultation to get started"
    },
    vaccination: {
        title: "Vaccination Services",
        icon: "fas fa-syringe",
        description: "Safe and convenient vaccination services for all ages",
        features: [
            "Flu vaccinations",
            "Travel vaccines",
            "Child immunization",
            "Adult boosters",
            "Vaccine records management",
            "Vaccine education"
        ],
        process: [
            "Schedule your vaccination appointment",
            "Complete health screening questionnaire",
            "Receive vaccination from trained staff",
            "Monitor for any reactions",
            "Update your vaccination records"
        ],
        benefits: [
            "Prevention of serious diseases",
            "Convenient access to vaccines",
            "Professional administration",
            "Comprehensive record keeping"
        ],
        contact: "Call to schedule your vaccination"
    },
    testing: {
        title: "Health Testing Services",
        icon: "fas fa-vial",
        description: "On-site health testing and monitoring for better health management",
        features: [
            "Blood glucose testing",
            "Cholesterol screening",
            "Blood pressure monitoring",
            "BMI calculation",
            "Basic health assessments",
            "Result interpretation"
        ],
        process: [
            "Walk in for testing",
            "Quick and painless procedures",
            "Immediate results",
            "Professional interpretation",
            "Personalized recommendations"
        ],
        benefits: [
            "Early detection of health issues",
            "Convenient monitoring",
            "No appointment needed",
            "Professional guidance"
        ],
        contact: "Visit us for immediate testing"
    }
};

function showServiceDetails(serviceType) {
    const modal = document.getElementById('serviceModal');
    const modalBody = document.getElementById('serviceModalBody');
    const service = serviceDetails[serviceType];
    
    if (!service) return;
    
    modalBody.innerHTML = `
        <div class="service-modal-content">
            <div class="service-modal-header">
                <div class="service-modal-icon">
                    <i class="${service.icon}"></i>
                </div>
                <div>
                    <h2>${service.title}</h2>
                    <p class="service-description">${service.description}</p>
                </div>
            </div>
            
            <div class="service-details-grid">
                <div class="detail-section">
                    <h3>Key Features</h3>
                    <ul class="features-list">
                        ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="detail-section">
                    <h3>How It Works</h3>
                    <ol class="process-list">
                        ${service.process.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </div>
                
                <div class="detail-section">
                    <h3>Benefits</h3>
                    <ul class="benefits-list">
                        ${service.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="service-contact">
                <div class="contact-info">
                    <i class="fas fa-info-circle"></i>
                    <div>
                        <strong>Get Started</strong>
                        <p>${service.contact}</p>
                    </div>
                </div>
            </div>
            
            <div class="service-modal-actions">
                <button class="btn btn-primary" onclick="closeServiceModal(); window.open('tel:+254700123456', '_self');">
                    <i class="fas fa-phone"></i>
                    Call Now
                </button>
                <button class="btn btn-secondary" onclick="closeServiceModal(); window.open('https://wa.me/254700123456', '_blank');">
                    <i class="fab fa-whatsapp"></i>
                    WhatsApp
                </button>
                <button class="btn btn-outline" onclick="closeServiceModal(); window.location.href='contact.html';">
                    <i class="fas fa-map-marker-alt"></i>
                    Visit Pharmacy
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    modal.style.display = 'none';
}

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

// Pricing card interactions
document.addEventListener('DOMContentLoaded', function() {
    const pricingButtons = document.querySelectorAll('.pricing-card .btn');
    
    pricingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const plan = this.closest('.pricing-card').querySelector('h3').textContent;
            showNotification(`Interested in our ${plan}? Contact us to get started!`, 'info');
        });
    });
});

// Notification system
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
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for animations and modal styles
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
    
    .service-modal-content {
        padding: 20px 0;
    }
    
    .service-modal-header {
        display: flex;
        align-items: flex-start;
        gap: 20px;
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 1px solid var(--border-color);
    }
    
    .service-modal-icon {
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1.5rem;
        flex-shrink: 0;
    }
    
    .service-modal-header h2 {
        margin-bottom: 10px;
        color: var(--text-color);
    }
    
    .service-description {
        color: #666;
        font-size: 1.1rem;
    }
    
    .service-details-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 30px;
        margin-bottom: 30px;
    }
    
    .detail-section h3 {
        margin-bottom: 15px;
        color: var(--primary-color);
        font-size: 1.2rem;
    }
    
    .features-list,
    .process-list,
    .benefits-list {
        list-style: none;
    }
    
    .features-list li,
    .benefits-list li {
        padding: 8px 0;
        padding-left: 25px;
        position: relative;
        color: #555;
    }
    
    .features-list li:before,
    .benefits-list li:before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--accent-color);
        font-weight: bold;
    }
    
    .process-list {
        counter-reset: process-counter;
    }
    
    .process-list li {
        padding: 10px 0;
        padding-left: 35px;
        position: relative;
        color: #555;
        counter-increment: process-counter;
    }
    
    .process-list li:before {
        content: counter(process-counter);
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 25px;
        height: 25px;
        background: var(--primary-color);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
        font-weight: bold;
    }
    
    .service-contact {
        background-color: var(--light-gray);
        padding: 20px;
        border-radius: 8px;
        margin-bottom: 30px;
    }
    
    .contact-info {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    
    .contact-info i {
        color: var(--primary-color);
        font-size: 1.5rem;
    }
    
    .service-modal-actions {
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
    }
    
    .service-modal-actions .btn {
        flex: 1;
        min-width: 140px;
    }
    
    @media (max-width: 768px) {
        .service-modal-header {
            flex-direction: column;
            text-align: center;
        }
        
        .service-modal-actions {
            flex-direction: column;
        }
        
        .service-modal-actions .btn {
            min-width: auto;
        }
    }
`;
document.head.appendChild(style);