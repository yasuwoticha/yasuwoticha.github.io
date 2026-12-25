/* The study programme, July 2025 to December 2026.
   Natural sciences follows our 24-week reading schedule. Each of its weeks is given three weeks here
   (learn, practise, test) and each of the six phases ends with a catch-up week: 78 weeks.
   Social sciences and Grades 7-8 follow the same pattern. Teachers can edit any line. */
(function () {
  function rows(text) {
    return text.trim().split('\n').map(function (line) { return line.split('|').map(function (x) { return x.trim(); }); });
  }

  // columns: maths | physics | chemistry | biology | aptitude | english
  var natural = rows(`
G-10 short note, part 1|Kinematics 1: motion in one dimension|G-12 Unit 1, module insight and questions|G-11 Units 1 and 2 short note|Exercises 1–7|Grammar note, Model 1
G-10 short note, part 2|Kinematics 2: two dimensions and projectiles|G-12 Unit 2, questions for Units 1–2|G-11 Unit 3 short note and review|Exercises 8–14|Grammar note, Model 2
G-11 Unit 1, Extreme book questions|Dynamics: Newton's laws and friction|G-12 Unit 3, module questions|G-11 Units 4 and 5 short note|Worksheet and note, part 1|Grammar note, Model 3
G-11 Unit 2, Extreme book questions|Dynamics: work, energy and momentum|G-12 Units 4 and 5, all G-12 questions|G-11 Unit 6, Grade 11 recap|Worksheet and note, part 2|Grammar note, Model 4
G-11 Unit 3, Extreme questions|Fluid mechanics: statics and pressure|G-11 Units 1 and 2|G-9, first 2 units|Data interpretation|Grammar note, Model 5
G-11 Units 4 and 5, Extreme|Fluid mechanics: flow|G-11 Unit 3, module questions|G-9, next 2 units|Exam technique drills|Grammar note, Model 6
G-11 Unit 6, Extreme questions|Electrostatics: fields and potential|G-11 Units 4 and 5, questions|G-10, first 3 units|Analogy and series|Grammar note, Model 7
G-11 Units 7 and 8, Extreme|Electrostatics: capacitors and dielectrics|G-11 Unit 6, all its questions|G-10, remaining 3 units|Classification drills|Grammar note, Model 8
G-12 Unit 1: sequences and series|Electric current: Ohm's law and circuits|G-11 insight, Units 1–3|G-12 Units 1 and 2, deep study|Verbal reasoning and definitions|Oromia 2017 model, part 1
G-12 Unit 2: introduction to calculus|Electric current: Kirchhoff and networks|G-11 insight, Units 4–6|G-12 Unit 3, deep study|Logic games and puzzles|Oromia 2017 model, part 2
G-12 Unit 3: statistics and probability|Electromagnetism: magnetic fields|G-10 module insight, part 1|G-12 Units 3 and 4, deep study|Review of Exercises 1–14|Akaki model, part 1
G-12 Unit 4: linear programming|Electromagnetism: induction and AC|G-10 module insight, part 2|G-12 Unit 5, deep study|Data interpretation and analogy test|Akaki model, part 2
G-12 Unit 5, Extreme practice|Heat and temperature|Workbook: G-9 and G-10 sections|G-12 Unit 6, deep study|2016 entrance aptitude paper|Arada model, part 1
All-unit G-11 questions, Units 1–4|Optics: geometric and wave|Workbook: G-11 and G-12 sections|G-12 Units 4–6, revision|2017 Grade 12 aptitude model|Arada model, part 2
All-unit G-11 questions, Units 5–8|Sound waves and oscillations|G-12 question bank, all units|G-9 and G-10 short notes together|2015 aptitude model|G-12 Lideta model, part 1
G-9 and G-10 full worksheet|Semiconductors and modern physics|G-11 question bank, all units|G-11 and G-12 short notes together|2016 aptitude model|G-12 Lideta model, part 2
G-12 all-unit questions|Lideta and Akaki models|Oromia and Akaki models|Model 01 and Arada model|Entrance papers 2003–2006|Oromia 2017, timed re-test
Arada and Akaki models|Arada model and solutions|Arada and Lideta models|2016 final exam and error review|Entrance papers 2007–2010|Akaki model, timed re-test
Final model and Oromia 2017|Oromia 2017 model|Model with answers, set 1|Oromia 2017 model and Akaki exam|Entrance papers 2011–2014|Arada model, timed re-test
Pilot Lideta exam and solutions|Oromia 2016 model|Model with answers, set 2|2013 model and Lideta model|Entrance papers 2015–2017|G-12 Lideta, timed re-test
Ethiomatric G-11, all units|Model: mechanics and waves|Insight revision: G-10 and G-11|Past questions: G-9 and G-10|Quantitative and data speed drills|Mock 1 with answers
Ethiomatric G-12, all units|Model: electricity and optics|Insight revision: G-12 and workbook|Past questions: G-11 and G-12|Verbal and logic speed drills|Mock 2 with answers
Re-work of the sub-city models|Formulas, units and model mistakes|Mistake review of all models|Mistake log from all models|Full timed entrance mock 1|Full grammar review
Final mock, Grades 9–12|Final mock with answers|Final mock with answers|Final mock|Full timed entrance mock 2|Final full model exam`);

  // columns: maths | history | geography | economics
  var social = rows(`
G-10 short note, part 1|G-11, part 1|G-11, part 1|G-11, part 1
G-10 short note, part 2|G-11, part 2|G-11, part 2|G-11, part 2
G-11, part 1|G-11, part 3|G-11, part 3|G-11, part 3
G-11, part 2|G-11, part 4 and recap|G-11, part 4 and recap|G-11, part 4
G-11, part 3|G-9, first half|G-9, first half|G-11, part 5
G-11, part 4|G-9, second half|G-9, second half|G-11, part 6
G-11, part 5|G-10, first half|G-10, first half|G-11 revision
G-11, part 6|G-10, second half|G-10, second half|G-11 question practice
G-12, part 1|G-12, part 1|G-12, part 1|G-12, part 1
G-12, part 2|G-12, part 2|G-12, part 2|G-12, part 2
G-12, part 3|G-12, part 3|G-12, part 3|G-12, part 3
G-12, part 4|G-12, part 4|G-12, part 4|G-12, part 4
G-12, part 5|G-12, part 5|G-12, part 5|G-12, part 5
All-unit G-11 questions|G-12 revision|G-12 revision|G-12 revision
All-unit G-12 questions|G-9 and G-10 together|G-9 and G-10 together|G-11 short notes
G-9 and G-10 full worksheet|G-11 and G-12 together|G-11 and G-12 together|G-11 and G-12 together
Lideta and Akaki models|Arada model|Arada model|Arada model
Arada model|Akaki and Lideta models|Akaki and Lideta models|Akaki and Lideta models
Oromia model|Oromia model|Oromia model|Oromia model
Pilot exam and solutions|Past entrance papers|Past entrance papers|Past entrance papers
Past questions: G-9 and G-10|Past questions: G-9 and G-10|Past questions: G-9 and G-10|Past questions: G-11
Past questions: G-11 and G-12|Past questions: G-11 and G-12|Past questions: G-11 and G-12|Past questions: G-12
Mistake log from all models|Mistake log from all models|Mistake log from all models|Mistake log from all models
Final mock|Final mock|Final mock|Final mock`);
  // aptitude and English are read by both streams
  social = social.map(function (w, i) { return w.concat(natural[i].slice(4)); });

  // columns: maths | general science | english
  var junior = rows(`
G-7, part 1|G-7, part 1|Grammar and reading 1
G-7, part 2|G-7, part 2|Grammar and reading 2
G-7, part 3|G-7, part 3|Grammar and reading 3
G-7, part 4|G-7, part 4|Grammar and reading 4
G-7, part 5|G-7, part 5|Grammar and reading 5
G-7, part 6|G-7, part 6|Grammar and reading 6
G-7, part 7|G-7, part 7|Grammar and reading 7
G-7, part 8|G-7, part 8|Grammar and reading 8
G-8: rational numbers|G-8: scientific investigation|Grammar and reading 9
G-8: squares, cubes and roots|G-8: matter and atoms|Grammar and reading 10
G-8: equations and inequalities|G-8: compounds|Grammar and reading 11
G-8: similar figures|G-8: skin, muscles, bones, digestion|Grammar and reading 12
G-8: angles and Pythagoras|G-8: breathing, blood, reproduction|Grammar and reading 13
G-8: circles|G-8: ecosystems and resources|Grammar and reading 14
G-8: solids|G-8: the solar system|Grammar and reading 15
G-8: probability|G-8: light, sound, heat, electricity|Grammar and reading 16
G-7 revision|G-7 revision|Past exam practice 1
G-8 revision|G-8 revision|Past exam practice 2
G-7 and G-8 worksheet|G-7 and G-8 questions|Past exam practice 3
Grade 8 past exam 1|Grade 8 past exam 1|Past exam practice 4
Grade 8 past exam 2|Grade 8 past exam 2|Past exam practice 5
Grade 8 past exam 3|Grade 8 past exam 3|Past exam practice 6
Mistake log|Mistake log|Mistake log
Final mock|Final mock|Final mock`);

  var seniorDay = [['12:00–2:00', '6–8 am', 'Aptitude or English'], ['2:00–8:00', '8 am–2 pm', 'School and lunch'],
    ['8:00–12:00', '2–6 pm', 'First core subject'], ['1:00–5:40', '7–11:40 pm', 'Second core subject']];
  var seniorPhases = ['Foundation I: Grades 9, 10 and early 11', 'Foundation II: Grades 9 and 10 with core modules',
    'Grade 12, Units 1–3, with Grade 11 and 10 insight', 'Grade 12 finals, workbooks and all-unit drills',
    'Sub-city and regional model exams', 'Full mock exams and entrance readiness'];

  ESI.programme = {
    start: '2025-07-07', // a Monday
    tracks: {
      natural: {
        name: ['Natural 9–12', 'Uumamaa 9–12'],
        cols: ['maths', 'physics', 'chemistry', 'biology', 'aptitude', 'english'],
        phases: seniorPhases, day: seniorDay, weeks: natural,
        days: [['aptitude', 'maths', 'biology'], ['english', 'chemistry', 'physics'], ['aptitude', 'maths', 'biology'],
          ['english', 'chemistry', 'physics'], ['aptitude english', 'maths', 'chemistry']],
        saturday: [['6–8 am', 'Aptitude and English'], ['8–10:30 am', 'Maths and Physics'], ['10:30 am–1 pm', 'Biology and Chemistry'],
          ['1–3 pm', 'Marking, mistake log and review']]
      },
      social: {
        name: ['Social 9–12', 'Hawaasaa 9–12'],
        cols: ['maths', 'history', 'geography', 'economics', 'aptitude', 'english'],
        phases: seniorPhases, day: seniorDay, weeks: social,
        days: [['aptitude', 'maths', 'history'], ['english', 'economics', 'geography'], ['aptitude', 'maths', 'history'],
          ['english', 'economics', 'geography'], ['aptitude english', 'maths', 'economics']],
        saturday: [['6–8 am', 'Aptitude and English'], ['8–10:30 am', 'Maths and Economics'], ['10:30 am–1 pm', 'History and Geography'],
          ['1–3 pm', 'Marking, mistake log and review']]
      },
      junior: {
        name: ['Grades 7–8', 'Kutaa 7–8'],
        cols: ['maths', 'science', 'english'],
        phases: ['Grade 7, first half', 'Grade 7, second half', 'Grade 8, first half', 'Grade 8, second half',
          'Revision and past exams', 'Mock exams'],
        day: [['12:30–1:30', '6:30–7:30 am', 'English'], ['2:00–8:00', '8 am–2 pm', 'School and lunch'],
          ['9:00–10:30', '3–4:30 pm', 'First core subject'], ['12:30–2:00', '6:30–8 pm', 'Second core subject']],
        weeks: junior,
        days: [['english', 'maths', 'science'], ['english', 'science', 'maths'], ['english', 'maths', 'science'],
          ['english', 'science', 'maths'], ['english', 'maths', 'science']],
        saturday: [['8–9 am', 'English'], ['9–10 am', 'Maths'], ['10:30–11:30 am', 'General science'], ['11:30 am–12 noon', 'Marking and review']]
      }
    }
  };
})();
