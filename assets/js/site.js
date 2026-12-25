(function () {
  'use strict';
  var all = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };
  var clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The story: scrolling moves from scene to scene
  var film = document.querySelector('.film');
  var bar = document.querySelector('.progress');
  var frame = null;
  var drawFilm = null;
  if (film && !calm) {
    var stage = film.querySelector('.stage');
    var scenes = all('.scene', film);
    var dots = all('.dots button', film);
    var count = film.querySelector('.count');
    var n = scenes.length;
    film.classList.add('live');
    film.style.height = (n * 55 + 100) + 'vh';
    var travel = function () { return film.offsetHeight - stage.offsetHeight; };
    var headHeight = function () { return parseFloat(getComputedStyle(stage).top) || 0; };
    drawFilm = function () {
      var position = clamp((headHeight() - film.getBoundingClientRect().top) / travel(), 0, 0.9999) * n;
      var current = Math.floor(position);
      scenes.forEach(function (scene, i) { scene.classList.toggle('on', i === current); });
      dots.forEach(function (dot, i) {
        if (i === current) dot.setAttribute('aria-current', 'step'); else dot.removeAttribute('aria-current');
      });
      count.textContent = (current + 1) + ' / ' + n;
      var picture = scenes[current].querySelector('.zoom');
      if (picture) {
        var start = scenes[current].classList.contains('scene-signal') ? 1.55 : 1.02;
        picture.style.transform = 'scale(' + (start + (position - current) * 0.1).toFixed(3) + ')';
      }
    };
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        var top = window.scrollY + film.getBoundingClientRect().top - headHeight();
        window.scrollTo(0, top + (i + 0.3) / n * travel());
      });
    });
  }
  function onScroll() {
    frame = null;
    var room = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (room > 0 ? clamp(window.scrollY / room, 0, 1) : 0) + ')';
    if (drawFilm) drawFilm();
  }
  function queue() { if (frame === null) frame = window.requestAnimationFrame(onScroll); }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  onScroll();

  // Experience tabs
  all('.tabs').forEach(function (tabs) {
    var buttons = all('[role="tab"]', tabs);
    var panels = all('[role="tabpanel"]', tabs);
    function select(index) {
      buttons.forEach(function (b, i) { b.setAttribute('aria-selected', String(i === index)); b.tabIndex = i === index ? 0 : -1; });
      panels.forEach(function (p, i) { p.hidden = i !== index; });
    }
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () { select(i); });
      b.addEventListener('keydown', function (e) {
        var step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        var next = (i + step + buttons.length) % buttons.length;
        select(next);
        buttons[next].focus();
      });
    });
    select(0);
  });

  // Project filters
  var filters = all('.filters button');
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      var wanted = button.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
      all('.case').forEach(function (c) { c.hidden = wanted !== 'all' && c.getAttribute('data-group') !== wanted; });
    });
  });

  // Résumé printing
  var printButton = document.querySelector('[data-print]');
  if (printButton) printButton.addEventListener('click', function () { window.print(); });

  // Contact form: prepares an email or Telegram message; the visitor sends it themselves
  var form = document.querySelector('form.contact');
  if (!form) return;
  var status = form.querySelector('.status');
  var email = form.getAttribute('data-email');
  all('button', form).forEach(function (b) { b.disabled = false; });

  function compose() {
    var data = new FormData(form);
    if (data.get('website')) return null; // honeypot filled: ignore
    var name = String(data.get('name')).trim();
    var message = String(data.get('message')).trim();
    if (!name || !message) {
      status.textContent = 'Please add your name and a message.';
      form.querySelector(name ? '#c-message' : '#c-name').focus();
      return null;
    }
    return { subject: String(data.get('topic')), body: 'Hello Yasin,\n\n' + message + '\n\nFrom: ' + name };
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var m = compose();
    if (!m) return;
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(m.subject) +
      '&body=' + encodeURIComponent(m.body);
    status.textContent = 'If no email app opened, copy the message and send it to ' + email + '.';
  });

  var telegram = form.querySelector('[data-telegram]');
  if (telegram) telegram.addEventListener('click', function () {
    var m = compose();
    if (!m) return;
    var link = document.createElement('a');
    link.href = 'https://t.me/' + telegram.getAttribute('data-telegram') + '?text=' +
      encodeURIComponent(m.body + '\nAbout: ' + m.subject);
    link.target = '_blank'; link.rel = 'noopener';
    link.textContent = 'open it here';
    window.open(link.href, '_blank', 'noopener');
    status.textContent = 'If Telegram did not open, ';
    status.appendChild(link);
    status.appendChild(document.createTextNode('.'));
  });

  form.querySelector('[data-copy]').addEventListener('click', function () {
    var m = compose();
    if (!m) return;
    var done = function () { status.textContent = 'Message copied. Send it to ' + email + '.'; };
    var failed = function () { status.textContent = 'Copying is blocked here. Select the text and copy it instead.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(m.body).then(done, failed); else failed();
  });
})();
