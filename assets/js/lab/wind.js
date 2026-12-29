// Small wind turbine at a high-altitude site: power curve and daily energy.
(function () {
  // Monthly mean wind speed at 7.2 m at the study site, m/s.
  var MONTHS = [3.26, 3.27, 3.12, 2.84, 2.74, 2.23, 1.95, 1.88, 2.16, 3.28, 3.60, 3.45];
  var REF_HEIGHT = 7.2, SHEAR = 0.14, CUT_OUT = 18;

  function atHeight(v, h) { return v * Math.pow(h / REF_HEIGHT, SHEAR); }

  // p: { radius, cp, eff, rho, rated (W), cutIn }
  function power(v, p) {
    if (v < p.cutIn || v > CUT_OUT) return 0;
    var watts = 0.5 * p.rho * Math.PI * p.radius * p.radius * v * v * v * p.cp * p.eff;
    return Math.min(p.rated, watts);
  }

  // Share of time at speed v for a Weibull distribution with shape 2 (Rayleigh).
  function density(v, mean) {
    return Math.PI * v / (2 * mean * mean) * Math.exp(-Math.PI * v * v / (4 * mean * mean));
  }

  function dailyKwh(mean, p) {
    var sum = 0, dv = 0.05;
    for (var v = dv / 2; v < 30; v += dv) sum += power(v, p) * density(v, mean) * dv;
    return sum * 24 / 1000;
  }

  function steadyKwh(v, p) { return power(v, p) * 24 / 1000; }

  var model = { MONTHS: MONTHS, atHeight: atHeight, power: power, density: density, dailyKwh: dailyKwh, steadyKwh: steadyKwh };
  if (typeof module !== 'undefined') { module.exports = model; return; }

  var L = window.Lab;
  var view = L.canvas('wind-view'), curve = L.canvas('wind-curve'), bars = L.canvas('wind-months');
  var angle = 0;
  var num = function (unit, d) { return function (v) { return v.toFixed(d) + unit; }; };
  var month = L.$('month');
  var height = L.slider('height', num(' m', 1));
  var radius = L.slider('radius', num(' m', 1));
  var cp = L.slider('cp', num('', 2));
  var eff = L.slider('eff', num(' %', 0));
  var rho = L.slider('rho', num(' kg/m³', 2));
  var rated = L.slider('rated', num(' kW', 1));
  var cutIn = L.slider('cutin', num(' m/s', 1));
  var home = L.slider('home', num(' kWh/day', 1));

  function meanSpeed() {
    var i = Number(month.value);
    var v = i < 0 ? MONTHS.reduce(function (a, b) { return a + b; }) / 12 : MONTHS[i];
    return atHeight(v, height());
  }

  L.loop(function (dt) {
    var p = { radius: radius(), cp: cp(), eff: eff() / 100, rho: rho(), rated: rated() * 1000, cutIn: cutIn() };
    var v = meanSpeed();
    var energy = dailyKwh(v, p);
    L.text('r-wind', v.toFixed(2) + ' m/s');
    L.text('r-energy', energy.toFixed(1) + ' kWh');
    L.text('r-steady', steadyKwh(v, p).toFixed(1) + ' kWh');
    L.text('r-power', power(v, p).toFixed(0) + ' W');
    L.text('r-homes', (energy / home()).toFixed(1));

    var turning = v >= p.cutIn;
    angle += turning ? dt * Math.min(9, 6 * v / p.radius) : 0;
    drawTurbine(p, turning);

    var out = [], wind = [], peak = 0, x;
    for (x = 0; x <= 14; x += 0.1) peak = Math.max(peak, density(x, v));
    var top = Math.max(0.2, p.rated / 1000 * 1.15);
    for (x = 0; x <= 14; x += 0.1) {
      out.push([x, power(x, p) / 1000]);
      wind.push([x, density(x, v) / peak * top * 0.9]);
    }
    L.plot(curve(), { x: [0, 14], y: [0, top], xLabel: 'wind speed, m/s', series: [
      { name: 'power (kW)', color: L.color('--green'), points: out },
      { name: 'how often this wind blows', color: L.color('--amber'), dash: [5, 4], points: wind }
    ] });
    drawMonths(p);
  });

  function drawTurbine(p, turning) {
    var s = view(), c = s.c;
    var scale = (s.h - 40) / 30;
    var hubX = s.w / 2, ground = s.h - 24, hubY = ground - height() * scale;
    var r = p.radius * scale;
    c.strokeStyle = L.color('--rule'); c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, ground); c.lineTo(s.w, ground); c.stroke();
    c.strokeStyle = L.color('--muted'); c.lineWidth = 6;
    c.beginPath(); c.moveTo(hubX, ground); c.lineTo(hubX, hubY); c.stroke();
    c.strokeStyle = L.color('--ink'); c.lineWidth = 7; c.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      var a = angle + i * 2 * Math.PI / 3;
      c.beginPath(); c.moveTo(hubX, hubY); c.lineTo(hubX + r * Math.cos(a), hubY + r * Math.sin(a)); c.stroke();
    }
    c.lineCap = 'butt';
    c.fillStyle = L.color('--amber'); c.beginPath(); c.arc(hubX, hubY, 7, 0, 7); c.fill();
    c.fillStyle = L.color('--muted'); c.textAlign = 'left';
    c.fillText(turning ? 'turning' : 'wind below cut-in speed', 12, 18);
  }

  function drawMonths(p) {
    var s = bars(), c = s.c;
    var names = 'JFMAMJJASOND';
    var values = MONTHS.map(function (m) { return dailyKwh(atHeight(m, height()), p); });
    var max = Math.max.apply(null, values) || 1;
    var w = (s.w - 20) / 12, chosen = Number(month.value);
    values.forEach(function (e, i) {
      var h = (s.h - 48) * e / max;
      c.fillStyle = L.color(i === chosen ? '--amber' : '--green');
      c.fillRect(10 + i * w + 3, s.h - 22 - h, w - 6, h);
      c.fillStyle = L.color('--muted'); c.textAlign = 'center';
      c.fillText(names[i], 10 + i * w + w / 2, s.h - 7);
      c.fillText(e.toFixed(e >= 10 ? 0 : 1), 10 + i * w + w / 2, s.h - 28 - h);
    });
  }
})();
