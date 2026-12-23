(() => {
  const carousel = document.querySelector('.story-videos');
  if (!carousel) return;

  const track = carousel.querySelector('.story-track');
  const slides = [...track.querySelectorAll('figure')];
  const [previous, next] = carousel.querySelectorAll('.story-nav button');
  const counter = carousel.querySelector('.story-nav span');
  if (!slides.length || !previous || !next || !counter) return;

  let current = 0;

  function show(index) {
    slides[current].querySelector('video')?.pause();
    current = (index + slides.length) % slides.length;
    track.scrollTo({ left: current * track.clientWidth, behavior: 'smooth' });
    counter.textContent = `${current + 1} de ${slides.length}`;
  }

  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));

  track.addEventListener('scroll', () => {
    const width = track.clientWidth;
    if (!width) return;
    const index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / width)));
    if (index === current) return;
    slides[current].querySelector('video')?.pause();
    current = index;
    counter.textContent = `${current + 1} de ${slides.length}`;
  }, { passive: true });
})();
