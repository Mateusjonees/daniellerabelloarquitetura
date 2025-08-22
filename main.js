// JavaScript para interatividade, se necessário.
// Por enquanto, podemos adicionar um efeito simples de scroll suave.

document.querySelectorAll('a[href^="#"]:not(.portfolio-link a)').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetElement = document.querySelector(this.getAttribute('href'));
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

console.log('Website do arquiteto carregado!');

// Typewriter effect for section titles
function typeWriter(element, text, i = 0) {
    if (i < text.length) {
        element.textContent += text.charAt(i);
        setTimeout(() => typeWriter(element, text, i + 1), 70); // Adjust typing speed here
    }
}

const titlesToType = document.querySelectorAll('h2[data-text]');

if (titlesToType.length > 0) {
    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.8 // Trigger when 80% of the element is visible
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const h2Element = entry.target;
                const originalText = h2Element.dataset.text;
                h2Element.textContent = ''; // Clear content before typing
                typeWriter(h2Element, originalText);
                observer.unobserve(h2Element); // Stop observing once typed
            }
        });
    }, observerOptions);
    
    titlesToType.forEach(title => {
        observer.observe(title);
    });
}

// Hamburger menu functionality
const hamburgerButton = document.querySelector('.hamburger-menu');
const navMenu = document.querySelector('.navigation');
const navLinks = document.querySelectorAll('.navigation ul li a');

hamburgerButton.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburgerButton.classList.toggle('active'); // For animating the hamburger icon
    document.body.classList.toggle('no-scroll'); // Prevent scrolling when menu is open
});

// Close menu when a navigation link is clicked (for smooth scrolling)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburgerButton.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });
});

// Add contact form handler that opens WhatsApp with the form content
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('input[type="text"]').value.trim();
            const email = contactForm.querySelector('input[type="email"]').value.trim();
            const message = contactForm.querySelector('textarea').value.trim();
            const phone = '5531993059193';
            const text = `Ol%C3%A1%2C%20meu%20nome%20%C3%A9%20${encodeURIComponent(name)}.%20Email%3A%20${encodeURIComponent(email)}.%20Mensagem%3A%20${encodeURIComponent(message)}`;
            const waLink = `https://wa.me/${phone}?text=${text}`;
            window.open(waLink, '_blank');
        });
    }
});