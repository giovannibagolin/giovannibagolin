// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('border-neutral-200');
    navbar.classList.remove('border-transparent');
  } else {
    navbar.classList.remove('border-neutral-200');
    navbar.classList.add('border-transparent');
  }
});

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');

navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile nav on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Scroll-based fade-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove('opacity-0', 'translate-y-6');
      entry.target.classList.add('opacity-100', 'translate-y-0');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('#about > div > .grid > div, #experience .relative > .border, #skills .grid > div, #certifications .grid > div, #languages .grid > div, #contact .grid > a, #contact .grid > div, #education .border').forEach(el => {
  el.classList.add('opacity-0', 'translate-y-6', 'transition-all', 'duration-700', 'ease-out');
  observer.observe(el);
});
