/**
 * SANVI CLINIC – Main Application Coordinator
 * Handles Navigation, Scroll Reveals, FAQ Accordions, Address Copying & Interactive Counters
 */

import { CLINIC_DATA } from './data.js';
import { initClinicStatus } from './clinic-status.js';
import { initMarmaExplorer } from './marma-explorer.js';
import { initBookingConcierge } from './booking.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Core Engines
  initClinicStatus();
  initMarmaExplorer();
  initBookingConcierge();

  // 2. Setup Year in Footer
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 3. Mobile Navigation Drawer Controller
  initMobileNavigation();

  // 4. Header Scroll Elevation & Active Spy Scroll
  initHeaderScrollSpy();

  // 5. Scroll Reveals via IntersectionObserver
  initScrollReveals();

  // 6. Interactive FAQ Accordion
  initAccordion();

  // 7. Clipboard Copy Helper for Clinic Address
  initAddressCopy();

  // 8. Stats Number Counter Animation
  initStatCounters();
});

/**
 * Mobile Drawer Navigation
 */
function initMobileNavigation() {
  const menuToggle = document.getElementById('menu-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerLinks = document.querySelectorAll('.drawer-nav-link, .drawer-cta');

  if (!menuToggle || !drawer || !backdrop) return;

  function openDrawer() {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-visible');
    drawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    drawerClose?.focus();
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    drawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuToggle.focus();
  }

  menuToggle.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  // Focus Trap inside open drawer for WCAG 2.2 AA compliance
  drawer.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusableElements = drawer.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusableElements.length) return;
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  });
}

/**
 * Sticky Header Elevation & Active Nav Link Highlighting
 */
function initHeaderScrollSpy() {
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Header elevation
    if (header) {
      if (scrollY > 30) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    // Scroll spy for navigation
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { passive: true });
}

/**
 * Scroll Reveals with IntersectionObserver
 */
function initScrollReveals() {
  // Respect prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal, .reveal-fade, .reveal-scale').forEach(el => {
      el.classList.add('is-revealed');
    });
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.12
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .reveal-fade, .reveal-scale').forEach(el => {
    revealObserver.observe(el);
  });
}

/**
 * Accessible FAQ Accordion
 */
function initAccordion() {
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isCurrentlyExpanded = item.classList.contains('is-expanded');

      // Close all other items for clean editorial look
      accordionItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('is-expanded');
          otherItem.querySelector('.accordion-header')?.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      item.classList.toggle('is-expanded', !isCurrentlyExpanded);
      header.setAttribute('aria-expanded', !isCurrentlyExpanded ? 'true' : 'false');
    });
  });
}

/**
 * Clipboard Copy with Toast Feedback
 */
function initAddressCopy() {
  const copyBtn = document.getElementById('copy-address-btn');
  const toast = document.getElementById('toast-feedback');
  const toastText = document.getElementById('toast-message');

  if (!copyBtn) return;

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('is-visible');

    setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3800);
  }

  copyBtn.addEventListener('click', async () => {
    const addressToCopy = CLINIC_DATA.address.full;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(addressToCopy);
      } else {
        // Fallback for non-https or older browsers
        const textArea = document.createElement('textarea');
        textArea.value = addressToCopy;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }

      showToast('✓ Clinic address copied to clipboard');
    } catch (err) {
      showToast(`Address: ${CLINIC_DATA.address.full}`);
    }
  });
}

/**
 * Animated Statistic Counters
 */
function initStatCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseFloat(counter.getAttribute('data-target') || '0');
        const isDecimal = counter.getAttribute('data-decimal') === 'true';
        const duration = 1600; // ms
        const startTime = performance.now();

        function updateCount(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          const currentVal = target * easeProgress;

          counter.textContent = isDecimal 
            ? currentVal.toFixed(1) 
            : Math.floor(currentVal).toString();

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          } else {
            counter.textContent = isDecimal ? target.toFixed(1) : target.toString();
          }
        }

        requestAnimationFrame(updateCount);
        obs.unobserve(counter);
      }
    });
  }, { threshold: 0.2 });

  counters.forEach(counter => observer.observe(counter));
}
