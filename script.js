(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero background slideshow ---------- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const slides = Array.from(hero.querySelectorAll('.bg'));
    const bars = Array.from(hero.querySelectorAll('.bars i'));
    const toggle = hero.querySelector('.slide-toggle');
    const ms = 1500;
    let index = 0;
    let timer = null;
    let paused = reduceMotion;
    let ready = false;

    // Fetch the other photos after the first one shows, so each change is instant.
    function preload() {
      if (ready) return;
      ready = true;
      slides.slice(1).forEach((img) => { if (img.decode) img.decode().catch(() => {}); });
    }

    function paintBars() {
      bars.forEach((b, i) => {
        b.classList.remove('on');
        b.classList.toggle('done', i < index);
      });
      const cur = bars[index];
      void cur.offsetWidth; // restart the fill
      cur.classList.add('on');
    }

    function go(i) {
      slides[index].classList.remove('is-active');
      index = (i + slides.length) % slides.length;
      const s = slides[index];
      s.style.animation = 'none';
      void s.offsetWidth;
      s.style.animation = '';
      s.classList.add('is-active');
      paintBars();
      schedule();
    }

    function schedule() {
      clearTimeout(timer);
      if (!paused) timer = setTimeout(() => go(index + 1), ms);
    }

    function setPaused(p) {
      paused = p;
      hero.classList.toggle('is-paused', p);
      toggle.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
      if (p) clearTimeout(timer); else { paintBars(); schedule(); }
    }

    toggle.addEventListener('click', () => setPaused(!paused));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearTimeout(timer); else schedule();
    });
    if (document.readyState === 'complete') preload(); else window.addEventListener('load', preload);

    setPaused(paused);
  }

  /* ---------- YouTube: load the player only when asked ---------- */
  document.querySelectorAll('.yt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + btn.dataset.id + '?autoplay=1&rel=0';
      iframe.title = 'At His Feet Experience 2026';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      btn.replaceChildren(iframe);
      btn.removeAttribute('aria-label');
    }, { once: true });
  });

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

    const shots = Array.from(document.querySelectorAll('.shots .shot'));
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

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
