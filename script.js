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

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
