(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero background slideshow: hard cuts, fast ---------- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const slides = Array.from(hero.querySelectorAll('.bg'));
    const toggle = hero.querySelector('.slide-toggle');
    const cur = hero.querySelector('.counter .cur');
    const line = hero.querySelector('.runtime span');
    const ms = 800;
    let index = 0;
    let timer = null;
    let paused = reduceMotion;

    // Decode the rest once the page has loaded, so every cut is instant.
    function preload() {
      slides.slice(1).forEach((img) => { if (img.decode) img.decode().catch(() => {}); });
    }

    function paint() {
      cur.textContent = String(index + 1).padStart(2, '0');
      line.style.width = ((index + 1) / slides.length * 100) + '%';
    }

    function go(i) {
      slides[index].classList.remove('is-active');
      index = (i + slides.length) % slides.length;
      const s = slides[index];
      s.style.animation = 'none';
      void s.offsetWidth; // restart the push-in
      s.style.animation = '';
      s.classList.add('is-active');
      paint();
      schedule();
    }

    function schedule() {
      clearTimeout(timer);
      if (!paused && !document.hidden) timer = setTimeout(() => go(index + 1), ms);
    }

    function setPaused(p) {
      paused = p;
      hero.classList.toggle('is-paused', p);
      toggle.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
      schedule();
    }

    toggle.addEventListener('click', () => setPaused(!paused));
    document.addEventListener('visibilitychange', schedule);
    if (document.readyState === 'complete') preload(); else window.addEventListener('load', preload);

    paint();
    setPaused(paused);
  }

  /* ---------- Photo viewer for the gallery and flyers ---------- */
  const viewer = document.querySelector('.viewer');
  if (viewer) {
    const big = viewer.querySelector('img');
    const prev = viewer.querySelector('.viewer-prev');
    const next = viewer.querySelector('.viewer-next');
    let set = [];
    let at = 0;
    let opener = null;

    const show = (i) => {
      at = (i + set.length) % set.length;
      const link = set[at];
      big.src = link.href;
      const thumb = link.querySelector('img');
      big.alt = (thumb && thumb.alt) || link.getAttribute('aria-label') || '';
    };
    const open = (group, i, link) => {
      set = group; opener = link;
      prev.hidden = next.hidden = group.length < 2;
      show(i);
      viewer.showModal();
    };

    const shots = Array.from(document.querySelectorAll('.shot'));
    shots.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); open(shots, i, a); }));
    document.querySelectorAll('.flyer-link').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open([a], 0, a); }));

    prev.addEventListener('click', () => show(at - 1));
    next.addEventListener('click', () => show(at + 1));
    viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', (e) => {
      if (set.length < 2) return;
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    viewer.addEventListener('close', () => { if (opener) opener.focus(); });
  }

  /* ---------- Gallery: carousel arrows and "show all" ---------- */
  document.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const track = document.getElementById(btn.dataset.scroll);
      track.scrollBy({ left: track.clientWidth * 0.9 * Number(btn.dataset.dir), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });
  document.querySelectorAll('[data-expand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.expand).classList.remove('is-collapsed');
      btn.setAttribute('aria-expanded', 'true');
      btn.hidden = true;
    });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
