(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero album carousel ---------- */
  const album = document.querySelector('.album');
  if (album) {
    const slides = Array.from(album.querySelectorAll('.slide'));
    const fill = album.querySelector('.player-fill');
    const title = album.querySelector('.player-track');
    const count = album.querySelector('.cur');
    const playBtn = album.querySelector('.pc-play');
    const ms = 2000;
    let index = 0;
    let timer = null;
    let paused = reduceMotion;

    // Load the rest of the covers once the page is up, so changes are instant.
    window.addEventListener('load', () => {
      slides.forEach((s) => s.querySelectorAll('img, source').forEach((el) => el.removeAttribute('loading')));
    });

    function restartFill() {
      fill.classList.remove('run');
      void fill.offsetWidth; // restart the animation
      if (!paused) fill.classList.add('run');
    }

    function go(i) {
      slides[index].classList.remove('is-active');
      index = (i + slides.length) % slides.length;
      const s = slides[index];
      s.classList.add('is-active');
      // restart the slow zoom on the new frame
      const img = s.querySelector('img');
      img.style.animation = 'none';
      void img.offsetWidth;
      img.style.animation = '';
      title.textContent = s.dataset.title;
      count.textContent = String(index + 1).padStart(2, '0');
      restartFill();
      schedule();
    }

    function schedule() {
      clearTimeout(timer);
      if (!paused) timer = setTimeout(() => go(index + 1), ms);
    }

    function setPaused(p) {
      paused = p;
      album.classList.toggle('is-paused', p);
      playBtn.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
      if (p) { clearTimeout(timer); } else { restartFill(); schedule(); }
    }

    playBtn.addEventListener('click', () => setPaused(!paused));
    album.querySelector('.pc-next').addEventListener('click', () => go(index + 1));
    album.querySelector('.pc-prev').addEventListener('click', () => go(index - 1));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearTimeout(timer); else schedule();
    });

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
