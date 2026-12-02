// Photo viewer for the gallery and event flyers.
(function () {
  const viewer = document.querySelector('.viewer');
  if (!viewer) return;

  const big = viewer.querySelector('img');
  const prev = viewer.querySelector('.viewer-prev');
  const next = viewer.querySelector('.viewer-next');
  let set = [];
  let index = 0;
  let opener = null;

  function show(i) {
    index = (i + set.length) % set.length;
    const link = set[index];
    big.src = link.href;
    const thumb = link.querySelector('img');
    big.alt = thumb ? thumb.alt : link.dataset.alt || '';
  }

  function open(group, i, link) {
    set = group;
    opener = link;
    prev.hidden = next.hidden = group.length < 2;
    show(i);
    viewer.showModal();
  }

  const shots = Array.from(document.querySelectorAll('.shots .shot'));
  shots.forEach((a, i) => a.addEventListener('click', (e) => {
    e.preventDefault();
    open(shots, i, a);
  }));

  document.querySelectorAll('.flyer-link').forEach((a) => {
    a.dataset.alt = 'Event flyer for ' + a.closest('.event').querySelector('h4').textContent + '.';
    a.addEventListener('click', (e) => {
      e.preventDefault();
      open([a], 0, a);
    });
  });

  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', (e) => {
    if (set.length < 2) return;
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  viewer.addEventListener('close', () => { if (opener) opener.focus(); });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
