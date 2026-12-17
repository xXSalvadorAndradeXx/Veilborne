(() => {
  const intro = document.getElementById('welcome');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer;
  function close() {
    clearTimeout(timer);
    intro.hidden = true;
    document.removeEventListener('keydown', key);
  }
  function key(event) {
    if (['Escape', 'Tab', 'Enter', ' '].includes(event.key)) close();
  }
  function start() {
    if (reduce.matches) return close();
    intro.hidden = false;
    document.addEventListener('keydown', key);
    // Evita bloquear la página si el navegador cancela las animaciones.
    timer = window.setTimeout(close, 2400);
  }
  intro.addEventListener('click', close);
  intro.addEventListener('animationend', event => {
    if (event.target === intro) close();
  });
  window.addEventListener('pagehide', close);
  window.addEventListener('pageshow', event => {
    if (event.persisted) start();
  });
  start();
})();
