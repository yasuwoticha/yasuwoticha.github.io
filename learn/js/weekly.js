/* Weekly practice and timed exams: one unit a week.
   Practice has hints and explains each answer at once. An exam is timed and explains at the end.
   A web page cannot stop screenshots or a second camera. An exam here hides itself when the student leaves it,
   blocks copying and printing, and stamps the student's name on every question. */
ESI.weekly = (function () {
  'use strict';
  var C = window.ESI_CONFIG, view = document.getElementById('view');
  var run = null, timer = null;   // the practice or exam going on
  var choose = null, grade = 0;   // the unit whose answer style is being picked, and the grade tab
  // What the owner allows. control.json replaces these; admin.html writes that file.
  var rules = { notice: '', noticeOm: '', practice: true, exams: true, showAnswers: true, downloads: true,
    examQuestions: 15, secondsPerQuestion: 60, maxLeaves: 3, closed: [] };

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
    checking: ['If an answer looks wrong, check it with your teacher.', 'Deebiin dogoggora yoo fakkaate barsiisaa kee wajjin mirkaneessi.'],
    rulesTitle: ['Before you start', 'Jalqabuu kee dura'],
    rules: ['questions. Stay on this screen: the exam hides if you leave, and leaving too often submits it. Copying and printing are off, and your name is on every question.', 'gaaffiiwwan. Fuula kana irra turi: yoo baate qormaatni ni dhokfama, irra deddeebitee yoo baate ofumaan galfama. Waraabuu fi maxxansuun hin danda\'amu, maqaan kees gaaffii hunda irratti argama.'],
    start: ['Start the exam', 'Qormaata jalqabi'],
    hidden: ['The exam is hidden because you left it.', 'Qormaata irraa waan baateef dhokfameera.'],
    left: ['Times you left:', 'Yeroo baate:'], back: ['Return to the exam', 'Qormaatatti deebi\'i'],
    score: ['Score', 'Qabxii'], review: ['Answers and explanations', 'Deebiiwwanii fi ibsa'], yours: ['Your answer', 'Deebii kee'],
    again: ['Try again', 'Irra deebi\'ii yaali'], list: ['All weeks', 'Torban hunda'],
    none: ['not answered', 'hin deebifamne'],
    unit: ['Unit', 'Boqonnaa'], begin: ['Start', 'Jalqabi'], question: ['Question', 'Gaaffii'], answered: ['answered', 'deebifame'],
    style: ['Answer style', 'Akkaataa deebii'], atOnce: ['See each answer at once', 'Deebii isaa battalumatti laali'],
    atOnceNote: ['Practice with hints, no timer.', 'Gorsa waliin shaakali, sa\'aatiin hin jiru.'],
    after: ['See answers after you finish', 'Deebii isaa erga xumurtee booda laali'], afterNote: ['Timed exam.', 'Qormaata sa\'aatii qabu.'],
    close: ['Close', 'Cufi'], closed: ['Closed by the teacher', 'Barsiisaan cufameera'], why: ['Explanation:', 'Ibsa:'],
    finishExam: ['Finish exam', 'Qormaata xumuri'], hidden2: ['The teacher has hidden the answers for now.', 'Barsiisaan yeroodhaaf deebiiwwan dhoksaniiru.'],
    minutes: ['minutes', 'daqiiqaa']
  };
  function t(k) { return W[k][ESI.lang === 'om' ? 1 : 0]; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function subjectName(key) {
    var p = key.split(':');
    return ESI.subjects[p[1]][ESI.lang === 'om' ? 1 : 0] + ' · ' + gradeWord(+p[0]);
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
    var own = unit.questions.map(function (q) { return { q: q[0], o: q.slice(1, 5).filter(Boolean), a: 0, h: '', e: q[5], s: '' }; });
    return own.concat((ESI.bank[key] || {})[n + 1] || []);
  }
  /* A week needs a full exam's worth of questions; the small extra sets stay under Lessons. */
  function weekUnits(key) { return ESI.units[key].filter(function (u, i) { return pool(key, i).length >= 15; }); }
  function isClosed(key, n) { return rules.closed.indexOf(key) >= 0 || rules.closed.indexOf(key + '/' + (n + 1)) >= 0; }
  function limit(v, low, high) { return Math.min(high, Math.max(low, Math.round(+v) || low)); }
  function examSize(key, n) { return Math.min(limit(rules.examQuestions, 5, 100), pool(key, n).length); }
  function examSeconds(key, n) { return examSize(key, n) * limit(rules.secondsPerQuestion, 10, 600); }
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

  /* Many unit titles already begin with their number. */
  function unitName(key, n) {
    var title = ESI.units[key][n].title;
    return /^(boqonnaa|unit|chapter)\b/i.test(title) ? title : t('unit') + ' ' + (n + 1) + ' - ' + title;
  }

  /* ---------- the lists ---------- */
  function head1(title, sub) { return '<div class="wk-head"><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>'; }
  function gradeWord(g) {
    if (g === 100) return ESI.lang === 'om' ? 'Barnoota Islaamaa' : 'Islamic studies';
    return (ESI.lang === 'om' ? 'Kutaa ' : 'Grade ') + g;
  }
  function sets(wanted) {
    var keys = Object.keys(ESI.bank);
    var grades = keys.map(function (k) { return +k.split(':')[0]; }).filter(function (g, i, all) { return all.indexOf(g) === i; })
      .sort(function (x, y) { return x - y; });
    grade = grades.indexOf(wanted) >= 0 ? wanted : grades.indexOf(grade) >= 0 ? grade : grades[0];
    return '<a class="back" href="#/">‹</a>' + head1(t('title'), t('intro')) + '<div class="wk-tabs">' + grades.map(function (g) {
      return '<a href="#/weekly/g' + g + '"' + (g === grade ? ' aria-current="page"' : '') + '>' + gradeWord(g) + '</a>';
    }).join('') + '</div><div class="wk-subjects">' + keys.filter(function (k) { return +k.split(':')[0] === grade; }).map(function (key) {
      var units = weekUnits(key), total = units.reduce(function (sum, u) { return sum + pool(key, ESI.units[key].indexOf(u)).length; }, 0);
      if (!total) return '<div class="card wk-sub"><strong>' + esc(subjectName(key).split(' · ')[0]) + '</strong><small>' +
        (ESI.lang === 'om' ? 'Dhihootti dabalama' : 'Coming soon') + '</small></div>';
      return '<a class="card wk-sub" href="#/weekly/' + key + '"><strong>' + esc(subjectName(key).split(' · ')[0]) + '</strong><small>' +
        total + ' ' + t('questions') + '</small><span class="btn small">' + t('begin') + '</span></a>';
    }).join('') + '</div><p class="hint">' + t('checking') + '</p>';
  }
  function weeks(key) {
    var units = weekUnits(key), current = thisWeek(units.length), best = scores(), g = +key.split(':')[0];
    var html = '<a class="back" href="#/weekly/g' + g + '">‹ ' + gradeWord(g) + '</a>' + head1(esc(subjectName(key))) + '<ul class="stack">' + units.map(function (u) {
      var i = ESI.units[key].indexOf(u), done = best[key + '/' + i + '/exam'], shut = isClosed(key, i);
      var read = g === 100 && u.note.length > 200 ? '<a class="btn small ghost" href="#/unit/100/' + key.split(':')[1] + '/' + i + '">📖 ' +
        (ESI.lang === 'om' ? 'Dubbisi' : 'Read the note') + '</a>' : '';
      return '<li><button class="card wk-unit' + (i === current ? ' now' : '') + '" data-w="choose" data-n="' + i + '"' + (shut ? ' disabled' : '') + '><span><strong>' +
        esc(unitName(key, i)) + '</strong><small>' + (shut ? t('closed') : pool(key, i).length + ' ' + t('questions') + ' · ' + t('week') + ' ' + (i + 1) +
        (i === current ? ' · ' + t('now') : '') + (done !== undefined ? ' · ' + t('best') + ' ' + done + '%' : '')) + '</small></span><b>' + (shut ? '🔒' : '›') + '</b></button>' + read + '</li>';
    }).join('') + '</ul><p class="hint">' + t('checking') + '</p>';
    return html + (choose && choose.key === key ? sheet(key, choose.n) : '');
  }
  function sheet(key, n) {
    function mode(name, open, label, note) {
      var inside = '<strong>' + label + (open ? '' : ' 🔒') + '</strong><small>' + (open ? note : t('closed')) + '</small>';
      return open ? '<a class="card wk-mode" href="#/weekly/' + key + '/' + n + '/' + name + '">' + inside + '</a>'
        : '<div class="card wk-mode" aria-disabled="true">' + inside + '</div>';
    }
    return '<div class="wk-sheet" role="dialog" aria-modal="true" aria-label="' + t('style') + '"><div class="card"><h2>' + t('style') + '</h2><p class="hint">' +
      esc(subjectName(key)) + ' · ' + t('unit') + ' ' + (n + 1) + '</p>' + mode('practice', rules.practice, t('atOnce'), t('atOnceNote')) +
      mode('exam', rules.exams, t('after'), t('afterNote') + ' ' + examSize(key, n) + ' ' + t('questions') + ', ' + Math.ceil(examSeconds(key, n) / 60) + ' ' + t('minutes') + '.') +
      '<p class="center"><button class="btn ghost small" data-w="close">' + t('close') + '</button></p></div></div>';
  }

  /* ---------- one practice or exam ---------- */
  function begin(key, n, mode) {
    var list = shuffle(pool(key, n));
    if (mode === 'exam') list = list.slice(0, examSize(key, n));
    run = { key: key, n: n, mode: mode, id: key + '/' + n + '/' + mode, list: deal(list), done: false, leaves: 0, covered: false, sure: false, ends: 0 };
    if (mode === 'exam') {
      run.ends = Date.now() + examSeconds(key, n) * 1000;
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
    run.right = run.list.filter(function (x) { return x.picked === x.answer; }).length;
    keep(run.id, Math.round(100 * run.right / run.list.length));
    ESI.render();
  }
  function source(item) {
    return '<p class="hint">' + (item.s ? t('fromFile') + ' ' + esc(item.s) : t('own')) + (item.fix ? '<br>' + t('fixed') : '') + '</p>';
  }
  function titleBar() {
    return head1(esc(subjectName(run.key)), esc(unitName(run.key, run.n)) + ' · ' + t(run.mode === 'exam' ? 'exam' : 'practice'));
  }
  function stamp() {
    var mark = esc(ESI.auth.name() + ' · ' + new Date().toLocaleString('en-GB'));
    return '<div class="stamp" aria-hidden="true">' + new Array(4).join('<span>' + mark + '</span>') + '</div>';
  }
  /* One question. In practice it opens up as soon as it is answered; in an exam only afterwards. */
  function card(x, i) {
    var exam = run.mode === 'exam', shown = run.done ? true : !exam && x.picked !== null, letter = function (j) { return 'ABCD'.charAt(j) + '. '; };
    var html = '<section class="card qbox wk-q"><div class="wk-qtop"><span>' + t('question') + ' ' + (i + 1) + ' · ' + (i + 1) + '/' + run.list.length +
      '</span><span aria-hidden="true">' + (x.picked === null ? '○' : '●') + '</span></div><p class="question">' + esc(x.q) + '</p><div class="options">' +
      x.options.map(function (o, j) {
        if (x.removed.indexOf(j) >= 0) return '';
        var cls = shown ? (j === x.answer ? ' right' : j === x.picked ? ' wrong' : '') : '';
        return '<button class="option' + cls + '" data-w="pick" data-q="' + i + '" data-i="' + j + '" aria-pressed="' + (j === x.picked) + '"' +
          (shown ? ' disabled' : '') + '>' + letter(j) + esc(o) + '</button>';
      }).join('') + '</div>';
    if (shown) {
      html += '<div class="feedback"><strong>' + (x.picked === x.answer ? t('right') : (x.picked === null ? t('none') + '. ' : '') + t('wrong') + ' ' + letter(x.answer) + esc(x.options[x.answer])) +
        '</strong><br>' + t('why') + ' ' + esc(x.item.e) + source(x.item) + '</div>';
    } else if (!exam) {
      html += x.hint ? '<p class="feedback">' + esc(x.item.h || t('halved')) + '</p>' : '<button class="btn ghost small" data-w="hint" data-q="' + i + '">' + t('hint') + '</button>';
    }
    return html + (exam && !run.done ? stamp() : '') + '</section>';
  }
  function answered() { return run.list.filter(function (x) { return x.picked !== null; }).length; }
  function questions() {
    var exam = run.mode === 'exam';
    return '<a class="back" href="#/weekly/' + run.key + '">‹ ' + t('list') + '</a>' + titleBar() +
      '<div class="wk-count"><span>' + run.list.length + ' ' + t('questions') + '</span><span>' + answered() + ' ' + t('answered') + '</span></div>' +
      run.list.map(card).join('') + '<div class="wk-foot">' + (exam ? '<b id="wclock" class="clock" role="timer">' + clock() + '</b>' : '') +
      '<button class="btn" data-w="submit">✓ ' + t(run.sure ? 'sure' : exam ? 'finishExam' : 'finish') + '</button></div>';
  }
  function result() {
    var pct = Math.round(100 * run.right / run.list.length), exam = run.mode === 'exam';
    return '<a class="back" href="#/weekly/' + run.key + '">‹ ' + t('list') + '</a>' + titleBar() + '<div class="card result"><small>' + t('score') +
      '</small><b>' + run.right + ' / ' + run.list.length + '</b><p>' + pct + '%' + (exam ? ' · ' + t('left') + ' ' + run.leaves : '') +
      '</p><button class="btn" data-w="again">' + t('again') + '</button></div>' +
      (!exam ? '' : rules.showAnswers ? '<h2>' + t('review') + '</h2>' + run.list.map(card).join('') : '<p class="hint">' + t('hidden2') + '</p>');
  }
  function cover() {
    return '<div class="card result"><p><strong>' + t('hidden') + '</strong></p><p>' + t('left') + ' ' + run.leaves + ' / ' + limit(rules.maxLeaves, 1, 20) +
      '</p><button class="btn" data-w="return">' + t('back') + '</button></div>';
  }

  /* #/weekly, #/weekly/g9, #/weekly/12:biology, #/weekly/12:biology/0/practice or /exam */
  function page(p) {
    var key = p[1], n = +p[2], mode = p[3];
    if (!ESI.bank[key]) return sets(key && key.charAt(0) === 'g' ? +key.slice(1) : 0);
    grade = +key.split(':')[0];
    if (mode) choose = null;
    if (!(ESI.units[key] || [])[n] || (mode !== 'practice' && mode !== 'exam')) return weeks(key);
    var id = key + '/' + n + '/' + mode;
    var going = run && run.id === id && run.user === ESI.auth.current();
    if (!going) {
      if (isClosed(key, n) || !(mode === 'exam' ? rules.exams : rules.practice)) return weeks(key);
      if (mode === 'exam') {
        run = null;
        return '<a class="back" href="#/weekly/' + key + '">‹ ' + t('list') + '</a>' + head1(t('rulesTitle')) + '<p>' +
          examSize(key, n) + ' ' + t('rules') + ' (' + Math.ceil(examSeconds(key, n) / 60) + ' ' + t('minutes') + ')</p><button class="btn" data-w="start">' + t('start') + '</button>';
      }
      begin(key, n, mode);
      run.user = ESI.auth.current();
    }
    return run.done ? result() : run.covered ? cover() : questions();
  }
  function notice() {
    var text = (ESI.lang === 'om' && rules.noticeOm) || rules.notice;
    return text && !inExam() ? '<p class="wk-notice" role="status">' + esc(text) + '</p>' : '';
  }
  /* Called after every redraw: the look follows the page, and the lock is on only while an exam is on screen. */
  function sync() {
    var here = !!ESI.auth.current() && location.hash.indexOf('#/weekly') === 0;
    var on = !!run && here && location.hash === '#/weekly/' + run.id;
    if (inExam() && !on) { run = null; clearInterval(timer); }  // leaving the exam page ends the attempt
    if (!here) choose = null;
    document.body.classList.toggle('wk', here);
    document.body.classList.toggle('wk-run', !!run && on && !run.done);
    document.body.classList.toggle('exam-lock', inExam() && on);
  }

  view.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-w]');
    if (!b) {
      if (choose && e.target.classList.contains('wk-sheet')) { choose = null; ESI.render(true); }
      return;
    }
    var act = b.dataset.w, p = location.hash.slice(2).split('/');
    if (act === 'choose') { choose = { key: p[1], n: +b.dataset.n }; return ESI.render(true); }
    if (act === 'close') { choose = null; return ESI.render(true); }
    if (act === 'start') {
      begin(p[1], +p[2], 'exam');
      run.user = ESI.auth.current();
      return ESI.render();
    }
    if (!run) return;
    var x = run.list[+b.dataset.q];
    if (act !== 'submit') run.sure = false;
    if (act === 'pick') {
      x.picked = +b.dataset.i;
    } else if (act === 'hint') {
      x.hint = true;
      if (!x.item.h) {
        x.removed = shuffle(x.options.map(function (o, i) { return i; }).filter(function (i) { return i !== x.answer; })).slice(0, Math.min(2, x.options.length - 2));
      }
    } else if (act === 'submit') {
      // an exam, and a practice with questions left, ask for a second tap
      if (!run.sure && (run.mode === 'exam' || answered() < run.list.length)) run.sure = true;
      else return finish();
    } else if (act === 'return') {
      run.covered = false;
    } else if (act === 'again') {
      run = null;
    }
    ESI.render(true);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && choose) { choose = null; ESI.render(true); }
  });

  /* ---------- while an exam runs ---------- */
  function leave() {
    if (!inExam() || run.covered) return;
    run.covered = true;
    run.leaves++;
    if (run.leaves >= limit(rules.maxLeaves, 1, 20)) finish(); else ESI.render(true);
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

  // The owner's choices, read fresh each visit (the saved copy is used when offline).
  fetch('control.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (set) {
    if (!set) return;
    Object.keys(rules).forEach(function (k) {
      if (typeof set[k] === typeof rules[k] && Array.isArray(set[k]) === Array.isArray(rules[k])) rules[k] = set[k];
    });
    if (!rules.downloads) ESI.files = {};
    if (ESI.render && ESI.auth.current()) ESI.render(true);
  }).catch(function () {});

  return { page: page, sync: sync, notice: notice };
})();
