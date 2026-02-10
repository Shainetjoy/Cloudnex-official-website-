/**
 * Cloudnex Infotech - Main JavaScript File
 * Handles scroll animations, navigation, and interactivity
 */

(function() {
    'use strict';

    // ============================================
    // Mobile Menu Toggle
    // ============================================
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.navbar') && navMenu.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ============================================
    // Navbar Scroll Effect
    // ============================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    // Initial call
    handleNavbarScroll();

    // ============================================
    // Smooth Scroll for Navigation Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Scroll-Based Animations using Intersection Observer
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll(
        '.fade-in, .slide-in-left, .slide-in-right, .zoom-in'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // ============================================
    // Button Ripple Effect
    // ============================================
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = this.querySelector('.btn-ripple');
            if (ripple) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.style.width = ripple.style.height = '0px';
                
                // Trigger animation
                setTimeout(() => {
                    ripple.style.width = ripple.style.height = '100px';
                }, 10);
            }
        });
    });

    // ============================================
    // Parallax Effect for Hero Background
    // ============================================
    const heroBackground = document.querySelector('.hero-background');
    const gradientOrbs = document.querySelectorAll('.gradient-orb');

    if (heroBackground && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroSection = document.querySelector('.hero');
            const heroHeight = heroSection.offsetHeight;

            if (scrolled < heroHeight) {
                const parallaxSpeed = 0.3;
                gradientOrbs.forEach((orb, index) => {
                    const speed = (index + 1) * parallaxSpeed * 0.2;
                    orb.style.transform = `translateY(${scrolled * speed}px)`;
                });
            }
        });
    }

    // ============================================
    // Active Navigation Link Highlighting
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinksArray = Array.from(navLinks);

    function highlightActiveNav() {
        const scrollY = window.pageYOffset;
        const windowHeight = window.innerHeight;
        let currentSection = '';

        // Check each section to see which one is in view
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150; // Offset for navbar
            const sectionId = section.getAttribute('id');
            const sectionBottom = sectionTop + sectionHeight;

            // Check if section is in viewport
            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                currentSection = sectionId;
            }
        });

        // Handle home section (when at top of page)
        if (scrollY < 100) {
            currentSection = 'home';
        }

        // Update active class on nav links
        navLinksArray.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSection}` || (currentSection === 'home' && href === '#home')) {
                link.classList.add('active');
            }
        });
    }

    // ============================================
    // Performance Optimization: Throttle Scroll Events
    // ============================================
    function throttle(func, wait) {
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

    // Apply throttling to scroll events
    const throttledScroll = throttle(function() {
        highlightActiveNav();
        handleNavbarScroll();
    }, 100);

    window.addEventListener('scroll', throttledScroll);
    
    // Call on initial load
    highlightActiveNav();

    // ============================================
    // Service Cards Interactive Effects
    // ============================================
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        // Add click interaction
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking the link
            if (e.target.closest('.service-link')) {
                return;
            }
            
            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(59, 130, 246, 0.3);
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                width: 100px;
                height: 100px;
                left: ${e.offsetX - 50}px;
                top: ${e.offsetY - 50}px;
            `;
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Navigate to contact section
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });

        // Enhanced hover with tilt effect
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `translateY(-15px) scale(1.03) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // ============================================
    // Card Hover Effects Enhancement
    // ============================================
    const cards = document.querySelectorAll('.vm-card, .client-card, .feature-item, .innovation-item, .approach-item');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });

    // ============================================
    // Hero Video Background Handling
    // ============================================
    const heroVideo = document.querySelector('.hero-video');
    
    if (heroVideo) {
        // Ensure video plays on load
        heroVideo.addEventListener('loadeddata', function() {
            this.play().catch(function(error) {
                console.log('Video autoplay prevented:', error);
            });
        });
        
        // Handle video loading errors
        heroVideo.addEventListener('error', function() {
            console.log('Video failed to load, using fallback');
            // Video will fall back to gradient background if it fails
        });
        
        // Ensure video plays when it becomes visible
        const videoObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    heroVideo.play().catch(function(error) {
                        console.log('Video play prevented:', error);
                    });
                }
            });
        }, { threshold: 0.1 });
        
        videoObserver.observe(heroVideo);
    }

    // ============================================
    // Initialize on DOM Load
    // ============================================
    document.addEventListener('DOMContentLoaded', function() {
        // Add loaded class to body for any CSS transitions
        document.body.classList.add('loaded');

        // Trigger initial animation check
        animatedElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                element.classList.add('animate');
            }
        });

        // Initial navbar state
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        }
    });

    // ============================================
    // Console Welcome Message
    // ============================================
    console.log('%cCloudnex Infotech', 'font-size: 20px; font-weight: bold; color: #3B82F6;');
    console.log('%cScalable. Secure. Intelligent Digital Solutions', 'font-size: 12px; color: #8B5CF6;');

})();
