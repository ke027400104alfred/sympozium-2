// 1. Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Toggle icon
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.remove('fa-times');
        hamburger.querySelector('i').classList.add('fa-bars');
    });
});

// 2. Sticky Navbar Effect on Scroll
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
        header.style.background = "rgba(255, 255, 255, 0.98)";
    } else {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
        header.style.background = "rgba(255, 255, 255, 0.95)";
    }
});

// 3. Active Link Highlighting on Scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// 4. Contact Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const button = contactForm.querySelector('button');
        const originalText = button.innerText;
        
        // Visual feedback
        button.innerText = 'Sending...';
        button.style.backgroundColor = '#10b981';
        button.style.color = 'white';
        button.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            alert('Thank you! Your message has been received. We will contact you soon.');
            contactForm.reset();
            button.innerText = originalText;
            button.style.backgroundColor = '';
            button.style.color = '';
            button.disabled = false;
        }, 1500);
    });
}

// 5. Smooth Scroll for Anchor Links (Fallback for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 6. Simple Animation on Scroll (Fade-in effect)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply fade-in to service cards and gallery items
document.querySelectorAll('.service-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});













/**
 * Pefa Mfangano CDC - Programs Page
 * Interactive functionality for program filtering, expandable sections, and animations
 */

document.addEventListener('DOMContentLoaded', () => {
    Programs.init();
    CounterAnimation.init();
    BackToTop.init();
});

// ===== Programs Module =====
const Programs = {
    init() {
        this.setupFilterTabs();
        this.setupExpandableDetails();
        this.setupKeyboardNavigation();
    },
    
    setupFilterTabs() {
        const tabs = document.querySelectorAll('.filter-tab');
        const cards = document.querySelectorAll('.program-card');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Update tab states
                tabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                
                // Filter cards
                const filter = tab.dataset.filter;
                
                cards.forEach(card => {
                    const category = card.dataset.category;
                    
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'grid';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 100);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    },
    
    setupExpandableDetails() {
        const toggleButtons = document.querySelectorAll('.toggle-details');
        
        toggleButtons.forEach(button => {
            button.addEventListener('click', () => {
                const card = button.closest('.program-card');
                const expanded = card.querySelector('.program-expanded');
                const isExpanded = button.getAttribute('aria-expanded') === 'true';
                
                // Toggle state
                button.setAttribute('aria-expanded', !isExpanded);
                
                if (expanded) {
                    if (isExpanded) {
                        // Collapse
                        expanded.classList.add('hidden');
                        button.innerHTML = button.innerHTML.replace('Collapse', 'Learn More');
                    } else {
                        // Expand
                        expanded.classList.remove('hidden');
                        button.innerHTML = button.innerHTML.replace('Learn More', 'Collapse');
                        button.innerHTML = button.innerHTML.replace('Eligibility', 'Hide Details');
                        
                        // Smooth scroll to expanded content
                        expanded.scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'nearest' 
                        });
                    }
                }
            });
        });
    },
    
    setupKeyboardNavigation() {
        // Allow Enter/Space to toggle expandable sections
        document.querySelectorAll('.toggle-details, .program-card[tabindex="0"]').forEach(el => {
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    el.click();
                }
            });
        });
    }
};

// ===== Counter Animation Module =====
const CounterAnimation = {
    init() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            this.animateCounter(entry.target);
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.5 }
            );
            
            counters.forEach(counter => observer.observe(counter));
        } else {
            // Fallback: animate on load
            counters.forEach(counter => this.animateCounter(counter));
        }
    },
    
    animateCounter(element) {
        const target = parseInt(element.dataset.target);
        const hasPlus = element.textContent.includes('+');
        const hasPercent = element.textContent.includes('%');
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target + (hasPercent ? '%' : hasPlus ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (hasPercent ? '%' : '');
            }
        }, 16);
    }
};

// ===== Back to Top Module =====
const BackToTop = {
    button: null,
    
    init() {
        this.button = document.getElementById('backToTop');
        
        if (this.button) {
            this.bindEvents();
            this.handleScroll();
        }
    },
    
    bindEvents() {
        window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
        this.button.addEventListener('click', () => this.scrollToTop());
    },
    
    handleScroll() {
        if (window.scrollY > 500) {
            this.button.classList.add('visible');
        } else {
            this.button.classList.remove('visible');
        }
    },
    
    scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

// ===== Dynamic Year Update =====
document.getElementById('current-year').textContent = new Date().getFullYear();





















/**
 * Pefa Mfangano CDC - Programs Page JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initCounterAnimation();
    initExpandableDetails();
    initBackToTop();
    updateYear();
});

// ===== Mobile Menu Toggle =====
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
}

// ===== Counter Animation =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const hasPlus = element.textContent.includes('+');
    const hasPercent = element.textContent.includes('%');
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target + (hasPercent ? '%' : hasPlus ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (hasPercent ? '%' : '');
        }
    }, 16);
}

// ===== Expandable Details =====
function initExpandableDetails() {
    const toggleButtons = document.querySelectorAll('.toggle-details');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.program-card');
            const expanded = card.querySelector('.program-expanded');
            const isExpanded = button.getAttribute('aria-expanded') === 'true';
            
            button.setAttribute('aria-expanded', !isExpanded);
            
            if (expanded) {
                expanded.classList.toggle('hidden');
                
                // Update button text
                const icon = button.querySelector('i');
                if (icon) {
                    icon.style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(180deg)';
                }
                
                if (!isExpanded) {
                    expanded.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            }
        });
    });
}

// ===== Back to Top Button =====
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    
    if (btn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });
        
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ===== Update Year =====
function updateYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}












/**
 * KE0274 Pefa Mfangano CDC - About Page Scripts
 * No Inline JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initMobileMenu();
    initScrollAnimations();
    initBackToTop();
    initYear();
});

// ----- Page Loader -----
function initLoader() {
    const loader = document.getElementById('page-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1500);
    }
}

// ----- Mobile Menu -----
function initMobileMenu() {
    const toggle = document.getElementById('mobileToggle');
    const nav = document.getElementById('navLinks');
    const icon = toggle.querySelector('i');
    
    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const isActive = nav.classList.toggle('active');
            toggle.setAttribute('aria-expanded', isActive);
            
            if (isActive) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu on link click
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

// ----- Scroll Animations -----
function initScrollAnimations() {
    const elements = document.querySelectorAll('.reveal-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => observer.observe(el));
}

// ----- Back to Top -----
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    
    if (btn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });
        
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ----- Dynamic Year -----
function initYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}