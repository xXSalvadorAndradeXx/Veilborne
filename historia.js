(() => {
  const carousel = document.querySelector('.story-videos');
  const track = carousel.querySelector('.story-track');
  const slides = [...track.children];
  const counter = carousel.querySelector('.story-nav span');
  let current = 0;
  function move(step) {
    const previous = slides[current];
    previous.querySelector('video').pause();
    previous.inert = true;
    current = (current + step + slides.length) % slides.length;
    const slide = slides[current];
    slide.inert = false;
    const video = slide.querySelector('video');
    if (video.dataset.src) {
      video.preload = 'metadata';
      video.src = video.dataset.src;
      delete video.dataset.src;
    }
    track.style.transform = 'translateX(' + (-100 * current) + '%)';
    counter.textContent = (current + 1) + ' de ' + slides.length;
  }
  carousel.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => move(index ? 1 : -1));
    button.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') move(1);
      if (event.key === 'ArrowLeft') move(-1);
    });
  });
  let start;
  carousel.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
    // Dejar libre la barra de reproducción para adelantar y retroceder.
    if (start && event.target.matches('video') &&
        event.target.getBoundingClientRect().bottom - start.clientY < 56) start = null;
  }, {passive:true});
  carousel.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) {
      event.preventDefault();
      move(dx < 0 ? 1 : -1);
    }
  }, {passive:false});
  carousel.addEventListener('touchcancel', () => { start = null; });
})();
