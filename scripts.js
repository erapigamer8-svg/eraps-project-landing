// Eraps Project — Landing Page Scripts

// ─── Mobile Menu ───────────────────────────────────────────────────────────
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    mobileNav.classList.toggle('active');
});
document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        mobileNav.classList.remove('active');
    });
});
document.addEventListener('click', (e) => {
    if (!mobileMenuToggle.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileMenuToggle.classList.remove('active');
        mobileNav.classList.remove('active');
    }
});

// ─── Smooth Scroll ─────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ─── Scroll handlers (unificados con rAF + passive) ───────────────────────
const header = document.querySelector('header');
const shapes = document.querySelectorAll('.shape');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');

function updateActiveMenuItem() {
    let currentSection = '';
    const scrollPos = window.pageYOffset + 120;
    sections.forEach(section => {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) link.classList.add('active');
    });
}

let ticking = false;
window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        header.classList.toggle('scrolled', scrolled > 50);
        shapes.forEach((shape, i) => {
            shape.style.transform = `translateY(${scrolled * (i + 1) * 0.25}px) rotate(${scrolled * 0.08}deg)`;
        });
        updateActiveMenuItem();
        ticking = false;
    });
}, { passive: true });

window.addEventListener('load', updateActiveMenuItem);

// ─── Scroll animations ─────────────────────────────────────────────────────
// Initial opacity:0 lives in CSS (no CLS from JS-late hiding)
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.timeline-content, .hexagon').forEach(el => {
    observer.observe(el);
});

// ─── WhatsApp Form ─────────────────────────────────────────────────────────
const WHATSAPP_NUMBER = '523171290962';

document.getElementById('whatsapp-btn').addEventListener('click', () => {
    const name    = document.getElementById('form-name').value.trim();
    const contact = document.getElementById('form-phone').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !message) {
        alert('Por favor completa tu nombre y cuéntanos qué quieres automatizar.');
        return;
    }

    const text = `Hola, soy ${name}${contact ? ` (${contact})` : ''}.\n\n${message}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
});

