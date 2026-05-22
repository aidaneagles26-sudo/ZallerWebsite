/* =============================================
   ZALLER FAMILY & COSMETIC DENTISTRY — main.js
   ============================================= */

// ===== Mobile Navigation =====
const hamburger   = document.querySelector('.hamburger');
const mobileNav   = document.querySelector('.mobile-nav');
const mobileOverlay = document.querySelector('.mobile-nav-overlay');

function closeMobileNav() {
  hamburger && hamburger.classList.remove('active');
  mobileNav && mobileNav.classList.remove('active');
  document.body.style.overflow = '';
}

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });
  mobileOverlay && mobileOverlay.addEventListener('click', closeMobileNav);
}

// Close mobile nav when a link is clicked
document.querySelectorAll('.mobile-nav-panel a').forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

// ===== Sticky Header =====
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const onScroll = () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 48);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ===== Logo Image Fallback =====
// Logo is shown by default. If image fails to load, show text fallback.
document.querySelectorAll('.site-logo img').forEach(img => {
  const showFallback = (imgEl) => {
    imgEl.style.display = 'none';
    const fallback = imgEl.nextElementSibling;
    if (fallback && fallback.classList.contains('logo-text-fallback')) {
      fallback.style.display = 'flex';
    }
  };
  img.addEventListener('error', function () { showFallback(this); });
  if (img.complete && !img.naturalWidth) showFallback(img);
});

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    // If a real action (Formspree/Netlify) is set, let it submit normally.

    const btn        = this.querySelector('.form-submit');
    const origHTML   = btn.innerHTML;
    btn.innerHTML    = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    btn.disabled     = true;

    // Simulate success — replace this block with real fetch() when backend is ready.
    setTimeout(() => {
      btn.innerHTML        = '<i class="fas fa-check"></i> Request Sent!';
      btn.style.background = 'var(--success)';

      setTimeout(() => {
        btn.innerHTML        = origHTML;
        btn.style.background = '';
        btn.disabled         = false;
        contactForm.reset();
      }, 3500);
    }, 1400);
  });
}

// ===== Smooth scroll for in-page anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // height of sticky header
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      closeMobileNav();
    }
  });
});

// ===== Scroll-reveal (simple fade-in on scroll) =====
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );
  revealEls.forEach(el => observer.observe(el));
}
