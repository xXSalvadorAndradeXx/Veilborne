/* Temporada navideña: se activa sola del 20 de diciembre al 4 de enero (hora de El Salvador).
   Para probar fuera de fecha: index.html?navidad=1   (para apagarla: ?navidad=0) */
(() => {
  function enTemporada() {
    const forzar = new URLSearchParams(location.search).get('navidad');
    if (forzar === '1') return true;
    if (forzar === '0') return false;
    const partes = new Intl.DateTimeFormat('en-US', {timeZone: 'America/El_Salvador', month: 'numeric', day: 'numeric'}).formatToParts(new Date());
    const valor = tipo => Number(partes.find(p => p.type === tipo).value);
    const mes = valor('month'), dia = valor('day');
    return (mes === 12 && dia >= 20) || (mes === 1 && dia <= 4);
  }
  if (!enTemporada()) return;

  const estilos = document.createElement('link');
  estilos.rel = 'stylesheet';
  estilos.href = 'navidad.css';
  document.head.append(estilos);

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) nevar();

  /* ---------- Nieve, acumulación y bolas de nieve ---------- */
  function nevar() {
    const lienzo = document.createElement('canvas');
    lienzo.id = 'nieve';
    lienzo.setAttribute('aria-hidden', 'true');
    document.body.append(lienzo);
    const ctx = lienzo.getContext('2d');
    const PASO = 6; // ancho de cada columna de nieve, en px
    const azar = (a, b) => a + Math.random() * (b - a);
    let ancho, alto, copos = [], bolas = [], trozos = [], enMano = null;

    // Zonas donde se acumula: borde inferior de la pantalla y parte superior de estos bloques.
    const zonas = [{el: null, max: 34}].concat(
      [['.story-window', 16], ['.mapbox', 18], ['#distritos', 14], ['.site-footer', 22]]
        .map(([sel, max]) => ({el: document.querySelector(sel), max}))
        .filter(z => z.el));
    zonas.forEach(z => { z.nieve = []; });

    const nuevoCopo = inicial => ({x: azar(0, ancho), y: inicial ? azar(0, alto) : azar(-40, -5),
      r: azar(3.2, 5.4), v: azar(28, 70), fase: azar(0, 6.28), giro: azar(-.35, .35), angulo: azar(0, 6.28)});

    function ajustar() {
      const escala = Math.min(devicePixelRatio || 1, 2);
      ancho = document.documentElement.clientWidth;
      alto = innerHeight;
      lienzo.width = ancho * escala;
      lienzo.height = alto * escala;
      lienzo.style.width = ancho + 'px';
      lienzo.style.height = alto + 'px';
      ctx.setTransform(escala, 0, 0, escala, 0, 0);
      copos = Array.from({length: Math.round(Math.min(130, Math.max(40, ancho / 11)))}, () => nuevoCopo(true));
    }

    function ubicar() {
      const cabecera = document.querySelector('header')?.getBoundingClientRect().bottom || 0;
      zonas.forEach(z => {
        const r = z.el ? z.el.getBoundingClientRect() : {left: 0, top: alto, width: ancho};
        z.oculta = z.el && r.top - z.max < cabecera; // no pintar nieve encima del menú
        z.x = r.left; z.y = r.top; z.ancho = r.width;
        const n = Math.max(0, Math.ceil(r.width / PASO));
        while (z.nieve.length < n) z.nieve.push(0);
        z.nieve.length = n;
      });
    }

    function depositar(z, i, cantidad) {
      for (let d = -2; d <= 2; d++) {
        const j = i + d;
        if (j < 0 || j >= z.nieve.length) continue;
        const borde = Math.min(1, (Math.min(j, z.nieve.length - 1 - j) + 1) / 5); // puntas redondeadas
        z.nieve[j] = Math.min(z.max * borde, z.nieve[j] + cantidad * (1 - Math.abs(d) / 3));
      }
    }

    function estallar(x, y, r) {
      for (let i = 0; i < Math.min(30, r * 1.6); i++)
        trozos.push({x, y, vx: azar(-170, 170), vy: azar(-230, 40), r: azar(1.5, 4), vida: azar(.4, .9)});
    }

    function lanzar() {
      if (!enMano) return;
      if (enMano.r > 5) bolas.push(enMano);
      enMano = null;
    }

    // Al pasar el puntero sobre la nieve se recoge y va formando una bola.
    function mover(x, y, t) {
      if (enMano) {
        const dt = Math.max(16, t - enMano.t) / 1000;
        enMano.vx = Math.max(-900, Math.min(900, (x - enMano.x) / dt));
        enMano.vy = Math.max(-900, Math.min(900, (y - enMano.y) / dt));
        enMano.x = x; enMano.y = y; enMano.t = t;
      }
      let recogido = 0;
      for (const z of zonas) {
        if (z.oculta) continue;
        const i = Math.floor((x - z.x) / PASO);
        for (let j = Math.max(0, i - 2); j <= Math.min(z.nieve.length - 1, i + 2); j++) {
          const h = z.nieve[j];
          if (h > 1 && y > z.y - h - 14 && y < z.y + 6) { recogido += h; z.nieve[j] = 0; }
        }
      }
      if (recogido) {
        enMano = enMano || {x, y, t, vx: 0, vy: 0, r: 3};
        enMano.r = Math.min(24, Math.sqrt(enMano.r * enMano.r + recogido * 1.4));
      }
    }

    addEventListener('pointermove', e => mover(e.clientX, e.clientY, e.timeStamp), {passive: true});
    addEventListener('pointerdown', e => {
      if (!enMano) return;
      enMano.x = e.clientX; enMano.y = e.clientY;
      lanzar(); // clic o toque: lanzar la bola
    }, {passive: true});
    addEventListener('touchmove', e => mover(e.touches[0].clientX, e.touches[0].clientY, e.timeStamp), {passive: true});
    addEventListener('touchend', lanzar, {passive: true});
    document.documentElement.addEventListener('pointerleave', lanzar);
    addEventListener('resize', ajustar);

    function circulo(x, y, r) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.stroke();
    }

    function dibujarCopo(x, y, r, angulo) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angulo);
      ctx.beginPath();
      for (let brazo = 0; brazo < 6; brazo++) {
        const a = brazo * Math.PI / 3;
        const ux = Math.cos(a), uy = Math.sin(a);
        ctx.moveTo(-ux * r * .14, -uy * r * .14);
        ctx.lineTo(ux * r, uy * r);
        const bx = ux * r * .56, by = uy * r * .56;
        for (const lado of [-1, 1]) {
          const rama = a + Math.PI + lado * .72;
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(rama) * r * .34, by + Math.sin(rama) * r * .34);
        }
      }
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(48,105,165,.8)';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.restore();
    }

    let antes = performance.now();
    function cuadro(ahora) {
      const dt = Math.min(.05, (ahora - antes) / 1000);
      antes = ahora;
      ubicar();
      ctx.clearRect(0, 0, ancho, alto);
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = 'rgba(70,135,200,.55)'; // contorno para que se vea sobre fondo blanco
      ctx.lineWidth = 1;

      copos.forEach((c, k) => {
        const yPrevio = c.y;
        c.y += c.v * dt;
        c.x += Math.sin(ahora / 900 + c.fase) * 14 * dt;
        c.angulo += c.giro * dt;
        for (const z of zonas) {
          if (z.oculta) continue;
          const i = Math.floor((c.x - z.x) / PASO);
          if (i < 0 || i >= z.nieve.length) continue;
          const tope = z.y - z.nieve[i];
          if (yPrevio < tope && c.y >= tope) { depositar(z, i, c.r * .8); copos[k] = nuevoCopo(false); return; }
        }
        if (c.y > alto + 5) copos[k] = nuevoCopo(false);
        else dibujarCopo(c.x, c.y, c.r, c.angulo);
      });

      zonas.forEach(z => {
        if (z.oculta || z.y > alto + z.max) return;
        for (let i = 0; i < z.nieve.length; i++) {
          if (z.nieve[i] < .5) continue;
          let fin = i;
          while (fin + 1 < z.nieve.length && z.nieve[fin + 1] >= .5) fin++;
          ctx.beginPath();
          ctx.moveTo(z.x + i * PASO, z.y);
          for (let j = i; j <= fin; j++) ctx.lineTo(z.x + j * PASO + PASO / 2, z.y - z.nieve[j]);
          ctx.lineTo(z.x + Math.min(z.ancho, (fin + 1) * PASO), z.y);
          ctx.fill(); ctx.stroke();
          i = fin;
        }
      });

      bolas = bolas.filter(b => {
        b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.y + b.r >= alto || b.x < b.r || b.x > ancho - b.r) {
          estallar(Math.max(0, Math.min(ancho, b.x)), Math.min(alto, b.y), b.r);
          return false;
        }
        circulo(b.x, b.y, b.r);
        return true;
      });
      trozos = trozos.filter(p => {
        p.vida -= dt; p.vy += 700 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.vida > 0) circulo(p.x, p.y, p.r);
        return p.vida > 0;
      });
      if (enMano) circulo(enMano.x, enMano.y, enMano.r);
      requestAnimationFrame(cuadro);
    }

    ajustar();
    requestAnimationFrame(cuadro);
  }
})();
