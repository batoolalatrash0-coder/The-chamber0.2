// Language switching functionality
function switchLanguage(lang) {
    const elements = document.querySelectorAll('[data-en][data-ar]');
    const inputs = document.querySelectorAll('input[data-placeholder-en], textarea[data-placeholder-en]');
    const buttons = document.querySelectorAll('button[data-en]');
    const selects = document.querySelectorAll('select[data-option-en]');
    
    elements.forEach(el => {
        el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ar');
    });
    
    inputs.forEach(input => {
        input.placeholder = lang === 'en' ? input.getAttribute('data-placeholder-en') : input.getAttribute('data-placeholder-ar');
    });
    
    buttons.forEach(btn => {
        btn.textContent = lang === 'en' ? btn.getAttribute('data-en') : btn.getAttribute('data-ar');
    });

    // Update language button active state
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-lang="${lang}"]`).classList.add('active');
    
    // Toggle RTL
    if (lang === 'ar') {
        document.body.classList.add('ar');
        document.documentElement.lang = 'ar';
    } else {
        document.body.classList.remove('ar');
        document.documentElement.lang = 'en';
    }
    
    localStorage.setItem('language', lang);
}

// Load saved language
window.addEventListener('DOMContentLoaded', function() {
    const savedLang = localStorage.getItem('language') || 'en';
    switchLanguage(savedLang);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact form submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const lang = document.body.classList.contains('ar') ? 'ar' : 'en';
        const message = lang === 'ar' ? 'شكراً لك! سيتم التواصل معك قريباً.' : 'Thank you! We will contact you soon.';
        alert(message);
        this.reset();
    });
}
