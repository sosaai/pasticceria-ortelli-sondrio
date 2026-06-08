// Petrus 1935 — Sondrio

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
if (toggle && mobileMenu) {
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    toggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }));
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Sticky menu nav active state
const menuSections = document.querySelectorAll('.menu-section');
const menuLinks = document.querySelectorAll('.menu-nav a');
if (menuSections.length && menuLinks.length) {
  const so = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        menuLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  menuSections.forEach(s => so.observe(s));
}

// Chips (form selection)
document.querySelectorAll('.chip-group').forEach(group => {
  group.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      group.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
    });
  });
});

// Gallery filters
const filters = document.querySelectorAll('.gallery-filters button');
const galleryItems = document.querySelectorAll('.gallery-item');
filters.forEach(f => f.addEventListener('click', () => {
  filters.forEach(x => x.classList.remove('active'));
  f.classList.add('active');
  const cat = f.dataset.cat;
  galleryItems.forEach(item => {
    item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
  });
}));

// Nav scroll state
const nav = document.querySelector('.nav-shell');
if (nav) {
  let last = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.style.top = y > 40 ? '12px' : '18px';
    last = y;
  }, { passive: true });
}

// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    item.parentElement.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// FAQ category filter
const faqCats = document.querySelectorAll('.faq-cats button');
const faqItems = document.querySelectorAll('.faq-item');
faqCats.forEach(b => b.addEventListener('click', () => {
  faqCats.forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  const cat = b.dataset.cat;
  faqItems.forEach(it => {
    it.classList.remove('open');
    it.style.display = (cat === 'all' || it.dataset.cat === cat) ? '' : 'none';
  });
}));

// Form submission (demo)
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    if (btn) {
      const original = btn.innerHTML;
      btn.innerHTML = 'Inviato — grazie';
      btn.style.background = '#4a6a3a';
      btn.style.color = '#f7f2e8';
      setTimeout(() => { btn.innerHTML = original; btn.style.background = ''; btn.style.color = ''; form.reset(); }, 2500);
    }
  });
});
