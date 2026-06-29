/* =================================================================
   Falcon Industries — Shared JavaScript
   Vanilla JS only. Handles:
   - Mobile hamburger nav toggle
   - Active link highlighting
   - Product catalog filter
   - Testimonial slider (auto + manual)
   - Animated stat counters (on scroll)
   - Scroll reveal animations
   - Contact form (client-side fake submit)
   ================================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. Mobile nav toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      const expanded = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
      toggle.innerHTML = expanded
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });
    // Close menu when a link is clicked (mobile)
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  /* ---------- 2. Product filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const products = document.querySelectorAll('.product-card');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        products.forEach(function (card) {
          const match = filter === 'all' || card.dataset.brand === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* ---------- 3. Testimonial slider ---------- */
  const slides = document.querySelectorAll('.slide');
  if (slides.length) {
    const dotsWrap = document.querySelector('.slider-dots');
    let current = 0;
    let timer;

    // build dots
    slides.forEach(function (_, i) {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap && dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap ? dotsWrap.querySelectorAll('span') : [];

    function show(i) {
      slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
      dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
      current = i;
    }
    function goTo(i) { show(i); restart(); }
    function next() { show((current + 1) % slides.length); }
    function prev() { show((current - 1 + slides.length) % slides.length); }
    function restart() { clearInterval(timer); timer = setInterval(next, 6000); }

    const nextBtn = document.querySelector('.slider-btn.next');
    const prevBtn = document.querySelector('.slider-btn.prev');
    nextBtn && nextBtn.addEventListener('click', () => { next(); restart(); });
    prevBtn && prevBtn.addEventListener('click', () => { prev(); restart(); });
    restart();
  }

  /* ---------- 4. Animated counters ---------- */
  const counters = document.querySelectorAll('.num[data-target]');
  let countersDone = false;
  function runCounters() {
    counters.forEach(function (el) {
      const target = +el.dataset.target;
      const suffix = el.dataset.suffix || '';
      let count = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const tick = function () {
        count += step;
        if (count >= target) { el.textContent = target + suffix; }
        else { el.textContent = count + suffix; requestAnimationFrame(tick); }
      };
      tick();
    });
  }

  /* ---------- 5. Scroll reveal + counter trigger ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const statsSection = document.querySelector('.stats');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target === statsSection && !countersDone) {
            countersDone = true;
            runCounters();
          }
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealEls.forEach(el => io.observe(el));
    if (statsSection) io.observe(statsSection);
  } else {
    // Fallback: show everything
    revealEls.forEach(el => el.classList.add('visible'));
    runCounters();
  }

  /* ---------- 6. Contact form (client-side demo) ---------- */
  const form = document.querySelector('#quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const success = document.querySelector('.form-success');
      if (success) {
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });
  }

  /* ---------- 7. Footer year ---------- */
  const yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
