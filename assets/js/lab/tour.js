// The presenter: an arrow that moves by itself, uses the controls and explains each step.
// Steps come from tours.js. A visitor's own click, key or scroll pauses it.
(function () {
  var L = window.Lab;
  var page = location.pathname.replace(/\/+$/, '').split('/').pop();
  var steps = (window.LabTours || {})[page];
  var head = document.querySelector('.lab-head .wrap');
  if (!steps || !head) return;
  var ORDER = ['maglev', 'wind-turbine', 'seismograph', 'wheelbarrow', 'meditrack'];
  var playAll = location.hash === '#all';

  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function button(label, cls) { var b = make('button', 'button ' + cls, label); b.type = 'button'; return b; }

  var start = button('▶ Watch the demo', 'accent tour-start');
  head.appendChild(start);

  var bar = make('div', 'tour-bar');
  var count = make('p', 'tour-count'), say = make('p', 'tour-say');
  say.setAttribute('aria-live', 'polite');
  var pauseBtn = button('Pause', 'accent'), nextBtn = button('Next', 'glass');
  var voiceBtn = button('Voice: off', 'glass'), stopBtn = button('Stop', 'glass');
  var controls = make('div', 'tour-controls');
  [pauseBtn, nextBtn, voiceBtn, stopBtn].forEach(function (b) { controls.appendChild(b); });
  [count, say, controls].forEach(function (el) { bar.appendChild(el); });
  bar.hidden = true;

  var SVG = 'http://www.w3.org/2000/svg';
  var arrow = document.createElementNS(SVG, 'svg');
  arrow.setAttribute('class', 'tour-arrow');
  arrow.setAttribute('viewBox', '0 0 24 24');
  arrow.setAttribute('aria-hidden', 'true');
  var shape = document.createElementNS(SVG, 'path');
  shape.setAttribute('d', 'M3 2 L3 19 L8 15 L11 22 L14.5 20.5 L11.5 14 L18 14 Z');
  arrow.appendChild(shape);
  arrow.setAttribute('hidden', '');
  document.body.appendChild(bar);
  document.body.appendChild(arrow);

  var run = 0, paused = false, skip = false, voice = false, running = false, marked = null;

  // Waits, but stands still while paused. Throws if this run has been stopped.
  function wait(ms, id) {
    var left = ms / (L.tourSpeed || 1);
    return new Promise(function (resolve, reject) {
      (function tick() {
        if (id !== run) return reject(new Error('stopped'));
        if (!paused && (left <= 0 || skip)) return resolve();
        if (!paused) left -= 50;
        setTimeout(tick, 50);
      })();
    });
  }

  function move(x, y) {
    arrow.style.transform = 'translate(' + (x - 4) + 'px,' + (y - 3) + 'px)';
  }

  function mark(el) {
    if (marked) marked.classList.remove('tour-mark');
    marked = el;
    if (el) el.classList.add('tour-mark');
  }

  async function reveal(el, id) {
    var box = el.getBoundingClientRect(), floor = window.innerHeight - bar.offsetHeight - 16;
    if (box.top < 80 || box.bottom > floor) {
      var room = floor - 80;
      var to = window.scrollY + box.top - 80 - Math.max(0, (room - box.height) / 2);
      window.scrollTo({ top: to, behavior: 'smooth' });
      await wait(700, id);
    }
  }

  function thumbX(input) {
    var box = input.getBoundingClientRect();
    var share = (input.value - input.min) / (input.max - input.min);
    return box.left + 8 + share * (box.width - 16);
  }

  function ripple() {
    arrow.classList.remove('tour-press');
    arrow.getBoundingClientRect();
    arrow.classList.add('tour-press');
  }

  async function act(step, el, id) {
    var box = el.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
    if (step.slide !== undefined) x = thumbX(el);
    if (step.pick !== undefined) x = box.left + 8 + L.truth(step.station)[step.pick] / 90 * (box.width - 16);
    move(x, y);
    await wait(900, id);
    if (step.slide !== undefined) {
      var from = Number(el.value), count = 24;
      for (var i = 1; i <= count; i++) {
        el.value = from + (step.slide - from) * i / count;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        move(thumbX(el), y);
        await wait(60, id);
      }
    } else if (step.type !== undefined) {
      ripple();
      el.value = '';
      for (var n = 1; n <= step.type.length; n++) {
        el.value = step.type.slice(0, n);
        el.dispatchEvent(new Event('input', { bubbles: true }));
        await wait(90, id);
      }
    } else if (step.select !== undefined) {
      ripple();
      el.value = step.select;
      el.dispatchEvent(new Event('change', { bubbles: true }));
    } else if (step.pick !== undefined) {
      ripple();
      el.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: x, clientY: y }));
    } else if (step.click) {
      ripple();
      el.click();
    }
  }

  function speak(text) {
    if (!voice || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en';
    window.speechSynthesis.speak(u);
  }

  async function play() {
    var id = ++run;
    paused = false; running = true;
    pauseBtn.textContent = 'Pause';
    bar.hidden = false; arrow.removeAttribute('hidden'); start.hidden = true;
    document.body.classList.add('touring');
    move(window.innerWidth / 2, window.innerHeight / 2);
    if (L.resetDemo) L.resetDemo();
    try {
      for (var i = 0; i < steps.length; i++) {
        var step = steps[i];
        skip = false;
        if (step.say) {
          say.textContent = step.say;
          count.textContent = 'Demo · step ' + (i + 1) + ' of ' + steps.length;
          speak(step.say);
        }
        var began = Date.now();
        var el = step.at && document.querySelector(step.at);
        if (el) {
          await reveal(el, id);
          mark(el);
          await act(step, el, id);
        }
        // Leave time to read, or for the voice to finish.
        var read = step.say ? Math.max(2600, step.say.length * 55) : 500;
        await wait(Math.max(400, read - (Date.now() - began) * (L.tourSpeed || 1)), id);
        while (voice && window.speechSynthesis && window.speechSynthesis.speaking && !skip) await wait(200, id);
      }
      mark(null);
      var after = ORDER.indexOf(page) + 1;
      if (playAll) {
        say.textContent = after < ORDER.length ? 'Next demonstration…' : 'That was the whole Lab.';
        await wait(1800, id);
        location.href = after < ORDER.length ? '/lab/' + ORDER[after] + '/#all' : '/lab/';
        return;
      }
      say.textContent = 'End of the demo. Now try it yourself.';
      arrow.setAttribute('hidden', '');
      start.hidden = false;
      start.textContent = '↻ Watch again';
      running = false;
    } catch (e) {
      if (e.message !== 'stopped') throw e;
    }
  }

  function stop() {
    run++;
    running = false; playAll = false;
    bar.hidden = true; arrow.setAttribute('hidden', ''); start.hidden = false;
    document.body.classList.remove('touring');
    mark(null);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function pause(state) {
    paused = state;
    pauseBtn.textContent = state ? 'Continue' : 'Pause';
    if (window.speechSynthesis) window.speechSynthesis[state ? 'pause' : 'resume']();
  }

  start.addEventListener('click', play);
  pauseBtn.addEventListener('click', function () { pause(!paused); });
  nextBtn.addEventListener('click', function () { pause(false); skip = true; if (window.speechSynthesis) window.speechSynthesis.cancel(); });
  stopBtn.addEventListener('click', stop);
  voiceBtn.addEventListener('click', function () {
    voice = !voice;
    voiceBtn.textContent = voice ? 'Voice: on' : 'Voice: off';
    if (voice) speak(say.textContent); else if (window.speechSynthesis) window.speechSynthesis.cancel();
  });

  // Only a real person's actions pause the demo; the presenter's own clicks do not.
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (!e.isTrusted || !running) return;
      if (type === 'keydown' && e.key === 'Escape') return stop();
      if (e.target.closest && e.target.closest('.tour-bar, .tour-start')) return;
      pause(true);
    }, { passive: true });
  });

  // Start by itself, unless the visitor has asked their device for less movement.
  if (playAll || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setTimeout(function () { if (!running) play(); }, 1500);
  }
})();
