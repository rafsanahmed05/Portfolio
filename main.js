// ==========================================
// 1. Custom Cursor Functionality
// ==========================================
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Only initialize if not mobile (simplified check)
if (window.innerWidth > 768) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Position the dot directly
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Add a slight delay/smoothness to outline via requestAnimationFrame
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Add specific hover effects for clickable elements
    const clickables = document.querySelectorAll('a, button, input, textarea');

    clickables.forEach((el) => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('cursor-hover');
        });

        el.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('cursor-hover');
        });
    });
}

// ==========================================
// 2. Navigation Blur & Scroll Effects
// ==========================================
const nav = document.querySelector('.navbar');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    // Nav Blur
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    // Active link highlighting
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current) && current !== '') {
            link.classList.add('active');
        }
    });
});

// ==========================================
// 3. Mobile Menu Toggle
// ==========================================
const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
    // Simple bar animation toggle can be added here
});

// Close menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
    });
});

// ==========================================
// 4. Scroll Reveal Animations
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: stop observing once revealed
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach((element) => {
    observer.observe(element);
});

// ==========================================
// 5. Form Handling (Simple Client-Side Validation)
// ==========================================
const contactForm = document.getElementById('contact-form');
const btnSubmit = document.querySelector('.submit-btn');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        const statusDiv = document.querySelector('.form-status');

        if (name && email && message) {
            // Simulate sending interaction
            const originalText = btnSubmit.innerText;
            btnSubmit.innerText = "Sending...";
            btnSubmit.style.opacity = '0.7';

            setTimeout(() => {
                btnSubmit.innerText = "Message Sent!";
                btnSubmit.style.backgroundColor = 'var(--accent-cyan)';
                statusDiv.innerText = "Thank you! I'll get back to you soon.";
                statusDiv.style.color = 'var(--accent-cyan)';
                statusDiv.style.marginTop = '1rem';
                contactForm.reset();

                setTimeout(() => {
                    btnSubmit.innerText = originalText;
                    btnSubmit.style.backgroundColor = '';
                    btnSubmit.style.opacity = '1';
                    statusDiv.innerText = "";
                }, 3000);
            }, 1000);
        }
    });
}
