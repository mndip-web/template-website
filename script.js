/**
 * Component: Header Scroll Handler
 * Description: Adds a 'scrolled' class to the header based on scroll position.
 */
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/**
 * Component: Tab Switcher
 * Description: Handles tab switching in the About section.
 */
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');

        // Update Buttons
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update Contents
        tabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === target) {
                content.classList.add('active');
            }
        });
    });
});

/**
 * Component: Form Handler
 * Description: Mocks form submission for the calculator.
 */
const calcForm = document.getElementById('calcForm');
if (calcForm) {
    calcForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your financial plan request has been submitted.');
        calcForm.reset();
    });
}

/**
 * Component: Hero Slider
 * Description: Handles slide transitions, navigation dots, and arrows.
 */
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.nav-dot');
const nextBtn = document.querySelector('.arrow.next');
const prevBtn = document.querySelector('.arrow.prev');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function startAutoPlay() {
    stopAutoPlay();
    slideInterval = setInterval(nextSlide, 6000);
}

function stopAutoPlay() {
    clearInterval(slideInterval);
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoPlay();
    });
    
    prevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoPlay();
    });
}

dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
        showSlide(idx);
        startAutoPlay();
    });
});

startAutoPlay();

/**
 * Component: Scroll Reveal
 * Description: Simple reveal animation using Intersection Observer.
 */
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.glass, .service-card').forEach(el => {
    // Skip slides since they have their own animations
    if (!el.closest('.hero')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    }
});
