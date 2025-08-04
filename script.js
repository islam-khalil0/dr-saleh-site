// Advanced smooth scrolling and modern interactions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS animations
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100
    });
    // Mobile Navigation Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
                const faqAnswer = faqItem.querySelector('.faq-answer');
                faqAnswer.style.maxHeight = '0';
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animate elements on scroll
    const animateElements = document.querySelectorAll('.treatment-card, .type-card, .testimonial-card, .step, .stat-item, .achievement-item');
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });

    // Counter animation for statistics
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // The lower the slower

    const countUp = (counter) => {
        const target = parseInt(counter.innerText.replace(/[^0-9]/g, ''));
        const inc = target / speed;
        let count = 0;
        
        const timer = setInterval(() => {
            count += inc;
            if (count >= target) {
                counter.innerText = counter.innerText.replace(/[0-9]+/, target);
                clearInterval(timer);
            } else {
                counter.innerText = counter.innerText.replace(/[0-9]+/, Math.ceil(count));
            }
        }, 10);
    };

    // Start counter when section is visible
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const countersInView = entry.target.querySelectorAll('.stat-number');
                countersInView.forEach(counter => {
                    countUp(counter);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroShape = document.querySelector('.hero-bg-shape');
        const floatingCard = document.querySelector('.floating-card');
        
        if (heroShape) {
            heroShape.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        if (floatingCard) {
            floatingCard.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Add hover effects to cards
    const cards = document.querySelectorAll('.treatment-card, .type-card, .testimonial-card, .contact-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Animate hero content
        const heroTitle = document.querySelector('.hero-title');
        const heroDescription = document.querySelector('.hero-description');
        const heroButtons = document.querySelector('.hero-buttons');
        
        if (heroTitle) {
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(30px)';
            heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
            }, 200);
        }
        
        if (heroDescription) {
            heroDescription.style.opacity = '0';
            heroDescription.style.transform = 'translateY(30px)';
            heroDescription.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                heroDescription.style.opacity = '1';
                heroDescription.style.transform = 'translateY(0)';
            }, 400);
        }
        
        if (heroButtons) {
            heroButtons.style.opacity = '0';
            heroButtons.style.transform = 'translateY(30px)';
            heroButtons.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                heroButtons.style.opacity = '1';
                heroButtons.style.transform = 'translateY(0)';
            }, 600);
        }
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Testimonials Carousel
    const carousel = document.getElementById('testimonials-carousel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const totalSlides = document.querySelectorAll('.testimonial-slide').length;

    function updateCarousel() {
        if (!carousel || totalSlides === 0) {
            return;
        }
        
        // Hide all slides
        const slides = document.querySelectorAll('.testimonial-slide');
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
        });
        
        // Show current slide
        if (slides[currentSlide]) {
            slides[currentSlide].classList.add('active');
        }
        
        // Update dots (only if they exist)
        if (dots.length > 0) {
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    function manualNextSlide() {
        nextSlide();
        // Reset auto-play timer on manual navigation
        if (isAutoPlaying) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(nextSlide, 5000);
        }
    }
    
    function manualPrevSlide() {
        prevSlide();
        // Reset auto-play timer on manual navigation
        if (isAutoPlaying) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(nextSlide, 5000);
        }
    }

    // Event listeners for carousel
    if (nextBtn) {
        nextBtn.addEventListener('click', manualNextSlide);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', manualPrevSlide);
    }

    // Dots navigation (only if dots exist)
    if (dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateCarousel();
                // Reset auto-play timer on manual navigation
                if (isAutoPlaying) {
                    clearInterval(autoPlayInterval);
                    autoPlayInterval = setInterval(nextSlide, 5000);
                }
            });
        });
    }

    // Initialize carousel
    updateCarousel();

    // Auto-play carousel with pause on hover (only if multiple slides)
    let autoPlayInterval;
    let isAutoPlaying = false;
    
    if (totalSlides > 1) {
        autoPlayInterval = setInterval(nextSlide, 5000);
        isAutoPlaying = true;
    }

    // Pause auto-play on hover
    if (carousel) {
        carousel.addEventListener('mouseenter', () => {
            if (isAutoPlaying) {
                clearInterval(autoPlayInterval);
            }
        });
        
        carousel.addEventListener('mouseleave', () => {
            if (isAutoPlaying) {
                autoPlayInterval = setInterval(nextSlide, 5000);
            }
        });
    }

    // Gallery Auto-Scroll (for Before/After section) - Infinite Loop
    const galleryTrack = document.querySelector('.gallery-track');
    if (galleryTrack) {
        let scrollPosition = 0;
        let isScrolling = true;
        const scrollSpeed = 1.2; // pixels per frame - smooth but visible movement
        
        function getItemWidth() {
            // Check if mobile
            return window.innerWidth <= 768 ? 300 + 32 : 380 + 32; // item width + gap
        }
        
        const originalItems = 3; // original number of items
        
        function smoothScroll() {
            if (isScrolling) {
                scrollPosition += scrollSpeed;
                const itemWidth = getItemWidth();
                const resetPoint = itemWidth * originalItems; // After 3 items
                
                // Reset seamlessly when we've scrolled exactly one set of items
                if (scrollPosition >= resetPoint) {
                    scrollPosition = 0;
                }
                
                galleryTrack.style.transform = `translateX(-${scrollPosition}px)`;
            }
            requestAnimationFrame(smoothScroll);
        }
        
        // Start the animation
        smoothScroll();
        
        // Pause on hover
        galleryTrack.addEventListener('mouseenter', () => {
            isScrolling = false;
        });
        
        galleryTrack.addEventListener('mouseleave', () => {
            isScrolling = true;
        });
        
        // Reset position on window resize
        window.addEventListener('resize', () => {
            scrollPosition = 0;
        });
    }

    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;

    if (carousel) {
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        carousel.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            const deltaX = startX - endX;
            
            if (Math.abs(deltaX) > 50) { // Minimum swipe distance
                // For RTL content, reverse the swipe direction expectation
                // In Arabic RTL, users expect: swipe left = previous, swipe right = next
                if (deltaX > 0) {
                    manualPrevSlide(); // Swipe left - previous slide (RTL expectation)
                } else {
                    manualNextSlide(); // Swipe right - next slide (RTL expectation)
                }
            }
        });
    }

    // Add click ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Typing effect for hero title
    const heroHighlight = document.querySelector('.highlight');
    if (heroHighlight) {
        const text = heroHighlight.textContent;
        heroHighlight.textContent = '';
        heroHighlight.style.borderLeft = '2px solid';
        heroHighlight.style.animation = 'blink 1s infinite';
        
        let i = 0;
        const typeEffect = setInterval(() => {
            heroHighlight.textContent += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(typeEffect);
                heroHighlight.style.borderLeft = 'none';
                heroHighlight.style.animation = 'none';
            }
        }, 100);
    }
});

// Add CSS for animations that need to be added via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes blink {
        to {
            border-color: transparent;
        }
    }
    
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
    
    body.loaded {
        overflow-x: hidden;
    }
    
    .treatment-card:hover,
    .type-card:hover,
    .testimonial-card:hover,
    .contact-item:hover {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
`;
document.head.appendChild(style); 