
// ===== JanVoice AI — Landing Page Script =====

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Animated counter
function animateCounter(el, target, duration = 2000) {
  const isLarge = target >= 1000000;
  const suffix = target >= 1000000 ? 'M+' : target >= 1000 ? 'K+' : target >= 98 ? '%' : 'h';
  const displayTarget = target >= 1000000 ? target / 1000000 : target >= 1000 ? target / 1000 : target;
  let start = 0;
  const step = (displayTarget / duration) * 16;
  const timer = setInterval(() => {
    start += step;
    if (start >= displayTarget) {
      start = displayTarget;
      clearInterval(timer);
    }
    const display = Number.isInteger(displayTarget) ? Math.floor(start) : start.toFixed(1);
    el.textContent = display + suffix;
  }, 16);
}

// Intersection observer for stats
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.dataset.target);
      animateCounter(entry.target, target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statNumbers.forEach(el => statsObserver.observe(el));

// Fade-in animation on scroll
const fadeEls = document.querySelectorAll('.feature-card, .step-item, .portal-card, .testimonial-card, .stat-item');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, 80 * (Array.from(fadeEls).indexOf(entry.target) % 4));
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  fadeObserver.observe(el);
});
