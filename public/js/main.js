/* ─── THEME TOGGLE ───────────────────────────────────────────── */
(function () {
  var btn = document.getElementById('themeToggle');
  if (!btn) return;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('rsb-theme', theme);
  }

  btn.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'light' ? 'dark' : 'light');
  });

  // Listen for OS-level preference changes (e.g., macOS auto dark/light by time of day)
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function (e) {
    if (!localStorage.getItem('rsb-theme')) {
      applyTheme(e.matches ? 'light' : 'dark');
    }
  });
})();

/* ─── NAV SCROLL ─────────────────────────────────────────────── */
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backToTop')?.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

burger?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});

navLinks?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  })
);

/* ─── BACK TO TOP ────────────────────────────────────────────── */
document.getElementById('backToTop')?.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

/* ─── COUNTER ANIMATION ──────────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(easeOut(progress) * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target], .counter').forEach(el => {
  if (el.dataset.target) counterObserver.observe(el);
});

/* ─── SCROLL FADE-IN ─────────────────────────────────────────── */
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

/* ─── GALLERY FILTER ─────────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryCards = document.querySelectorAll('.gallery-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    galleryCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !show);
      if (show) card.classList.remove('hidden');
    });
  });
});

/* ─── STICKY CTA (HERO VISIBILITY) ──────────────────────────── */
const heroSection = document.querySelector('.hero');
const stickyCta = document.getElementById('stickyCta');

if (heroSection && stickyCta) {
  const heroObs = new IntersectionObserver(entries => {
    stickyCta.style.display = entries[0].isIntersecting ? 'none' : '';
  }, { threshold: 0 });
  heroObs.observe(heroSection);
}

/* ─── PAGE LOADER ────────────────────────────────────────────── */
window.addEventListener('load', () => {
  document.getElementById('pageLoader')?.remove();
});

/* ─── SMOOTH SCROLL ANCHOR LINKS ─────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = nav ? nav.offsetHeight + 16 : 80;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    }
  });
});

/* ─── SERVICE HASH SCROLL (from homepage links) ──────────────── */
if (window.location.hash && document.querySelector(window.location.hash)) {
  setTimeout(() => {
    const el = document.querySelector(window.location.hash);
    const offset = nav ? nav.offsetHeight + 24 : 80;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  }, 300);
}
