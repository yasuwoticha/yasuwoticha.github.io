/* The guided tour (an arrow that uses the site by itself and explains each step, with voice)
   and the helper chat. Both work without any server: nothing typed here is sent anywhere. */
(function () {
  'use strict';
  var C = window.ESI_CONFIG;
  function pick(pair) { return pair[ESI.lang === 'om' ? 1 : 0]; }
  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function button(cls, text, action) {
    var b = make('button', cls, text);
    b.type = 'button';
    if (action) b.addEventListener('click', action);
    return b;
  }
  function read(k) { try { return JSON.parse(localStorage.getItem('esi.' + k)); } catch (e) { return null; } }
  function write(k, v) { localStorage.setItem('esi.' + k, JSON.stringify(v)); }

  /* ---------- the demonstration account: made for the tour, removed after it ---------- */
  function cleanup() {
    var demo = read('demo');
    if (!demo) return false;
    var id = demo.name.toLowerCase(), accounts = read('accounts') || {};
    delete accounts[id];
    write('accounts', accounts);
    Object.keys(localStorage).forEach(function (k) { if (k.indexOf('esi.u.' + id + '.') === 0) localStorage.removeItem(k); });
    if (demo.user && accounts[demo.user]) write('user', demo.user); else localStorage.removeItem('esi.user');
    if (demo.lang) write('lang', demo.lang); else localStorage.removeItem('esi.lang');
    localStorage.removeItem('esi.demo');
    return true;
  }
  function random(n) {
    var letters = 'abcdefghjkmnpqrstuvwxyz23456789';
    return Array.from(crypto.getRandomValues(new Uint8Array(n)), function (x) { return letters[x % letters.length]; }).join('');
  }

  /* ---------- the tour ---------- */
  var run = 0, running = false, paused = false, skip = false, voice = true, lang = 'en', who = null, marked = null, audio = null;

  var bar = make('div', 'tour-bar guide-ui');
  var count = make('p', 'tour-count'), say = make('p', 'tour-say'), note = make('p', 'tour-note');
  say.setAttribute('aria-live', 'polite');
  var controls = make('div', 'tour-controls');
  var pauseBtn = button('btn small sun', '', function () { pause(!paused); });
  var nextBtn = button('btn small ghost', '', function () { pause(false); skip = true; quiet(); });
  var voiceBtn = button('btn small ghost', '', function () { voice = !voice; labels(); if (voice) speak(current); else quiet(); });
  var stopBtn = button('btn small ghost', '', function () { stop(); });
  [pauseBtn, nextBtn, voiceBtn, stopBtn].forEach(function (b) { controls.appendChild(b); });
  [count, say, note, controls].forEach(function (el) { bar.appendChild(el); });
  bar.hidden = true;

  var SVG = 'http://www.w3.org/2000/svg';
  var arrow = document.createElementNS(SVG, 'svg');
  arrow.setAttribute('class', 'tour-arrow guide-ui');
  arrow.setAttribute('viewBox', '0 0 24 24');
  arrow.setAttribute('aria-hidden', 'true');
  var shape = document.createElementNS(SVG, 'path');
  shape.setAttribute('d', 'M3 2 L3 19 L8 15 L11 22 L14.5 20.5 L11.5 14 L18 14 Z');
  arrow.appendChild(shape);
  arrow.setAttribute('hidden', '');

  var current = null;  // the step being explained
  var WORDS = {
    pause: ['Pause', 'Dhaabi'], go: ['Continue', 'Itti fufi'], next: ['Next', 'Itti aanu'], stop: ['Close', 'Cufi'],
    on: ['Voice: on', 'Sagaleen: banaa'], off: ['Voice: off', 'Sagaleen: cufaa'], step: ['Step', 'Tarkaanfii'],
    noVoice: ['This device has no voice for this language. Read the words on the screen.', 'Meeshaan kun sagalee Afaan Oromoo hin qabu. Barreeffama fuula irraa dubbisi.'],
    done: ['That is the end. The demonstration account has been removed. Now make your own.', 'Xumurameera. Herregni agarsiisaa haqameera. Amma kan kee bani.']
  };
  function w(k) { return WORDS[k][lang === 'om' ? 1 : 0]; }
  function labels() {
    pauseBtn.textContent = w(paused ? 'go' : 'pause');
    nextBtn.textContent = w('next');
    voiceBtn.textContent = w(voice ? 'on' : 'off');
    stopBtn.textContent = w('stop');
  }

  function findVoice() {
    var all = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    var want = lang === 'om' ? /^(om|orm)\b/i : /^en\b/i;
    return all.filter(function (v) { return want.test(v.lang); })[0];
  }
  function quiet() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (audio) { audio.pause(); audio = null; }
  }
  function speaking() {
    return (audio && !audio.ended && !audio.error) || (window.speechSynthesis && window.speechSynthesis.speaking);
  }
  function speak(step) {
    quiet();
    note.textContent = '';
    if (!voice || !step) return;
    if (lang === 'om' && ESI.omAudio.indexOf(step.id) >= 0) {
      audio = new Audio('audio/om/' + step.id + '.mp3');
      audio.play().catch(function () {});
      return;
    }
    var v = findVoice();
    if (!window.speechSynthesis || (lang === 'om' && !v)) { note.textContent = w('noVoice'); return; }
    var u = new SpeechSynthesisUtterance(step.say[lang === 'om' ? 1 : 0]);
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'en';
    u.rate = .95;
    window.speechSynthesis.speak(u);
  }

  // Waits, but stands still while paused. Throws if this run has been stopped.
  function wait(ms, id) {
    var left = ms / (ESI.tourSpeed || 1);
    return new Promise(function (resolve, reject) {
      (function tick() {
        if (id !== run) return reject(new Error('stopped'));
        if (!paused && (left <= 0 || skip)) return resolve();
        if (!paused) left -= 50;
        setTimeout(tick, 50);
      })();
    });
  }
  function visible(selector) {
    return Array.prototype.filter.call(document.querySelectorAll(selector), function (el) { return el.getClientRects().length; })[0];
  }
  // The page may still be drawing (signing up takes a moment).
  async function find(selector, id) {
    for (var i = 0; i < 40; i++) {
      var el = selector === '.guide-help' ? helpBtn : visible(selector);
      if (el) return el;
      if (i > 8 && !document.querySelector('#authform button:disabled')) return null;
      await new Promise(function (r) { setTimeout(r, 100); });
      if (id !== run) throw new Error('stopped');
    }
    return null;
  }
  function move(x, y) { arrow.style.transform = 'translate(' + (x - 4) + 'px,' + (y - 3) + 'px)'; }
  function mark(el) {
    if (marked) marked.classList.remove('tour-mark');
    marked = el;
    dock.classList.toggle('pointed', !!el && dock.contains(el));
    if (el) el.classList.add('tour-mark');
  }
  async function reveal(el, id) {
    if (el.closest('header, nav, .guide-ui')) return;
    var box = el.getBoundingClientRect(), top = 70, floor = window.innerHeight - bar.offsetHeight - 80;
    if (box.top < top || box.bottom > floor) {
      window.scrollTo({ top: window.scrollY + box.top - top - Math.max(0, (floor - top - box.height) / 2), behavior: 'smooth' });
      await wait(700, id);
    }
  }
  async function act(step, el, id) {
    var box = el.getBoundingClientRect();
    move(box.left + Math.min(box.width / 2, 160), box.top + box.height / 2);
    await wait(900, id);
    if (!(step.click || step.type || step.select)) return;
    arrow.classList.remove('tour-press');
    arrow.getBoundingClientRect();
    arrow.classList.add('tour-press');
    if (step.type) {
      var text = step.type === '@name' ? who.name : who.pass;
      el.value = '';
      for (var n = 1; n <= text.length; n++) {
        el.value = text.slice(0, n);
        await wait(70, id);
      }
    } else if (step.select) {
      if (el.querySelector('option[value="' + step.select + '"]')) {
        el.value = step.select;
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
    } else el.click();
  }

  /* Chapters after the first one need somebody signed in. */
  async function signedIn(id) {
    if (ESI.auth.current()) return;
    await ESI.auth.signUp(who.name, who.pass).then(function (problem) {
      if (problem) return ESI.auth.signIn(who.name, who.pass);
    });
    if (id !== run) throw new Error('stopped');
    location.hash = '#/';
    ESI.render();
  }

  async function play(chapters, language) {
    stop(true);
    closeHelp();
    welcome.hidden = true;
    var id = ++run;
    lang = language || ESI.lang || 'en';
    who = { name: 'Demo student ' + (1000 + crypto.getRandomValues(new Uint16Array(1))[0] % 9000), pass: random(8) };
    write('demo', { name: who.name, user: ESI.auth.current(), lang: read('lang') });
    write('guideSeen', true);
    ESI.touring = true;
    ESI.auth.signOut();
    ESI.setLang(lang);
    paused = false; running = true; labels();
    bar.hidden = false; arrow.removeAttribute('hidden');
    document.body.classList.add('touring');
    move(window.innerWidth / 2, window.innerHeight / 3);
    var steps = [];
    ESI.tour.forEach(function (chapter) {
      if (chapters && chapters.indexOf(chapter.id) < 0) return;
      chapter.steps.forEach(function (step) { steps.push({ chapter: chapter, step: step }); });
    });
    try {
      if (window.speechSynthesis) window.speechSynthesis.getVoices();
      for (var i = 0; i < steps.length; i++) {
        var step = steps[i].step;
        skip = false;
        if (steps[i].chapter.id !== 'signin') await signedIn(id);
        if (step.go) {
          if (location.hash === step.go) ESI.render(); else location.hash = step.go;
          await wait(350, id);
        }
        var el = step.at ? await find(step.at, id) : null;
        if (!el && step.optional) continue;
        current = step;
        count.textContent = steps[i].chapter.name[lang === 'om' ? 1 : 0] + ' · ' + w('step') + ' ' + (i + 1) + '/' + steps.length;
        say.textContent = step.say[lang === 'om' ? 1 : 0];
        speak(step);
        var began = Date.now();
        if (el) {
          await reveal(el, id);
          mark(el);
          await act(step, el, id);
        }
        // Leave time to read, or for the voice to finish.
        var spoken = voice && speaking();
        var time = spoken ? 700 : Math.max(2800, say.textContent.length * 60);
        await wait(Math.max(300, time - (Date.now() - began)), id);
        for (var guard = 0; voice && speaking() && !skip && guard < 200; guard++) await wait(150, id);
      }
      finish();
    } catch (e) {
      if (e.message !== 'stopped') { stop(); throw e; }
    }
  }

  function end() {
    running = false; paused = false;
    ESI.touring = false;
    mark(null);
    arrow.setAttribute('hidden', '');
    document.body.classList.remove('touring');
    if (cleanup()) {
      ESI.setLang(read('lang') || 'en', true);
      if (ESI.auth.current()) location.hash = '#/'; else location.hash = '#/signin';
      ESI.render();
    }
  }
  function finish() {
    run++;
    current = null;
    end();
    count.textContent = '';
    say.textContent = w('done');
    speak({ id: 'done', say: WORDS.done });
    pauseBtn.hidden = nextBtn.hidden = true;
  }
  function stop(silently) {
    run++;
    quiet();
    if (running) end();
    bar.hidden = true;
    pauseBtn.hidden = nextBtn.hidden = false;
    if (!silently) arrow.setAttribute('hidden', '');
  }
  function pause(state) {
    paused = state;
    labels();
    if (window.speechSynthesis) window.speechSynthesis[state ? 'pause' : 'resume']();
    if (audio) { if (state) audio.pause(); else audio.play().catch(function () {}); }
  }
  // Only a real person's actions pause the tour; the presenter's own clicks do not.
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (!e.isTrusted || !running) return;
      if (type === 'keydown' && e.key === 'Escape') return stop();
      if (e.target.closest && e.target.closest('.guide-ui')) return;
      pause(true);
    }, { passive: true });
  });
  window.addEventListener('pagehide', function () { if (running) { quiet(); cleanup(); } });

  /* ---------- choosing what to watch ---------- */
  var welcome = make('div', 'guide-card guide-ui');
  welcome.hidden = true;
  welcome.setAttribute('role', 'dialog');
  function openWelcome() {
    closeHelp();
    stop(true);
    arrow.setAttribute('hidden', '');
    welcome.textContent = '';
    welcome.appendChild(make('strong', '', 'See how this site works · Akkaataa marsariitiin kun hojjetu ilaali'));
    welcome.appendChild(make('p', 'hint', 'The arrow signs up with a made-up account, uses each service and explains it. / Xiyyi herrega uumameen seenee tajaajila hunda fayyadamee ibsa.'));
    var row = make('div', 'tour-controls');
    row.appendChild(button('btn small', '▶ English', function () { play(null, 'en'); }));
    row.appendChild(button('btn small', '▶ Afaan Oromoo', function () { play(null, 'om'); }));
    row.appendChild(button('btn small ghost', 'Close · Cufi', function () { welcome.hidden = true; write('guideSeen', true); }));
    welcome.appendChild(row);
    var list = make('details', 'fold');
    list.appendChild(make('summary', '', pick(['Choose one part only', 'Kutaa tokko qofa filadhu'])));
    var parts = make('div', 'guide-chips');
    ESI.tour.forEach(function (chapter) {
      parts.appendChild(button('chip', pick(chapter.name), function () { play([chapter.id]); }));
    });
    list.appendChild(parts);
    welcome.appendChild(list);
    welcome.hidden = false;
  }

  /* ---------- the helper chat ---------- */
  // words: what a student may type, in either language. show: tour chapter. page: where to go.
  var TOPICS = [
    { id: 'password', chip: ['I forgot my password', 'Jecha darbii irraanfadhe'], words: 'forgot forget reset lost irraanfadhe dagadhe', show: 'signin', page: '#/signup',
      text: ['Accounts are saved only on your own phone or computer, so a password cannot be sent to you. Press "New student? Sign up" and make a new account.', 'Herregni bilbila yookaan kompiitara kee qofa irratti kuufama, kanaaf jechi darbii siif hin ergamu. "Barataa haaraa? Herrega bani" tuqiitii herrega haaraa bani.'] },
    { id: 'signin', chip: ['I cannot sign in', 'Seenuu dadhabe'], words: 'sign signin signup login log account username password register herrega seeni seenuu maqaa darbii galmaa', show: 'signin', page: '#/signin',
      text: ['First time on this device? Press "New student? Sign up". The username needs 3 to 30 letters or numbers and the password at least 6 characters. An account made on another phone does not work here.', 'Meeshaa kana irratti yeroo jalqabaaf? "Barataa haaraa? Herrega bani" tuqi. Maqaan qubee yookaan lakkoofsa 3 hanga 30, jechi darbii yoo xiqqaate 6. Herregni bilbila biraa irratti baname asitti hin hojjetu.'] },
    { id: 'files', chip: ['Download files and past papers', 'Faayiloota buufachuu'], words: 'download file files pdf paper papers document telegram book worksheet module buufadhu buufachuu faayilii waraqaa kitaaba', show: 'files', page: '#/papers',
      text: ['Open "Past exam papers" or "Files by teacher" and press Download. Files marked "Group members only" are not on the site yet.', '"Waraqaa qormaata darbe" yookaan "Faayiloota barsiisaan" banii "Buufadhu" tuqi. Faayiloonni "Miseensota garee qofaaf" jedhan hanga ammaatti marsariitii irra hin jiran.'] },
    { id: 'weekly', chip: ['Weekly practice and exam', 'Shaakala torbanii'], words: 'weekly week practice timed hint torban torbanii gorsa', show: 'exams', page: '#/weekly',
      text: ['Open "Weekly practice and exams", choose your grade, subject and unit, then the answer style. Practice gives hints; the exam is timed, so stay on the screen.', '"Shaakala fi qormaata torbanii" bani, kutaa, gosa barnootaa fi boqonnaa filadhu, sana booda akkaataa deebii filadhu. Shaakalli gorsa kenna; qormaatni sa\'aatii qaba, kanaaf fuula sana irra turi.'] },
    { id: 'exams', chip: ['Exams and tests', 'Qormaata'], words: 'exam exams test mock saturday score qormaata qorumsa sanbata qabxii', show: 'exams', page: '#/exams',
      text: ['The Exams page has the next Saturday exam. For practice at any time, use "Mock exam" or the short test of 5 questions.', 'Fuulli qormaataa guyyaa qormaata Sanbataa itti aanu qaba. Yeroo barbaaddetti shaakaluuf "Qormaata shaakalaa" yookaan qormaata gabaabaa fayyadami.'] },
    { id: 'lessons', chip: ['Find my lessons', 'Barnoota koo barbaaduu'], words: 'lesson lessons note notes subject grade practice practise study unit barnoota yaadannoo kutaa shaakala boqonnaa', show: 'lessons', page: '#/learn',
      text: ['Press "Lessons", choose your grade, then your subject. Each unit has a note and practice questions.', '"Barnoota" tuqi, kutaa kee, sana booda gosa barnootaa filadhu. Boqonnaan hundi yaadannoo fi gaaffii shaakalaa qaba.'] },
    { id: 'live', chip: ['Live Zoom class', 'Barnoota Zoom'], words: 'live zoom class meeting kallattii zuumii', show: 'live', page: '#/live',
      text: ['The join button appears on the "Live class" page when a teacher has planned a class.', 'Mallattoon ittiin seenan yeroo barsiisaan barnoota qopheessu fuula "Kallattii" irratti mul\'ata.'] },
    { id: 'code', chip: ['Coding', 'Koodii'], words: 'code coding program programming python java html css javascript php koodii sagantaa', show: 'live', page: '#/code',
      text: ['Open "Coding". Read a lesson, press "Try it", then Run.', '"Koodii" bani. Barnoota dubbisi, "Yaali" tuqi, sana booda hojjechiisi.'] },
    { id: 'join', chip: ['Register or teach with us', 'Galmaa\'uu yookaan barsiisuu'], words: 'join volunteer teacher tutor attendance form hirmaannaa barsiisaa barsiisuu galmee unka', show: 'people', page: '#/register',
      text: ['"Register" has one form for students and one for volunteer teachers. "Attendance" is filled in after class.', '"Galmee" unka barattootaa fi kan barsiisotaa qaba. "Hirmaannaan" barnoota booda guutama.'] },
    { id: 'language', chip: ['Change the language', 'Afaan jijjiiruu'], words: 'language english oromo oromiffa afaan ingliffa', show: 'more', page: '',
      text: ['Press the button at the top right: "Afaan Oromoo" or "English".', 'Mallattoo gubbaa mirgaa jiru tuqi: "English" yookaan "Afaan Oromoo".'] },
    { id: 'offline', chip: ['No internet / the app', 'Interneetii malee / appii'], words: 'offline internet app apk android install data interneetii appii', show: 'more', page: '#/',
      text: ['After your first visit, lessons and mock exams work without internet. Android users can also download the app from the home page. Downloading files needs internet.', 'Yeroo jalqabaa booda barnoonni fi qormaanni shaakalaa interneetii malee hojjetu. Fayyadamtoonni Android appii fuula jalqabaa irraa buufachuu danda\'u. Faayilii buufachuuf interneetiin barbaachisa.'] }
  ];
  var SUBJECT_WORDS = { maths: 'math maths mathematics herrega herreega', physics: 'physics fiiziksii', chemistry: 'chemistry keemistrii kemistirii',
    biology: 'biology baayoloojii', english: 'english ingliffa', aptitude: 'aptitude', history: 'history seenaa', geography: 'geography ji\'oograafii', economics: 'economics ikonoomiksii', science: 'science saayinsii' };

  var chat = make('div', 'guide-chat guide-ui');
  chat.hidden = true;
  chat.setAttribute('role', 'dialog');
  var log = make('div', 'guide-log'), chips = make('div', 'guide-chips'), form = make('form', 'guide-form'), input = make('input');
  log.setAttribute('aria-live', 'polite');
  input.type = 'text';
  input.maxLength = 300;
  form.appendChild(input);
  var sendBtn = make('button', 'btn small');
  sendBtn.type = 'submit';
  form.appendChild(sendBtn);
  var chatHead = make('div', 'guide-chat-head'), chatTitle = make('strong');
  chatHead.appendChild(chatTitle);
  chatHead.appendChild(button('btn small ghost', '✕', function () { closeHelp(); }));
  [chatHead, log, chips, form].forEach(function (el) { chat.appendChild(el); });

  function bubble(text, mine) {
    var el = make('div', 'guide-msg' + (mine ? ' mine' : ''), text);
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }
  function actions(list) {
    var row = make('div', 'guide-chips');
    list.forEach(function (a) { row.appendChild(a); });
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
  }
  function goTo(page) {
    return button('chip', pick(['Take me there', 'Achitti na geessi']), function () {
      closeHelp();
      // Signing in comes first for every page.
      location.hash = ESI.auth.current() ? page : (page === '#/signup' ? '#/signup' : '#/signin');
    });
  }
  function showMe(chapter) { return button('chip', pick(['▶ Show me', '▶ Na agarsiisi']), function () { play([chapter]); }); }
  function teacherHelp(question) {
    var out = [];
    if (C.contactEmail) {
      var mail = make('a', 'chip', pick(['Email a teacher', 'Barsiisaaf imeelii ergi']));
      mail.href = 'mailto:' + C.contactEmail + '?subject=' + encodeURIComponent('ESI: help needed') + '&body=' + encodeURIComponent(question || '');
      out.push(mail);
    }
    if (/^https:\/\//.test(C.studyGroupUrl || '')) {
      var tg = make('a', 'chip', pick(['Study group on Telegram', 'Garee qo\'annoo Telegraam']));
      tg.href = C.studyGroupUrl; tg.target = '_blank'; tg.rel = 'noopener';
      out.push(tg);
    }
    return out;
  }
  function answer(topic) {
    bubble(pick(topic.text));
    var list = [showMe(topic.show)];
    if (topic.page) list.unshift(goTo(topic.page));
    actions(list);
  }
  function has(words, typed) {
    return words.split(' ').filter(function (word) {
      return typed.some(function (t) { return t === word || (word.length > 4 && t.indexOf(word) === 0); });
    }).length;
  }
  function reply(question) {
    var typed = question.toLowerCase().replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean);
    var grade = +(question.match(/\b(7|8|9|10|11|12)\b/) || [])[1] || 0;
    var subject = Object.keys(SUBJECT_WORDS).filter(function (s) { return has(SUBJECT_WORDS[s], typed); })[0];
    var best = TOPICS.map(function (topic) { return { topic: topic, n: has(topic.words, typed) }; })
      .sort(function (a, b) { return b.n - a.n; })[0];
    if (subject && !(best.n > 1)) {
      var g = grade || read('grade') || 12;
      var units = ESI.units[g + ':' + subject];
      bubble(units ?
        pick(['Let us take it step by step. Read the note of one unit, practise its questions, then ask your teacher what is still hard. Here is Grade ', 'Suuta suutaan haa deemnu. Yaadannoo boqonnaa tokkoo dubbisi, gaaffii isaa shaakali, sana booda waan sitti ulfaatu barsiisaa kee gaafadhu. Kutaa ']) + g + '.' :
        pick(['Tell me your grade too, for example "grade 8 maths".', 'Kutaa kees natti himi, fakkeenyaaf "kutaa 8 herrega".']));
      if (units) actions([goTo('#/subject/' + g + '/' + subject), goTo2('#/tutors/' + subject, ['Who teaches it', 'Eenyutu barsiisa'])].concat(teacherHelp(question)));
      return;
    }
    if (best.n) return answer(best.topic);
    bubble(pick(['I do not have an answer for that. Tell me in a few words what is difficult (sign in, files, exams, lessons, live class, coding), or send your question to a teacher.',
      'Gaaffii kanaaf deebii hin qabu. Waan sitti ulfaate jecha muraasaan natti himi (seenuu, faayiloota, qormaata, barnoota, Zoom, koodii), yookaan gaaffii kee barsiisaaf ergi.']));
    actions(teacherHelp(question));
  }
  function goTo2(page, label) {
    var b = goTo(page);
    b.textContent = pick(label);
    return b;
  }
  function openHelp() {
    stop(true);
    arrow.setAttribute('hidden', '');
    welcome.hidden = true;
    chatTitle.textContent = pick(['ESI helper', 'Gargaaraa ESI']);
    input.placeholder = pick(['Write what is difficult…', 'Waan sitti ulfaate barreessi…']);
    sendBtn.textContent = pick(['Send', 'Ergi']);
    log.textContent = '';
    chips.textContent = '';
    bubble(pick(['Hello. I am an automatic helper, not a person. What is difficult for you?', 'Akkam. Ani gargaaraa ofumaan hojjetu, nama miti. Maaltu sitti ulfaate?']));
    TOPICS.forEach(function (topic) {
      chips.appendChild(button('chip', pick(topic.chip), function () { bubble(pick(topic.chip), true); answer(topic); }));
    });
    chat.hidden = false;
  }
  function closeHelp() { chat.hidden = true; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) return;
    input.value = '';
    bubble(q, true);
    reply(q);
  });

  /* ---------- the two buttons that are always there ---------- */
  var dock = make('div', 'guide-dock guide-ui');
  var tourBtn = button('guide-tour', '', openWelcome), helpBtn = button('guide-help', '', openHelp);
  dock.appendChild(tourBtn);
  dock.appendChild(helpBtn);
  function dockLabels() {
    tourBtn.textContent = pick(['▶ How it works', '▶ Akkamitti hojjeta']);
    helpBtn.textContent = pick(['? Help', '? Gargaarsa']);
  }
  [bar, welcome, chat, dock, arrow].forEach(function (el) { document.body.appendChild(el); });
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-guide]');
    if (el) openWelcome();
  });
  ESI.onRender = dockLabels;

  // A tour that was cut off (page closed or reloaded) leaves its demonstration account: remove it.
  if (cleanup()) { ESI.setLang(read('lang') || 'en', true); ESI.render(); }
  dockLabels();
  // First visit: offer the tour. A browser only allows the voice after the visitor presses a button.
  if (!read('guideSeen') && !ESI.auth.current()) openWelcome();
})();
