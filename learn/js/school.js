/* Teachers, subjects and who teaches what. */
(function () {
  var ESI = window.ESI = { units: {}, code: [] };

  ESI.teachers = {
    yasin: { name: 'Yasin Woticha Nure', founder: true },
    tulu: { name: 'Tulu Wario Kimo' },
    mustafa: { name: 'Mustafa Nageso Wabe' },
    amin: { name: 'Amin Muhammed Qasim' },
    hasan: { name: 'Hasan Jatano' },
    fuad: { name: 'Fuad Aliyyi Abdurahman' },
    rahmato: { name: 'Rahmato Abdalla' },
    musa: { name: 'Musa Bedhaso Nure' }
  };

  // id: [English name, Afaan Oromo name, colour, short mark]
  ESI.subjects = {
    maths: ['Mathematics', 'Herreega', '#2f6fb3', '∑'],
    science: ['General Science', 'Saayinsii Waliigalaa', '#2e8b57', 'Sc'],
    english: ['English', 'Afaan Ingilizii', '#8a4fb0', 'Aa'],
    physics: ['Physics', 'Fiiziksii', '#c05621', 'F'],
    chemistry: ['Chemistry', 'Keemistrii', '#b83280', 'H₂'],
    biology: ['Biology', 'Baayoloojii', '#38803a', 'Bio'],
    history: ['History', 'Seenaa', '#8b5e34', 'H'],
    geography: ['Geography', 'Ji\'oogiraafii', '#0f7c86', 'G'],
    aptitude: ['Aptitude', 'Dandeettii', '#b7791f', '?!'],
    economics: ['Economics', 'Ikonoomiksii', '#4c51a8', 'E']
  };

  var junior = ['science', 'maths', 'english'];
  var nine = ['maths', 'physics', 'chemistry', 'biology', 'english', 'history', 'geography', 'aptitude'];
  var natural = ['maths', 'physics', 'chemistry', 'biology', 'english', 'aptitude'];
  var social = ['maths', 'english', 'aptitude', 'history', 'geography', 'economics'];

  ESI.grades = [7, 8, 9, 10, 11, 12];
  ESI.hasStreams = function (g) { return g >= 11; };
  ESI.subjectsFor = function (g, stream) {
    if (g <= 8) return junior;
    if (g <= 10) return nine;
    return stream === 'social' ? social : natural;
  };

  var assign = {
    7: { science: 'hasan', maths: 'fuad', english: 'musa' },
    8: { science: 'hasan', maths: 'yasin', english: 'musa' },
    9: { maths: 'tulu', physics: 'amin', english: 'amin', chemistry: 'rahmato', biology: 'fuad',
         history: 'mustafa', geography: 'mustafa', aptitude: 'musa' },
    11: { maths: 'yasin', aptitude: 'yasin', chemistry: 'tulu', english: 'hasan', physics: 'rahmato',
          biology: 'fuad', history: 'mustafa', geography: 'mustafa', economics: 'musa' }
  };
  assign[10] = assign[9];
  assign[12] = assign[11];
  ESI.teacherOf = function (g, subject) { return ESI.teachers[assign[g][subject]]; };

  ESI.classesOf = function (id) {
    var found = {};
    ESI.grades.forEach(function (g) {
      Object.keys(assign[g]).forEach(function (s) {
        if (assign[g][s] === id) (found[s] = found[s] || []).push(g);
      });
    });
    if (id === 'yasin') found.programming = [11, 12];
    return found;
  };

  // A lesson: questions are [question, right answer, wrong, wrong, wrong, explanation].
  ESI.unit = function (grade, subject, title, note, questions) {
    var key = grade + ':' + subject;
    (ESI.units[key] = ESI.units[key] || []).push({ title: title, note: note, questions: questions });
  };
  ESI.lesson = function (id, title, note, sample, questions) {
    ESI.code.push({ id: id, title: title, note: note, sample: sample, questions: questions });
  };
})();
