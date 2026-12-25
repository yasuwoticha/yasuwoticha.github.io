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
    '11:maths': { start: '2027-01-02', topics: [
      ['Unit 1: relations and functions', 'Unit 1: relations and functions'],
      ['Unit 2: rational expressions and functions', 'Unit 2: rational expressions and functions'],
      ['Unit 3: matrices', 'Unit 3: matrices'],
      ['Unit 4: determinants', 'Unit 4: determinants'],
      ['Revision of Units 1 to 4', 'Irra-deebii of Units 1 to 4'],
      ['Unit 5: vectors', 'Unit 5: vectors'],
      ['Unit 6: transformations of the plane', 'Unit 6: transformations of the plane'],
      ['Unit 7: statistics', 'Unit 7: statistics'],
      ['Unit 8: probability', 'Unit 8: probability'],
      ['Revision of Units 5 to 8', 'Irra-deebii of Units 5 to 8'],
      ['Functions and graphs again', 'Functions and graphs again'],
      ['Matrices, determinants and vectors again', 'Matrices, determinants and vectors again'],
      ['Statistics and probability again', 'Statistics and probability again'],
      ['Model exam: all eight units', 'Qormaata moodeelaa: all eight units']
    ] },
    '11:physics': { start: '2027-01-02', topics: [
      ['Unit 1: physics and human society', 'Unit 1: physics and human society'],
      ['Unit 2: adding vectors', 'Unit 2: adding vectors'],
      ['Unit 2: components and vectors', 'Unit 2: components and vectors'],
      ['Unit 3: motion with constant acceleration', 'Unit 3: motion with constant acceleration'],
      ['Unit 3: free fall and average speed', 'Unit 3: free fall and average speed'],
      ['Revision of Units 1 to 3', 'Irra-deebii of Units 1 to 3'],
      ['Unit 4: Newton\'s laws', 'Unit 4: Newton\'s laws'],
      ['Unit 4: friction', 'Unit 4: friction'],
      ['Unit 4: momentum, work and power', 'Unit 4: momentum, work and power'],
      ['Revision of Unit 4', 'Irra-deebii of Unit 4'],
      ['Vectors and motion again', 'Vectors and motion again'],
      ['Motion and forces again', 'Motion and forces again'],
      ['Calculations from all four units', 'Calculations from all four units'],
      ['Model exam: all four units', 'Qormaata moodeelaa: all four units']
    ] },
    '11:chemistry': { start: '2027-01-02', topics: [
      ['Atomic structure: particles and theories', 'Atomic structure: particles and theories'],
      ['Atoms and moles: calculations', 'Atoms and moles: calculations'],
      ['Chemical bonding', 'Chemical bonding'],
      ['Gases and states of matter', 'Gases and states of matter'],
      ['Revision: atoms, bonding and states', 'Irra-deebii: atoms, bonding and states'],
      ['Chemical kinetics', 'Chemical kinetics'],
      ['Chemical equilibrium', 'Chemical equilibrium'],
      ['Calculations: moles and gases', 'Calculations: moles and gases'],
      ['Revision: kinetics and equilibrium', 'Irra-deebii: kinetics and equilibrium'],
      ['Revision: atomic structure', 'Irra-deebii: atomic structure'],
      ['Revision: bonding and states', 'Irra-deebii: bonding and states'],
      ['Calculations from all topics', 'Calculations from all topics'],
      ['Revision: all topics', 'Irra-deebii: all topics'],
      ['Model exam: all topics', 'Qormaata moodeelaa: all topics']
    ] },
    '11:biology': { start: '2027-01-02', topics: [
      ['The science of biology', 'The science of biology'],
      ['Characteristics of animals', 'Characteristics of animals'],
      ['Enzymes', 'Enzymes'],
      ['Genetics', 'Genetics'],
      ['Revision: science, animals and enzymes', 'Irra-deebii: science, animals and enzymes'],
      ['Population and natural resources', 'Population and natural resources'],
      ['Revision: genetics and population', 'Irra-deebii: genetics and population'],
      ['Revision: animals and enzymes', 'Irra-deebii: animals and enzymes'],
      ['Revision: science and genetics', 'Irra-deebii: science and genetics'],
      ['Revision: animals and population', 'Irra-deebii: animals and population'],
      ['Revision: enzymes and genetics', 'Irra-deebii: enzymes and genetics'],
      ['Revision: science and population', 'Irra-deebii: science and population'],
      ['Revision: all topics', 'Irra-deebii: all topics'],
      ['Model exam: all topics', 'Qormaata moodeelaa: all topics']
    ] },
    '11:history': { start: '2027-01-02', topics: [
      ['Unit 1: history, historiography and human evolution', 'Unit 1: history, historiography and human evolution'],
      ['Unit 2: ancient world civilizations', 'Unit 2: ancient world civilizations'],
      ['Unit 3: Ethiopia and the Horn to 1300', 'Unit 3: Ethiopia and the Horn to 1300'],
      ['Unit 4: the Middle Ages and early modern world', 'Unit 4: the Middle Ages and early modern world'],
      ['Unit 5: peoples and states of Africa to 1500', 'Unit 5: peoples and states of Africa to 1500'],
      ['Unit 6: Africa and the outside world, 1500 to 1880s', 'Unit 6: Africa and the outside world, 1500 to 1880s'],
      ['Unit 7: Ethiopia, 13th to mid-16th century', 'Unit 7: Ethiopia, 13th to mid-16th century'],
      ['Unit 8: Ethiopia, mid-16th to mid-19th century', 'Unit 8: Ethiopia, mid-16th to mid-19th century'],
      ['Unit 9: the age of revolutions', 'Unit 9: the age of revolutions'],
      ['Revision of Units 1 to 4', 'Irra-deebii of Units 1 to 4'],
      ['Revision of Units 5 and 6', 'Irra-deebii of Units 5 and 6'],
      ['Revision of Units 7 and 8', 'Irra-deebii of Units 7 and 8'],
      ['Revision: world history', 'Irra-deebii: world history'],
      ['Model exam: all nine units', 'Qormaata moodeelaa: all nine units']
    ] },
    '11:geography': { start: '2027-01-02', topics: [
      ['Landforms and geology of Africa', 'Landforms and geology of Africa'],
      ['Climate, vegetation and soils', 'Climate, vegetation and soils'],
      ['Population of Africa', 'Population of Africa'],
      ['Economic activities and resources', 'Economic activities and resources'],
      ['Revision of exams 1 to 4', 'Irra-deebii qormaata 1 to 4'],
      ['Environment and conservation', 'Environment and conservation'],
      ['Map work and time', 'Map work and time'],
      ['Population calculations', 'Population calculations'],
      ['Revision: physical geography', 'Irra-deebii: physical geography'],
      ['Revision: economy and environment', 'Irra-deebii: economy and environment'],
      ['Calculations: maps and population', 'Calculations: maps and population'],
      ['Revision: maps and landforms', 'Irra-deebii: maps and landforms'],
      ['Revision: all topics', 'Irra-deebii: all topics'],
      ['Model exam: all topics', 'Qormaata moodeelaa: all topics']
    ] },
    '11:english': { start: '2027-01-02', topics: [
      ['Tenses', 'Tenses'],
      ['Conditionals and wishes', 'Conditionals and wishes'],
      ['Passive voice and reported speech', 'Passive voice and reported speech'],
      ['Relative clauses and participles', 'Relative clauses and participles'],
      ['Revision of exams 1 to 4', 'Irra-deebii qormaata 1 to 4'],
      ['Gerunds, infinitives and modals', 'Gerunds, infinitives and modals'],
      ['Comparison, quantifiers, articles and prepositions', 'Comparison, quantifiers, articles and prepositions'],
      ['Agreement, linking words and question tags', 'Agreement, linking words and question tags'],
      ['Revision of exams 6 to 8', 'Irra-deebii qormaata 6 to 8'],
      ['Vocabulary, expressions and reading skills', 'Vocabulary, expressions and reading skills'],
      ['Revision: tenses and conditionals', 'Irra-deebii: tenses and conditionals'],
      ['Revision: passive, reported speech and clauses', 'Irra-deebii: passive, reported speech and clauses'],
      ['Revision: verbs, forms and vocabulary', 'Irra-deebii: verbs, forms and vocabulary'],
      ['Model exam: all topics', 'Qormaata moodeelaa: all topics']
    ] },
    '11:aptitude': { start: '2027-01-02', topics: [
      ['Synonyms', 'Synonyms'],
      ['Analogies', 'Analogies'],
      ['Number series', 'Number series'],
      ['Letter series and coding', 'Letter series and coding'],
      ['Revision of exams 1 to 4', 'Irra-deebii qormaata 1 to 4'],
      ['Percentages and ratios', 'Percentages and ratios'],
      ['Antonyms', 'Antonyms'],
      ['Averages, ages and work', 'Averages, ages and work'],
      ['Classification', 'Classification'],
      ['Speed, distance and time', 'Speed, distance and time'],
      ['Logical reasoning', 'Logical reasoning'],
      ['Data interpretation', 'Data interpretation'],
      ['Revision: numbers and reasoning', 'Irra-deebii: numbers and reasoning'],
      ['Model exam: all sections', 'Qormaata moodeelaa: all sections']
    ] },
    '12:english': { start: '2027-01-02', topics: [
      ['Tenses', 'Tenses'],
      ['Conditionals and wishes', 'Conditionals and wishes'],
      ['Passive voice and reported speech', 'Passive voice and reported speech'],
      ['Relative clauses and participles', 'Relative clauses and participles'],
      ['Revision of exams 1 to 4', 'Irra-deebii qormaata 1 to 4'],
      ['Gerunds, infinitives and modals', 'Gerunds, infinitives and modals'],
      ['Comparison, quantifiers, articles and prepositions', 'Comparison, quantifiers, articles and prepositions'],
      ['Agreement, linking words and question tags', 'Agreement, linking words and question tags'],
      ['Revision of exams 6 to 8', 'Irra-deebii qormaata 6 to 8'],
      ['Vocabulary, expressions and reading skills', 'Vocabulary, expressions and reading skills'],
      ['Revision: tenses and conditionals', 'Irra-deebii: tenses and conditionals'],
      ['Revision: passive, reported speech and clauses', 'Irra-deebii: passive, reported speech and clauses'],
      ['Revision: verbs, forms and vocabulary', 'Irra-deebii: verbs, forms and vocabulary'],
      ['Model exam: all topics', 'Qormaata moodeelaa: all topics']
    ] },
    '12:aptitude': { start: '2027-01-02', topics: [
      ['Synonyms', 'Synonyms'],
      ['Analogies', 'Analogies'],
      ['Number series', 'Number series'],
      ['Letter series and coding', 'Letter series and coding'],
      ['Revision of exams 1 to 4', 'Irra-deebii qormaata 1 to 4'],
      ['Percentages and ratios', 'Percentages and ratios'],
      ['Antonyms', 'Antonyms'],
      ['Averages, ages and work', 'Averages, ages and work'],
      ['Classification', 'Classification'],
      ['Speed, distance and time', 'Speed, distance and time'],
      ['Logical reasoning', 'Logical reasoning'],
      ['Data interpretation', 'Data interpretation'],
      ['Revision: numbers and reasoning', 'Irra-deebii: numbers and reasoning'],
      ['Model exam: all sections', 'Qormaata moodeelaa: all sections']
    ] },
    '12:history': { start: '2027-01-02', topics: [
      ['History as a discipline and human origins', 'History as a discipline and human origins'],
      ['The ancient world', 'The ancient world'],
      ['Ancient and medieval Ethiopia and the Horn', 'Ancient and medieval Ethiopia and the Horn'],
      ['Medieval Europe to early capitalism', 'Medieval Europe to early capitalism'],
      ['Revision of exams 1 to 4', 'Irra-deebii qormaata 1 to 4'],
      ['Revolutions and nationalism', 'Revolutions and nationalism'],
      ['Colonialism and resistance in Africa', 'Colonialism and resistance in Africa'],
      ['Ethiopia from 1855 to 1941', 'Ethiopia from 1855 to 1941'],
      ['Revision of exams 6 to 8', 'Irra-deebii qormaata 6 to 8'],
      ['The world wars and the years between', 'The world wars and the years between'],
      ['Africa, Ethiopia and the world since 1945', 'Africa, Ethiopia and the world since 1945'],
      ['Revision of the 20th century', 'Irra-deebii of the 20th century'],
      ['Revision: the older periods', 'Irra-deebii: the older periods'],
      ['Model exam: all topics', 'Qormaata moodeelaa: all topics']
    ] },
    '12:geography': { start: '2027-01-02', topics: [
      ['Geography, research and GIS', 'Geography, research and GIS'],
      ['Map reading, scale and time', 'Map reading, scale and time'],
      ['Landforms, geology and drainage', 'Landforms, geology and drainage'],
      ['Climate, vegetation and soils', 'Climate, vegetation and soils'],
      ['Revision of exams 1 to 4', 'Irra-deebii qormaata 1 to 4'],
      ['Population', 'Population'],
      ['Economic activities', 'Economic activities'],
      ['Settlement, transport and regional bodies', 'Settlement, transport and regional bodies'],
      ['Revision of exams 6 to 8', 'Irra-deebii qormaata 6 to 8'],
      ['The environment and sustainability', 'The environment and sustainability'],
      ['Calculations: population and maps', 'Calculations: population and maps'],
      ['Revision: physical geography', 'Irra-deebii: physical geography'],
      ['Revision: human geography and maps', 'Irra-deebii: human geography and maps'],
      ['Model exam: all topics', 'Qormaata moodeelaa: all topics']
    ] },
    '12:maths': { start: '2027-01-02', topics: [
      ['Unit 1: sequences and their terms', 'Boqonnaa 1: sequences and their terms'],
      ['Unit 1: series and sums', 'Boqonnaa 1: series and sums'],
      ['Unit 2: derivatives', 'Boqonnaa 2: derivatives'],
      ['Unit 2: applications of derivatives', 'Boqonnaa 2: applications of derivatives'],
      ['Unit 2: integrals and area', 'Boqonnaa 2: integrals and area'],
      ['Revision of Units 1 and 2', 'Irra-deebii boqonnaa 1 and 2'],
      ['Unit 3: averages and dispersion', 'Boqonnaa 3: averages and dispersion'],
      ['Unit 3: variance, standard deviation and skewness', 'Boqonnaa 3: variance, standard deviation and skewness'],
      ['Unit 4: linear programming', 'Boqonnaa 4: linear programming'],
      ['Unit 5: ratio, percentage and simple interest', 'Boqonnaa 5: ratio, percentage and simple interest'],
      ['Unit 5: compound interest, depreciation and annuities', 'Boqonnaa 5: compound interest, depreciation and annuities'],
      ['Unit 5: taxation and money', 'Boqonnaa 5: taxation and money'],
      ['Revision of Units 3 to 5', 'Irra-deebii boqonnaa 3 to 5'],
      ['Model exam: all five units', 'Qormaata moodeelaa: all five units']
    ] },
    '12:chemistry': { start: '2027-01-02', topics: [
      ['Unit 1: acid-base concepts', 'Boqonnaa 1: acid-base concepts'],
      ['Unit 1: pH and weak acids', 'Boqonnaa 1: pH and weak acids'],
      ['Unit 1: buffers, salts and titrations', 'Boqonnaa 1: buffers, salts and titrations'],
      ['Unit 2: redox reactions and oxidation numbers', 'Boqonnaa 2: redox reactions and oxidation numbers'],
      ['Unit 2: electrolysis and Faraday', 'Boqonnaa 2: electrolysis and Faraday'],
      ['Unit 2: voltaic cells', 'Boqonnaa 2: voltaic cells'],
      ['Revision of Units 1 and 2', 'Irra-deebii boqonnaa 1 and 2'],
      ['Unit 3: industrial chemistry, the big processes', 'Boqonnaa 3: industrial chemistry, the big processes'],
      ['Unit 3: fertilisers and manufacturing industries', 'Boqonnaa 3: fertilisers and manufacturing industries'],
      ['Unit 4: polymers', 'Boqonnaa 4: polymers'],
      ['Unit 5: the environment and pollution', 'Boqonnaa 5: the environment and pollution'],
      ['Unit 5: climate change and green chemistry', 'Boqonnaa 5: climate change and green chemistry'],
      ['Revision of Units 3 to 5', 'Irra-deebii boqonnaa 3 to 5'],
      ['Model exam: all five units', 'Qormaata moodeelaa: all five units']
    ] },
    '12:biology': { start: '2027-01-02', topics: [
      ['Unit 1: applications of biology', 'Boqonnaa 1: applications of biology'],
      ['Unit 2: kinds of microorganisms', 'Boqonnaa 2: kinds of microorganisms'],
      ['Unit 2: viruses, disease and uses of microbes', 'Boqonnaa 2: viruses, disease and uses of microbes'],
      ['Unit 3: carbohydrates, lipids and metabolism', 'Boqonnaa 3: carbohydrates, lipids and metabolism'],
      ['Unit 3: photosynthesis', 'Boqonnaa 3: photosynthesis'],
      ['Revision of Units 1 to 3', 'Irra-deebii boqonnaa 1 to 3'],
      ['Unit 3: respiration and fermentation', 'Boqonnaa 3: respiration and fermentation'],
      ['Unit 4: evolution', 'Boqonnaa 4: evolution'],
      ['Revision: energy and evolution', 'Revision: energy and evolution'],
      ['Unit 5: nervous system, drugs and sense organs', 'Boqonnaa 5: nervous system, drugs and sense organs'],
      ['Unit 5: hormones and homeostasis', 'Boqonnaa 5: hormones and homeostasis'],
      ['Unit 6: climate change', 'Boqonnaa 6: climate change'],
      ['Revision of Units 4 to 6', 'Irra-deebii boqonnaa 4 to 6'],
      ['Model exam: all six units', 'Qormaata moodeelaa: all six units']
    ] },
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
