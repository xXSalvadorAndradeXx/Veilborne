(() => {
  const carousel = document.querySelector('.story-videos');
  const track = carousel.querySelector('.story-track');
  const slides = [...track.children];
  const counter = carousel.querySelector('.story-nav span');
  let current = 0;
  function pauseSlide(index) {
    slides[index]?.querySelector('video')?.pause();
  }
  function prepareSlide(index) {
    const video = slides[index]?.querySelector('video');
    if (video?.dataset.src) {
      video.preload = 'metadata';
      video.src = video.dataset.src;
      delete video.dataset.src;
    }
  }
  function updateCounter() {
    counter.textContent = (current + 1) + ' de ' + slides.length;
  }
  function move(step) {
    pauseSlide(current);
    current = (current + step + slides.length) % slides.length;
    prepareSlide(current);
    track.scrollTo({left: slides[current].offsetLeft, behavior: 'smooth'});
    updateCounter();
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
    pauseSlide(current);
    current = next;
    prepareSlide(current);
    updateCounter();
  }, {passive:true});
})();
