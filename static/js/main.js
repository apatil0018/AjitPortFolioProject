/* ===========================
   CUSTOM CURSOR
   =========================== */
const cursor = document.createElement('div');
cursor.className = 'cursor';
const cursorRing = document.createElement('div');
cursorRing.className = 'cursor-ring';
document.body.appendChild(cursor);
document.body.appendChild(cursorRing);

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX - 5}px, ${mouseY - 5}px)`;
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .project-card, .skill-tag').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform += ' scale(1.8)';
    cursorRing.style.width = '54px';
    cursorRing.style.height = '54px';
    cursorRing.style.borderColor = 'rgba(200,255,0,0.6)';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.width = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'rgba(200,255,0,0.35)';
  });
});

/* ===========================
   NAV SCROLL EFFECT
   =========================== */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* ===========================
   MOBILE MENU
   =========================== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  // Animate spans
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
    spans[1].style.transform = 'translateY(-6.5px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  });
});

/* ===========================
   SMOOTH SCROLL FOR NAV LINKS
   =========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = document.getElementById('nav').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===========================
   SCROLL REVEAL
   =========================== */
const revealElements = document.querySelectorAll(
  '.project-card, .about-text, .about-skills, .contact-left, .contact-right, .skill-group, .stat'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ===========================
   PROJECT FILTER
   =========================== */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const category = card.dataset.category;
      const matches = filter === 'all' || category === filter;

      if (matches) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeUp 0.4s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ===========================
   CONTACT FORM — AJAX SUBMIT
   =========================== */
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    // Loading state
    btnText.hidden = true;
    btnLoading.hidden = false;
    submitBtn.disabled = true;

    // Clear previous errors
    contactForm.querySelectorAll('.field-error').forEach(el => el.remove());

    try {
      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      });

      const data = await response.json();

      if (data.success) {
        contactForm.reset();
        formSuccess.hidden = false;
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(() => { formSuccess.hidden = true; }, 6000);
      } else {
        // Show field errors
        if (data.errors) {
          Object.entries(data.errors).forEach(([field, errors]) => {
            const input = contactForm.querySelector(`[name="${field}"]`);
            if (input) {
              const errSpan = document.createElement('span');
              errSpan.className = 'field-error';
              errSpan.textContent = errors[0];
              input.parentNode.appendChild(errSpan);
              input.style.borderColor = '#ff6b6b';
            }
          });
        }
      }
    } catch (err) {
      console.error('Form error:', err);
    } finally {
      btnText.hidden = false;
      btnLoading.hidden = true;
      submitBtn.disabled = false;
    }
  });

  // Clear error styles on input
  contactForm.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('input', () => {
      input.style.borderColor = '';
      const err = input.parentNode.querySelector('.field-error');
      if (err) err.remove();
    });
  });
}

/* ===========================
   ACTIVE NAV LINK ON SCROLL
   =========================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.style.color = 'var(--text)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ===========================
   TOAST AUTO-DISMISS
   =========================== */
document.querySelectorAll('.toast').forEach(toast => {
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'opacity 0.4s, transform 0.4s';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
});

/* ===========================
   TYPING EFFECT ON HERO TAGLINE
   =========================== */
const taglineEl = document.querySelector('.hero-tagline');
if (taglineEl) {
  const originalText = taglineEl.textContent.trim();
  taglineEl.textContent = '';
  taglineEl.style.borderRight = '2px solid var(--accent)';
  taglineEl.style.paddingRight = '4px';

  let i = 0;
  const typeInterval = setInterval(() => {
    taglineEl.textContent += originalText[i];
    i++;
    if (i >= originalText.length) {
      clearInterval(typeInterval);
      setTimeout(() => {
        taglineEl.style.borderRight = 'none';
      }, 800);
    }
  }, 40);
}

/* ===========================
   HERO NAME GLITCH EFFECT
   =========================== */
const heroName = document.querySelector('.hero-name');
if (heroName) {
  heroName.addEventListener('mouseenter', () => {
    heroName.style.animation = 'none';
    let glitchCount = 0;
    const glitchInterval = setInterval(() => {
      heroName.style.textShadow = glitchCount % 2 === 0
        ? '2px 0 var(--accent), -2px 0 #ff006e'
        : 'none';
      glitchCount++;
      if (glitchCount > 6) {
        clearInterval(glitchInterval);
        heroName.style.textShadow = 'none';
      }
    }, 60);
  });
}
