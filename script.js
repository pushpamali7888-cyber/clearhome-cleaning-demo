/* ClearHome Cleaning — portfolio demo interactions */

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

// Open and close the mobile navigation menu.
function setMenuOpen(isOpen) {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  primaryNav.classList.toggle('is-open', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!currentlyOpen);
  });

  // Close the menu after a visitor chooses a section.
  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Close the menu with Escape for keyboard users.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  // If the screen grows back to desktop width, reset the mobile menu.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) setMenuOpen(false);
  });
}

// Reveal sections as they enter the viewport. If the browser does not
// support IntersectionObserver, leave the content visible instead.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Update the footer year automatically.
const yearElement = document.querySelector('#current-year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// This is a front-end-only demo form. It validates the fields and shows
// a local preview message; it does NOT send or store the visitor's details.
const contactForm = document.querySelector('#contact-form');
const formFeedback = document.querySelector('#form-feedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formFeedback.hidden = true;

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formData = new FormData(contactForm);
    const firstName = String(formData.get('firstName') || '').trim();
    const service = String(formData.get('service') || '').trim();

    formFeedback.textContent = `Thanks, ${firstName || 'there'}! Your ${service.toLowerCase()} enquiry preview is ready. This is only a portfolio demo: no message was sent and no information was saved.`;
    formFeedback.hidden = false;
    formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
