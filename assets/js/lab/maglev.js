// Magnetic levitation: an electromagnet hung under a steel guideway (EMS),
// held by a feedback loop, and the lift and drag of a passive (EDS) system.
(function () {
  var G = 9.81;
  var BASE_MASS = 1000;           // one magnet module, kg
  var K = 1.09e-3;                // F = K (I / gap)^2, N m^2/A^2
  var LAG = 0.002;                // coil response time, s
  var I_MAX = 120;                // amplifier limit, A
  var TOUCH = 0.002, SKID = 0.025;

  function holdingCurrent(gap, mass) { return gap * Math.sqrt(mass * G / K); }

  function start(gap, mass) {
    return { gap: gap, rate: 0, current: holdingCurrent(gap, mass), sum: 0, held: holdingCurrent(gap, mass), state: 'floating' };
  }

  // p: { setGap, mass, kp, kd, ki, control, push }
  function step(s, p, dt) {
    var want = s.held;
    if (p.control) {
      var error = s.gap - p.setGap;
      s.sum = Math.max(-0.004, Math.min(0.004, s.sum + error * dt));
      // The controller only knows the empty mass; extra load is for the integral term to find.
      want = holdingCurrent(p.setGap, BASE_MASS) + p.kp * error + p.kd * s.rate + p.ki * s.sum;
      s.held = s.current;
    }
    want = Math.max(0, Math.min(I_MAX, want));
    s.current += (want - s.current) * dt / (LAG + dt);
    s.force = K * Math.pow(s.current / s.gap, 2);
    s.rate += (G - (s.force - (p.push || 0)) / p.mass) * dt;
    s.gap += s.rate * dt;
    s.state = 'floating';
    if (s.gap <= TOUCH) { s.gap = TOUCH; s.rate = 0; s.state = 'struck the guideway'; }
    if (s.gap >= SKID) { s.gap = SKID; s.rate = 0; s.state = 'resting on its skids'; }
    return s;
  }

  function eds(speed, weight, peak, knee) {
    var lift = peak * speed * speed / (speed * speed + knee * knee);
    var drag = speed > 0 ? lift * knee / speed : 0;
    var takeoff = peak > weight ? knee * Math.sqrt(weight / (peak - weight)) : Infinity;
    return { lift: lift, drag: drag, takeoff: takeoff };
  }

  var model = { start: start, step: step, eds: eds, holdingCurrent: holdingCurrent, BASE_MASS: BASE_MASS };
  if (typeof module !== 'undefined') { module.exports = model; return; }

  var L = window.Lab;
  var view = L.canvas('mag-view'), chart = L.canvas('mag-chart'), edsChart = L.canvas('eds-chart');
  var gap = L.slider('gap', function (v) { return v.toFixed(0) + ' mm'; });
  var load = L.slider('load', function (v) { return v.toFixed(0) + ' kg'; });
  var kp = L.slider('kp', function (v) { return v.toFixed(0) + ' A/m'; });
  var kd = L.slider('kd', function (v) { return v.toFixed(0) + ' A·s/m'; });
  var ki = L.slider('ki', function (v) { return v.toFixed(0); });
  var control = L.$('control');
  var state = start(0.010, BASE_MASS), history = [], clock = 0, pushLeft = 0;

  L.$('push').addEventListener('click', function () { pushLeft = 0.08; });
  L.$('reset').addEventListener('click', function () {
    state = start(gap() / 1000, BASE_MASS + load()); history = []; clock = 0;
  });

  L.loop(function (dt) {
    var p = { setGap: gap() / 1000, mass: BASE_MASS + load(), kp: kp(), kd: kd(), ki: ki(), control: control.checked };
    var steps = Math.ceil(dt / 0.0002);
    for (var n = 0; n < steps; n++) {
      p.push = pushLeft > 0 ? 6000 : 0;
      step(state, p, dt / steps);
      pushLeft -= dt / steps;
      clock += dt / steps;
      if (n % 25 === 0) history.push([clock, state.gap * 1000]);
    }
    while (history.length && history[0][0] < clock - 4) history.shift();
    L.text('r-gap', (state.gap * 1000).toFixed(2) + ' mm');
    L.text('r-current', state.current.toFixed(1) + ' A');
    L.text('r-force', ((state.force || 0) / 1000).toFixed(2) + ' kN');
    L.flag('r-state', state.state === 'floating', state.state);
    drawTrain(p);
    var set = p.setGap * 1000;
    L.plot(chart(), { x: [Math.max(0, clock - 4), Math.max(4, clock)], y: [0, 26], xLabel: 'seconds', series: [
      { name: 'air gap (mm)', color: L.color('--green'), points: history },
      { name: 'set point', color: L.color('--amber'), dash: [5, 5], points: [[0, set], [Math.max(4, clock), set]] }
    ] });
    drawEds();
  });

  function drawTrain(p) {
    var v = view(), c = v.c, mid = v.w / 2;
    var y = 62 + state.gap * 1000 * 5.2;
    c.fillStyle = L.color('--muted'); c.fillRect(20, 40, v.w - 40, 22);
    c.fillStyle = L.color('--ink'); c.textAlign = 'center'; c.fillText('steel guideway', mid, 30);
    c.strokeStyle = L.color('--green');
    var lines = Math.round(3 + state.current / 7);
    for (var i = 0; i < lines; i++) {
      var x = mid - 80 + 160 * i / Math.max(1, lines - 1);
      c.beginPath(); c.moveTo(x, y); c.lineTo(x, 62); c.stroke();
    }
    c.fillStyle = L.color('--amber'); c.fillRect(mid - 90, y, 180, 24);
    c.fillStyle = L.color('--ink'); c.fillText('electromagnet', mid, y + 42);
    var bodyH = 40 + (p.mass - BASE_MASS) / 20;
    c.strokeStyle = L.color('--ink'); c.lineWidth = 2;
    c.strokeRect(mid - 120, y + 52, 240, bodyH);
    c.fillText((p.mass / 1000).toFixed(2) + ' t carried', mid, y + 52 + bodyH / 2 + 4);
  }

  var speed = L.slider('speed', function (v) { return v.toFixed(0) + ' m/s'; });
  var knee = L.slider('knee', function (v) { return v.toFixed(0) + ' m/s'; });
  function drawEds() {
    var weight = BASE_MASS * G, peak = 2 * weight, k = knee(), lift = [], drag = [], w = [];
    for (var s = 0.5; s <= 100; s += 0.5) {
      var e = eds(s, weight, peak, k);
      lift.push([s, e.lift / 1000]); drag.push([s, e.drag / 1000]); w.push([s, weight / 1000]);
    }
    var now = eds(speed(), weight, peak, k);
    var v = edsChart();
    var map = L.plot(v, { x: [0, 100], y: [0, 22], xLabel: 'speed, m/s', series: [
      { name: 'lift (kN)', color: L.color('--green'), points: lift },
      { name: 'magnetic drag', color: L.color('--amber'), points: drag },
      { name: 'weight', color: L.color('--muted'), dash: [5, 5], points: w }
    ] });
    v.c.fillStyle = L.color('--ink');
    v.c.beginPath(); v.c.arc(map.X(speed()), map.Y(now.lift / 1000), 5, 0, 7); v.c.fill();
    L.text('r-takeoff', now.takeoff.toFixed(1) + ' m/s');
    L.text('r-ld', (now.lift / now.drag).toFixed(1));
    L.flag('r-fly', now.lift >= weight, now.lift >= weight ? 'lifted off' : 'still on wheels');
  }
})();
