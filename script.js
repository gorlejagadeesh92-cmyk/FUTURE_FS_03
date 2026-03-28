/* =========================================================
   Ember & Oak — script.js
   ========================================================= */

/* ---- 1. Navbar: scroll effect + active link tracking ---- */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    // Sticky background
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Highlight active nav link based on scroll position
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

/* ---- 2. Mobile Hamburger Menu ---- */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksEl.classList.toggle('open');
    // Prevent body scroll when menu is open
    document.body.style.overflow = navLinksEl.classList.contains('open') ? 'hidden' : '';
});

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksEl.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Close menu on backdrop click (outside the nav panel)
document.addEventListener('click', (e) => {
    if (
        navLinksEl.classList.contains('open') &&
        !navLinksEl.contains(e.target) &&
        !hamburger.contains(e.target)
    ) {
        hamburger.classList.remove('open');
        navLinksEl.classList.remove('open');
        document.body.style.overflow = '';
    }
});

/* ---- 3. Menu Tabs ---- */
const tabBtns = document.querySelectorAll('.tab-btn');
const menuGrids = document.querySelectorAll('.menu-grid');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.tab;

        // Update button states
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show correct grid
        menuGrids.forEach(grid => {
            if (grid.id === 'tab-' + target) {
                grid.classList.add('active');
            } else {
                grid.classList.remove('active');
            }
        });
    });
});

/* ---- 4. Contact Form Validation & Submission ---- */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function showError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    field.classList.add('error');
    error.textContent = message;
}

function clearError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    field.classList.remove('error');
    error.textContent = '';
}

// Live validation: clear error on input
['name', 'email'].forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
        clearError(id, id + 'Error');
    });
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    // Validate name
    if (!name) {
        showError('name', 'nameError', 'Please enter your name.');
        valid = false;
    } else {
        clearError('name', 'nameError');
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        showError('email', 'emailError', 'Please enter your email address.');
        valid = false;
    } else if (!emailRegex.test(email)) {
        showError('email', 'emailError', 'Please enter a valid email address.');
        valid = false;
    } else {
        clearError('email', 'emailError');
    }

    if (!valid) return;

    // Simulate async submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = 'Send Reservation Request';
        submitBtn.disabled = false;
        formSuccess.classList.add('visible');

        // Auto-hide success after 5 seconds
        setTimeout(() => {
            formSuccess.classList.remove('visible');
        }, 5000);
    }, 1200);
});

/* ---- 5. Scroll-reveal animation ---- */
// Simple IntersectionObserver to fade-up elements as they enter viewport
const revealElements = document.querySelectorAll(
    '.menu-card, .testimonial-card, .highlight-item, .contact-item, .about-content, .about-images, .stat'
);

// Add base styles
const style = document.createElement('style');
style.textContent = `
  .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .reveal.in-view { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);

revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 3) * 0.1 + 's'; // stagger in groups of 3
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target); // animate only once
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));

/* ---- 6. Smooth scroll for all anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        const offset = 80; // account for fixed navbar
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});