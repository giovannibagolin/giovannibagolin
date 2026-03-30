let currentSlide = 0;
let isAnimating = false;
const totalSlides = 3;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function clearSlideClasses(slide) {
    slide.classList.remove('active', 'exit-left', 'exit-right', 'enter-from-right', 'enter-from-left');
}

function goToSlide(index) {
    if (index < 0 || index >= totalSlides || index === currentSlide || isAnimating) return;
    isAnimating = true;

    const goingForward = index > currentSlide;
    const outSlide = slides[currentSlide];
    const inSlide = slides[index];

    // Reset scroll on the incoming slide
    inSlide.scrollTop = 0;

    // Position incoming slide off-screen (no transition yet)
    clearSlideClasses(inSlide);
    inSlide.style.transition = 'none';
    inSlide.classList.add(goingForward ? 'enter-from-right' : 'enter-from-left');

    // Force reflow so the off-screen position is painted before transition starts
    inSlide.getBoundingClientRect();

    // Re-enable transitions
    inSlide.style.transition = '';

    // Animate out the current slide
    outSlide.classList.remove('active');
    outSlide.classList.add(goingForward ? 'exit-left' : 'exit-right');

    // Animate in the new slide
    inSlide.classList.remove('enter-from-right', 'enter-from-left');
    inSlide.classList.add('active');

    // Update indicators
    indicators[currentSlide].classList.remove('active');
    indicators[index].classList.add('active');

    currentSlide = index;

    // Update buttons
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;

    // Trigger content animations for the incoming slide
    animateSlideContent(index);

    // Unlock after transition
    setTimeout(() => { isAnimating = false; }, 650);
}

function navigate(dir) {
    goToSlide(currentSlide + dir);
}

// Button click handlers
prevBtn.addEventListener('click', () => navigate(-1));
nextBtn.addEventListener('click', () => navigate(1));

// Indicator click handlers
indicators.forEach((ind) => {
    ind.addEventListener('click', () => {
        goToSlide(parseInt(ind.dataset.slide));
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') navigate(1);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') navigate(-1);
});

// Animate content on slide enter
function animateSlideContent(slideIndex) {
    const slide = slides[slideIndex];

    if (slideIndex === 0) {
        const left = slide.querySelector('.about-left');
        const langs = slide.querySelector('.languages-col');
        const contact = slide.querySelector('.contact-bar');
        setTimeout(() => left.classList.add('visible'), 200);
        setTimeout(() => langs.classList.add('visible'), 400);
        setTimeout(() => contact.classList.add('visible'), 600);
    }

    if (slideIndex === 1) {
        const items = slide.querySelectorAll('.timeline-item');
        items.forEach((item, i) => {
            setTimeout(() => item.classList.add('visible'), 200 + i * 200);
        });
    }

    if (slideIndex === 2) {
        const cards = slide.querySelectorAll('.skill-card');
        cards.forEach((card, i) => {
            setTimeout(() => card.classList.add('visible'), 200 + i * 100);
        });
        const certs = slide.querySelectorAll('.cert-card');
        certs.forEach((cert, i) => {
            setTimeout(() => cert.classList.add('visible'), 200 + cards.length * 100 + i * 100);
        });
    }
}

// Initial animation for slide 1
setTimeout(() => animateSlideContent(0), 300);
