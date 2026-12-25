/* Mock exams (study and timed), the 5-question check, and the student's progress. Everything is kept on the device.
   Questions come from the practice units, never from the Saturday exam papers. */
ESI.exam = function (app) {
  'use strict';
  var t = app.t, esc = app.esc, head = app.head, store = app.store, sname = app.sname, badge = app.badge;
  var SIZE = 20, SECONDS_EACH = 90, GOAL = 100, FOCUS = 25 * 60000, timer = null, sure = false, showOm = false;

  /* ---------- streak, points, unit results ---------- */
  function day(back) {
    var d = new Date(); d.setDate(d.getDate() - (back || 0));
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function todayXp() { var x = store('xpDay'); return x && x.d === day() ? x.n : 0; }
  function record(right) {
    var days = store('days') || [];
    if (days.indexOf(day()) < 0) { days.push(day()); store('days', days.slice(-400)); }
    store('xpDay', { d: day(), n: todayXp() + 10 * right });
    store('xp', (+store('xp') || 0) + 10 * right);
  }
  function setUnit(key, pct) { var last = store('last') || {}; last[key] = pct; store('last', last); }
  function unitPct(key) {
    var last = store('last') || {}, best = store('scores') || {};
    return key in last ? last[key] : best[key] ? best[key].pct : null;
  }
  function streak() {
    var days = store('days') || [], i = days.indexOf(day()) >= 0 ? 0 : 1, n = 0;
    while (days.indexOf(day(i)) >= 0) { n++; i++; }
    return n;
  }
  function stats() {
    return '<div class="stats"><div class="card"><b>' + streak() + '</b><small>' + t('streak') + '</small></div>' +
      '<div class="card"><b>' + (+store('xp') || 0) + '</b><small>' + t('xp') + '</small></div></div>';
  }
  function streamOf(g) { return ESI.hasStreams(g) ? store('stream') || 'natural' : ''; }
  function subjectsWithUnits(g, stream) {
    return ESI.subjectsFor(g, stream).filter(function (id) { return (ESI.units[g + ':' + id] || []).length; });
  }
  /* Units the student last scored under 60% in, worst first. */
  function weakUnits(g) {
    var out = [];
    if (ESI.grades.indexOf(g) < 0) return out;
    subjectsWithUnits(g, streamOf(g)).forEach(function (id) {
      ESI.units[g + ':' + id].forEach(function (u, i) {
        var p = unitPct(g + '/' + id + '/' + i);
        if (p !== null && p < 60) out.push({ path: g + '/' + id + '/' + i, title: u.title, id: id, pct: p });
      });
    });
    return out.sort(function (a, b) { return a.pct - b.pct; });
  }

  /* ---------- building an exam ---------- */
  function item(q, unit, name, sub) {
    return { q: q[0], answer: q[1], why: q[5], options: app.shuffled(q.slice(1, 5)), unit: unit, name: name, sub: sub };
  }
  function draw(g, id) {
    var pools = (ESI.units[g + ':' + id] || []).map(function (u, i) {
      return app.shuffled(u.questions).map(function (q) { return item(q, i, u.title); });
    });
    var out = [], left = true;
    while (out.length < SIZE && left) {
      left = false;
      app.shuffled(pools).forEach(function (p) {
        if (out.length < SIZE && p.length) { out.push(p.pop()); left = true; }
      });
    }
    return app.shuffled(out);
  }
  /* Five questions, one from each of five subjects. */
  function drawCheck(g) {
    return app.shuffled(subjectsWithUnits(g, streamOf(g))).slice(0, 5).map(function (id, n) {
      var units = ESI.units[g + ':' + id], u = app.shuffled(units)[0];
      return item(app.shuffled(u.questions)[0], n, sname(id), id);
    });
  }
  function load() { return store('exam'); }
  function save(s) { store('exam', s); }
  function start(g, id, mode) {
    var list = id === 'check' ? drawCheck(g) : draw(g, id), now = Date.now();
    save({ g: g, id: id, mode: mode, list: list, picked: list.map(function () { return null; }), flags: {}, pos: 0,
      began: now, ends: mode === 'timed' ? now + list.length * SECONDS_EACH * 1000 : 0, done: 0 });
    sure = false; showOm = false;
  }
  function isRight(s, i) { return s.picked[i] !== null && s.list[i].options[s.picked[i]] === s.list[i].answer; }
  function score(s) { return s.list.filter(function (q, i) { return isRight(s, i); }).length; }
  function byUnit(s) {
    var units = {};
    s.list.forEach(function (q, i) {
      var u = units[q.unit] || (units[q.unit] = { unit: q.unit, name: q.name, sub: q.sub, right: 0, of: 0 });
      u.of++; if (isRight(s, i)) u.right++;
    });
    return Object.keys(units).sort(function (a, b) { return a - b; }).map(function (k) { return units[k]; });
  }
  function finish(s, late) {
    if (s.done) return;
    s.done = s.ends ? Math.min(Date.now(), s.ends) : Date.now();
    s.late = !!late; save(s);
    var right = score(s), log = store('mocks') || [];
    record(right);
    if (s.id === 'check') return;
    byUnit(s).forEach(function (u) { if (u.of >= 2) setUnit(s.g + '/' + s.id + '/' + u.unit, Math.round(100 * u.right / u.of)); });
    log.unshift({ g: s.g, id: s.id, right: right, of: s.list.length });
    store('mocks', log.slice(0, 40));
  }

  /* ---------- pages ---------- */
  function mmss(ms) {
    var n = Math.max(0, Math.round(ms / 1000)), s = n % 60;
    return Math.floor(n / 60) + ':' + (s < 10 ? '0' : '') + s;
  }
  function title(s) { return (s.id === 'check' ? t('check5') : sname(s.id)) + ' · ' + t('grade') + ' ' + s.g; }
  function resumeCard() {
    var s = load();
    if (!s || s.done) return '';
    return '<a class="exam-banner" href="#/mock/now"><span><small>' + t('resume') + '</small><strong>' + esc(title(s)) +
      '</strong></span><span class="count">' + t('open') + '</span></a>';
  }
  function gradeButtons(path) {
    return '<div class="grades">' + ESI.grades.map(function (n) {
      return '<a href="#/' + path + '/' + n + '"><small>' + t('grade') + '</small><b>' + n + '</b></a>';
    }).join('') + '</div>';
  }
  function chooser(g) {
    if (ESI.grades.indexOf(g) < 0) return head(t('mock'), t('chooseGrade')) + resumeCard() + gradeButtons('mock');
    var stream = streamOf(g);
    var tabs = stream ? '<div class="tabs">' + ['natural', 'social'].map(function (x) {
      return '<button data-x="stream" data-v="' + x + '"' + (x === stream ? ' aria-current="true"' : '') + '>' + t(x) + '</button>';
    }).join('') + '</div>' : '';
    return head(t('mock') + ' · ' + t('grade') + ' ' + g, t('chooseSubject'), '#/mock/all') + resumeCard() + tabs + '<div class="grid">' +
      subjectsWithUnits(g, stream).map(function (id) {
        return '<a class="card subject" href="#/mock/' + g + '/' + id + '">' + badge(id) + '<span><strong>' + esc(sname(id)) + '</strong></span></a>';
      }).join('') + '</div>';
  }
  function modes(g, id) {
    var total = (ESI.units[g + ':' + id] || []).reduce(function (n, u) { return n + u.questions.length; }, 0), size = Math.min(SIZE, total);
    function card(mode, name, text, extra) {
      return '<li class="card"><strong>' + t(name) + '</strong><p class="hint">' + t(text) + '</p><button class="btn' +
        (mode === 'timed' ? ' sun' : '') + '" data-x="start" data-g="' + g + '" data-id="' + id + '" data-v="' + mode + '">' + t(name) +
        '</button> <small>' + size + ' ' + t('questionsWord') + extra + '</small></li>';
    }
    return head(sname(id) + ' · ' + t('grade') + ' ' + g, t('mock'), '#/mock/' + g) + resumeCard() + '<ul class="stack">' +
      card('study', 'studyMode', 'studyModeText', '') +
      card('timed', 'timedMode', 'timedModeText', ' · ' + Math.round(size * SECONDS_EACH / 60) + ' ' + t('minutes')) + '</ul>';
  }
  function checkPage(g) {
    if (ESI.grades.indexOf(g) < 0) return head(t('check5'), t('check5Text')) + gradeButtons('check5');
    return head(t('check5') + ' · ' + t('grade') + ' ' + g, t('check5Text'), '#/check5/all') +
      '<p><button class="btn sun" data-x="start" data-g="' + g + '" data-id="check" data-v="study">' + t('startNow') + '</button></p>';
  }
  function explain(s, q) {
    var om = s.id === 'check' ? '' : ((ESI.om || {})[s.g + ':' + s.id] || [])[q.unit];
    if (!om) return '';
    return '<p><button class="btn small ghost" data-x="om">' + t('omExplain') + '</button></p>' +
      (showOm ? '<div class="note" lang="om"><p>' + esc(om) + '</p></div>' : '');
  }
  function active(s) {
    var q = s.list[s.pos], picked = s.picked[s.pos], study = s.mode === 'study', shown = study && picked !== null;
    var answered = s.picked.filter(function (x) { return x !== null; }).length, last = s.list.length - 1;
    var html = head(title(s), t(study ? 'studyMode' : 'timedMode'), '#/mock/' + s.g) +
      '<div class="examtop"><span>' + t('question') + ' ' + (s.pos + 1) + ' ' + t('of') + ' ' + s.list.length +
      (q.sub ? ' · ' + esc(q.name) : '') + '</span>' +
      (s.ends ? '<b id="clock" role="timer">' + mmss(s.ends - Date.now()) + '</b>' : '') + '</div>' +
      '<div class="bar"><i style="width:' + (100 * answered / s.list.length) + '%"></i></div>' +
      '<p class="question">' + esc(q.q) + '</p><div class="options">' + q.options.map(function (o, i) {
        var cls = shown ? (o === q.answer ? 'right' : i === picked ? 'wrong' : '') : (i === picked ? 'chosen' : '');
        return '<button class="option ' + cls + '" data-x="pick" data-i="' + i + '" aria-pressed="' + (i === picked) + '"' +
          (shown ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join('') + '</div>';
    if (shown) {
      html += '<div class="feedback" role="status"><strong>' + (isRight(s, s.pos) ? t('correct') : t('wrong') + ' ' + esc(q.answer) + '.') +
        '</strong> ' + esc(q.why) + explain(s, q) + '</div>';
    }
    html += '<div class="examnav"><button class="btn ghost small" data-x="go" data-i="' + (s.pos - 1) + '"' + (s.pos ? '' : ' disabled') + '>‹ ' +
      t('prevQ') + '</button><button class="btn ghost small" data-x="flag">' + t(s.flags[s.pos] ? 'unflag' : 'flag') + '</button>' +
      '<button class="btn small" data-x="go" data-i="' + (s.pos + 1) + '"' + (s.pos < last ? '' : ' disabled') + '>' + t('next') + ' ›</button></div>' +
      '<div class="qgrid">' + s.list.map(function (x, i) {
        var cls = (s.picked[i] !== null ? 'done ' : '') + (s.flags[i] ? 'flag ' : '') + (i === s.pos ? 'now' : '');
        return '<button class="' + cls + '" data-x="go" data-i="' + i + '">' + (i + 1) + (s.flags[i] ? '*' : '') + '</button>';
      }).join('') + '</div><p class="center"><button class="btn sun" data-x="submit">' +
      (sure ? t('submitSure') + (answered < s.list.length ? ' (' + (s.list.length - answered) + ' ' + t('unanswered') + ')' : '') : t('submit')) +
      '</button></p>';
    return html;
  }
  function result(s) {
    var right = score(s), pct = Math.round(100 * right / s.list.length), path = s.g + '/' + s.id, check = s.id === 'check';
    return head(title(s), t(s.mode === 'study' ? 'studyMode' : 'timedMode'), '#/mock/' + s.g) +
      (s.late ? '<p class="hint" role="status">' + t('timeUp') + '</p>' : '') +
      '<div class="card result"><small>' + t('score') + '</small><b>' + right + ' / ' + s.list.length + '</b><p>' + pct + ' / 100 · ' +
      mmss(s.done - s.began) + '</p><p>' + t(pct >= 75 ? 'great' : pct >= 50 ? 'okay' : 'low') + '</p>' +
      (check ? '<p class="hint">' + t('checkNote') + '</p><a class="btn sun" href="#/register">' + t('register') + '</a> <a class="btn ghost" href="#/mock/' +
        s.g + '">' + t('mock') + '</a>' : '<a class="btn" href="#/mock/' + path + '">' + t('newExam') + '</a>') +
      '</div><h2>' + t(check ? 'bySubject' : 'byUnit') + '</h2><ul class="stack">' + byUnit(s).map(function (u) {
        var p = Math.round(100 * u.right / u.of), links = '';
        if (check) links = '<p><a class="btn small ghost" href="#/subject/' + s.g + '/' + u.sub + '">' + t('learn') + '</a></p>';
        else if (p < 60) {
          links = '<p><a class="btn small ghost" href="#/unit/' + path + '/' + u.unit + '">' + t('note') + '</a> <a class="btn small" href="#/practice/' +
            path + '/' + u.unit + '">' + t('practice') + '</a></p>';
        }
        return '<li class="card"><div class="examtop"><strong>' + esc(u.name) + '</strong><b>' + u.right + '/' + u.of + '</b></div>' +
          '<div class="bar"><i style="width:' + p + '%"></i></div>' + links + '</li>';
      }).join('') + '</ul><h2>' + t('review') + '</h2>' + s.list.map(function (q, i) {
        var ok = isRight(s, i);
        return '<details class="fold"><summary>' + (ok ? '✓ ' : '✗ ') + (i + 1) + '. ' + esc(q.q) + '</summary><p>' + t('yours') + ': ' +
          (s.picked[i] === null ? '—' : esc(q.options[s.picked[i]])) + '<br>' + t('rightAns') + ': <strong>' + esc(q.answer) +
          '</strong><br>' + esc(q.why) + '</p></details>';
      }).join('');
  }
  function tick() {
    var s = load(), clock = document.getElementById('clock'), focus = document.getElementById('focus');
    if (clock && s && !s.done && s.ends) {
      if (Date.now() >= s.ends) { finish(s, true); app.render(); return; }
      clock.textContent = mmss(s.ends - Date.now());
    } else if (focus && +store('focus') > Date.now()) focus.textContent = mmss(+store('focus') - Date.now());
    else { clearInterval(timer); timer = null; if (focus) app.render(true); }
  }
  function run() { if (!timer) timer = setInterval(tick, 1000); }
  function page(p) {
    if (p[1] !== 'now') {
      var g = +p[1];
      return p[2] && (ESI.units[g + ':' + p[2]] || []).length ? modes(g, p[2]) : chooser(p[1] === 'all' ? 0 : g || +store('grade'));
    }
    var s = load();
    if (!s) return chooser(+store('grade'));
    if (!s.done && s.ends && Date.now() >= s.ends) finish(s, true);
    if (s.done) return result(s);
    if (s.ends) run();
    return active(s);
  }

  /* ---------- progress ---------- */
  /* Average of the last three mock exams in each subject, out of 100: an estimate, not a prediction. */
  function estimate(g) {
    var log = store('mocks') || [], rows = subjectsWithUnits(g, streamOf(g)).map(function (id) {
      var mine = log.filter(function (m) { return m.g === g && m.id === id; }).slice(0, 3);
      return { id: id, value: mine.length ? Math.round(mine.reduce(function (n, m) { return n + 100 * m.right / m.of; }, 0) / mine.length) : null };
    });
    var tried = rows.filter(function (r) { return r.value !== null; });
    if (!tried.length) return '<p class="empty">' + t('noEstimate') + '</p>';
    var total = tried.reduce(function (n, r) { return n + r.value; }, 0);
    var lowest = tried.slice().sort(function (a, b) { return a.value - b.value; })[0];
    return '<div class="card result">' + (g >= 11 ? '<b>' + total + ' / ' + 100 * tried.length + '</b><p>' + tried.length + ' ' + t('of') + ' ' +
      rows.length + ' ' + t('subjectsTried') + '</p>' : '<b>' + Math.round(total / tried.length) + ' / 100</b>') +
      '<p class="hint">' + t('estimateNote') + '</p></div><ul class="stack">' + rows.map(function (r) {
        return '<li class="card"><div class="examtop"><strong>' + esc(sname(r.id)) + '</strong><b>' + (r.value === null ? '—' : r.value) + '</b></div>' +
          '<div class="bar"><i style="width:' + (r.value || 0) + '%"></i></div></li>';
      }).join('') + '</ul><p><a class="btn" href="#/mock/' + g + '/' + lowest.id + '">' + t('cheapest') + ': ' + esc(sname(lowest.id)) + '</a></p>';
  }
  function marksList() {
    var rows = (store('marks') || []).map(function (path) {
      var p = path.split('/'), u = (ESI.units[p[0] + ':' + p[1]] || [])[+p[2]];
      return u ? '<li class="card news"><div><strong>' + esc(u.title) + '</strong><small>' + esc(sname(p[1])) + ' · ' + t('grade') + ' ' + p[0] +
        '</small></div><a class="btn small" href="#/unit/' + path + '">' + t('note') + '</a></li>' : '';
    }).join('');
    return rows ? '<h2>' + t('saved') + '</h2><ul class="stack">' + rows + '</ul>' : '';
  }
  function progress() {
    var g = +store('grade'), html = head(t('progress'), t('deviceOnly')) + stats() + resumeCard();
    var xp = todayXp(), end = +store('focus') || 0, running = end > Date.now(), last = store('mocks') || [], weak;
    html += '<div class="card"><div class="examtop"><strong>' + t('goal') + '</strong><b>' + xp + ' / ' + GOAL + '</b></div><div class="bar"><i style="width:' +
      Math.min(100, xp) + '%"></i></div></div><h2>' + t('focus') + '</h2><p class="hint">' + t('focusText') + '</p><p>' +
      (running ? '<b id="focus" class="clockbig" role="timer">' + mmss(end - Date.now()) + '</b> <button class="btn ghost small" data-x="focusStop">' + t('stop') + '</button>' :
        (end ? '<span role="status">' + t('focusDone') + '</span> ' : '') + '<button class="btn" data-x="focus">' + t('startNow') + ' · 25 ' + t('minutes') + '</button>') + '</p>';
    if (running) run();
    if (ESI.grades.indexOf(g) >= 0) {
      weak = weakUnits(g);
      html += '<h2>' + t('estimate') + ' · ' + t('grade') + ' ' + g + '</h2>' + estimate(g) +
        '<h2>' + t('mastery') + '</h2><div class="rings">' + subjectsWithUnits(g, streamOf(g)).map(function (id) {
          var units = ESI.units[g + ':' + id], sum = 0;
          units.forEach(function (u, i) { sum += unitPct(g + '/' + id + '/' + i) || 0; });
          var m = Math.round(sum / units.length);
          return '<a class="card" href="#/mock/' + g + '/' + id + '"><span class="ring" style="--p:' + m + '"><b>' + m + '%</b></span>' +
            '<small>' + esc(sname(id)) + '</small></a>';
        }).join('') + '</div><h2>' + t('weak') + '</h2>' + (weak.length ? '<ul class="stack">' + weak.slice(0, 8).map(function (w) {
          return '<li class="card news"><div><strong>' + esc(w.title) + '</strong><small>' + esc(sname(w.id)) + ' · ' + w.pct +
            '%</small></div><a class="btn small" href="#/practice/' + w.path + '">' + t('practice') + '</a></li>';
        }).join('') + '</ul>' : '<p class="empty">' + t('nothingWeak') + '</p>');
    }
    html += marksList() + '<p class="center"><a class="btn sun" href="#/mock">' + t('quick') + '</a></p>';
    if (last.length) {
      html += '<h2>' + t('recent') + '</h2><ul class="stack">' + last.slice(0, 8).map(function (m) {
        return '<li class="card news"><strong>' + esc(sname(m.id)) + ' · ' + t('grade') + ' ' + m.g + '</strong><b>' + m.right + '/' + m.of + '</b></li>';
      }).join('') + '</ul>';
    }
    return html;
  }
  /* A nudge for the home page: the weakest unit of the student's grade. */
  function weakCard() {
    var w = weakUnits(+store('grade'))[0];
    return w ? '<a class="exam-banner" href="#/practice/' + w.path + '"><span><small>' + t('weak') + '</small><strong>' + esc(w.title) +
      '</strong></span><span class="count"><b>' + w.pct + '%</b></span></a>' : '';
  }
  function marked(path) { return (store('marks') || []).indexOf(path) >= 0; }

  function click(b) {
    var x = b.dataset.x, s, marks;
    if (x === 'stream') { store('stream', b.dataset.v); app.render(true); return; }
    if (x === 'start') { store('grade', +b.dataset.g); start(+b.dataset.g, b.dataset.id, b.dataset.v); location.hash = '#/mock/now'; return; }
    if (x === 'mark') {
      marks = (store('marks') || []).filter(function (m) { return m !== b.dataset.v; });
      if (!marked(b.dataset.v)) marks.unshift(b.dataset.v);
      store('marks', marks.slice(0, 50)); app.render(true); return;
    }
    if (x === 'focus') { store('focus', Date.now() + FOCUS); app.render(true); return; }
    if (x === 'focusStop') { store('focus', 0); app.render(true); return; }
    s = load();
    if (!s || s.done) return;
    if (x === 'pick') { s.picked[s.pos] = +b.dataset.i; sure = false; }
    else if (x === 'go') { s.pos = Math.max(0, Math.min(s.list.length - 1, +b.dataset.i)); sure = false; showOm = false; }
    else if (x === 'flag') s.flags[s.pos] = !s.flags[s.pos];
    else if (x === 'om') showOm = !showOm;
    else if (x === 'submit') {
      if (!sure) sure = true;
      else { sure = false; finish(s); app.render(); return; }
    }
    save(s); app.render(true);
  }

  return { page: page, checkPage: checkPage, progress: progress, click: click, record: record, setUnit: setUnit, stats: stats, resumeCard: resumeCard, weakCard: weakCard, marked: marked };
};
