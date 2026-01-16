/* main.js */

document.addEventListener('DOMContentLoaded', () => {

    // --- Dark Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const icon = themeToggle.querySelector('i');

    // --- Force Reset on Refresh ---
    // 1. Force Scroll to Top
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // 2. Force Light Mode (Default)
    const defaultTheme = 'light';
    htmlElement.setAttribute('data-theme', defaultTheme);
    updateIcon(defaultTheme);
    // Note: We are deliberately NOT checking localStorage to reset on every refresh

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        htmlElement.setAttribute('data-theme', newTheme);
        updateIcon(newTheme);
    });

    function updateIcon(theme) {
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // --- Mobile Navigation ---
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const primaryNav = document.getElementById('primary-nav');

    navToggle.addEventListener('click', () => {
        const isVisible = primaryNav.getAttribute('data-visible') === 'true';
        primaryNav.setAttribute('data-visible', !isVisible);
        navToggle.setAttribute('aria-expanded', !isVisible);

        // Icon Toggle
        const icon = navToggle.querySelector('i');
        if (!isVisible) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            document.body.style.overflow = 'hidden'; // Lock Scroll
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = ''; // Unlock Scroll
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('#primary-nav a').forEach(link => {
        link.addEventListener('click', () => {
            primaryNav.setAttribute('data-visible', false);
            navToggle.setAttribute('aria-expanded', false);

            // Reset icon and scroll
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = '';
        });
    });

    // --- Sticky Header Background ---
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = 'var(--shadow-md)';
            header.style.paddingBlock = '0'; // slightly shrink if needed, currently controlled by flex height
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // --- Portfolio Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to click
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    // Optional: Add Animation
                    card.style.animation = 'fadeUp 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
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

    // Target elements to animate
    const animateElements = document.querySelectorAll('.section-title, .project-card, .timeline-item, .card');

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // --- Back to Top Button ---
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Footer Intersection for Button Color Change ---
    const footer = document.querySelector('footer');

    if (footer) {
        const footerObserverOptions = {
            root: null,
            threshold: 0,
            rootMargin: "0px 0px -20px 0px" // Trigger slightly before it fully hits bottom if needed
        };

        const footerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    scrollTopBtn.classList.add('on-footer');
                } else {
                    scrollTopBtn.classList.remove('on-footer');
                }
            });
        }, footerObserverOptions);

        footerObserver.observe(footer);
    }

    // --- Buy Me a Coffee Widget Logic & Payment Modal ---
    const coffeeBtns = document.querySelectorAll('.coffee-btn');
    const customInput = document.getElementById('custom-coffee-input');
    const supportBtn = document.getElementById('support-btn');

    // Modal Elements
    const modalOverlay = document.getElementById('payment-modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalAmount = document.getElementById('modal-amount');

    if (supportBtn) {
        const coffeePrice = 5; // Base price per coffee
        let currentTotal = coffeePrice;

        const updatePrice = (count) => {
            currentTotal = count * coffeePrice;
            supportBtn.textContent = `Support $${currentTotal}`;
            if (modalAmount) modalAmount.textContent = `$${currentTotal}`;

            // Visual feedback
            supportBtn.style.transform = 'scale(1.05)';
            setTimeout(() => {
                supportBtn.style.transform = '';
            }, 200);
        };

        // Modal Controls
        const openModal = () => {
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scroll
        };

        const closeModal = () => {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Restore scroll
        };

        supportBtn.addEventListener('click', openModal);
        modalClose.addEventListener('click', closeModal);

        // Close on overlay click
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });

        // Button Click Logic
        coffeeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                coffeeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (customInput) customInput.value = '';
                const count = parseInt(btn.getAttribute('data-count'));
                updatePrice(count);
            });
        });

        // Custom Input Logic
        if (customInput) {
            customInput.addEventListener('input', (e) => {
                const val = parseInt(e.target.value);
                if (val > 0) {
                    coffeeBtns.forEach(b => b.classList.remove('active'));
                    updatePrice(val);
                } else {
                    updatePrice(1); // Default to 1 if empty
                }
            });

            customInput.addEventListener('focus', () => {
                coffeeBtns.forEach(b => b.classList.remove('active'));
            });
        }
    }

    // --- Active Link Highlighter (ScrollSpy) ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('#primary-nav a');

    // 1. Instant Click Feedback
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // 2. Scroll Detection
    const scrollSpyOptions = {
        threshold: 0.2,
        rootMargin: "-20% 0px -60% 0px" // "Active zone" is a strip in the middle-top
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                if (id) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        });
    }, scrollSpyOptions);

    sections.forEach(section => {
        scrollSpyObserver.observe(section);
    });
});
