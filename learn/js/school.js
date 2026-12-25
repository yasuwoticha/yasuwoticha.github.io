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

  ESI.codeTeacher = { html: 'rahmato', css: 'rahmato', js: 'tulu', php: 'tulu', java: 'yasin', python: 'yasin' };

  // Our story, as [English, Afaan Oromo].
  ESI.story = [
    ['From 2023, while I was still at boarding school, I taught on my own in Dodola and the surrounding areas. During the summer breaks I helped students prepare for the Grade 8 ministry examination and the boarding school entrance examination, and I taught Grade 9 students.',
     'Bara 2023 irraa eegalee, osoo mana barumsaa bultii barachaa jiruu, Doddolaa fi naannoo ishee jiranitti dhuunfaa kootti barsiisaan ture. Boqonnaa gannaa keessa barattoonni qormaata ministeeraa kutaa 8 fi qormaata seensa mana barumsaa bultiif akka qophaa\'an nan gargaare, barattoota kutaa 9 illee nan barsiise.'],
    ['After I finished high school in 2025, I brought together a team of talented students who give their time freely, without any payment. In July 2025 we founded the Ethiopian Scholars Initiative.',
     'Bara 2025 barnoota sadarkaa lammaffaa erga xumuree booda, barattoota cimoo kaffaltii tokko malee yeroo isaanii bilisaan kennan garee tokkotti nan walitti qabe. Adoolessa 2025 keessa Ethiopian Scholars Initiative hundeessine.']
  ];
  // Shown until the Google Sheet has its own "timeline" rows: [date, title, details] in each language.
  ESI.history = [
    [['2023', 'Teaching begins', 'Independent classes in Dodola and nearby areas: Grade 8 ministry exam, boarding entrance exam and Grade 9 summer lessons.'],
     ['2023', 'Barsiisuun jalqabame', 'Doddolaa fi naannoo isheetti barnoota dhuunfaa: qormaata ministeeraa kutaa 8, qormaata seensa mana barumsaa bultii fi barnoota gannaa kutaa 9.']],
    [['July 2025', 'Initiative founded', 'A volunteer team joins. All teaching is free.'],
     ['Adoolessa 2025', 'Initiative hundeeffame', 'Gareen tola ooltotaa makame. Barnoonni hundi bilisa.']]
  ];

  // Exam plans: one exam every second Saturday from "start". Topics are [English, Afaan Oromo]; no questions here.
  ESI.plans = {
    '8:english': { start: '2027-01-02', topics: [
      ['Economic activities in rural areas', 'Sochii dinagdee baadiyyaa'],
      ['Types of calendars', 'Gosoota kaalaandarii'],
      ['Traffic rules', 'Seera tiraafikaa'],
      ['Endemic animals', 'Bineensota Itoophiyaa qofaa'],
      ['Livestock farming', 'Horsiisa horii'],
      ['Revision of units 1 to 5', 'Irra-deebii boqonnaa 1-5'],
      ['Afforestation', 'Bosona dhaabuu'],
      ['Charity', 'Arjooma'],
      ['Personal hygiene', 'Qulqullina dhuunfaa'],
      ['Gender equality', 'Wal-qixxummaa saalaa'],
      ['Computer technology', 'Teeknooloojii kompiitaraa'],
      ['Conversation and punctuation', 'Haasaa fi sirna tuqaalee'],
      ['Revision of units 6 to 10', 'Irra-deebii boqonnaa 6-10'],
      ['Model exam: all ten units', 'Qormaata moodeelaa: boqonnaa 1-10']
    ] },
    '8:science': { start: '2027-01-02', topics: [
      ['Measurement and scientific investigation', 'Safara fi qorannaa saayinsaawaa'],
      ['Temperature, density and scientific notation', 'Teempireechara, rukkina fi barreeffama saayinsaawaa'],
      ['Matter and atoms', 'Maatarii fi atoomii'],
      ['Organic compounds', 'Kompaawundoota orgaanikii'],
      ['Oxides, acids, bases and salts', 'Oksaayidii, asiidii, beezii fi ashaboo'],
      ['Revision of units 1 to 3', 'Irra-deebii boqonnaa 1-3'],
      ['Skin, muscles and bones', 'Gogaa, maashaa fi lafee'],
      ['Digestion and breathing', 'Bullaa\'insa nyaataa fi hargansuu'],
      ['Blood circulation and reproduction', 'Marsaa dhiigaa fi wal-hormaataa'],
      ['Ecosystems and conservation', 'Sirnakkoo fi kunuunsa'],
      ['The solar system', 'Sirna soolaarii'],
      ['Light, sound, heat, electricity and magnetism', 'Ifa, sagalee, ho\'a, elektirikii fi maagineetii'],
      ['Revision of units 4 to 7', 'Irra-deebii boqonnaa 4-7'],
      ['Model exam: all seven units', 'Qormaata moodeelaa: boqonnaa 1-7']
    ] },
    '12:physics': { start: '2027-01-02', topics: [
      ['Physics in other fields', 'Fiiziksii dameewwan biroo keessatti'],
      ['Projectile motion', 'Sochii darbatamaa'],
      ['Rotational motion and torque', 'Sochii naannawaa fi torkii'],
      ['Kepler and gravitation', 'Seerota Keeppilar fi harkisa'],
      ['Revision of units 1 and 2', 'Irra-deebii boqonnaa 1-2'],
      ['Density and pressure', 'Densiitii fi dhiibbaa'],
      ['Pascal and Archimedes', 'Paaskaal fi Arkimedis'],
      ['Fluid flow and safety', 'Yaa\'insa dhangala\'oo fi of-eeggannoo'],
      ['Magnetic fields and forces', 'Dirree fi humna maagneetii'],
      ['Induction and transformers', 'Indaakshinii fi tiraansifoormarii'],
      ['Semiconductors and diodes', 'Walakkaa dabarsituu fi daayoodii'],
      ['Transistors and logic gates', 'Tiraanzistarii fi balbala loojikii'],
      ['Revision of units 3 to 5', 'Irra-deebii boqonnaa 3-5'],
      ['Model exam: all five units', 'Qormaata moodeelaa: boqonnaa 1-5']
    ] },
    '8:maths': { start: '2027-01-02', topics: [
      ['Rational numbers: comparing and order', 'Lakkoofsota raashinaalii: walmadaalchisuu fi tartiibessuu'],
      ['The four operations with rational numbers', 'Qoyyaboota afran lakkoofsota raashinaalii irratti'],
      ['Squares and square roots', 'Iskuweerii fi ruutii iskuweerii'],
      ['Cubes and cube roots', 'Kiyuubii fi ruutii kiyuubii'],
      ['Linear equations', 'Himoota walqixaa sararaawaa'],
      ['Inequalities and graphs', 'Walcaalmaa fi giraafii'],
      ['Revision of units 1 to 3', 'Irra-deebii boqonnaa 1-3'],
      ['Similar figures', 'Walfakkaatina danaalee'],
      ['Angles of a triangle', 'Kofoota rogsadee'],
      ['Pythagoras\' theorem', 'Tiiramii Paayitaagoras'],
      ['Circles', 'Geengoo'],
      ['Solids: area and volume', 'Danaalee jaboo: bal\'ina fi qabee'],
      ['Probability', 'Carraa ta\'uumsaa'],
      ['Model exam: all eight units', 'Qormaata moodeelaa: boqonnaa 1-8']
    ] }
  };

  ESI.classesOf = function (id) {
    var found = {};
    ESI.grades.forEach(function (g) {
      Object.keys(assign[g]).forEach(function (s) {
        if (assign[g][s] === id) (found[s] = found[s] || []).push(g);
      });
    });
    if (Object.keys(ESI.codeTeacher).some(function (l) { return ESI.codeTeacher[l] === id; })) found.programming = [11, 12];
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
