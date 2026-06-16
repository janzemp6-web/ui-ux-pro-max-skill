/* ============================================================
   Fotowerder — Interactions & Animations
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---- Year ---- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Sticky nav + scroll progress ---- */
  const nav = $('#nav');
  const progress = $('#progress-bar');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (nav) nav.classList.toggle('is-scrolled', y > 40);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    // Parallax hero
    if (!reduceMotion) {
      $$('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.2;
        el.style.transform = `scale(1.06) translateY(${y * speed}px)`;
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  const burger = $('#burger');
  const menu = $('#mobile-menu');
  function setMenu(open) {
    if (!menu || !burger) return;
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.toggle('is-open', open));
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Menü schliessen' : 'Menü öffnen');
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 350);
  }
  if (burger) burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  if (menu) $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---- Reveal on scroll ---- */
  const revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---- Animated counters ---- */
  const counters = $$('[data-count]');
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const isYear = el.dataset.format === 'year';
    if (reduceMotion || isYear) { el.textContent = target + suffix; return; }
    const dur = 1600;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => { if (e.isIntersecting) { animateCount(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach((el) => cio.observe(el));
  } else {
    counters.forEach((el) => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
  }

  /* ---- Before / After slider ---- */
  const ba = $('#ba');
  if (ba) {
    const before = $('#ba-before');
    const handle = $('#ba-handle');
    let dragging = false;

    function setPos(clientX) {
      const rect = ba.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, pct));
      before.style.width = pct + '%';
      handle.style.left = pct + '%';
      handle.setAttribute('aria-valuenow', Math.round(pct));
    }
    const startDrag = () => { dragging = true; document.body.style.cursor = 'ew-resize'; };
    const endDrag = () => { dragging = false; document.body.style.cursor = ''; };

    handle.addEventListener('pointerdown', (e) => { startDrag(); handle.setPointerCapture(e.pointerId); });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointermove', (e) => { if (dragging) setPos(e.clientX); });
    ba.addEventListener('pointerdown', (e) => { if (e.target !== handle) setPos(e.clientX); });

    handle.addEventListener('keydown', (e) => {
      const cur = parseFloat(handle.getAttribute('aria-valuenow')) || 50;
      if (e.key === 'ArrowLeft') { e.preventDefault(); apply(cur - 4); }
      if (e.key === 'ArrowRight') { e.preventDefault(); apply(cur + 4); }
      function apply(v) {
        v = Math.max(0, Math.min(100, v));
        before.style.width = v + '%'; handle.style.left = v + '%';
        handle.setAttribute('aria-valuenow', Math.round(v));
      }
    });
  }

  /* ---- Contact form validation ---- */
  const form = $('#contact-form');
  if (form) {
    const note = $('#form-note');
    const setError = (field, msg) => {
      const wrap = field.closest('.field');
      const err = $('.field__err', wrap);
      wrap.classList.toggle('is-invalid', !!msg);
      if (err) err.textContent = msg || '';
    };
    const validate = (field) => {
      const v = field.value.trim();
      if (field.required && !v) { setError(field, 'Bitte ausfüllen.'); return false; }
      if (field.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        setError(field, 'Bitte gültige E-Mail eingeben.'); return false;
      }
      setError(field, ''); return true;
    };

    $$('input, textarea', form).forEach((f) => {
      f.addEventListener('blur', () => validate(f));
      f.addEventListener('input', () => { if (f.closest('.field').classList.contains('is-invalid')) validate(f); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = $$('[required]', form);
      let ok = true, first = null;
      fields.forEach((f) => { if (!validate(f)) { ok = false; if (!first) first = f; } });
      if (!ok) { if (first) first.focus(); note.textContent = 'Bitte prüfen Sie die markierten Felder.'; return; }
      const btn = $('button[type="submit"]', form);
      btn.disabled = true; btn.textContent = 'Wird gesendet …';
      // Demo: kein Backend angebunden – hier würde der Versand erfolgen.
      setTimeout(() => {
        note.textContent = 'Danke! Ihre Anfrage ist eingegangen – ich melde mich innert 24 Stunden.';
        form.reset(); btn.disabled = false; btn.textContent = 'Anfrage senden';
      }, 900);
    });
  }
})();
