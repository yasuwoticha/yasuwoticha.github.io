// Small shared helpers for the Engineering Lab pages. No libraries.
(function () {
  var L = window.Lab = {};
  L.$ = function (id) { return document.getElementById(id); };
  L.color = function (name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  };
  L.text = function (id, value) {
    var el = L.$(id);
    if (el && el.textContent !== value) el.textContent = value;
  };
  L.flag = function (id, ok, value) {
    var el = L.$(id);
    L.text(id, value);
    el.setAttribute('data-ok', ok ? 'yes' : 'no');
  };
  // A slider that shows its own value and reports changes.
  L.slider = function (id, format, onChange) {
    var input = L.$(id);
    var update = function () {
      L.text(id + '-out', format(Number(input.value)));
      if (onChange) onChange(Number(input.value));
    };
    input.addEventListener('input', update);
    L.text(id + '-out', format(Number(input.value)));
    return function () { return Number(input.value); };
  };
  // Sharp canvas at any screen size. Call the result to get a cleared context.
  L.canvas = function (id) {
    var el = L.$(id);
    return function () {
      var ratio = window.devicePixelRatio || 1;
      var w = el.clientWidth, h = el.clientHeight;
      if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
        el.width = Math.round(w * ratio);
        el.height = Math.round(h * ratio);
      }
      var c = el.getContext('2d');
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      c.clearRect(0, 0, w, h);
      c.font = '12px "JetBrains Mono", monospace';
      return { c: c, w: w, h: h, el: el };
    };
  };
  // Line chart with labelled axes.
  L.plot = function (view, o) {
    var c = view.c, left = 46, right = 24, top = o.top || 24, bottom = 30;
    var w = view.w - left - right, h = view.h - top - bottom;
    var X = function (x) { return left + (x - o.x[0]) / (o.x[1] - o.x[0]) * w; };
    var Y = function (y) { return top + h - (y - o.y[0]) / (o.y[1] - o.y[0]) * h; };
    c.lineWidth = 1;
    c.strokeStyle = L.color('--rule');
    c.fillStyle = L.color('--muted');
    var digits = function (range) { return range >= 20 ? 0 : range >= 2 ? 1 : 2; };
    for (var i = 0; i <= 4; i++) {
      var y = o.y[0] + (o.y[1] - o.y[0]) * i / 4;
      var x = o.x[0] + (o.x[1] - o.x[0]) * i / 4;
      c.beginPath(); c.moveTo(left, Y(y)); c.lineTo(left + w, Y(y)); c.stroke();
      c.textAlign = 'right'; c.fillText(y.toFixed(digits(o.y[1] - o.y[0])), left - 6, Y(y) + 4);
      c.textAlign = 'center'; c.fillText(x.toFixed(digits(o.x[1] - o.x[0])), X(x), view.h - 14);
    }
    c.textAlign = 'right'; c.fillText(o.xLabel || '', view.w - right, view.h - 2);
    c.textAlign = 'left';
    var keyX = left;
    o.series.forEach(function (s) {
      c.strokeStyle = s.color; c.lineWidth = 2;
      c.setLineDash(s.dash || []);
      c.beginPath();
      s.points.forEach(function (p, n) {
        var px = X(p[0]), py = Y(Math.max(o.y[0], Math.min(o.y[1], p[1])));
        if (n) c.lineTo(px, py); else c.moveTo(px, py);
      });
      c.stroke();
      c.setLineDash([]);
      if (s.name) {
        c.fillStyle = s.color; c.fillText(s.name, keyX, 14);
        keyX += c.measureText(s.name).width + 16;
      }
    });
    return { X: X, Y: Y };
  };
  // Animation loop with a capped time step. Rests while the tab is hidden.
  L.loop = function (step) {
    var last = null;
    var frame = function (now) {
      var dt = last === null ? 0 : Math.min(0.05, (now - last) / 1000);
      last = now;
      step(dt);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
})();
