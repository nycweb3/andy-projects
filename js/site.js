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

    function index() { return Math.round(track.scrollLeft / track.clientWidth); }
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
    c.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(index() - 1);
      if (e.key === 'ArrowRight') go(index() + 1);
    });
    update();
  });
})();
