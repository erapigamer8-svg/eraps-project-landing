// Eraps Project — Landing Page Scripts

// ─── Matrix Rain ───────────────────────────────────────────────────────────
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

const fontSize = 15;
const chars = '0101001101001010111000110100101001110101000110100101アイウエカキクケサシスセタチツ';

let cols, drops, trailLength;

function initMatrix() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = Math.floor(canvas.width / fontSize);
    trailLength = Math.floor(canvas.height / fontSize * 0.6);
    drops = Array.from({ length: cols }, () => ({
        y: Math.floor(Math.random() * -canvas.height / fontSize),
        speed: 0.3 + Math.random() * 0.5,
        trail: Math.floor(trailLength * 0.4 + Math.random() * trailLength * 0.6)
    }));
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawMatrix() {
    // Fade previous frame
    ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px monospace`;

    drops.forEach((drop, i) => {
        const x = i * fontSize;
        const headY = Math.floor(drop.y);

        // Draw trail characters (fading green)
        for (let t = 1; t <= drop.trail; t++) {
            const ty = headY - t;
            if (ty < 0) continue;
            const alpha = 1 - t / drop.trail;
            const green = Math.floor(80 + 175 * alpha);
            ctx.fillStyle = `rgba(0, ${green}, 20, ${alpha * 0.9})`;
            ctx.fillText(
                chars[Math.floor(Math.random() * chars.length)],
                x, ty * fontSize
            );
        }

        // Draw head character — bright white/light green
        if (headY >= 0 && headY * fontSize < canvas.height) {
            ctx.fillStyle = Math.random() > 0.1 ? '#ccffcc' : '#ffffff';
            ctx.fillText(
                chars[Math.floor(Math.random() * chars.length)],
                x, headY * fontSize
            );
        }

        // Advance drop
        drop.y += drop.speed;

        // Reset when off screen
        if (headY * fontSize > canvas.height + drop.trail * fontSize) {
            drop.y = Math.floor(Math.random() * -30);
            drop.speed = 0.3 + Math.random() * 0.5;
            drop.trail = Math.floor(trailLength * 0.4 + Math.random() * trailLength * 0.6);
        }
    });
}

initMatrix();
window.addEventListener('resize', initMatrix);
setInterval(drawMatrix, 40);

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

// ─── Header scroll effect ──────────────────────────────────────────────────
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('scrolled', window.pageYOffset > 50);
});

// ─── Active nav highlight ──────────────────────────────────────────────────
function updateActiveMenuItem() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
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
window.addEventListener('scroll', updateActiveMenuItem);
window.addEventListener('load', updateActiveMenuItem);

// ─── Parallax shapes ───────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
    const shapes = document.querySelectorAll('.shape');
    const scrolled = window.pageYOffset;
    shapes.forEach((shape, i) => {
        const speed = (i + 1) * 0.25;
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.08}deg)`;
    });
});

// ─── Scroll animations ─────────────────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = entry.target.dataset.transform || 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.timeline-content, .hexagon').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(45px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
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

// ─── Neural lines pulse ────────────────────────────────────────────────────
const neuralLines = document.querySelectorAll('.neural-line');
setInterval(() => {
    neuralLines.forEach((line, i) => {
        setTimeout(() => {
            line.style.opacity = '0.6';
            line.style.transform = 'scaleX(1.15)';
            setTimeout(() => {
                line.style.opacity = '0.15';
                line.style.transform = 'scaleX(0.5)';
            }, 200);
        }, i * 300);
    });
}, 2500);
