// Locate an earthquake: pick the P and S arrivals at three stations.
(function () {
  var VP = 6.0, VS = 3.5, VR = 3.0;               // wave speeds, km/s
  var LENGTH = 90, RATE = 20;                     // record length s, samples per s
  var MAP = { w: 200, h: 140 };                   // km
  var STATIONS = [{ n: 'A', x: 25, y: 30 }, { n: 'B', x: 170, y: 45 }, { n: 'C', x: 85, y: 118 }];

  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function distanceFromLag(lag) { return lag / (1 / VS - 1 / VP); }

  function seeded(seed) {
    return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  }

  function record(d, magnitude, noise, seed) {
    var rnd = seeded(seed), out = [];
    var amp = Math.pow(10, magnitude - 5) * 60 / (d + 20);
    var wave = function (t, at, f, size, decay) {
      var u = t - at;
      return u < 0 ? 0 : size * Math.min(1, u * 4) * Math.exp(-u / decay) * Math.sin(2 * Math.PI * f * u);
    };
    for (var i = 0; i <= LENGTH * RATE; i++) {
      var t = i / RATE;
      out.push(noise * (rnd() - 0.5) +
        wave(t, d / VP, 3.7, amp, 3) + wave(t, d / VS, 2.1, amp * 2.6, 5) + wave(t, d / VR, 0.8, amp * 3, 8));
    }
    return out;
  }

  // Grid search for the point whose distances best match the three picked ones.
  function locate(distances) {
    var best = null;
    for (var x = 0; x <= MAP.w; x += 1) for (var y = 0; y <= MAP.h; y += 1) {
      var err = 0;
      for (var i = 0; i < STATIONS.length; i++) err += Math.pow(dist({ x: x, y: y }, STATIONS[i]) - distances[i], 2);
      if (!best || err < best.err) best = { x: x, y: y, err: err };
    }
    return best;
  }

  var model = { STATIONS: STATIONS, VP: VP, VS: VS, dist: dist, distanceFromLag: distanceFromLag, locate: locate, record: record };
  if (typeof module !== 'undefined') { module.exports = model; return; }

  var L = window.Lab;
  var map = L.canvas('seis-map');
  var traces = STATIONS.map(function (s) { return L.canvas('trace-' + s.n); });
  var magnitude = L.slider('magnitude', function (v) { return v.toFixed(1); }, function () { rebuild(); });
  var noise = L.slider('noise', function (v) { return v.toFixed(2); }, function () { rebuild(); });
  var source, picks, data, seed = Math.floor(Math.random() * 100000) + 1, shown = false;

  function quake() {
    source = { x: 30 + Math.random() * 140, y: 25 + Math.random() * 90 };
    picks = STATIONS.map(function () { return []; });
    seed += 7; shown = false;
    rebuild();
  }

  function rebuild() {
    if (!source || !magnitude || !noise) return;
    data = STATIONS.map(function (s, i) { return record(dist(source, s), magnitude(), noise(), seed + i * 31); });
    draw();
  }

  function addPick(i, t) {
    if (picks[i].length >= 2) picks[i] = [];
    picks[i].push(t);
    picks[i].sort(function (a, b) { return a - b; });
    draw();
  }

  function draw() {
    var distances = [];
    traces.forEach(function (get, i) {
      var v = get(), c = v.c, mid = v.h / 2;
      var max = Math.max.apply(null, data[i].map(Math.abs)) || 1;
      var X = function (t) { return 8 + t / LENGTH * (v.w - 16); };
      c.fillStyle = L.color('--muted'); c.strokeStyle = L.color('--rule');
      for (var t = 0; t <= LENGTH; t += 15) {
        c.beginPath(); c.moveTo(X(t), 0); c.lineTo(X(t), v.h); c.stroke();
        c.fillText(t + ' s', X(t) + 3, v.h - 4);
      }
      c.strokeStyle = L.color('--green'); c.lineWidth = 1; c.beginPath();
      data[i].forEach(function (y, n) {
        var px = X(n / RATE), py = mid - y / max * (mid - 12);
        if (n) c.lineTo(px, py); else c.moveTo(px, py);
      });
      c.stroke();
      picks[i].forEach(function (t, n) { mark(c, X(t), v.h, n ? 'S' : 'P', L.color('--amber')); });
      var d = STATIONS[i];
      if (shown) {
        mark(c, X(dist(source, d) / VP), v.h, 'true P', L.color('--muted'), true);
        mark(c, X(dist(source, d) / VS), v.h, 'true S', L.color('--muted'), true);
      }
      if (picks[i].length === 2) {
        distances[i] = distanceFromLag(picks[i][1] - picks[i][0]);
        L.text('d-' + d.n, (picks[i][1] - picks[i][0]).toFixed(1) + ' s apart → ' + distances[i].toFixed(0) + ' km away');
      } else {
        L.text('d-' + d.n, picks[i].length ? 'now click where the S wave starts' : 'click where the P wave starts');
      }
    });
    drawMap(distances);
  }

  function mark(c, x, h, label, color, dashed) {
    c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 2;
    c.setLineDash(dashed ? [4, 4] : []);
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); c.setLineDash([]);
    c.fillText(label, x + 4, dashed ? 26 : 13);
  }

  function drawMap(distances) {
    var v = map(), c = v.c;
    var scale = Math.min(v.w / MAP.w, v.h / MAP.h);
    var ox = (v.w - MAP.w * scale) / 2, oy = (v.h - MAP.h * scale) / 2;
    var X = function (x) { return ox + x * scale; }, Y = function (y) { return oy + y * scale; };
    c.strokeStyle = L.color('--rule'); c.strokeRect(X(0), Y(0), MAP.w * scale, MAP.h * scale);
    c.save(); c.beginPath(); c.rect(X(0), Y(0), MAP.w * scale, MAP.h * scale); c.clip();
    STATIONS.forEach(function (s, i) {
      if (distances[i] !== undefined) {
        c.strokeStyle = L.color('--amber'); c.lineWidth = 1.5;
        c.beginPath(); c.arc(X(s.x), Y(s.y), distances[i] * scale, 0, 7); c.stroke();
      }
    });
    c.restore();
    STATIONS.forEach(function (s) {
      c.fillStyle = L.color('--green');
      c.beginPath(); c.moveTo(X(s.x), Y(s.y) - 8); c.lineTo(X(s.x) + 8, Y(s.y) + 6); c.lineTo(X(s.x) - 8, Y(s.y) + 6); c.fill();
      c.fillStyle = L.color('--ink'); c.textAlign = 'center'; c.fillText(s.n, X(s.x), Y(s.y) + 20);
    });
    var done = distances.filter(function (d) { return d !== undefined; }).length === 3;
    var guess = done ? locate(distances) : null;
    if (guess) { star(c, X(guess.x), Y(guess.y), L.color('--amber'), 'your answer'); }
    if (shown) { star(c, X(source.x), Y(source.y), L.color('--ink'), 'true epicentre'); }
    c.fillStyle = L.color('--muted'); c.textAlign = 'left'; c.fillText('200 km × 140 km', X(0) + 6, Y(0) + 15);
    L.text('r-answer', !guess ? 'Pick P and S on all three stations.' :
      'Your epicentre is ' + dist(guess, source).toFixed(1) + ' km from the true one.');
  }

  function star(c, x, y, color, label) {
    c.strokeStyle = color; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - 6, y - 6); c.lineTo(x + 6, y + 6); c.moveTo(x + 6, y - 6); c.lineTo(x - 6, y + 6); c.stroke();
    c.fillStyle = color; c.textAlign = 'center'; c.fillText(label, x, y - 11);
  }

  // Used by the presenter: the true P and S arrival times at a station.
  L.truth = function (i) { var d = dist(source, STATIONS[i]); return [d / VP, d / VS]; };
  STATIONS.forEach(function (s, i) {
    L.$('trace-' + s.n).addEventListener('click', function (e) {
      var box = e.currentTarget.getBoundingClientRect();
      var t = (e.clientX - box.left - 8) / (box.width - 16) * LENGTH;
      addPick(i, Math.max(0, Math.min(LENGTH, t)));
    });
  });
  L.$('new-quake').addEventListener('click', quake);
  L.$('answer').addEventListener('click', function () { shown = true; draw(); });
  L.$('auto').addEventListener('click', function () {
    // Picks from the true arrival times, to show the method.
    picks = STATIONS.map(function (s) { return [dist(source, s) / VP, dist(source, s) / VS]; });
    draw();
  });
  window.addEventListener('resize', function () { draw(); });
  new MutationObserver(function () { draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  quake();
})();
