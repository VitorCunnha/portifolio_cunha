// ========================
// PORTFÓLIO - SCRIPTS
// ========================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initRevealOnScroll();
  initContactForm();
});

// ---------- Navbar ao rolar ----------
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ---------- Menu mobile ----------
function initMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const links = document.querySelector('.nav-links');

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- Reveal ao scroll ----------
function initRevealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  const revealElements = document.querySelectorAll(
    '.project-card, .skill-card, .sobre-text, .sobre-image, .contato-info, .contato-form-wrap, .hero-content'
  );
  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ---------- Formulário de contato ----------
function initContactForm() {
  const form = document.getElementById('contato-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    btn.textContent = 'Enviando...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = 'Mensagem enviada com sucesso!';
      btn.disabled = false;
      form.reset();

      setTimeout(() => {
        btn.textContent = originalText;
      }, 2500);
    }, 1500);
  });
}