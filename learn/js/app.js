(function () {
  'use strict';
  var C = window.ESI_CONFIG, view = document.getElementById('view');
  var IN_APP = location.hostname === 'appassets.androidplatform.net';

  /* ---------- small helpers ---------- */
  function store(key, value) {
    try {
      if (value === undefined) return JSON.parse(localStorage.getItem(ESI.auth.key(key)));
      localStorage.setItem(ESI.auth.key(key), JSON.stringify(value));
    } catch (e) { return null; }
  }
  var lang = store('lang') === 'om' ? 'om' : 'en';
  function t(k) { return ESI.words[k][lang === 'om' ? 1 : 0]; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\/[^\s"'<>]+$/i.test(u || '') ? u : ''; }
  function ext(url, label, cls) {
    return '<a class="btn ' + (cls || '') + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + '</a>';
  }
  function sname(id) { return id === 'programming' ? t('programming') : ESI.subjects[id][lang === 'om' ? 1 : 0]; }
  function badge(id) {
    var s = ESI.subjects[id] || [0, 0, '#0e4f4a', '</>'];
    return '<span class="badge" style="--c:' + s[2] + '">' + esc(s[3]) + '</span>';
  }
  function head(title, sub, back) {
    return (back ? '<a class="back" href="' + back + '">‹ ' + t('back') + '</a>' : '') +
      '<h1>' + esc(title) + '</h1>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '');
  }

  /* Plain text notes: "## " heading, "- " bullet, "= " formula. */
  function rich(text) {
    var out = [], list = false;
    text.split('\n').forEach(function (line) {
      var bullet = line.indexOf('- ') === 0;
      if (bullet && !list) out.push('<ul>');
      if (!bullet && list) out.push('</ul>');
      list = bullet;
      if (bullet) out.push('<li>' + esc(line.slice(2)) + '</li>');
      else if (line.indexOf('## ') === 0) out.push('<h3>' + esc(line.slice(3)) + '</h3>');
      else if (line.indexOf('= ') === 0) out.push('<div class="formula">' + esc(line.slice(2)) + '</div>');
      else if (line.trim()) out.push('<p>' + esc(line) + '</p>');
    });
    if (list) out.push('</ul>');
    return out.join('');
  }

  var mock = ESI.exam({ t: t, esc: esc, head: head, store: store, sname: sname, badge: badge, shuffled: shuffled, render: function (keep) { render(keep); } });

  /* ---------- news from the teachers' Google Sheet ---------- */
  var updates = store('updates') || [], stale = false;
  function parseCsv(text) {
    var rows = [], row = [], cell = '', q = false;
    text = text.replace(/^\uFEFF/, '');
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    var keys = (rows.shift() || []).map(function (k) { return k.trim().toLowerCase(); });
    return rows.map(function (r) {
      var o = {};
      keys.forEach(function (k, n) { o[k] = (r[n] || '').trim(); });
      return o;
    }).filter(function (o) { return o.type && o.title; });
  }
  function refresh() {
    if (!C.updatesCsvUrl) { updates = []; return; }
    fetch(C.updatesCsvUrl, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (text) {
        updates = parseCsv(text); stale = false; store('updates', updates);
        if (!/^#\/(practice|try|codequiz)/.test(location.hash)) render(true);
      })
      .catch(function () { stale = true; });
  }
  function news(type, grade, stream, subject) {
    return (ESI.materials || []).concat(updates).filter(function (u) {
      var g = (u.grade || '').toLowerCase(), s = (u.stream || '').toLowerCase(), j = (u.subject || '').toLowerCase();
      return u.type.toLowerCase() === type &&
        (!grade || !g || g === 'all' || g.split(/[ ;\/]+/).indexOf(String(grade)) >= 0) &&
        (!stream || !s || s === stream) && (!subject || j === subject);
    });
  }
  function studyLink() {
    var row = news('telegram').filter(function (u) { return safeUrl(u.link); })[0];
    var url = safeUrl(row ? row.link : C.studyGroupUrl);
    return url ? ext(url, t('studyGroup'), 'ghost') : '';
  }
  function codeLink() {
    var url = safeUrl(C.codeGroupUrl);
    return url ? ext(url, t('codeGroup'), 'ghost') : '';
  }
  function groups(links) { return '<p class="groups">' + links + '</p>'; }
  function newsCard(u, label) {
    var url = safeUrl(u.link);
    var meta = [u.grade && u.grade !== 'all' ? t('grade') + ' ' + u.grade : '', u.stream, ESI.subjects[u.subject] ? sname(u.subject) : u.subject, u.date, u.time]
      .filter(Boolean).join(' · ');
    return '<li class="card news"><div><strong>' + esc(u.title) + '</strong><small>' + esc(meta) + '</small></div>' +
      (url ? ext(url, /^https:\/\/t\.me\/c\//.test(url) ? t('openTg') : label, 'small') : '') + '</li>';
  }
  function newsList(items, label) {
    return '<ul class="stack">' + items.map(function (u) { return newsCard(u, label); }).join('') + '</ul>';
  }

  /* ---------- exam dates: every second Saturday ---------- */
  function examDates(count) {
    var p = C.firstExamDate.split('-'), d = new Date(+p[0], p[1] - 1, +p[2]);
    var today = new Date(); today.setHours(0, 0, 0, 0);
    while (d < today) d.setDate(d.getDate() + 14);
    var out = [];
    for (var i = 0; i < count; i++) {
      out.push({ date: new Date(d), left: Math.round((d - today) / 864e5) });
      d.setDate(d.getDate() + 14);
    }
    return out;
  }
  function fmt(d) {
    return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function examBanner() {
    var x = examDates(1)[0];
    return '<a class="exam-banner" href="#/exams"><span><small>' + t('nextExam') + '</small><strong>' + fmt(x.date) +
      '</strong></span><span class="count">' + (x.left ? '<b>' + x.left + '</b>' + t('days') : '<b>' + t('today') + '</b>') +
      '</span></a>';
  }

  /* ---------- the file library from our Telegram group ---------- */
  function lib(subject, grade, exam) {
    return (ESI.library || []).filter(function (r) {
      var grades = r[3] ? r[3].split(' ') : [];
      return r[2] === subject && (grade === null || (grade ? grades.indexOf(String(grade)) >= 0 : !grades.length)) &&
        (exam === undefined || !!r[4] === exam);
    });
  }
  /* A file kept on this site is downloaded; the others open in Telegram, for group members. */
  function has(r) { return !!(ESI.files && ESI.files[r[0]]); }
  function ready(rows) { return rows.filter(has).concat(rows.filter(function (r) { return !has(r); })); }
  function fileLink(r) {
    if (!has(r)) return '<span class="tg"><small>' + t('membersOnly') + '</small>' + ext(ESI.libraryBase + r[0], 'Telegram', 'small ghost') + '</span>';
    var f = ESI.files[r[0]], type = f[0].split('.').pop(), name = String(r[1]).replace(/[^\w .()-]+/g, ' ').trim() + '.' + type;
    var size = f[1] < 1000 ? f[1] + ' KB' : (f[1] / 1024).toFixed(1) + ' MB';
    return '<a class="btn small dl" href="files/' + f[0] + '" download="' + esc(name) + '">' + t('download') + ' <small>' + type.toUpperCase() + ' ' + size + '</small></a>';
  }
  function fold(title, rows) {
    if (!rows.length) return '';
    return '<details class="fold"><summary>' + esc(title) + ' (' + rows.length + ')</summary><ul>' + ready(rows).map(function (r) {
      return '<li><span>' + esc(r[1]) + (r[3] ? '<small>' + t('grade') + ' ' + esc(r[3].split(' ').join(', ')) + '</small>' : '') +
        '</span>' + fileLink(r) + '</li>';
    }).join('') + '</ul></details>';
  }
  /* Notes and worksheets grouped by the unit named in the file. */
  function byUnit(rows) {
    var groups = {};
    rows.forEach(function (r) {
      var key = !r[5] ? 'none' : r[5].indexOf(' ') < 0 ? r[5] : 'many';
      (groups[key] = groups[key] || []).push(r);
    });
    return Object.keys(groups).filter(function (k) { return +k; }).sort(function (a, b) { return a - b; }).map(function (k) {
      return fold(t('unit') + ' ' + k, groups[k]);
    }).join('') + fold(t('severalUnits'), groups.many || []) + fold(groups.none && groups.none.length === rows.length ?
      t('notesSheets') : t('noUnit'), groups.none || []);
  }
  function extraShelf(kind) {
    var rows = (ESI.library || []).filter(function (r) { return r[2] === kind; });
    return head(t(kind === 'other' ? 'otherSubjects' : 'unsorted'), t('members'), '#/library') + ESI.grades.concat(['']).map(function (g) {
      var mine = lib(kind, g);
      return mine.length ? '<h2>' + (g ? t('grade') + ' ' + g : t('noGrade')) + '</h2>' + fold(t('examPapers'), lib(kind, g, true)) +
        byUnit(lib(kind, g, false)) : '';
    }).join('') + (rows.length ? '' : '<p class="empty">' + t('noFiles') + '</p>');
  }
  function extraCard(kind) {
    var n = (ESI.library || []).filter(function (r) { return r[2] === kind; }).length;
    return n ? '<a class="card person" href="#/library/' + kind + '"><span class="avatar">+</span><span><strong>' +
      t(kind === 'other' ? 'otherSubjects' : 'unsorted') + '</strong><small>' + n + ' ' + t('fileWord') + '</small></span></a>' : '';
  }
  function libName(id) { return id === 'entrance' ? t('entranceAll') : id === 'boarding' ? t('boarding') : sname(id); }
  /* What each teacher looks after: [subject, grade] pairs; grade '' means the file name states no grade. */
  function shelf(id) {
    var classes = ESI.classesOf(id), out = [];
    Object.keys(classes).forEach(function (s) {
      if (s === 'programming') return;
      classes[s].forEach(function (g) { out.push([s, g]); });
      out.push([s, '']);
    });
    if (ESI.teachers[id].founder) out.push(['boarding', null], ['entrance', null]);
    return out.filter(function (p) { return lib(p[0], p[1]).length; });
  }
  function shelfCount(id) {
    var seen = {};
    shelf(id).forEach(function (p) { lib(p[0], p[1]).forEach(function (r) { seen[r[0]] = 1; }); });
    return Object.keys(seen).length;
  }
  function libraryHome() {
    return head(t('byTeacher'), t('members')) + groups(studyLink()) + '<div class="grid">' + Object.keys(ESI.teachers).map(function (id) {
      var p = ESI.teachers[id], subjects = Object.keys(ESI.classesOf(id)).filter(function (s) { return s !== 'programming'; });
      return shelfCount(id) ? '<a class="card person" href="#/library/' + id + '"><span class="avatar">' + initials(p.name) +
        '</span><span><strong>' + esc(p.name) + '</strong><small>' + esc(subjects.map(sname).join(', ')) + '</small><small>' +
        shelfCount(id) + ' ' + t('fileWord') + '</small></span></a>' : '';
    }).join('') + extraCard('other') + extraCard('unsorted') + '</div>';
  }
  function libraryTeacher(id) {
    return head(ESI.teachers[id].name, t('members'), '#/library') + shelf(id).map(function (p) {
      var where = p[1] === null ? '' : ' · ' + (p[1] === '' ? t('noGrade') : t('grade') + ' ' + p[1]);
      return '<h2>' + esc(libName(p[0]) + where) + '</h2>' + fold(t('examPapers'), lib(p[0], p[1], true)) +
        byUnit(lib(p[0], p[1], false));
    }).join('');
  }
  function examShelf(g, stream) {
    if (!g) return '<p class="hint">' + t('chooseForExams') + '</p>';
    var ids = ESI.subjectsFor(g, stream || 'natural').concat(['boarding', 'entrance']);
    var folds = ids.map(function (s) { return fold(libName(s), lib(s, g, true)); }).join('');
    return folds ? '<h2>' + t('examPapers') + ' · ' + t('grade') + ' ' + g + '</h2>' + folds : '';
  }

  /* ---------- exam plans ---------- */
  function planList(g, id) {
    var plan = ESI.plans[g + ':' + id];
    if (!plan) return '';
    var n = lang === 'om' ? 1 : 0, p = plan.start.split('-'), today = new Date();
    today.setHours(0, 0, 0, 0);
    return '<h2>' + t('plan') + ' · ' + esc(sname(id)) + ' · ' + t('grade') + ' ' + g + '</h2><p class="hint">' + t('planNote') +
      '</p><ol class="timeline">' + plan.topics.map(function (topic, i) {
        var d = new Date(+p[0], p[1] - 1, +p[2] + 14 * i);
        return '<li' + (d < today ? ' class="past"' : '') + '><small>' + t('examWord') + ' ' + (i + 1) + ' · ' + fmt(d) +
          '</small><strong>' + esc(topic[n]) + '</strong></li>';
      }).join('') + '</ol>';
  }
  function plans(g, stream) {
    return Object.keys(ESI.plans).map(function (k) {
      var part = k.split(':');
      if (g && +part[0] !== +g) return '';
      if (g >= 11 && stream && ESI.subjectsFor(g, stream).indexOf(part[1]) < 0) return '';
      return planList(+part[0], part[1]);
    }).join('');
  }

  /* ---------- study programme ---------- */
  function programme(key) {
    var P = ESI.programme, g = +store('grade');
    if (!P.tracks.hasOwnProperty(key)) key = g === 7 || g === 8 ? 'junior' : g >= 11 && store('stream') === 'social' ? 'social' : 'natural';
    var T = P.tracks[key], n = lang === 'om' ? 1 : 0, now = new Date(), s = P.start.split('-');
    function date(week, day) { return new Date(+s[0], s[1] - 1, +s[2] + 7 * (week - 1) + day); }
    function span(a, b) {
      var f = { day: 'numeric', month: 'short', year: 'numeric' };
      return date(a, 0).toLocaleDateString('en-GB', f) + ' – ' + date(b, 6).toLocaleDateString('en-GB', f);
    }
    function names(ids) { return ids.split(' ').map(sname).join(' / '); }
    var tabs = '<div class="tabs">' + Object.keys(P.tracks).map(function (k) {
      return '<a href="#/programme/' + k + '"' + (k === key ? ' aria-current="page"' : '') + '>' + esc(P.tracks[k].name[n]) + '</a>';
    }).join('') + '</div>';
    var day = '<ul class="stack">' + T.day.map(function (x) {
      return '<li class="card"><strong>' + x[1] + '</strong> <small>(' + x[0] + ' ' + t('ethTime') + ')</small><br>' + esc(x[2]) + '</li>';
    }).join('') + '</ul>';
    var week = '<table class="week"><tr><th></th><th>' + t('morning') + '</th><th>' + t('afternoon') + '</th><th>' + t('evening') +
      '</th></tr>' + T.days.map(function (d, i) {
        return '<tr><th>' + t('weekDays').split(',')[i] + '</th>' + d.map(function (id) { return '<td>' + names(id) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</table>';
    var saturday = '<ul class="stack">' + T.saturday.map(function (x) {
      return '<li class="card"><strong>' + x[0] + '</strong><br>' + esc(x[1]) + '</li>';
    }).join('') + '</ul><p class="hint">' + t('sunRest') + '</p>';
    var phases = T.phases.map(function (title, p) {
      var first = p * 13 + 1, open = now >= date(first, 0) && now < date(first + 13, 0), blocks = '';
      for (var j = 0; j < 4; j++) {
        var a = first + j * 3, row = T.weeks[p * 4 + j];
        blocks += '<div class="card block"><strong>' + t('weekRange') + ' ' + a + '–' + (a + 2) + '</strong> <small>' + span(a, a + 2) +
          '</small><dl>' + T.cols.map(function (id, c) { return '<dt>' + sname(id) + '</dt><dd>' + esc(row[c]) + '</dd>'; }).join('') + '</dl></div>';
      }
      blocks += '<div class="card block"><strong>' + t('weeksWord') + ' ' + (first + 12) + '</strong> <small>' + span(first + 12, first + 12) +
        '</small><br>' + t('catchUp') + '</div>';
      return '<details class="phase"' + (open ? ' open' : '') + '><summary>' + (p + 1) + '. ' + esc(title) + '<br><small>' +
        span(first, first + 12) + '</small></summary>' + blocks + '</details>';
    }).join('');
    return head(t('progTitle'), t('progSub')) + '<p>' + t('progIntro') + '</p>' + tabs + '<h2>' + t('aDay') + '</h2>' + day +
      '<h2>' + t('aWeek') + '</h2>' + week + '<h2>' + t('satDay') + '</h2>' + saturday + '<h2>' + t('phasesTitle') + '</h2>' + phases;
  }

  /* ---------- registration and attendance (Google Forms feeding a private sheet) ---------- */
  function formCard(url, title, text) {
    var u = safeUrl(url);
    return '<li class="card"><strong>' + t(title) + '</strong><p class="hint">' + t(text) + '</p>' +
      (u ? ext(u, t('openForm')) : '<small>' + t('soon') + '</small>') + '</li>';
  }
  function joinPage() {
    return head(t('joinTitle'), t('joinSub')) + '<ul class="stack">' + formCard(C.registerStudentUrl, 'asStudent', 'asStudentText') +
      formCard(C.registerTutorUrl, 'asTutor', 'asTutorText') + '</ul><p class="hint">' + t('privacy') + '</p>';
  }
  function attendancePage() {
    return head(t('attendance'), t('attSub')) + '<ul class="stack">' + formCard(C.studentAttendanceUrl, 'attStudent', 'attStudentText') +
      formCard(C.teacherAttendanceUrl, 'attTeacher', 'attTeacherText') + '</ul><p class="hint">' + t('privacy') + '</p>';
  }

  /* ---------- tutors and past papers ---------- */
  function tutors(subject) {
    var ids = Object.keys(ESI.teachers), all = {};
    ids.forEach(function (id) { Object.keys(ESI.classesOf(id)).forEach(function (s) { all[s] = 1; }); });
    if (!all[subject]) subject = '';
    var chips = '<p class="chips"><a href="#/tutors"' + (subject ? '' : ' aria-current="true"') + '>' + t('all') + '</a>' + Object.keys(all).map(function (s) {
      return '<a href="#/tutors/' + s + '"' + (s === subject ? ' aria-current="true"' : '') + '>' + esc(sname(s)) + '</a>';
    }).join('') + '</p>';
    var group = safeUrl(C.studyGroupUrl);
    return head(t('tutors'), t('tutorsText')) + chips + '<div class="grid">' + ids.map(function (id) {
      var p = ESI.teachers[id], classes = ESI.classesOf(id);
      if (subject && !classes[subject]) return '';
      return '<div class="card person"><span class="avatar">' + initials(p.name) + '</span><div><strong>' + esc(p.name) + '</strong><ul>' + roleLine(p) +
        Object.keys(classes).map(function (s) { return '<li>' + esc(sname(s)) + ' <small>' + t('grade') + ' ' + classes[s].join(', ') + '</small></li>'; }).join('') +
        '</ul><p>' + (group ? ext(group, t('askSession'), 'small') : '') + '</p></div></div>';
    }).join('') + '</div><p class="hint">' + t('askNote') + '</p><p><a class="btn sun" href="#/register">' + t('register') + '</a></p>';
  }
  var paperPick = { grade: 0, subject: '', year: '' };
  function papers() {
    var rows = (ESI.library || []).filter(function (r) { return r[4]; });
    function year(r) { var m = r[1].match(/\b(20[01]\d)\b/); return m ? m[1] : ''; }
    function grades(r) { return r[3] ? r[3].split(' ') : []; }
    var g = paperPick.grade || +store('grade') || 12;
    var inGrade = rows.filter(function (r) { return grades(r).indexOf(String(g)) >= 0; });
    var subjects = {}, years = {};
    inGrade.forEach(function (r) { subjects[r[2]] = 1; if (year(r)) years[year(r)] = 1; });
    var shown = inGrade.filter(function (r) {
      return (!subjects[paperPick.subject] || r[2] === paperPick.subject) && (!years[paperPick.year] || year(r) === paperPick.year);
    });
    function select(key, label, options) {
      return '<label>' + t(label) + '<select data-paper="' + key + '">' + options.map(function (o) {
        return '<option value="' + o[0] + '"' + (String(o[0]) === String(key === 'grade' ? g : paperPick[key]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
      }).join('') + '</select></label>';
    }
    function label(id) { return id === 'other' ? t('otherSubjects') : id === 'unsorted' ? t('unsorted') : libName(id); }
    return head(t('papers'), t('members')) + '<div class="filters">' +
      select('grade', 'grade', ESI.grades.map(function (n) { return [n, n]; })) +
      select('subject', 'subjectWord', [['', t('all')]].concat(Object.keys(subjects).map(function (s) { return [s, label(s)]; }))) +
      select('year', 'year', [['', t('all')]].concat(Object.keys(years).sort().reverse().map(function (y) { return [y, y]; }))) +
      '</div>' + groups(studyLink()) + (shown.length ? '<ul class="stack">' + ready(shown).map(function (r) {
        return '<li class="card news"><div><strong>' + esc(r[1]) + '</strong><small>' + esc([label(r[2]), year(r), /old\s*curr/i.test(r[1]) ? t('oldCurr') : ''].filter(Boolean).join(' · ')) +
          '</small></div>' + fileLink(r) + '</li>';
      }).join('') + '</ul>' : '<p class="empty">' + t('noFiles') + '</p>');
  }

  /* ---------- sign up and sign in ---------- */
  function gate(page) {
    var up = page === 'signup';  // Sign in comes first; new students choose Sign up
    function field(name, label, type, auto) {
      return '<label>' + t(label) + '<input name="' + name + '" type="' + type + '" autocomplete="' + auto + '" autocapitalize="off" spellcheck="false" maxlength="60"></label>';
    }
    return '<section class="signin"><h1>' + t(up ? 'signUp' : 'signIn') + '</h1><p>' + t(up ? 'signUpText' : 'signInText') + '</p>' +
      '<p><button class="btn sun" type="button" data-guide="tour">▶ ' + t('watchHow') + '</button></p>' +
      '<form id="authform" data-mode="' + (up ? 'signup' : 'signin') + '" novalidate>' + field('username', 'username', 'text', 'username') +
      field('password', 'password', 'password', up ? 'new-password' : 'current-password') +
      '<label class="check"><input type="checkbox" id="showpw"> ' + t('showPassword') + '</label>' +
      '<p class="error" id="autherror" role="alert"></p><button class="btn" type="submit">' + t(up ? 'signUp' : 'signIn') + '</button></form>' +
      '<p><a class="btn ghost" href="#/' + (up ? 'signin' : 'signup') + '">' + t(up ? 'haveAccount' : 'noAccount') + '</a></p><p class="hint">' + t('deviceAccount') + '</p></section>';
  }
  function footer() {
    var mail = C.contactEmail || '';
    return '<p>Ethiopian Scholars Initiative, Dodola, Ethiopia. ' + t('since') + '</p>' +
      (ESI.auth.current() ? '<p><a href="#/team">' + t('team') + '</a>' + (mail ? ' | <a href="mailto:' + esc(mail) + '">' + esc(mail) + '</a>' : '') + '</p>' : '');
  }

  /* ---------- pages ---------- */
  function gradeGrid() {
    return '<div class="grades">' + ESI.grades.map(function (g) {
      return '<a href="#/grade/' + g + '"><small>' + t('grade') + '</small><b>' + g + '</b></a>';
    }).join('') + '</div>';
  }
  function home() {
    var mine = store('grade'), notes = news('notice').slice(-4).reverse();
    function link(href, label) { return '<li><a href="' + href + '">' + label + '</a></li>'; }
    var group = safeUrl(C.studyGroupUrl), code = safeUrl(C.codeGroupUrl);
    return '<section class="intro"><p>' + t('hello') + ' <strong>' + esc(ESI.auth.name()) + '</strong>.</p><h1>Ethiopian Scholars Initiative</h1><p>' + t('introText') + '</p></section>' +
      mock.resumeCard() + '<h2>' + t('chooseGrade') + '</h2>' + gradeGrid() +
      (mine ? '<p><a class="btn" href="#/grade/' + mine + '">' + t('myGrade') + ' ' + mine + '</a></p>' : '') +
      examBanner() + mock.weakCard() +
      (notes.length ? '<h2>' + t('notices') + '</h2>' + newsList(notes, '→') : '') +
      '<h2>' + t('study') + '</h2><ul class="links">' + link('#/weekly', t('weekly')) + link('#/mock', t('mock')) + link('#/check5' + (mine ? '/' + mine : ''), t('check5')) +
      link('#/progress', t('progress')) + link('#/programme', t('progTitle')) + link('#/papers', t('papers')) + link('#/library', t('byTeacher')) + '</ul>' +
      '<h2>' + t('school') + '</h2><ul class="links">' + link('#/about', t('story')) + link('#/tutors', t('tutors')) + link('#/register', t('register')) + link('#/attendance', t('attendance')) +
      (group ? '<li><a href="' + esc(group) + '" target="_blank" rel="noopener">' + t('studyGroup') + '</a></li>' : '') +
      (code ? '<li><a href="' + esc(code) + '" target="_blank" rel="noopener">' + t('codeGroup') + '</a></li>' : '') +
      (IN_APP ? '' : '<li><a href="download/esi-learn.apk" download>' + t('install') + '</a></li>') + '</ul>' +
      '<h2>' + t('how') + '</h2><ol class="steps"><li>' + t('how1') + '</li><li>' + t('how2') + '</li><li>' + t('how3') + '</li><li>' + t('how4') + '</li></ol>';
  }
  function about() {
    var n = lang === 'om' ? 1 : 0;
    var rows = news('timeline').map(function (u) { return [u.date, u.title, u.details]; });
    if (!rows.length) rows = ESI.history.map(function (h) { return h[n]; });
    return head(t('story'), t('founded')) + '<article class="note">' + ESI.story.map(function (p) {
      return '<p>' + esc(p[n]) + '</p>';
    }).join('') + '<p><strong>' + esc(ESI.teachers.yasin.name) + '</strong>, ' + t('founder') + '</p></article><h2>' +
      t('timeline') + '</h2><ol class="timeline">' + rows.map(function (r) {
        return '<li><small>' + esc(r[0] || '') + '</small><strong>' + esc(r[1]) + '</strong>' +
          (r[2] ? '<p>' + esc(r[2]) + '</p>' : '') + '</li>';
      }).join('') + '</ol><p><a class="btn" href="#/team">' + t('team') + '</a></p>';
  }
  function learn() { return head(t('chooseGrade')) + gradeGrid(); }

  function codeTeacher(id) { return ESI.teachers[ESI.codeTeacher[id]].name; }
  function gradePage(g, stream) {
    store('grade', g);
    if (g <= 8 && store('lang') === null) { lang = 'om'; store('lang', lang); }  // Grades 7-8 start in Afaan Oromoo
    if (ESI.hasStreams(g)) {
      stream = stream || store('stream') || 'natural';
      store('stream', stream);
    } else stream = '';
    var tabs = stream ? '<div class="tabs">' + ['natural', 'social'].map(function (s) {
      return '<a href="#/grade/' + g + '/' + s + '"' + (s === stream ? ' aria-current="true"' : '') + '>' + t(s) + '</a>';
    }).join('') + '</div>' : '';
    var cards = ESI.subjectsFor(g, stream).map(function (id) {
      var units = ESI.units[g + ':' + id] || [];
      return '<a class="card subject" href="#/subject/' + g + '/' + id + '">' + badge(id) + '<span><strong>' + esc(sname(id)) +
        '</strong><small>' + esc(ESI.teacherOf(g, id).name) + '</small></span><em>' + units.length + ' ' + t('lessons') + '</em></a>';
    });
    if (g >= 11) cards.push('<a class="card subject" href="#/code">' + badge('programming') + '<span><strong>' +
      t('programming') + '</strong><small>' + esc(['rahmato', 'yasin', 'tulu'].map(function (i) {
        return ESI.teachers[i].name.split(' ')[0];
      }).join(', ')) + '</small></span><em>' + ESI.code.length + ' ' +
      t('lessons') + '</em></a>');
    return head(t('grade') + ' ' + g, t('subjects'), '#/learn') + tabs + '<div class="grid">' + cards.join('') + '</div>';
  }

  function subjectPage(g, id) {
    var units = ESI.units[g + ':' + id] || [], files = news('file', g, store('stream'), id);
    return head(sname(id) + ' · ' + t('grade') + ' ' + g, t('teacher') + ': ' + ESI.teacherOf(g, id).name, '#/grade/' + g) +
      '<ul class="stack">' + units.map(function (u, i) {
        var path = g + '/' + id + '/' + i;
        return '<li class="card unit"><strong>' + esc(u.title) + '</strong><span><a class="btn small ghost" href="#/unit/' +
          path + '">' + t('note') + '</a><a class="btn small" href="#/practice/' + path + '">' + t('practice') + '</a></span></li>';
      }).join('') + '</ul><p class="hint">' + t('starter') + '</p>' + planList(g, id) + '<h2>' + t('files') + '</h2>' +
      (files.length || lib(id, g).length ? '<p class="hint">' + t('members') + '</p>' + (files.length ? newsList(files, '↓') : '') +
        fold(t('examPapers'), lib(id, g, true)) + byUnit(lib(id, g, false)) + groups(studyLink()) :
        '<p class="hint">' + t('noFiles') + '</p>');
  }

  function unitPage(g, id, i) {
    var u = ESI.units[g + ':' + id][i];
    if (g === 100) return head(u.title, sname(id) + ' · ' + (ESI.lang === 'om' ? 'Barnoota Islaamaa' : 'Islamic studies'), '#/weekly/100:' + id) +
      '<article class="note">' + rich(u.note) + '</article><p class="groups"><a class="btn" href="#/weekly/100:' + id + '/' + i + '/practice">' + t('practice') + '</a></p>';
    return head(u.title, sname(id) + ' · ' + t('grade') + ' ' + g, '#/subject/' + g + '/' + id) +
      '<article class="note">' + rich(u.note) + '</article><p class="groups"><a class="btn" href="#/practice/' + g + '/' + id + '/' + i + '">' +
      t('practice') + '</a> <a class="btn ghost" href="#/quick/' + g + '/' + id + '/' + i + '">' + t('quickCheck') + '</a> <button class="btn ghost" data-x="mark" data-v="' +
      g + '/' + id + '/' + i + '" aria-pressed="' + mock.marked(g + '/' + id + '/' + i) + '">' + (mock.marked(g + '/' + id + '/' + i) ? t('savedOne') : t('saveNote')) + '</button>' +
      (IN_APP ? '' : ' <a class="btn ghost sheet-link" href="#/sheet/' + g + '/' + id + '/' + i + '">' + t('sheet') + '</a>') + '</p>';
  }

  /* The note and its questions on one page, to print or save as a PDF. Answers come last. */
  function sheetPage(g, id, i) {
    var u = ESI.units[g + ':' + id][i], answers = [];
    var items = u.questions.map(function (q) {
      var options = shuffled(q.slice(1, 5).filter(Boolean));
      answers.push('<li>' + 'ABCD'[options.indexOf(q[1])] + '. ' + esc(q[1]) + (q[5] ? ' <small>' + esc(q[5]) + '</small>' : '') + '</li>');
      return '<li>' + esc(q[0]) + '<ol type="A">' + options.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ol></li>';
    });
    return head(u.title, sname(id) + ' · ' + t('grade') + ' ' + g + ' · Ethiopian Scholars Initiative', '#/unit/' + g + '/' + id + '/' + i) +
      '<p class="noprint"><button class="btn" data-act="print">' + t('savePdf') + '</button></p><p class="hint noprint">' + t('savePdfHow') + '</p>' +
      '<article class="note">' + rich(u.note) + '</article><h2>' + t('questionsWord') + '</h2><ol class="sheet">' + items.join('') +
      '</ol><h2>' + t('answersWord') + '</h2><ol class="sheet">' + answers.join('') + '</ol>';
  }

  /* ---------- practice ---------- */
  var quiz = null;
  function shuffled(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function startQuiz(key, title, back, questions) {
    quiz = { key: key, title: title, back: back, n: 0, right: 0, picked: null,
      list: questions.map(function (q) {
        return { q: q[0], answer: q[1], why: q[5], options: shuffled(q.slice(1, 5).filter(Boolean)) };
      }) };
  }
  function quizView() {
    var top = head(quiz.title, '', quiz.back);
    if (quiz.n >= quiz.list.length) {
      var pct = Math.round(100 * quiz.right / quiz.list.length);
      return top + '<div class="card result"><small>' + t('score') + '</small><b>' + quiz.right + ' / ' + quiz.list.length +
        '</b><p>' + t(pct >= 75 ? 'great' : pct >= 50 ? 'okay' : 'low') + '</p><button class="btn" data-act="again">' +
        t('again') + '</button> <a class="btn ghost" href="' + quiz.back + '">' + t('back') + '</a></div>';
    }
    var q = quiz.list[quiz.n], done = quiz.picked !== null;
    return top + '<p class="hint">' + t('question') + ' ' + (quiz.n + 1) + ' ' + t('of') + ' ' + quiz.list.length + '</p>' +
      '<div class="bar"><i style="width:' + (100 * quiz.n / quiz.list.length) + '%"></i></div>' +
      '<p class="question">' + esc(q.q) + '</p><div class="options">' + q.options.map(function (o, i) {
        var cls = done ? (o === q.answer ? 'right' : i === quiz.picked ? 'wrong' : '') : '';
        return '<button class="option ' + cls + '" data-pick="' + i + '"' + (done ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join('') + '</div>' + (done ? '<div class="feedback" role="status"><strong>' +
        (q.options[quiz.picked] === q.answer ? t('correct') : t('wrong') + ' ' + esc(q.answer) + '.') + '</strong> ' +
        esc(q.why) + '</div><button class="btn" data-act="next">' +
        t(quiz.n + 1 < quiz.list.length ? 'next' : 'finish') + '</button>' : '');
  }
  function saveScore() {
    var scores = store('scores') || {}, pct = Math.round(100 * quiz.right / quiz.list.length);
    if (quiz.key.indexOf('quick/') !== 0 && (!scores[quiz.key] || pct >= scores[quiz.key].pct)) { scores[quiz.key] = { title: quiz.title, pct: pct }; store('scores', scores); }
    mock.record(quiz.right);
    if (quiz.key.indexOf('quick/') !== 0) mock.setUnit(quiz.key, pct);
  }

  /* ---------- exams, live classes, coding, people ---------- */
  function exams() {
    var g = store('grade'), links = news('exam', g, g >= 11 ? store('stream') : '');
    return head(t('exams'), t('examRules')) + '<p><a class="btn sun" href="#/mock">' + t('mock') + '</a> <a class="btn" href="#/weekly">' + t('weekly') + '</a></p>' + mock.resumeCard() + examBanner() +
      (stale ? '<p class="hint">' + t('offline') + '</p>' : '') +
      (links.length ? '<p class="hint">' + t('members') + '</p>' + newsList(links, t('openExam')) : '<p class="empty">' + t('noExam') + '</p>') + groups(studyLink()) +
      plans(g, g >= 11 ? store('stream') : '') + examShelf(g, g >= 11 ? store('stream') : '') + '<h2>' + t('dates') + '</h2><ul class="dates">' + examDates(6).map(function (x) {
        return '<li>' + fmt(x.date) + '</li>';
      }).join('') + '</ul>';
  }
  function live() {
    var classes = news('class');
    return head(t('live'), t('liveText')) + (stale ? '<p class="hint">' + t('offline') + '</p>' : '') +
      (classes.length ? newsList(classes, t('join')) : '<p class="empty">' + t('noLive') + '</p>') + groups(studyLink());
  }
  function postList(list, heading, button, kind) {
    return (list || []).length ? '<h2>' + heading + '</h2><ul class="stack ' + kind + '">' + list.map(function (v) {
      return '<li class="card news"><strong>' + esc(v[1]) + '</strong>' + ext(ESI.videoBase + v[0], button, 'small') + '</li>';
    }).join('') + '</ul>' : '';
  }
  function codeHome() {
    return head(t('programming'), t('codeText')) + '<p><a class="btn sun" href="#/try">' + t('tryIt') + '</a></p>' + groups(codeLink()) + '<div class="grid">' +
      ESI.code.map(function (l) {
        return '<a class="card subject" href="#/code/' + l.id + '">' + badge('programming') + '<span><strong>' + esc(l.title) +
          '</strong><small>' + esc(codeTeacher(l.id)) + (ESI.videos[l.id] ? ' · ' + ESI.videos[l.id].length + ' ' + t('videos') : '') +
          '</small></span></a>';
      }).join('') + '</div>';
  }
  function lesson(id) { return ESI.code.filter(function (l) { return l.id === id; })[0]; }
  function codeLesson(id) {
    var l = lesson(id), web = /^(html|css|js)$/.test(id);
    return head(l.title, t('programming') + ' · ' + codeTeacher(id), '#/code') + '<article class="note">' + rich(l.note) + '<h3>' + t('sample') +
      '</h3><pre><code>' + esc(l.sample) + '</code></pre></article>' +
      (web ? '<a class="btn sun" href="#/try/' + id + '">' + t('tryIt') + '</a> ' : '') +
      '<a class="btn" href="#/codequiz/' + id + '">' + t('practice') + '</a>' + postList(ESI.videos[id], t('videos'), t('watch'), 'videos') +
      postList(ESI.pdfs[id], t('pdfs'), t('openTg'), 'pdfs');
  }
  function tryPage(id) {
    var l = lesson(id || 'html');
    return head(t('tryIt'), '', id ? '#/code/' + id : '#/code') + '<textarea id="src" spellcheck="false" rows="12">' +
      esc(l.sample) + '</textarea><button class="btn" data-act="run">' + t('run') +
      '</button><iframe id="out" sandbox="allow-scripts allow-modals" title="Result"></iframe>';
  }
  function initials(name) { return name.split(' ').slice(0, 2).map(function (w) { return w[0]; }).join(''); }
  function roleLine(p) { return p.role ? '<li>' + esc(p.role[lang === 'om' ? 1 : 0]) + '</li>' : ''; }
  function team() {
    return head(t('team')) + '<div class="grid">' + Object.keys(ESI.teachers).map(function (id) {
      var p = ESI.teachers[id], classes = ESI.classesOf(id);
      return '<div class="card person"><span class="avatar">' + initials(p.name) + '</span><div><strong>' + esc(p.name) + '</strong>' +
        (p.founder ? '<span class="tag">' + t('founder') + '</span>' : '') + '<ul>' + roleLine(p) + Object.keys(classes).map(function (s) {
          var what = s !== 'programming' ? sname(s) : sname(s) + ': ' + ESI.code.filter(function (l) {
            return ESI.codeTeacher[l.id] === id;
          }).map(function (l) { return l.title.replace(' basics', ''); }).join(', ');
          return '<li>' + esc(what) + ' <small>' + t('grade') + ' ' + classes[s].join(', ') + '</small></li>';
        }).join('') + '</ul>' + (shelfCount(id) ? '<a href="#/library/' + id + '">' + t('byTeacher') + ' (' + shelfCount(id) + ')</a>' : '') +
        '</div></div>';
    }).join('') + '</div><p class="center">' + t('contact') + ': <a href="mailto:' + esc(C.contactEmail) + '">' +
      esc(C.contactEmail) + '</a>' + (!IN_APP && C.portfolioUrl ? '<br><a href="' + esc(C.portfolioUrl) + '">' +
      t('portfolio') + '</a>' : '') + '</p>';
  }
  /* ---------- router ---------- */
  function route(p) {
    var g = +p[1];
    switch (p[0]) {
      case undefined: case '': return home();
      case 'learn': return learn();
      case 'grade': return ESI.grades.indexOf(g) < 0 ? learn() : gradePage(g, /^(natural|social)$/.test(p[2]) ? p[2] : '');
      case 'subject': return ESI.units[g + ':' + p[2]] ? subjectPage(g, p[2]) : learn();
      case 'unit': return (ESI.units[g + ':' + p[2]] || [])[+p[3]] ? unitPage(g, p[2], +p[3]) : learn();
      case 'weekly': return ESI.weekly.page(p);
      case 'sheet': return (ESI.units[g + ':' + p[2]] || [])[+p[3]] ? sheetPage(g, p[2], +p[3]) : learn();
      case 'practice':
        var u = (ESI.units[g + ':' + p[2]] || [])[+p[3]];
        if (!u) return learn();
        var key = p.slice(1).join('/');
        if (!quiz || quiz.key !== key) startQuiz(key, u.title, '#/subject/' + g + '/' + p[2], u.questions);
        return quizView();
      case 'programme': return programme(p[1]);
      case 'register': return joinPage();
      case 'attendance': return attendancePage();
      case 'exams': return exams();
      case 'live': return live();
      case 'code': return lesson(p[1]) ? codeLesson(p[1]) : codeHome();
      case 'codequiz':
        var l = lesson(p[1]);
        if (!l) return codeHome();
        if (!quiz || quiz.key !== 'code/' + l.id) startQuiz('code/' + l.id, l.title, '#/code/' + l.id, l.questions);
        return quizView();
      case 'try': return tryPage(lesson(p[1]) ? p[1] : '');
      case 'team': return team();
      case 'about': return about();
      case 'library': return ESI.teachers[p[1]] ? libraryTeacher(p[1]) : /^(other|unsorted)$/.test(p[1]) ? extraShelf(p[1]) : libraryHome();
      case 'progress': return mock.progress();
      case 'mock': return mock.page(p);
      case 'check5': return mock.checkPage(g);
      case 'quick':
        var w = (ESI.units[g + ':' + p[2]] || [])[+p[3]];
        if (!w) return learn();
        if (!quiz || quiz.key !== p.join('/')) startQuiz(p.join('/'), w.title, '#/unit/' + p.slice(1).join('/'), shuffled(w.questions).slice(0, 3));
        return quizView();
      case 'tutors': return tutors(p[1]);
      case 'papers': return papers();
      default: return home();
    }
  }
  function render(keepPlace) {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    if (p[0] !== 'practice' && p[0] !== 'codequiz' && p[0] !== 'quick') quiz = null;
    var signed = !!ESI.auth.current();
    document.body.classList.toggle('locked', !signed);
    view.innerHTML = signed ? ESI.weekly.notice() + route(p) : gate(p[0]);
    ESI.weekly.sync();
    document.getElementById('foot').innerHTML = footer();
    var out = document.getElementById('signout');
    out.hidden = !signed;
    out.textContent = t('signOut');
    var tab = { grade: 'learn', subject: 'learn', unit: 'learn', practice: 'learn', quick: 'learn', mock: 'exams', check5: 'home', codequiz: 'code', 'try': 'code', weekly: 'exams' }[p[0]] || p[0] || 'home';
    document.querySelectorAll('nav a').forEach(function (a) {
      a.textContent = t(a.dataset.tab);
      if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.getElementById('lang').textContent = lang === 'en' ? 'Afaan Oromoo' : 'English';
    ESI.lang = lang;
    document.documentElement.lang = lang === 'om' ? 'om' : 'en';
    if (keepPlace !== true) window.scrollTo(0, 0);
    if (ESI.onRender) ESI.onRender();
  }

  view.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.x !== undefined) return mock.click(b);
    if (b.dataset.pick !== undefined && quiz && quiz.picked === null) {
      var q = quiz.list[quiz.n];
      quiz.picked = +b.dataset.pick;
      if (q.options[quiz.picked] === q.answer) quiz.right++;
      render(true);
    } else if (b.dataset.act === 'next') {
      quiz.n++; quiz.picked = null;
      if (quiz.n >= quiz.list.length) saveScore();
      render();
    } else if (b.dataset.act === 'again') {
      quiz = null; render();
    } else if (b.dataset.act === 'print') {
      window.print();
    } else if (b.dataset.act === 'run') {
      // The code runs in a separate sandboxed page, so it cannot touch the app.
      var frame = document.getElementById('out'), code = document.getElementById('src').value;
      frame.onload = function () { frame.onload = null; frame.contentWindow.postMessage(code, '*'); };
      frame.src = 'run.html?' + Date.now();
    }
  });
  view.addEventListener('submit', function (e) {
    if (e.target.id !== 'authform') return;
    e.preventDefault();
    var f = e.target, button = f.querySelector('button'), message = document.getElementById('autherror');
    button.disabled = true;
    message.textContent = '';
    (f.dataset.mode === 'signup' ? ESI.auth.signUp(f.username.value, f.password.value) : ESI.auth.signIn(f.username.value, f.password.value))
      .then(function (problem) {
        button.disabled = false;
        if (problem) { message.textContent = t(problem); f.password.focus(); f.password.select(); return; }
        if (/^#\/sign/.test(location.hash)) location.hash = '#/'; else render();
      }, function () { button.disabled = false; message.textContent = t('noCrypto'); });
  });
  document.getElementById('signout').addEventListener('click', function () {
    ESI.auth.signOut(); quiz = null;
    if (location.hash === '#/signin') render(); else location.hash = '#/signin';
  });
  view.addEventListener('change', function (e) {
    if (e.target.id === 'showpw') { e.target.form.password.type = e.target.checked ? 'text' : 'password'; return; }
    var key = e.target.dataset && e.target.dataset.paper;
    if (!key) return;
    paperPick[key] = key === 'grade' ? +e.target.value : e.target.value;
    if (key === 'grade') { paperPick.subject = ''; paperPick.year = ''; }
    render(true);
  });
  document.getElementById('lang').addEventListener('click', function () {
    lang = lang === 'en' ? 'om' : 'en'; store('lang', lang); render(true);
  });
  window.addEventListener('hashchange', function () { render(); });
  // Used by the guided tour.
  ESI.render = render;
  ESI.setLang = function (l, keep) { lang = l === 'om' ? 'om' : 'en'; if (!keep) store('lang', lang); render(true); };
  window.addEventListener('online', refresh);

  render();
  refresh();
  if (!IN_APP && 'serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js');
})();
