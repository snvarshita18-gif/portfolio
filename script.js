/* ============================================
   PORTFOLIO — script.js
   Handles animations, navigation, and form.
   ============================================ */

// -------- Scroll-Reveal Animation --------
// Uses IntersectionObserver to add a "visible" class
// when elements scroll into view.

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target); // animate only once
            }
        });
    },
    {
        threshold: 0.15, // trigger when 15% of element is visible
    }
);

revealElements.forEach((el) => revealObserver.observe(el));

// -------- Mobile Hamburger Menu --------
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// -------- Active Nav Link on Scroll --------
const sections = document.querySelectorAll('.section, .hero');
const allNavLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                allNavLinks.forEach((link) => {
                    link.classList.remove('active-link');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active-link');
                    }
                });
            }
        });
    },
    {
        rootMargin: '-40% 0px -55% 0px', // highlight when section is near center
    }
);

sections.forEach((section) => navObserver.observe(section));

// -------- Contact Form Handler --------
function handleSubmit(event) {
    event.preventDefault();

    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');
    const submitBtn = document.getElementById('form-submit');

    // Brief button feedback
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Simulate a short delay, then show success
    setTimeout(() => {
        form.reset();
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
        successMsg.style.display = 'block';

        // Hide success message after 5 seconds
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 5000);
    }, 800);

    return false;
}

// -------- Header Scrolled State --------
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// -------- Theme Toggle --------
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const theme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
});