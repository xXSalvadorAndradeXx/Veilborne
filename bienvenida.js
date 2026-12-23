(() => {
  const intro = document.getElementById('welcome');
  const celebration = document.getElementById('newYear');
  const canvas = document.getElementById('fireworks');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer;
  let celebrationTimer;
  let frame;
  let particles = [];
  let started = false;
  const context = canvas.getContext('2d');
  const colors = ['#ffca23', '#01bfee', '#ff4d8d', '#ffffff', '#63df9b'];

  function showCelebration() {
    if (started) return;
    started = true;
    celebration.hidden = false;
    if (reduce.matches) {
      celebrationTimer = window.setTimeout(() => { celebration.hidden = true; }, 4600);
      return;
    }
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(innerWidth * scale);
      canvas.height = Math.round(innerHeight * scale);
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const burst = () => {
      const x = innerWidth * (.15 + Math.random() * .7);
      const y = innerHeight * (.12 + Math.random() * .5);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 64 + Math.floor(Math.random() * 20);
      for (let i = 0; i < count; i++) {
        const angle = Math.PI * 2 * i / count;
        const speed = 1 + Math.random() * 3.2;
        particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 70 + Math.random() * 24, color, size: 1.3 + Math.random() * 1.7 });
      }
    };
    let ticks = 0;
    let lastBurst = 0;
    const animate = () => {
      context.clearRect(0, 0, innerWidth, innerHeight);
      ticks++;
      if (ticks < 235 && ticks - lastBurst > 43 + Math.random() * 20) {
        burst();
        lastBurst = ticks;
      }
      particles = particles.filter(p => p.life > 0);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy; p.vy += .018; p.vx *= .994; p.life--;
        context.globalAlpha = Math.min(1, p.life / 28) * Math.min(1, (100 - p.life) / 12);
        context.fillStyle = p.color;
        context.beginPath(); context.arc(p.x, p.y, p.size, 0, Math.PI * 2); context.fill();
      }
      context.globalAlpha = 1;
      if (ticks < 320 || particles.length) frame = requestAnimationFrame(animate);
    };
    burst();
    animate();
    celebrationTimer = window.setTimeout(() => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      celebration.hidden = true;
    }, 6800);
  }
  function close() {
    clearTimeout(timer);
    intro.hidden = true;
    document.removeEventListener('keydown', key);
    showCelebration();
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
