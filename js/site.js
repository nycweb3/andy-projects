// Andy's Projects: mobile menu and image carousels.
(function () {
  // ----- Mobile menu -----
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // ----- Code lock -----
  // A soft lock: the code's SHA-256 is compared in the browser, so this only
  // keeps casual visitors out. The page's <head> adds .locked before render.
  var gate = document.getElementById('gate');
  if (gate) {
    var input = document.getElementById('gate-code');
    var err = document.getElementById('gate-err');
    function sha256(text) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
        return [].map.call(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
      });
    }
    gate.addEventListener('submit', function (e) {
      e.preventDefault();
      sha256(input.value.trim()).then(function (h) {
        if (h !== gate.dataset.hash) {
          err.textContent = 'That code is not right. Please try again.';
          input.select();
          return;
        }
        try { localStorage.setItem(gate.dataset.key, '1'); } catch (x) {}
        document.documentElement.classList.remove('locked');
        window.dispatchEvent(new Event('resize'));
        var h1 = document.querySelector('#main > article h1');
        if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus(); }
      });
    });
    if (document.documentElement.classList.contains('locked')) input.focus();
  }

  // ----- Carousels -----
  document.querySelectorAll('.carousel').forEach(function (c) {
    var track = c.querySelector('.track');
    var slides = track.children;
    var prev = c.querySelector('.prev');
    var next = c.querySelector('.next');
    var dots = c.querySelector('.dots');

    if (slides.length < 2) {
      prev.hidden = next.hidden = true;
      return;
    }
    for (var i = 0; i < slides.length; i++) dots.appendChild(document.createElement('span'));

    function index() { return track.clientWidth ? Math.round(track.scrollLeft / track.clientWidth) : 0; }
    function update() {
      var n = index();
      prev.disabled = n === 0;
      next.disabled = n === slides.length - 1;
      [].forEach.call(dots.children, function (d, i) { d.classList.toggle('on', i === n); });
    }
    function go(n) { track.scrollTo({ left: n * track.clientWidth, behavior: 'smooth' }); }

    prev.addEventListener('click', function () { go(index() - 1); });
    next.addEventListener('click', function () { go(index() + 1); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(update); });
    window.addEventListener('resize', update);
    c.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(index() - 1);
      if (e.key === 'ArrowRight') go(index() + 1);
    });
    update();
  });
})();
