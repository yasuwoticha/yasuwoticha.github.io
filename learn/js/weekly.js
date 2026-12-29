/* Weekly practice and timed exams: one unit a week.
   Practice has hints and explains each answer at once. An exam is timed and explains at the end.
   A web page cannot stop screenshots or a second camera. An exam here hides itself when the student leaves it,
   blocks copying and printing, and stamps the student's name on every question. */
ESI.weekly = (function () {
  'use strict';
  var C = window.ESI_CONFIG, view = document.getElementById('view');
  var SIZE = 15, SECONDS_EACH = 60, MAX_LEAVES = 3;
  var run = null, timer = null;  // the practice or exam going on

  var W = {
    title: ['Weekly practice and exams', 'Shaakala fi qormaata torbanii'],
    intro: ['One unit each week: practise first, then sit the timed exam.', 'Torbanitti boqonnaa tokko: dursa shaakali, sana booda qormaata sa\'aatii qabu fudhadhu.'],
    week: ['Week', 'Torban'], now: ['This week', 'Torban kana'], questions: ['questions', 'gaaffiiwwan'],
    practice: ['Practise', 'Shaakali'], exam: ['Timed exam', 'Qormaata sa\'aatii'], best: ['Best', 'Ol\'aanaa'],
    hint: ['Show a hint', 'Gorsa agarsiisi'], halved: ['Two wrong answers are removed. Read the unit note if you are still unsure.', 'Deebiiwwan dogoggoraa lama haqamaniiru. Yoo shakkite yaadannoo boqonnaa dubbisi.'],
    right: ['Correct.', 'Sirrii.'], wrong: ['Not quite. The answer is:', 'Miti. Deebiin:'],
    next: ['Next', 'Itti aanu'], prev: ['Previous', 'Kan duraa'], finish: ['Finish', 'Xumuri'],
    submit: ['Submit exam', 'Qormaata galchi'], sure: ['Tap again to submit', 'Galchuuf irra deebi\'ii tuqi'],
    fromFile: ['From the file:', 'Faayilii irraa:'], own: ['Written for this site', 'Marsariitii kanaaf kan qophaa\'e'],
    fixed: ['The answer printed in the file looked wrong, so it was corrected. Ask your teacher if unsure.', 'Deebiin faayilii irratti barreeffame dogoggora waan fakkaateef sirreeffameera. Yoo shakkite barsiisaa gaafadhu.'],
    checking: ['Hints, answers and explanations were written with AI help and still need a teacher\'s check.', 'Gorsi, deebiin fi ibsi gargaarsa AI\'n kan barreeffaman yoo ta\'u, mirkaneessa barsiisaa barbaadu.'],
    rulesTitle: ['Before you start', 'Jalqabuu kee dura'],
    rules: ['questions, one minute each. Stay on this screen: the exam hides if you leave, and leaving 3 times submits it. Copying and printing are off, and your name is on every question.', 'gaaffiiwwan, tokkoon tokkoof daqiiqaa tokko. Fuula kana irra turi: yoo baate qormaatni ni dhokfama, yeroo 3 yoo baate ofumaan galfama. Waraabuu fi maxxansuun hin danda\'amu, maqaan kees gaaffii hunda irratti argama.'],
    start: ['Start the exam', 'Qormaata jalqabi'],
    hidden: ['The exam is hidden because you left it.', 'Qormaata irraa waan baateef dhokfameera.'],
    left: ['Times you left:', 'Yeroo baate:'], back: ['Return to the exam', 'Qormaatatti deebi\'i'],
    score: ['Score', 'Qabxii'], review: ['Answers and explanations', 'Deebiiwwanii fi ibsa'], yours: ['Your answer', 'Deebii kee'],
    again: ['Try again', 'Irra deebi\'ii yaali'], list: ['All weeks', 'Torban hunda'],
    none: ['not answered', 'hin deebifamne']
  };
  function t(k) { return W[k][ESI.lang === 'om' ? 1 : 0]; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function subjectName(key) {
    var p = key.split(':');
    return ESI.subjects[p[1]][ESI.lang === 'om' ? 1 : 0] + ' · ' + (ESI.lang === 'om' ? 'Kutaa ' : 'Grade ') + p[0];
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  /* The unit's own questions from the site, then those copied from the study files. */
  function pool(key, n) {
    var unit = ESI.units[key][n];
    var own = unit.questions.map(function (q) { return { q: q[0], o: q.slice(1, 5), a: 0, h: '', e: q[5], s: '' }; });
    return own.concat((ESI.bank[key] || {})[n + 1] || []);
  }
  /* A week needs a full exam's worth of questions; the small extra sets stay under Lessons. */
  function weekUnits(key) { return ESI.units[key].filter(function (u, i) { return pool(key, i).length >= SIZE; }); }
  function deal(list) {
    return list.map(function (item) {
      var options = shuffle(item.o);
      return { item: item, q: item.q, options: options, answer: options.indexOf(item.o[item.a]), picked: null, hint: false, removed: [] };
    });
  }
  function scores() {
    try { return JSON.parse(localStorage.getItem(ESI.auth.key('weekly'))) || {}; } catch (e) { return {}; }
  }
  function keep(id, pct) {
    var all = scores();
    if (!(all[id] >= pct)) { all[id] = pct; localStorage.setItem(ESI.auth.key('weekly'), JSON.stringify(all)); }
  }
  function thisWeek(count) {
    var p = String(ESI.programme.start).split('-'), start = new Date(+p[0], p[1] - 1, +p[2]);
    return (((Math.floor((Date.now() - start) / 6048e5) % count) + count) % count);
  }

  /* ---------- the lists ---------- */
  function sets() {
    var keys = Object.keys(ESI.bank);
    var grades = keys.map(function (k) { return +k.split(':')[0]; }).filter(function (g, i, all) { return all.indexOf(g) === i; })
      .sort(function (x, y) { return x - y; });
    return '<a class="back" href="#/">\u2039</a><h1>' + t('title') + '</h1><p class="sub">' + t('intro') + '</p>' + grades.map(function (g) {
      return '<h2>' + (ESI.lang === 'om' ? 'Kutaa ' : 'Grade ') + g + '</h2><div class="grid">' + keys.filter(function (k) { return +k.split(':')[0] === g; }).map(function (key) {
        var total = weekUnits(key).reduce(function (sum, u) { return sum + pool(key, ESI.units[key].indexOf(u)).length; }, 0);
        return '<a class="card subject" href="#/weekly/' + key + '"><span><strong>' + esc(subjectName(key).split(' \u00b7 ')[0]) + '</strong><small>' +
          total + ' ' + t('questions') + '</small></span></a>';
      }).join('') + '</div>';
    }).join('') + '<p class="hint">' + t('checking') + '</p>';
  }
  function weeks(key) {
    var units = weekUnits(key), current = thisWeek(units.length), best = scores();
    return '<a class="back" href="#/weekly">‹ ' + t('list') + '</a><h1>' + esc(subjectName(key)) + '</h1><ul class="stack">' + units.map(function (u) {
      var i = ESI.units[key].indexOf(u), id = key + '/' + i, done = best[id + '/exam'];
      return '<li class="card unit' + (i === current ? ' now' : '') + '"><strong>' + t('week') + ' ' + (i + 1) + (i === current ? ' · ' + t('now') : '') +
        '</strong><p>' + esc(u.title) + '<br><small>' + pool(key, i).length + ' ' + t('questions') +
        (done !== undefined ? ' · ' + t('best') + ' ' + done + '%' : '') + '</small></p><span><a class="btn small ghost" href="#/weekly/' + id +
        '/practice">' + t('practice') + '</a><a class="btn small" href="#/weekly/' + id + '/exam">' + t('exam') + '</a></span></li>';
    }).join('') + '</ul><p class="hint">' + t('checking') + '</p>';
  }

  /* ---------- one practice or exam ---------- */
  function begin(key, n, mode) {
    var list = shuffle(pool(key, n));
    if (mode === 'exam') list = list.slice(0, SIZE);
    run = { key: key, n: n, mode: mode, id: key + '/' + n + '/' + mode, list: deal(list), at: 0, done: false, leaves: 0, covered: false, sure: false, ends: 0 };
    if (mode === 'exam') {
      run.ends = Date.now() + list.length * SECONDS_EACH * 1000;
      clearInterval(timer);
      timer = setInterval(tick, 500);
    }
  }
  function clock() {
    var s = Math.max(0, Math.round((run.ends - Date.now()) / 1000));
    return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2);
  }
  function tick() {
    if (!inExam()) return clearInterval(timer);
    if (Date.now() >= run.ends) return finish();
    var el = document.getElementById('wclock');
    if (el) el.textContent = clock();
  }
  function inExam() { return !!run && run.mode === 'exam' && !run.done; }
  function finish() {
    run.done = true;
    run.covered = false;
    clearInterval(timer);
    var right = run.list.filter(function (x) { return x.picked === x.answer; }).length;
    run.right = right;
    keep(run.id, Math.round(100 * right / run.list.length));
    ESI.render();
  }
  function source(item) {
    return '<p class="hint">' + (item.s ? t('fromFile') + ' ' + esc(item.s) : t('own')) + (item.fix ? '<br>' + t('fixed') : '') + '</p>';
  }
  function title() {
    return esc(subjectName(run.key)) + ' · ' + t('week') + ' ' + (run.n + 1) + ' · ' + t(run.mode === 'exam' ? 'exam' : 'practice');
  }
  function stamp() {
    var mark = esc(ESI.auth.name() + ' · ' + new Date().toLocaleString('en-GB'));
    return '<div class="stamp" aria-hidden="true">' + new Array(9).join('<span>' + mark + '</span>') + '</div>';
  }
  function question() {
    var x = run.list[run.at], exam = run.mode === 'exam', shown = !exam && x.picked !== null;
    var html = '<a class="back" href="#/weekly/' + run.key + '">‹ ' + t('list') + '</a><h2>' + title() + '</h2><div class="examtop"><strong>' +
      (run.at + 1) + ' / ' + run.list.length + '</strong>' + (exam ? '<b id="wclock" class="clock" role="timer">' + clock() + '</b>' : '') + '</div>' +
      '<div class="bar"><i style="width:' + (100 * run.at / run.list.length) + '%"></i></div><div class="qbox"><p class="question">' + esc(x.q) +
      '</p><div class="options">' + x.options.map(function (o, i) {
        if (x.removed.indexOf(i) >= 0) return '';
        var cls = shown ? (i === x.answer ? 'right' : i === x.picked ? 'wrong' : '') : '';
        return '<button class="option ' + cls + '" data-w="pick" data-i="' + i + '" aria-pressed="' + (i === x.picked) + '"' +
          (shown ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join('') + '</div>' + (exam ? stamp() : '') + '</div>';
    if (exam) {
      return html + '<div class="examnav"><button class="btn ghost small" data-w="prev"' + (run.at ? '' : ' disabled') + '>‹ ' + t('prev') +
        '</button><button class="btn small" data-w="next"' + (run.at < run.list.length - 1 ? '' : ' disabled') + '>' + t('next') + ' ›</button></div>' +
        '<p class="center"><button class="btn sun" data-w="submit">' + t(run.sure ? 'sure' : 'submit') + '</button></p>';
    }
    if (!shown) {
      html += x.hint ? '<p class="feedback">' + esc(x.item.h || t('halved')) + '</p>' : '<p><button class="btn ghost small" data-w="hint">' + t('hint') + '</button></p>';
    } else {
      html += '<div class="feedback" role="status"><strong>' + (x.picked === x.answer ? t('right') : t('wrong') + ' ' + esc(x.options[x.answer])) +
        '</strong> ' + esc(x.item.e) + '</div>' + source(x.item) + '<button class="btn" data-w="next">' + t(run.at < run.list.length - 1 ? 'next' : 'finish') + '</button>';
    }
    return html;
  }
  function result() {
    var pct = Math.round(100 * run.right / run.list.length);
    return '<a class="back" href="#/weekly/' + run.key + '">‹ ' + t('list') + '</a><h2>' + title() + '</h2><div class="card result"><small>' + t('score') +
      '</small><b>' + run.right + ' / ' + run.list.length + '</b><p>' + pct + '%' + (run.mode === 'exam' ? ' · ' + t('left') + ' ' + run.leaves : '') +
      '</p><button class="btn" data-w="again">' + t('again') + '</button></div>' +
      (run.mode === 'exam' ? '<h2>' + t('review') + '</h2>' + run.list.map(function (x, i) {
        return '<details class="fold"><summary>' + (x.picked === x.answer ? '✓ ' : '✗ ') + (i + 1) + '. ' + esc(x.q) + '</summary><p>' + t('yours') + ': ' +
          (x.picked === null ? t('none') : esc(x.options[x.picked])) + '<br><strong>' + esc(x.options[x.answer]) + '</strong><br>' + esc(x.item.e) +
          (x.item.h ? '<br><small>' + esc(x.item.h) + '</small>' : '') + '</p>' + source(x.item) + '</details>';
      }).join('') : '');
  }
  function cover() {
    return '<div class="card result"><p><strong>' + t('hidden') + '</strong></p><p>' + t('left') + ' ' + run.leaves + ' / ' + MAX_LEAVES +
      '</p><button class="btn" data-w="return">' + t('back') + '</button></div>';
  }

  /* #/weekly, #/weekly/12:biology, #/weekly/12:biology/0/practice or /exam */
  function page(p) {
    var key = p[1], n = +p[2], mode = p[3];
    if (!ESI.bank[key]) return sets();
    if (!(ESI.units[key] || [])[n] || (mode !== 'practice' && mode !== 'exam')) return weeks(key);
    var id = key + '/' + n + '/' + mode;
    if (!run || run.id !== id || run.user !== ESI.auth.current()) {
      if (mode === 'exam') {
        run = null;
        return '<a class="back" href="#/weekly/' + key + '">‹ ' + t('list') + '</a><h1>' + t('rulesTitle') + '</h1><p>' +
          Math.min(SIZE, pool(key, n).length) + ' ' + t('rules') + '</p><button class="btn sun" data-w="start">' + t('start') + '</button>';
      }
      begin(key, n, mode);
      run.user = ESI.auth.current();
    }
    return run.done ? result() : run.covered ? cover() : question();
  }
  /* Called after every redraw: the lock is on only while an exam is running on screen. */
  function sync() {
    var on = inExam() && location.hash === '#/weekly/' + run.id && !!ESI.auth.current();
    if (inExam() && !on) { run = null; clearInterval(timer); }  // leaving the exam page ends the attempt
    document.body.classList.toggle('exam-lock', on);
  }

  view.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-w]');
    if (!b) return;
    var act = b.dataset.w;
    if (act === 'start') {
      var p = location.hash.slice(2).split('/');
      begin(p[1], +p[2], 'exam');
      run.user = ESI.auth.current();
      return ESI.render();
    }
    if (!run) return;
    var x = run.list[run.at];
    if (act !== 'submit') run.sure = false;
    if (act === 'pick') {
      x.picked = +b.dataset.i;
    } else if (act === 'hint') {
      x.hint = true;
      if (!x.item.h) {
        x.removed = shuffle(x.options.map(function (o, i) { return i; }).filter(function (i) { return i !== x.answer; })).slice(0, 2);
      }
    } else if (act === 'prev') {
      run.at--;
    } else if (act === 'next') {
      if (run.at < run.list.length - 1) run.at++;
      else return finish();
    } else if (act === 'submit') {
      if (!run.sure) run.sure = true;
      else return finish();
    } else if (act === 'return') {
      run.covered = false;
    } else if (act === 'again') {
      run = null;
    }
    ESI.render(true);
  });

  /* ---------- while an exam runs ---------- */
  function leave() {
    if (!inExam() || run.covered) return;
    run.covered = true;
    run.leaves++;
    if (run.leaves >= MAX_LEAVES) finish(); else ESI.render(true);
  }
  window.addEventListener('blur', leave);
  document.addEventListener('visibilitychange', function () { if (document.hidden) leave(); });
  ['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'].forEach(function (type) {
    document.addEventListener(type, function (e) { if (inExam()) e.preventDefault(); });
  });
  document.addEventListener('keydown', function (e) {
    if (!inExam()) return;
    if (e.key === 'PrintScreen') return leave();
    if ((e.ctrlKey || e.metaKey) && /^[cpsxu]$/i.test(e.key)) e.preventDefault();
  });
  window.addEventListener('beforeunload', function (e) { if (inExam()) e.preventDefault(); });

  return { page: page, sync: sync };
})();
