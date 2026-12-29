// Assisted wheelbarrow: forces, motor and battery, tipping and the hand-cranked tray.
// Equations and dimensions follow the team's final design report (SI units).
// x: behind the axle (towards the operator), z: height above the ground.
(function () {
  var G = 9.81, RAD = Math.PI / 180;
  var P = {
    r: 0.200, L: 0.935, H: 0.900, track: 0.675, Iw: 0.1352,
    kt: 1.389, ke: 1.736, Ra: 0.1475, I0: 4.0, ratio: 2.0, chain: 0.95, driver: 0.95,
    rated: 15, maxCurrent: 14.8, volts: 25.6, amps: 12, board: 5, usableWh: 246,
    target: 3 / 3.6, trip: 200,
    empty: { m: 62.62, b: 0.0922, h: 0.326 }, load: { b: 0.050, h: 0.472 },
    // Tray and lifting arm: mass centre circle about the pivot, screw anchor distance.
    tray: 20.5, gtRadius: 0.366, gtStart: 15.5 * RAD, pivot: { x: -0.31, z: 0.36 },
    arm: 0.207, anchor: 0.5875, maxTurn: 56.6, floorStart: -6.6, turns: 39.4,
    ordinary: { b: 0.462, h: 0.548, L: 1.35, H: 0.70, own: 25 }
  };

  // Mass and mass centre of the whole barrow with a payload.
  function body(load) {
    var m = P.empty.m + load;
    return { m: m, b: (P.empty.m * P.empty.b + load * P.load.b) / m, h: (P.empty.m * P.empty.h + load * P.load.h) / m };
  }

  // Report equations (1) to (3): drive force Fd, normal force N, lift Fh at the grips.
  function forces(load, grade, mu, push) {
    var q = body(load), th = Math.atan(grade), c = Math.cos(th), s = Math.sin(th);
    var Fh = (q.m * G * c * (q.b + mu * P.r) + q.m * G * q.h * s - push * P.H) / (P.L + mu * P.r);
    var N = q.m * G * c - Fh;
    return { Fd: mu * N + q.m * G * s - push, N: N, Fh: Fh };
  }

  // Without motors the operator supplies the whole force at the grips.
  function byHand(m, b, h, L, H, grade, mu) {
    var th = Math.atan(grade), c = Math.cos(th), s = Math.sin(th);
    var push = 0, Fh = 0;
    for (var i = 0; i < 40; i++) {
      Fh = (m * G * c * (b + mu * P.r) + m * G * h * s - push * H) / (L + mu * P.r);
      push = mu * (m * G * c - Fh) + m * G * s;
    }
    return { push: push, lift: Fh };
  }

  // Motor torque, current, speed and battery power for one drive force.
  function drive(Fd) {
    var torque = Math.max(Fd, 0) * P.r / (2 * P.ratio * P.chain);
    var I = P.I0 + torque / P.kt;
    var perMotor = (P.volts * P.amps - P.board) * P.driver / 2;
    var limit = (perMotor / I - P.Ra * I) * P.r / (P.ke * P.ratio);
    var v = I > P.maxCurrent ? 0 : Math.min(P.target, limit);
    var power = 2 * (P.ke * P.ratio * v / P.r + P.Ra * I) * I / P.driver + P.board;
    return { torque: torque, current: I, speed: v, power: power };
  }

  // Loaded out on the chosen ground, back empty the other way.
  function trips(load, grade, mu, push) {
    var out = drive(forces(load, grade, mu, push).Fd);
    var back = drive(forces(0, -grade, mu, push).Fd);
    if (!out.speed) return 0;
    var wh = (out.power * P.trip / out.speed + back.power * P.trip / back.speed) / 3600;
    return P.usableWh / wh;
  }

  // Factor against tipping sideways: 5 km/h on a 1 m curve with a 10 % cross slope.
  function tipFactor(load) {
    var q = body(load), a = Math.atan(0.10);
    var limit = G * (P.track * Math.cos(a) / (2 * q.h) - Math.sin(a));
    return limit / Math.pow(5 / 3.6, 2);
  }

  function screwLength(turn) {
    var angle = Math.acos(P.arm / P.anchor) - turn * RAD;
    return Math.sqrt(P.arm * P.arm + P.anchor * P.anchor - 2 * P.arm * P.anchor * Math.cos(angle));
  }

  // The tray turned by `turn` degrees with `load` kg of loose soil.
  function lift(load, turn) {
    var th = turn * RAD;
    // Loose soil starts to slide at a tray angle of 25 degrees and is soon gone.
    var left = Math.max(0, Math.min(1, 1 - (turn - (25 - P.floorStart)) / 3));
    var angle = Math.acos(P.arm / P.anchor) - th;
    var armLever = P.arm * P.anchor * Math.sin(angle) / screwLength(turn);
    var gtX = function (t) { return P.gtRadius * Math.cos(P.gtStart + t); };
    var full = (P.tray + 100) * G * gtX(th);
    var fullCrank = 27.3 / 2115 * 1.05 * full / armLever;
    // Peak crank force for 0, 50 and 100 kg from the report, scaled to this turn.
    var at = function (kg) { return kg <= 50 ? 5.3 + (20.4 - 5.3) * kg / 50 : 20.4 + (27.3 - 20.4) * (kg - 50) / 50; };
    var crank = fullCrank * at(load * left) / 27.3;
    var q = body(load * left);
    var x = q.m * q.b + (P.tray + load * left) * (gtX(th) - gtX(0));
    return {
      angle: P.floorStart + turn, soil: load * left, crank: crank, lever: armLever,
      turns: P.turns * (screwLength(0) - screwLength(turn)) / (screwLength(0) - screwLength(P.maxTurn)),
      centre: x / q.m
    };
  }

  function evaluate(p) {
    var f = forces(p.load, p.grade, p.mu, p.push);
    var q = body(p.load);
    var hand = byHand(q.m, q.b, q.h, P.L, P.H, p.grade, p.mu);
    var o = P.ordinary;
    var ordinary = byHand(o.own + 100, o.b, o.h, o.L, o.H, p.grade, p.mu);
    var d = drive(f.Fd);
    var grip = Math.max(q.m * G * Math.sin(Math.atan(p.grade)) - p.push, 0) / f.N;
    return {
      mass: q.m, forces: f, drive: d, byHand: hand, ordinary: ordinary,
      trips: trips(p.load, p.grade, p.mu, p.push), tipFactor: tipFactor(p.load), grip: grip
    };
  }

  var model = { P: P, body: body, forces: forces, byHand: byHand, drive: drive, trips: trips, tipFactor: tipFactor, screwLength: screwLength, lift: lift, evaluate: evaluate };
  if (typeof module !== 'undefined') { module.exports = model; return; }

  var L = window.Lab;
  var view = L.canvas('barrow-view');
  var load = L.slider('load', function (v) { return v.toFixed(0) + ' kg'; }, update);
  var grade = L.slider('grade', function (v) { return v.toFixed(0) + ' %'; }, update);
  var push = L.slider('push', function (v) { return v.toFixed(0) + ' N'; }, update);
  var tilt = L.slider('tilt', function (v) { return (P.floorStart + v).toFixed(0) + '° tray'; }, update);
  L.$('ground').addEventListener('change', update);
  L.$('motors').addEventListener('change', update);

  function update() {
    if (!load || !grade || !push || !tilt) return;
    var p = { load: load(), grade: grade() / 100, mu: Number(L.$('ground').value), push: push() };
    var on = L.$('motors').checked;
    var r = evaluate(p), t = lift(p.load, tilt());
    L.text('r-operator', (on ? p.push : r.byHand.push).toFixed(0) + ' N');
    L.text('r-hands', (on ? r.forces.Fh : r.byHand.lift).toFixed(0) + ' N');
    L.text('r-force', (on ? Math.max(r.forces.Fd, 0).toFixed(0) + ' N' : 'motors off'));
    L.text('r-speed', on ? (r.drive.speed * 3.6).toFixed(2) + ' km/h' : 'motors off');
    L.text('r-power', on ? r.drive.power.toFixed(0) + ' W' : '0 W');
    L.text('r-trips', on ? String(Math.floor(r.trips)) : '-');
    L.text('r-ordinary', r.ordinary.push.toFixed(0) + ' N push, ' + r.ordinary.lift.toFixed(0) + ' N lift');
    L.text('r-crank', t.crank.toFixed(0) + ' N');
    L.text('r-turns', t.turns.toFixed(0) + ' turns');
    L.text('r-centre', Math.abs(t.centre * 1000).toFixed(0) + ' mm ' + (t.centre >= 0 ? 'behind' : 'ahead of') + ' the axle');
    var rated = r.drive.torque / P.rated;
    L.flag('c-motor', !on || rated <= 1, on ? r.drive.torque.toFixed(1) + ' of ' + P.rated + ' N·m (' + (100 * rated).toFixed(0) + ' %)' : 'motors off');
    L.flag('c-speed', !on || r.drive.speed * 3.6 >= 2, on ? (r.drive.speed * 3.6 >= 2 ? 'at least 2 km/h' : 'below 2 km/h') : 'motors off');
    L.flag('c-roll', r.tipFactor >= 1.5, r.tipFactor.toFixed(1) + '× safety factor');
    L.flag('c-grip', r.grip <= 0.4, r.grip <= 0.4 ? 'no slipping' : 'wheels slip');
    draw(p, t);
  }

  function draw(p, t) {
    var v = view(), c = v.c;
    var scale = Math.min(v.w / 2.3, (v.h - 30) / 1.35);
    var ox = v.w / 2 - 0.3 * scale, oy = v.h - 26;
    c.save();
    c.translate(ox, oy);
    c.rotate(Math.atan(p.grade));           // uphill is to the left, the way the barrow travels
    var X = function (x) { return x * scale; }, Z = function (z) { return -z * scale; };
    var line = function (pts, width, color, fill) {
      c.beginPath();
      pts.forEach(function (q, i) { if (i) c.lineTo(X(q[0]), Z(q[1])); else c.moveTo(X(q[0]), Z(q[1])); });
      c.lineWidth = width; c.strokeStyle = color; c.stroke();
      if (fill) { c.fillStyle = fill; c.fill(); }
    };
    var ink = L.color('--ink'), th = (t.angle - P.floorStart) * RAD, Q = P.pivot;
    // A point fixed to the tray, given from the pivot with the tray down.
    var at = function (dx, dz) {
      return [Q.x + dx * Math.cos(th) - dz * Math.sin(th), Q.z + dx * Math.sin(th) + dz * Math.cos(th)];
    };
    line([[-1.5, 0], [2.4, 0]], 2, L.color('--muted'));
    // Frame, handles, rear legs and the front feet that are lowered before tipping.
    line([[Q.x, Q.z - 0.06], [0.55, 0.27], [P.L, P.H]], 6, ink);
    line([[0, P.r], [0.02, 0.29]], 6, ink);
    line([[0.55, 0.27], [0.60, 0.05]], 5, ink);
    if (th > 0) line([[Q.x, Q.z - 0.06], [Q.x, 0.01]], 5, L.color('--amber'));
    // Screw with its anchor and the tilting arm.
    var D = at(0, -P.arm), E = [Q.x + Math.sqrt(P.anchor * P.anchor - P.arm * P.arm), Q.z - P.arm];
    line([[Q.x, Q.z], D], 5, L.color('--green'));
    line([D, E], 3, L.color('--muted'));
    if (t.soil > 0) {
      var deep = 0.17 * t.soil / 100;
      line([at(0.03, -0.004), at(0.66, -0.08), at(0.66, deep - 0.08), at(0.36, deep), at(0.03, deep)], 1, L.color('--amber'), L.color('--amber'));
    }
    line([at(-0.02, 0.20), at(0, 0), at(0.68, -0.08), at(0.70, 0.11)], 4, L.color('--green'));
    c.beginPath(); c.arc(X(0), Z(P.r), P.r * scale, 0, 7); c.lineWidth = 9; c.strokeStyle = ink; c.stroke();
    c.beginPath(); c.arc(X(Q.x), Z(Q.z), 5, 0, 7); c.fillStyle = ink; c.fill();
    var h = body(t.soil).h;
    c.fillStyle = L.color('--card'); c.strokeStyle = ink; c.lineWidth = 2;
    c.beginPath(); c.arc(X(t.centre), Z(h), 8, 0, 7); c.fill(); c.stroke();
    line([[t.centre, h], [t.centre, 0]], 1, L.color('--muted'));
    c.fillStyle = ink; c.textAlign = 'left';
    c.fillText('centre of gravity', X(t.centre) + 12, Z(h) - 10);
    c.restore();
  }

  window.addEventListener('resize', update);
  new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  update();
})();
