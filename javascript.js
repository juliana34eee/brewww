
// Hamburger Menu Toggle
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 100);
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        if (window.innerWidth <= 768) {
            document.querySelector('.nav-links').classList.remove('active');
        }
    });
});

// Fade-in Animation with Stats Counter
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.classList.contains('stats')) {
                animateStats();
            }
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Stats Animation
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const targets = ['25+', '100K+', '50K+', '15'];
    statNumbers.forEach((stat, index) => {
        const target = targets[index];
        const isPlus = target.includes('+');
        const isK = target.includes('K');
        let finalNum = parseInt(target.replace(/[^\d]/g, ''));
        if (isK) finalNum *= 1000;
        let current = 0;
        const increment = finalNum / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= finalNum) {
                current = finalNum;
                clearInterval(timer);
            }
            let display = Math.floor(current);
            if (isK && display >= 1000) {
                display = Math.floor(display / 1000) + 'K';
            }
            if (isPlus) display += '+';
            stat.textContent = display;
        }, 30);
    });
}

// Cart Counter
let cartCount = 0;
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        cartCount++;
        const logo = document.querySelector('.logo');
        let cartIndicator = document.querySelector('.cart-indicator');
        if (!cartIndicator) {
            cartIndicator = document.createElement('span');
            cartIndicator.className = 'cart-indicator';
            cartIndicator.style.cssText = `
                background: var(--gold);
                color: var(--dark-brown);
                border-radius: 50%;
                width: 20px;
                height: 20px;
                font-size: 0.8rem;
                display: flex;
                align-items: center;
                justify-content: center;
                position: absolute;
                top: -5px;
                right: -10px;
            `;
            logo.style.position = 'relative';
            logo.appendChild(cartIndicator);
        }
        cartIndicator.textContent = cartCount;
        showNotification('Added to cart!');
    });
});

// Contact Form
function submitForm(event) {
    event.preventDefault();
    const button = event.target.querySelector('.submit-btn');
    button.innerHTML = 'Sending...';
    button.disabled = true;
    setTimeout(() => {
        showNotification('Message sent successfully!');
        event.target.reset();
        button.innerHTML = 'Send Message';
        button.disabled = false;
    }, 1000);
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--gold);
        color: var(--dark-brown);
        padding: 0.8rem 1.5rem;
        border-radius: 5px;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.opacity = '1';
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 2000);
    }, 100);
}