// Song previews: plays the file set in each row's data-src.
(function () {
  const audio = new Audio();
  const status = document.querySelector('.player-status');
  let current = null;

  function stop() {
    if (!current) return;
    current.classList.remove('is-playing');
    const btn = current.querySelector('.play');
    btn.setAttribute('aria-label', btn.getAttribute('aria-label').replace(/^Pause/, 'Play'));
    current = null;
  }

  document.querySelectorAll('.track').forEach((row) => {
    const btn = row.querySelector('.play');
    const title = row.querySelector('.track-title').textContent;

    btn.addEventListener('click', () => {
      if (current === row) {
        audio.pause();
        stop();
        status.textContent = 'Paused ' + title + '.';
        return;
      }

      stop();
      const src = row.dataset.src;
      if (!src) {
        status.textContent = 'A preview of ' + title + ' is coming soon. Listen in full on Spotify, Apple Music, YouTube or Audiomack.';
        return;
      }

      audio.src = src;
      audio.play().then(() => {
        current = row;
        row.classList.add('is-playing');
        btn.setAttribute('aria-label', 'Pause ' + title);
        status.textContent = 'Now playing ' + title + '.';
      }).catch(() => {
        status.textContent = title + ' could not be played. Check your connection and try again.';
      });
    });
  });

  audio.addEventListener('ended', () => {
    stop();
    status.textContent = '';
  });

  // Photo viewer
  const viewer = document.querySelector('.viewer');
  const shots = Array.from(document.querySelectorAll('.shot'));
  if (viewer && shots.length) {
    const big = viewer.querySelector('img');
    let index = 0;
    let opener = null;

    function show(i) {
      index = (i + shots.length) % shots.length;
      big.src = shots[index].href;
      big.alt = shots[index].querySelector('img').alt;
    }

    shots.forEach((a, i) => a.addEventListener('click', (e) => {
      e.preventDefault();
      opener = a;
      show(i);
      viewer.showModal();
    }));
    viewer.querySelector('.viewer-prev').addEventListener('click', () => show(index - 1));
    viewer.querySelector('.viewer-next').addEventListener('click', () => show(index + 1));
    viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    viewer.addEventListener('close', () => { if (opener) opener.focus(); });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
