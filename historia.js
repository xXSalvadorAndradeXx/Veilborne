(() => {
  const carousel = document.querySelector('.story-videos');
  const track = carousel.querySelector('.story-track');
  const slides = [...track.children];
  const counter = carousel.querySelector('.story-nav span');
  let current = 0;
  function move(step) {
    const previous = slides[current];
    previous.querySelector('video').pause();
    current = (current + step + slides.length) % slides.length;
    const video = slides[current].querySelector('video');
    if (video.dataset.src) {
      video.preload = 'metadata';
      video.src = video.dataset.src;
      delete video.dataset.src;
    }
    track.scrollTo({left: current * track.clientWidth, behavior: 'smooth'});
    counter.textContent = (current + 1) + ' de ' + slides.length;
  }
  carousel.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => move(index ? 1 : -1));
    button.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') move(1);
      if (event.key === 'ArrowLeft') move(-1);
    });
  });
  track.addEventListener('scroll', () => {
    const next = Math.round(track.scrollLeft / track.clientWidth);
    if (next === current || !slides[next]) return;
    slides[current].querySelector('video').pause();
    current = next;
    const video = slides[current].querySelector('video');
    if (video.dataset.src) {
      video.preload = 'metadata';
      video.src = video.dataset.src;
      delete video.dataset.src;
    }
    counter.textContent = (current + 1) + ' de ' + slides.length;
  }, {passive:true});
})();
