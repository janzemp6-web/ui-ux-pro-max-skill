/* =========================================================================
   FOTOWERDER — interactions & animations
   ========================================================================= */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------------------------- Preloader ------------------------------ */
  const preloader = $("#preloader");
  function startHero() { document.body.classList.add("is-ready"); }

  window.addEventListener("load", () => {
    if (reduceMotion) { preloader && (preloader.style.display = "none"); startHero(); return; }
    setTimeout(() => {
      preloader && preloader.classList.add("is-done");
      startHero();
    }, 1100);
  });
  // fallback if load is slow / cached
  setTimeout(() => { if (!document.body.classList.contains("is-ready")) { preloader && preloader.classList.add("is-done"); startHero(); } }, 2600);

  /* --------------------------- Header state ---------------------------- */
  const header = $("#header");
  const progress = $("#progress");
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----------------------------- Drawer -------------------------------- */
  const toggle = $("#navToggle");
  const drawer = $("#drawer");
  function setDrawer(open) {
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Schliessen" : "Menü";
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle && toggle.addEventListener("click", () => setDrawer(!drawer.classList.contains("is-open")));
  $$("[data-drawer-link]").forEach(a => a.addEventListener("click", () => setDrawer(false)));

  /* ----------------------- Scroll reveal (IO) -------------------------- */
  const revealEls = $$("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(el => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(el => io.observe(el));
  }

  /* ------------------------ Count-up numbers --------------------------- */
  const counters = $$("[data-count]");
  if (counters.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.count, 10);
        if (reduceMotion) { el.textContent = target; cio.unobserve(el); return; }
        const dur = 1600; const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min((now - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cio.observe(c));
  }

  /* ----------------------------- Parallax ------------------------------ */
  const parallaxEls = $$("[data-parallax]");
  if (!reduceMotion && parallaxEls.length) {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* -------------------------- Portfolio filter ------------------------- */
  const filters = $$(".filter");
  const shots = $$(".shot");
  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filters.forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const cat = btn.dataset.filter;
      shots.forEach(shot => {
        const show = cat === "all" || shot.dataset.cat === cat;
        shot.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ----------------------------- Lightbox ------------------------------ */
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbClose = $("#lbClose");
  const lbPrev = $("#lbPrev");
  const lbNext = $("#lbNext");
  let current = 0;
  const visibleShots = () => shots.filter(s => !s.classList.contains("is-hidden"));

  function openLb(shot) {
    const list = visibleShots();
    current = list.indexOf(shot);
    showLb();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function showLb() {
    const list = visibleShots();
    const shot = list[current];
    if (!shot) return;
    const img = $("img", shot);
    lbImg.src = img.src.replace("w=900", "w=1600");
    lbImg.alt = img.alt;
  }
  function closeLb() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function step(dir) {
    const list = visibleShots();
    current = (current + dir + list.length) % list.length;
    showLb();
  }
  shots.forEach(shot => shot.addEventListener("click", () => openLb(shot)));
  lbClose.addEventListener("click", closeLb);
  lbPrev.addEventListener("click", () => step(-1));
  lbNext.addEventListener("click", () => step(1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* --------------------------- Custom cursor --------------------------- */
  const cursor = $("#cursor");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (cursor && finePointer && !reduceMotion) {
    let cx = innerWidth / 2, cy = innerHeight / 2, x = cx, y = cy;
    window.addEventListener("mousemove", e => { cx = e.clientX; cy = e.clientY; });
    const render = () => {
      x += (cx - x) * 0.18; y += (cy - y) * 0.18;
      cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      requestAnimationFrame(render);
    };
    render();
    document.addEventListener("mouseover", e => {
      cursor.classList.toggle("is-hover", !!e.target.closest("[data-cursor], a, button"));
    });
    document.addEventListener("mouseleave", () => cursor.style.opacity = "0");
    document.addEventListener("mouseenter", () => cursor.style.opacity = "1");
  } else if (cursor) {
    cursor.style.display = "none";
  }

  /* ------------------------ Smooth anchor scroll ----------------------- */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  });

  /* ------------------------------ Year --------------------------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
