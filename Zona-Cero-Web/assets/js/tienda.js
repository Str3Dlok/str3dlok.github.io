// Tienda: búsqueda, categoría y orden por precio. Se combinan entre sí. No envía datos: todo ocurre en el navegador.
(function () {
  var caja = document.getElementById('prods');
  if (!caja) return;
  var fichas = [].slice.call(caja.querySelectorAll('.prod')), q = document.getElementById('tq'), orden = document.getElementById('torden'),
      cats = [].slice.call(document.querySelectorAll('#tcats button')), cuenta = document.getElementById('tcuenta'), vacio = document.getElementById('tvacio'), cat = '';
  function norm(s) { return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  fichas.forEach(function (f, i) { f._i = i; f._c = f.dataset.cat.split('|'); f._t = norm(f.dataset.text + ' ' + f._c.join(' ')); });
  function aplicar() {
    var ter = norm(q.value.trim()).split(/\s+/).filter(Boolean), n = 0, o = orden.value;
    fichas.forEach(function (f) {
      var ok = (!cat || f._c.indexOf(cat) > -1) && ter.every(function (t) { return f._t.indexOf(t) > -1; });
      f.hidden = !ok; if (ok) n++;
      f.classList.add('visto');
    });
    fichas.slice().sort(function (a, b) { return (o ? (a.dataset.precio - b.dataset.precio) * (o === 'asc' ? 1 : -1) : 0) || a._i - b._i; })
      .forEach(function (f) { caja.appendChild(f); });
    cats.forEach(function (b) { var on = b.dataset.c === cat; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    cuenta.textContent = n + (n === 1 ? ' producto' : ' productos');
    vacio.hidden = n > 0;
    if (window.actualizarScroll) window.actualizarScroll();
  }
  q.addEventListener('input', aplicar); orden.addEventListener('change', aplicar);
  cats.forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.c; aplicar(); }); });
})();
