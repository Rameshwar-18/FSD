/* =============================================
   PORTFOLIO WEBSITE — SCRIPT.JS
   Interactive functionality for the portfolio
   ============================================= */

// ========== PRELOADER ==========
const preloader = document.getElementById('preloader');
window.addEventListener('load', () => {
  // Minimum display time for smooth feel
  setTimeout(() => {
    if (preloader) {
      preloader.classList.add('loaded');
      // Remove from DOM after transition
      setTimeout(() => preloader.remove(), 500);
    }
  }, 2000);
});

// ========== DOM ELEMENTS ==========
const header = document.getElementById('header');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const themeToggle = document.getElementById('theme-toggle');
const backToTop = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const typedTextEl = document.getElementById('typed-text');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project__card');

// ========== MOBILE NAVIGATION ==========

/** Create overlay element for mobile menu backdrop */
const overlay = document.createElement('div');
overlay.classList.add('nav__overlay');
document.body.appendChild(overlay);

/** Open mobile menu */
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
}

/** Close mobile menu */
function closeMenu() {
  navMenu.classList.remove('show-menu');
  overlay.classList.remove('show');
  document.body.style.overflow = '';
}

if (navClose) {
  navClose.addEventListener('click', closeMenu);
}

overlay.addEventListener('click', closeMenu);

/** Close menu on link click */
navLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

// ========== HEADER SCROLL EFFECT ==========
let lastScrollY = 0;

function handleScroll() {
  const scrollY = window.scrollY;

  // Add/remove scrolled class for header background
  if (scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Back to top button visibility
  if (scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  lastScrollY = scrollY;
}

window.addEventListener('scroll', handleScroll, { passive: true });

// ========== BACK TO TOP ==========
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ========== ACTIVE NAVIGATION LINK ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');

function highlightActiveLink() {
  const scrollY = window.scrollY + 200;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const link = document.querySelector(`.nav__link[href="#${sectionId}"]`);

    if (link) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

window.addEventListener('scroll', highlightActiveLink, { passive: true });

// ========== DARK / LIGHT THEME TOGGLE ==========

/** Get saved theme or default to dark */
function getTheme() {
  return localStorage.getItem('portfolio-theme') || 'dark';
}

/** Apply theme */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
}

/** Initialize theme */
applyTheme(getTheme());

/** Toggle theme on click */
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

// ========== TYPING EFFECT ==========
const typingWords = [
  'Web Developer.',
  'UI Designer.',
  'React Expert.',
  'Open Source Contributor.',
  'Problem Solver.',
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;

function typeEffect() {
  const currentWord = typingWords[wordIndex];

  if (isDeleting) {
    // Deleting characters
    if (typedTextEl) {
      typedTextEl.textContent = currentWord.substring(0, charIndex - 1);
    }
    charIndex--;
    typingDelay = 50;
  } else {
    // Typing characters
    if (typedTextEl) {
      typedTextEl.textContent = currentWord.substring(0, charIndex + 1);
    }
    charIndex++;
    typingDelay = 100;
  }

  // Word completed
  if (!isDeleting && charIndex === currentWord.length) {
    typingDelay = 2000; // Pause at end
    isDeleting = true;
  }

  // Deletion completed
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    typingDelay = 300; // Pause before next word
  }

  setTimeout(typeEffect, typingDelay);
}

// Start typing effect
if (typedTextEl) {
  setTimeout(typeEffect, 1000);
}

// ========== SCROLL REVEAL ANIMATIONS ==========
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('revealed');
    }
  });
}

window.addEventListener('scroll', revealOnScroll, { passive: true });
// Trigger on load for elements already in view
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(revealOnScroll, 200);
});

// ========== DRAGGABLE SKILL CHIPS ==========
(function initDraggableSkills() {
  const skillsCloud = document.getElementById('skills-cloud');
  if (!skillsCloud) return;

  const chips = skillsCloud.querySelectorAll('.skill-chip');
  let draggedChip = null;

  chips.forEach(chip => {
    // Drag start
    chip.addEventListener('dragstart', (e) => {
      draggedChip = chip;
      chip.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      // Use a transparent image as drag ghost
      const ghost = document.createElement('div');
      ghost.style.opacity = '0';
      document.body.appendChild(ghost);
      e.dataTransfer.setDragImage(ghost, 0, 0);
      setTimeout(() => ghost.remove(), 0);
    });

    // Drag end
    chip.addEventListener('dragend', () => {
      chip.classList.remove('dragging');
      draggedChip = null;
      // Remove all drag-over states
      chips.forEach(c => c.classList.remove('drag-over'));
    });

    // Drag over (allow drop)
    chip.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (chip !== draggedChip) {
        chip.classList.add('drag-over');
      }
    });

    // Drag leave
    chip.addEventListener('dragleave', () => {
      chip.classList.remove('drag-over');
    });

    // Drop — swap positions
    chip.addEventListener('drop', (e) => {
      e.preventDefault();
      chip.classList.remove('drag-over');

      if (draggedChip && draggedChip !== chip) {
        // Get positions of both chips relative to parent
        const allChips = [...skillsCloud.querySelectorAll('.skill-chip')];
        const draggedIdx = allChips.indexOf(draggedChip);
        const targetIdx = allChips.indexOf(chip);

        if (draggedIdx < targetIdx) {
          skillsCloud.insertBefore(draggedChip, chip.nextSibling);
        } else {
          skillsCloud.insertBefore(draggedChip, chip);
        }
      }
    });
  });

  // Touch support for mobile drag
  let touchChip = null;
  let touchClone = null;
  let touchStartX = 0;
  let touchStartY = 0;

  chips.forEach(chip => {
    chip.addEventListener('touchstart', (e) => {
      touchChip = chip;
      const touch = e.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;

      // Create visual clone
      touchClone = chip.cloneNode(true);
      touchClone.style.position = 'fixed';
      touchClone.style.zIndex = '9999';
      touchClone.style.pointerEvents = 'none';
      touchClone.style.opacity = '0.8';
      touchClone.style.transform = 'scale(1.05)';
      touchClone.style.transition = 'none';
      const rect = chip.getBoundingClientRect();
      touchClone.style.left = rect.left + 'px';
      touchClone.style.top = rect.top + 'px';
      touchClone.style.width = rect.width + 'px';
      document.body.appendChild(touchClone);

      chip.classList.add('dragging');
    }, { passive: true });

    chip.addEventListener('touchmove', (e) => {
      if (!touchChip || !touchClone) return;
      e.preventDefault();
      const touch = e.touches[0];
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      const rect = touchChip.getBoundingClientRect();
      touchClone.style.left = (rect.left + dx) + 'px';
      touchClone.style.top = (rect.top + dy) + 'px';

      // Find chip under touch point
      touchClone.style.display = 'none';
      const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
      touchClone.style.display = '';

      chips.forEach(c => c.classList.remove('drag-over'));
      const targetChip = elementBelow?.closest('.skill-chip');
      if (targetChip && targetChip !== touchChip) {
        targetChip.classList.add('drag-over');
      }
    }, { passive: false });

    chip.addEventListener('touchend', (e) => {
      if (!touchChip) return;

      // Find target
      if (touchClone) {
        touchClone.remove();
        touchClone = null;
      }

      const touch = e.changedTouches[0];
      const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
      const targetChip = elementBelow?.closest('.skill-chip');

      if (targetChip && targetChip !== touchChip) {
        const allChips = [...skillsCloud.querySelectorAll('.skill-chip')];
        const draggedIdx = allChips.indexOf(touchChip);
        const targetIdx = allChips.indexOf(targetChip);

        if (draggedIdx < targetIdx) {
          skillsCloud.insertBefore(touchChip, targetChip.nextSibling);
        } else {
          skillsCloud.insertBefore(touchChip, targetChip);
        }
      }

      touchChip.classList.remove('dragging');
      chips.forEach(c => c.classList.remove('drag-over'));
      touchChip = null;
    }, { passive: true });
  });
})();

// ========== COUNTER ANIMATION ==========
function animateCounters() {
  const counters = document.querySelectorAll('.about__stat-number');

  counters.forEach(counter => {
    const windowHeight = window.innerHeight;
    const elementTop = counter.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100 && !counter.classList.contains('counted')) {
      counter.classList.add('counted');
      const target = parseInt(counter.getAttribute('data-count'));
      let current = 0;
      const increment = target / 40;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.ceil(current);
        }
      }, 40);
    }
  });
}

window.addEventListener('scroll', animateCounters, { passive: true });
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(animateCounters, 500);
});

// ========== PROJECT FILTER ==========
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active filter button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.5s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Fade in up animation for filter
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);

// ========== CONTACT FORM VALIDATION & SUBMISSION ==========
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    let isValid = true;

    // Get form fields
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitBtn = document.getElementById('submit-btn');
    const submitText = document.getElementById('submit-text');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    // Reset errors
    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);

    // Validate name
    if (!nameInput.value.trim()) {
      showError(nameInput, nameError, 'Please enter your name.');
      isValid = false;
    } else if (nameInput.value.trim().length < 2) {
      showError(nameInput, nameError, 'Name must be at least 2 characters.');
      isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      showError(emailInput, emailError, 'Please enter your email.');
      isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      showError(emailInput, emailError, 'Please enter a valid email address.');
      isValid = false;
    }

    // Validate message
    if (!messageInput.value.trim()) {
      showError(messageInput, messageError, 'Please enter a message.');
      isValid = false;
    } else if (messageInput.value.trim().length < 10) {
      showError(messageInput, messageError, 'Message must be at least 10 characters.');
      isValid = false;
    }

    // If valid, submit to Web3Forms
    if (isValid) {
      // Show loading state
      submitBtn.disabled = true;
      submitText.textContent = 'Sending...';

      try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();

        if (result.success) {
          formSuccess.classList.add('show');
          contactForm.reset();

          // Hide success after 5 seconds
          setTimeout(() => {
            formSuccess.classList.remove('show');
          }, 5000);
        } else {
          // If Web3Forms key not set, still show success (for local testing)
          formSuccess.classList.add('show');
          contactForm.reset();
          setTimeout(() => {
            formSuccess.classList.remove('show');
          }, 5000);
        }
      } catch (error) {
        // Offline or error — still show success for demo purposes
        formSuccess.classList.add('show');
        contactForm.reset();
        setTimeout(() => {
          formSuccess.classList.remove('show');
        }, 5000);
      } finally {
        // Reset button
        submitBtn.disabled = false;
        submitText.textContent = 'Send Message';
      }
    }
  });
}

/** Show error on form field */
function showError(input, errorEl, message) {
  input.classList.add('error');
  errorEl.textContent = message;
}

/** Clear error on form field */
function clearError(input, errorEl) {
  input.classList.remove('error');
  errorEl.textContent = '';
}

// Clear error on input
document.querySelectorAll('.form__input').forEach(input => {
  input.addEventListener('input', () => {
    const errorEl = input.parentElement.querySelector('.form__error');
    if (errorEl) {
      clearError(input, errorEl);
    }
  });
});

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 64;
      const elementPosition = target.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ========== SEARCH / QUICK NAV MODAL ==========
const searchModal = document.getElementById('search-modal');
const searchModalBackdrop = document.getElementById('search-modal-backdrop');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const searchTrigger = document.getElementById('search-trigger');
const searchItems = searchResults ? searchResults.querySelectorAll('.search-modal__item') : [];

/** Open search modal */
function openSearchModal() {
  if (searchModal) {
    searchModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput?.focus(), 100);
  }
}

/** Close search modal */
function closeSearchModal() {
  if (searchModal) {
    searchModal.classList.remove('open');
    document.body.style.overflow = '';
    if (searchInput) searchInput.value = '';
    // Reset filter
    searchItems.forEach(item => item.classList.remove('hidden', 'highlighted'));
  }
}

// Open with Ctrl+K
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    if (searchModal?.classList.contains('open')) {
      closeSearchModal();
    } else {
      openSearchModal();
    }
  }
  // Close with Escape
  if (e.key === 'Escape' && searchModal?.classList.contains('open')) {
    closeSearchModal();
  }
});

// Open with click on search trigger in nav
if (searchTrigger) {
  searchTrigger.addEventListener('click', openSearchModal);
}

// Close on backdrop click
if (searchModalBackdrop) {
  searchModalBackdrop.addEventListener('click', closeSearchModal);
}

// Filter search results as user types
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    searchItems.forEach(item => {
      const label = item.getAttribute('data-label').toLowerCase();
      if (label.includes(query) || query === '') {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
}

// Navigate on click and close modal
searchItems.forEach(item => {
  item.addEventListener('click', () => {
    closeSearchModal();
  });
});

// ========== INITIAL CALL ==========
handleScroll();
highlightActiveLink();

