// MetaSustain Landing Page JavaScript
// Handles interactions, animations, and accessibility features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initSmoothScrolling();
    initAnimationObserver();
    initButtonInteractions();
    initAccessibilityFeatures();
    initFormHandling();
});

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for any fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Intersection Observer for scroll-triggered animations
function initAnimationObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special handling for stats counter animation
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
                
                // Special handling for process steps
                if (entry.target.classList.contains('process-step')) {
                    animateProcessStep(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.card, .stat, .process-step, .strategy-card, .capability-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Counter animation for statistics
function animateCounter(element) {
    const target = element.textContent.trim();
    const isPercentage = target.includes('%');
    const isCurrency = target.includes('$');
    const isMultiplier = target.includes('x');
    
    let numericValue = parseFloat(target.replace(/[^0-9.]/g, ''));
    
    if (isNaN(numericValue)) return;
    
    let current = 0;
    const increment = numericValue / 60; // 60 frames for 1 second animation
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= numericValue) {
            current = numericValue;
            clearInterval(timer);
        }
        
        let displayValue = Math.floor(current);
        
        if (isCurrency) {
            if (numericValue >= 1000) {
                displayValue = (current / 1000).toFixed(1) + 'T';
            }
            element.textContent = '$' + displayValue;
        } else if (isPercentage) {
            element.textContent = displayValue + '%';
        } else if (isMultiplier) {
            element.textContent = displayValue + 'x';
        } else {
            element.textContent = displayValue;
        }
    }, 16);
}

// Process step animation
function animateProcessStep(element) {
    const stepNumber = element.querySelector('.step-number');
    const stepIcon = element.querySelector('.step-icon');
    
    if (stepNumber) {
        stepNumber.style.transform = 'scale(0)';
        stepNumber.style.animation = 'step-pop 0.6s ease-out 0.2s forwards';
    }
    
    if (stepIcon) {
        stepIcon.style.opacity = '0';
        stepIcon.style.transform = 'translateX(20px)';
        stepIcon.style.animation = 'slide-in 0.6s ease-out 0.4s forwards';
    }
}

// Button interactions and micro-animations
function initButtonInteractions() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        // Add ripple effect on click
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
        
        // Add focus handling for keyboard navigation
        button.addEventListener('focus', function() {
            this.classList.add('focused');
        });
        
        button.addEventListener('blur', function() {
            this.classList.remove('focused');
        });
    });
}

// Accessibility features
function initAccessibilityFeatures() {
    // Add skip navigation link
    const skipLink = document.createElement('a');
    skipLink.href = '#hero';
    skipLink.textContent = 'Skip to main content';
    skipLink.classList.add('skip-link');
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Enhance keyboard navigation for cards
    const interactiveCards = document.querySelectorAll('.card');
    interactiveCards.forEach(card => {
        if (!card.querySelector('a, button')) {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'article');
        }
    });
    
    // Add ARIA labels to icons
    const icons = document.querySelectorAll('svg');
    icons.forEach(icon => {
        if (!icon.getAttribute('aria-label') && !icon.getAttribute('aria-hidden')) {
            icon.setAttribute('aria-hidden', 'true');
        }
    });
    
    // Enhance form accessibility
    const formInputs = document.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        // Add required field indicators
        if (input.hasAttribute('required')) {
            const label = document.querySelector(`label[for="${input.id}"]`);
            if (label && !label.textContent.includes('*')) {
                label.innerHTML += ' <span aria-label="required">*</span>';
            }
        }
        
        // Add error handling
        input.addEventListener('invalid', function() {
            this.setAttribute('aria-invalid', 'true');
        });
        
        input.addEventListener('input', function() {
            if (this.validity.valid) {
                this.removeAttribute('aria-invalid');
            }
        });
    });
}

// Form handling for CTAs
function initFormHandling() {
    const ctaButtons = document.querySelectorAll('.btn-primary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent.includes('Request Early Access')) {
                e.preventDefault();
                handleEarlyAccessRequest();
            }
        });
    });
}

// Handle early access form submission
function handleEarlyAccessRequest() {
    // Create modal for email collection
    const modal = document.createElement('div');
    modal.classList.add('modal-overlay');
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Request Early Access</h3>
                <button class="modal-close" aria-label="Close modal">&times;</button>
            </div>
            <form class="early-access-form">
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" name="email" required 
                           placeholder="your.email@company.com"
                           aria-describedby="email-help">
                    <small id="email-help">We'll send you updates about MetaSustain's launch</small>
                </div>
                <div class="form-group">
                    <label for="company">Company (Optional)</label>
                    <input type="text" id="company" name="company" 
                           placeholder="Your company name">
                </div>
                <div class="form-group">
                    <label for="role">Role (Optional)</label>
                    <select id="role" name="role">
                        <option value="">Select your role</option>
                        <option value="product-designer">Product Designer</option>
                        <option value="mechanical-engineer">Mechanical Engineer</option>
                        <option value="manufacturing">Manufacturing Engineer</option>
                        <option value="sustainability-manager">Sustainability Manager</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button type="submit" class="btn btn-primary">Request Access</button>
                    <button type="button" class="btn btn-secondary modal-cancel">Cancel</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle modal interactions
    const closeBtn = modal.querySelector('.modal-close');
    const cancelBtn = modal.querySelector('.modal-cancel');
    const form = modal.querySelector('.early-access-form');
    
    function closeModal() {
        modal.remove();
    }
    
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const email = formData.get('email');
        const company = formData.get('company');
        const role = formData.get('role');
        
        // Simulate form submission (replace with actual API call)
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            // Replace modal content with success message
            modal.querySelector('.modal-content').innerHTML = `
                <div class="success-message">
                    <div class="success-icon">✓</div>
                    <h3>Thank you for your interest!</h3>
                    <p>We'll be in touch with early access details soon.</p>
                    <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove()">
                        Close
                    </button>
                </div>
            `;
        }, 1500);
    });
    
    // Focus the email input
    setTimeout(() => {
        modal.querySelector('#email').focus();
    }, 100);
}

// Utility functions for animations
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes step-pop {
            0% { transform: scale(0); opacity: 0; }
            50% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes slide-in {
            0% { opacity: 0; transform: translateX(20px); }
            100% { opacity: 1; transform: translateX(0); }
        }
        
        .animate-in {
            animation: fade-in-up 0.6s ease-out forwards;
        }
        
        @keyframes fade-in-up {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to { transform: scale(4); opacity: 0; }
        }
        
        .skip-link {
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--teal);
            color: var(--charcoal);
            padding: 8px 16px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 1000;
            font-weight: 600;
            transition: top 0.3s ease;
        }
        
        .skip-link:focus {
            top: 6px;
        }
        
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: modal-fade-in 0.3s ease-out;
        }
        
        @keyframes modal-fade-in {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }
        
        .modal-content {
            background: var(--charcoal);
            border-radius: 8px;
            max-width: 500px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            animation: modal-slide-in 0.3s ease-out;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        @keyframes modal-slide-in {
            0% { transform: translateY(-20px) scale(0.95); opacity: 0; }
            100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 24px 24px 16px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .modal-header h3 {
            margin: 0;
            font-size: 1.25rem;
            color: var(--white);
        }
        
        .modal-close {
            background: none;
            border: none;
            color: var(--gray-secondary);
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 32px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 4px;
            transition: all var(--transition-medium);
        }
        
        .modal-close:hover {
            background: rgba(255, 255, 255, 0.1);
            color: var(--white);
        }
        
        .early-access-form {
            padding: 24px;
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 6px;
            color: var(--white);
            font-weight: 500;
            font-size: 0.9rem;
        }
        
        .form-group input,
        .form-group select {
            width: 100%;
            padding: 12px 16px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 6px;
            color: var(--white);
            font-size: 1rem;
            transition: all var(--transition-medium);
        }
        
        .form-group input:focus,
        .form-group select:focus {
            outline: none;
            border-color: var(--teal);
            box-shadow: 0 0 0 2px rgba(0, 188, 212, 0.2);
        }
        
        .form-group input::placeholder {
            color: var(--gray-secondary);
        }
        
        .form-group small {
            display: block;
            margin-top: 6px;
            color: var(--gray-secondary);
            font-size: 0.8rem;
        }
        
        .form-actions {
            display: flex;
            gap: 12px;
            margin-top: 24px;
        }
        
        .form-actions .btn {
            flex: 1;
        }
        
        .success-message {
            text-align: center;
            padding: 40px 24px;
        }
        
        .success-icon {
            width: 60px;
            height: 60px;
            background: var(--teal);
            color: var(--charcoal);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            font-weight: bold;
            margin: 0 auto 16px;
        }
        
        .success-message h3 {
            margin-bottom: 12px;
            color: var(--white);
        }
        
        .success-message p {
            margin-bottom: 24px;
            color: var(--gray-text);
        }
        
        .btn.focused {
            box-shadow: 0 0 0 2px var(--teal);
        }
        
        @media (max-width: 768px) {
            .modal-content {
                width: 95%;
                margin: 20px;
            }
            
            .form-actions {
                flex-direction: column;
            }
        }
        
        @media (prefers-reduced-motion: reduce) {
            .modal-overlay,
            .modal-content,
            .animate-in {
                animation: none !important;
            }
            
            .ripple {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize additional styles
addAnimationStyles();

// Add intersection observer polyfill fallback for older browsers
if (!window.IntersectionObserver) {
    // Fallback for browsers without IntersectionObserver
    const animateElements = document.querySelectorAll('.card, .stat, .process-step, .strategy-card, .capability-card');
    animateElements.forEach(el => {
        el.classList.add('animate-in');
    });
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add subtle parallax effect to hero section (opt-in for users without motion preferences)
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        const handleScroll = debounce(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroVisual.style.transform = `translateY(${rate}px)`;
        }, 10);
        
        window.addEventListener('scroll', handleScroll);
    }
}