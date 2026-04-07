// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile Menu Toggle (Simplified for now)
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    // In a full implementation, this would show/hide a mobile drawer
    alert('Menu Mobile en cours de développement. Pour cette démo, utilisez le défilement.');
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 150;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Form Submission Simulation
const admissionForm = document.getElementById('admission-form');

if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const button = admissionForm.querySelector('button');
        const originalText = button.textContent;
        
        button.textContent = 'Envoi en cours...';
        button.disabled = true;

        setTimeout(() => {
            alert('Merci ! Votre demande a été envoyée avec succès à l\'École Heredite.');
            button.textContent = originalText;
            button.disabled = false;
            admissionForm.reset();
        }, 1500);
    });
}

// Smooth Scrolling for all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
