// Str3Dlok · interacción común (sin dependencias)
(function () {
  var root = document.documentElement;
  var fino = matchMedia('(any-pointer:fine)').matches;

  /* ================= Temas: oscuro → claro → neón ================= */
  var temas = ['oscuro', 'claro', 'neon'], nombres = { oscuro: 'Oscuro', claro: 'Claro', neon: 'Neón' };
  if (temas.indexOf(root.dataset.tema) < 0) root.dataset.tema = 'oscuro';
  var btn = document.getElementById('theme-btn');
  function pintarTema() { if (btn) btn.querySelector('.theme-name').textContent = nombres[root.dataset.tema]; }
  if (btn) btn.addEventListener('click', function () {
    var t = temas[(temas.indexOf(root.dataset.tema) + 1) % temas.length];
    root.dataset.tema = t;
    try { localStorage.setItem('tema', t); } catch (e) {}
    pintarTema(); leerColores(); if (typeof coloresFlujo === 'function') coloresFlujo();
  });
  pintarTema();

  /* ================= Fondo de píxeles =================
     Un canvas diminuto (1 píxel = 1 celda de 6 px) que el navegador amplía con "image-rendering: pixelated".
     Solo se redibuja cuando hay algo que mostrar: halo del cursor y su estela, onda al clic o algún píxel de ambiente. */
  var CEL = 6, cv = document.querySelector('.fx-pix'), cx2 = cv && cv.getContext('2d', { alpha: true });
  var cols = 0, filas = 0, oro = '#aebddb';
  var mx = -99, my = -99, tx = -99, ty = -99, ondas = [], chispas = [], pendiente = false, ultimo = 0;
  var estela = [], VIDA = 650; // puntos recientes del cursor (la "cola") y su duración en ms
  // Matriz de Bayer 4x4: tramado retro para que el halo se vea "pixelado" y no como un degradado liso
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  // Tabla del halo (dx, dy, intensidad) calculada una sola vez: evita raíces cuadradas en cada fotograma
  var HALO = [], RH = 24;
  for (var hy = -RH; hy <= RH; hy++) for (var hx = -RH; hx <= RH; hx++) {
    var hd = Math.sqrt(hx * hx + hy * hy); if (hd <= RH) { var hk = 1 - hd / RH; HALO.push(hx, hy, hk * hk); }
  }
  function leerColores() {
    oro = getComputedStyle(root).getPropertyValue('--gold').trim() || oro; pedir();
  }
  function medir() {
    if (!cv) return;
    cols = Math.ceil(innerWidth / CEL); filas = Math.ceil(innerHeight / CEL);
    cv.width = cols; cv.height = filas; cv.style.width = cols * CEL + 'px'; cv.style.height = filas * CEL + 'px'; pedir();
  }
  function pedir() { if (!pendiente && cv) { pendiente = true; requestAnimationFrame(dibujar); } }
  function dibujar(t) {
    pendiente = false; ultimo = t;
    cx2.clearRect(0, 0, cols, filas);
    var vivo = false, rapido = false;
    // 1) Halo del cursor, suavizado y tramado
    if (tx > -50) {
      mx += (tx - mx) * 0.22; my += (ty - my) * 0.22;
      if (Math.abs(tx - mx) + Math.abs(ty - my) > 0.05) vivo = rapido = true;
      var bx = mx / CEL | 0, by = my / CEL | 0;
      cx2.fillStyle = oro;
      for (var h = 0; h < HALO.length; h += 3) {
        var x = bx + HALO[h], y = by + HALO[h + 1], k = HALO[h + 2];
        if (x < 0 || y < 0 || x >= cols || y >= filas) continue;
        if (k * 16 > BAYER[(y & 3) * 4 + (x & 3)]) { cx2.globalAlpha = .1 + k * .45; cx2.fillRect(x, y, 1, 1); }
      }
    }
    // 1b) Estela: la cola del cursor se desvanece hasta cero, como una serpiente de píxeles
    if (tx > -50) {
      var ult = estela[estela.length - 1];
      if (!ult || Math.abs(ult.x - tx) + Math.abs(ult.y - ty) > 3) estela.push({ x: tx, y: ty, t: t });
    }
    while (estela.length && t - estela[0].t > VIDA) estela.shift();
    if (estela.length > 1) {
      vivo = rapido = true; cx2.fillStyle = oro;
      for (var e = 1; e < estela.length; e++) {
        var A = estela[e - 1], B = estela[e], vida = 1 - (t - B.t) / VIDA;
        // Una celda por paso en el eje más largo: la línea queda continua aunque el ratón vaya muy rápido
        var ax = A.x / CEL, ay = A.y / CEL, ddx = B.x / CEL - ax, ddy = B.y / CEL - ay;
        var pasos = Math.max(1, Math.ceil(Math.max(Math.abs(ddx), Math.abs(ddy))));
        var g = vida > .55 ? 2 : 1; // tramo reciente algo más grueso, la cola se afina
        cx2.globalAlpha = vida * vida * .6;
        for (var s = 0; s <= pasos; s++) {
          cx2.fillRect((ax + ddx * s / pasos | 0) - (g >> 1), (ay + ddy * s / pasos | 0) - (g >> 1), g, g);
        }
      }
    }
    // 2) Ondas de píxeles al hacer clic / tocar
    for (var i = ondas.length - 1; i >= 0; i--) {
      var o = ondas[i], p = (t - o.t0) / 700;
      if (p >= 1) { ondas.splice(i, 1); continue; }
      vivo = rapido = true; var r = 5 + p * 38, a = 1 - p;
      cx2.fillStyle = oro;
      for (var ang = 0; ang < 6.283; ang += 1.2 / r) {
        cx2.globalAlpha = a * .8; cx2.fillRect(Math.round(o.x + Math.cos(ang) * r), Math.round(o.y + Math.sin(ang) * r), 1, 1);
      }
    }
    // 3) Píxeles sueltos que se encienden y apagan
    for (i = chispas.length - 1; i >= 0; i--) {
      var c = chispas[i], q = (t - c.t0) / c.dur;
      if (q >= 1) { chispas.splice(i, 1); continue; }
      if (q < 0) { vivo = true; continue; }
      var sm = Math.sin(q * Math.PI); sm = sm * sm * (3 - 2 * sm);
      vivo = true; cx2.fillStyle = oro; cx2.globalAlpha = sm * .3;
      cx2.fillRect(c.x, c.y, 1, 1);
    }
    cx2.globalAlpha = 1;
    // Movimiento (halo, estela, onda) a 60 fps; solo ambiente (chispas) a ~30 fps para ahorrar
    if (vivo) { if (rapido) pedir(); else setTimeout(pedir, 33); }
  }
  if (cv) {
    medir(); leerColores();
    addEventListener('resize', medir, { passive: true });
    if (fino) document.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      if (tx < -50) { mx = e.clientX; my = e.clientY; }
      tx = e.clientX; ty = e.clientY; pedir();
    }, { passive: true });
    document.addEventListener('pointerdown', function (e) {
      ondas.push({ x: e.clientX / CEL | 0, y: e.clientY / CEL | 0, t0: performance.now() }); pedir();
    }, { passive: true });
    // Ambiente: muy pocas chispas, lentas y tenues, en pausa si la pestaña no está visible
    setInterval(function () {
      if (document.hidden || Math.random() < .35) return;
      var ahora = performance.now();
      chispas.push({ x: Math.random() * cols | 0, y: Math.random() * filas | 0, t0: ahora + Math.random() * 800, dur: 2200 + Math.random() * 1600 });
      pedir();
    }, 1800);
  }


  /* ================= Flujo de fondo en cascada =================
     Un campo ondulante de dos tonos que baja muy despacio. Cada celda se enciende o se apaga de forma gradual
     (unos 3 s) según cruza el umbral de un tramado Bayer, lo que crea la "cascada" de píxeles.
     Opacidad máxima 15 % en el eje central, 0 en los bordes. Se calcula a ~10 fps en un ImageData (muy barato). */
  var fl = document.querySelector('.fx-flow'), fctx = fl && fl.getContext('2d'), img = null, colA = [174, 189, 219], colB = [74, 90, 140], metaA = colA, metaB = colB, fuerza = 38;
  function hex(c) { c = c.trim().replace('#', ''); if (c.length === 3) c = c.replace(/./g, '$&$&'); var n = parseInt(c, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function coloresFlujo() {
    if (!fl) return; var s = getComputedStyle(root);
    try { metaA = hex(s.getPropertyValue('--flow-a')); metaB = hex(s.getPropertyValue('--flow-b')); } catch (e) {}
  }
  function medirFlujo() {
    if (!fl) return;
    fl.width = cols; fl.height = filas; fl.style.width = cols * CEL + 'px'; fl.style.height = filas * CEL + 'px';
    img = fctx.createImageData(cols, filas);
  }
  function flujo() {
    if (!fl || document.hidden || !img || root.classList.contains('con-visor')) return;
    // el color se acerca poco a poco al de la web elegida
    for (var c = 0; c < 3; c++) { colA[c] += (metaA[c] - colA[c]) * .25; colB[c] += (metaB[c] - colB[c]) * .25; }
    fuerza += ((root.dataset.mundo ? 64 : 38) - fuerza) * .25;
    var t = performance.now() / 1000, d = img.data, W = cols, H = filas, i = 0;
    for (var y = 0; y < H; y++) {
      var yy = y * .045 - t * .06, vy = 1 - Math.abs(y / H - .45) * 1.1; if (vy < 0) vy = 0;
      for (var x = 0; x < W; x++, i += 4) {
        var nx = x / W - .5, m = 1 - Math.abs(nx) * 2.2;          // máscara: centro → bordes
        if (m <= 0) { d[i + 3] = 0; continue; }
        var xx = x * .035;
        // campo tipo remolino: senos anidados que se desplazan hacia abajo
        var v = Math.sin(xx + Math.sin(yy * 1.3 + t * .05) * 2.2) * Math.cos(yy - Math.sin(xx * 1.7 - t * .04) * 1.6);
        var k = (v + 1) * 8 - BAYER[(y & 3) * 4 + (x & 3)];          // umbral tramado
        var a = k < 0 ? 0 : k > 4 ? 1 : k / 4;                       // transición suave de la celda
        var mez = (Math.sin(xx * .8 - yy * .9 + t * .03) + 1) * .5;  // mezcla entre los dos tonos
        d[i] = colA[0] + (colB[0] - colA[0]) * mez; d[i + 1] = colA[1] + (colB[1] - colA[1]) * mez; d[i + 2] = colA[2] + (colB[2] - colA[2]) * mez;
        d[i + 3] = a * m * m * vy * fuerza;                          // 38/255 ≈ 15 %; 25 % al señalar una puerta
      }
    }
    fctx.putImageData(img, 0, 0);
  }
  if (fl) {
    coloresFlujo(); medirFlujo(); flujo();
    setInterval(flujo, 100);
    addEventListener('resize', function () { medirFlujo(); flujo(); }, { passive: true });
  }

  /* ================= Puertas: toda la página toma el color de la web que señalas =================
     Con ratón o teclado, al pasar por la puerta. En táctil, con la puerta que está en el centro de la pantalla. */
  var puertas = document.querySelectorAll('.puerta');
  function mundo(id) {
    if ((root.dataset.mundo || '') === id) return;
    if (id) root.dataset.mundo = id; else delete root.dataset.mundo;
    leerColores(); coloresFlujo();
  }
  puertas.forEach(function (p) {
    p.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') mundo(p.dataset.mundo); });
    p.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') mundo(''); });
    p.addEventListener('focus', function () { if (p.matches(':focus-visible')) mundo(p.dataset.mundo); });
    p.addEventListener('blur', function () { mundo(''); });
  });
  if (puertas.length && !fino && 'IntersectionObserver' in window) {
    var ioP = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) mundo(en.target.dataset.mundo); else if (root.dataset.mundo === en.target.dataset.mundo) mundo(''); });
    }, { rootMargin: '-50% 0px -50% 0px' });
    puertas.forEach(function (p) { ioP.observe(p); });
  }

  /* ================= Desplazamiento animado entre secciones =================
     Los enlaces internos (#seccion) y el botón flotante viajan con una curva suave y un velo degradado. */
  var velo = document.createElement('div'); velo.className = 'velo'; velo.setAttribute('aria-hidden', 'true');
  document.body.appendChild(velo);
  var animando = 0;
  function irA(y, destino) {
    y = Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight));
    var y0 = scrollY, dist = y - y0;
    if (Math.abs(dist) < 2) return;
    var dur = Math.min(1300, 600 + Math.abs(dist) * 0.25), t0 = performance.now(), id = ++animando;
    velo.classList.add('on');
    (function paso(t) {
      if (id !== animando) return;
      var p = Math.min(1, (t - t0) / dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      scrollTo(0, y0 + dist * e);
      if (p < 1) requestAnimationFrame(paso);
      else {
        velo.classList.remove('on');
        if (destino) { destino.classList.remove('llega'); void destino.offsetWidth; destino.classList.add('llega'); }
      }
    })(t0);
  }
  addEventListener('wheel', function () { animando++; velo.classList.remove('on'); }, { passive: true });
  addEventListener('touchstart', function () { animando++; velo.classList.remove('on'); }, { passive: true });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').charAt(1) === '/') return;
    var dest = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (!dest) return;
    e.preventDefault();
    var cab = document.querySelector('.cabecera');
    irA(dest.getBoundingClientRect().top + scrollY - (cab.offsetHeight + (parseFloat(getComputedStyle(cab).top) || 0)) - 8, dest);
  });

  /* ================= Aparición de bloques al hacer scroll ================= */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visto'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main .head, main .card, main .canal, main .ficha, main .galeria figure, main .muro figure, main .enlaces a, main .labor article, main .motivos div, main .tl-celda, main .tl-bloque, main .post, main .facts, main .bio, main .social, main .post-body, main .pn').forEach(function (el) {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rev'); io.observe(el); }
    });
  }

  /* ================= Botón flotante: abajo cuando estás arriba, arriba cuando has bajado ================= */
  var sb = document.getElementById('scroll-btn'), alto = 0, estado = '', esperando = false;
  function medirAlto() { alto = document.documentElement.scrollHeight; }
  function actualizarScroll() {
    esperando = false;
    var nuevo = alto <= innerHeight * 1.3 ? 'oculto' : scrollY < 200 ? 'abajo' : 'arriba';
    if (nuevo === estado) return;
    estado = nuevo;
    sb.hidden = nuevo === 'oculto';
    sb.classList.toggle('up', nuevo === 'arriba');
    sb.setAttribute('aria-label', nuevo === 'arriba' ? 'Volver arriba' : 'Ir abajo');
    sb.firstElementChild.textContent = nuevo === 'arriba' ? '↑' : '↓';
  }
  if (sb) {
    sb.addEventListener('click', function () { irA(estado === 'arriba' ? 0 : alto); });
    addEventListener('scroll', function () { if (!esperando) { esperando = true; requestAnimationFrame(actualizarScroll); } }, { passive: true });
    addEventListener('resize', function () { medirAlto(); actualizarScroll(); }, { passive: true });
    addEventListener('load', function () { medirAlto(); actualizarScroll(); });
    medirAlto(); actualizarScroll();
    window.actualizarScroll = function () { medirAlto(); estado = ''; actualizarScroll(); };
  }

  /* ================= Entradas: flechas del teclado para anterior / siguiente ================= */
  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key === 'ArrowLeft' ? 'prev' : e.key === 'ArrowRight' ? 'next' : null;
    if (!k) return;
    var l = document.querySelectorAll('[data-key="' + k + '"]');
    for (var i = 0; i < l.length; i++) if (l[i].offsetParent) { l[i].click(); break; }
  });
})();

/* ================= Contacto: copiar el correo (por si el equipo no tiene programa de correo) ================= */
(function () {
  var b = document.getElementById('copiar');
  if (!b) return;
  b.addEventListener('click', function () {
    var fin = function (t) { b.textContent = t; setTimeout(function () { b.textContent = 'Copiar'; }, 2000); };
    var plan = function () { // alternativa: deja el correo seleccionado
      var s = getSelection(), r = document.createRange(); r.selectNodeContents(b.previousElementSibling); s.removeAllRanges(); s.addRange(r);
      fin(document.execCommand('copy') ? 'Copiado ✓' : 'Seleccionado');
    };
    if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.correo).then(function () { fin('Copiado ✓'); }, plan); else plan();
  });
})();

/* ================= Visor de imágenes: clic para ampliar, ← → (botones, teclado o deslizar) y Esc para cerrar ================= */
(function () {
  var v = document.getElementById('visor'); if (!v || !v.showModal) return;
  var img = v.querySelector('img'), tit = v.querySelector('figcaption b'), num = v.querySelector('figcaption span'), lista = [], i = 0, x0 = null;
  function pintar(n) {
    i = (n + lista.length) % lista.length;
    var o = lista[i].querySelector('img');
    img.src = o.currentSrc || o.src; img.alt = o.alt;
    tit.textContent = lista[i].dataset.titulo; num.textContent = (i + 1) + ' / ' + lista.length;
    img.classList.remove('entra'); void img.offsetWidth; img.classList.add('entra');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.ampliar'); if (!b) return;
    lista = [].slice.call(b.closest('.muro, .galeria').querySelectorAll('.ampliar'));
    pintar(lista.indexOf(b)); v.showModal(); document.documentElement.classList.add('con-visor');
  });
  v.addEventListener('close', function () { document.documentElement.classList.remove('con-visor'); if (lista[i]) lista[i].focus(); });
  v.querySelector('.v-cerrar').addEventListener('click', function () { v.close(); });
  v.querySelector('.v-ant').addEventListener('click', function () { pintar(i - 1); });
  v.querySelector('.v-sig').addEventListener('click', function () { pintar(i + 1); });
  v.addEventListener('click', function (e) { if (e.target === v) v.close(); });   // clic fuera de la imagen
  v.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') pintar(i - 1); else if (e.key === 'ArrowRight') pintar(i + 1);
  });
  v.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  v.addEventListener('touchend', function (e) {
    if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(d) > 45) pintar(d > 0 ? i - 1 : i + 1);
  }, { passive: true });
})();
