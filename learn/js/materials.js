/* Exam papers, notes and worksheets posted in our "Towards Brighter Future" Telegram group.
   The files stay in Telegram: each link opens the post, for group members only.
   Rows have the same shape as rows in the teachers' Google Sheet. */
(function () {
  var BASE = 'https://t.me/c/3374224491/';
  function add(type, grade, subject, list) {
    var stream = /^(physics|chemistry|biology)$/.test(subject) && /^1[12]$/.test(grade) ? 'natural' : '';
    list.forEach(function (m) {
      ESI.materials.push({ type: type, grade: grade, stream: stream, subject: subject, title: m[1], link: BASE + m[0] });
    });
  }
  ESI.materials = [];

  add('exam', '12', 'maths', [[657, 'Grade 12 Mathematics final exam'], [144, '2015 university entrance exam: Mathematics (natural)']]);
  add('exam', '12', 'physics', [[666, 'Grade 12 Physics final exam']]);
  add('exam', '12', 'chemistry', [[683, 'Grade 12 Chemistry final exam']]);
  add('exam', '12', 'biology', [[685, 'Grade 12 Biology final exam']]);
  add('exam', '11', 'maths', [[658, 'Grade 11 Mathematics final exam (Oromia Education Bureau)']]);
  add('exam', '11', 'chemistry', [[661, 'Grade 11 Chemistry final exam, 2016']]);
  add('exam', '9 10 11', 'maths', [[659, 'Last year\'s Mathematics final exams, Grades 9–11']]);

  add('file', '12', 'maths', [[442, 'Mathematics notebook'], [647, 'Mathematics module'],
    [433, '2018 Mathematics entrance exam: related contents'], [418, 'Permutation, combination and probability'],
    [357, 'Combination'], [325, 'Probability questions'], [297, '500 Mathematics questions for Grade 12']]);
  add('file', '11', 'maths', [[588, 'Worksheet: Grade 11, units 7 and 8']]);
  add('file', '12', 'english', [[421, 'Reading comprehension']]);
  add('file', '12', 'aptitude', [[645, 'English Scholastic Aptitude Test module'], [233, 'Exam techniques for the aptitude test'],
    [209, 'Aptitude: analogy'], [210, 'Scholastic aptitude test tutorial']]);
  add('file', '12', 'chemistry', [[643, 'Chemistry module'], [586, 'Worksheet: electrochemistry'],
    [648, 'Chemistry past questions, 2000–2011']]);
  add('file', '11', 'chemistry', [[598, 'Worksheet: Grade 11 Chemistry, 2018'],
    [401, 'Grade 11 unit 1 linked with Grade 9 units 1 and 2']]);
  add('file', '12', 'physics', [[644, 'Physics module']]);
  add('file', '12', 'biology', [[646, 'Biology module'], [596, 'Worksheet: unit 1, applications of biology'],
    [277, 'Unit 3: Enzymes'], [205, 'Biology short note for the tutorial class']]);
  add('file', '11 12', 'biology', [[665, 'Biology first-semester final practice, 2016']]);
  add('file', '9 10 11 12', 'biology', [[204, 'Biology short note, Grades 9–12']]);
})();

/* Practice questions posted in the group. Answers and explanations were worked out when they were added;
   three questions with no correct option were left out. */
ESI.unit(12, 'aptitude', 'Entrance practice set 1',
`Questions from our Towards Brighter Future group.
## Tips
- Rewrite powers with the same base: 8 = 2³, 4 = 2².
- a² − b² = (a − b)(a + b).
- For ax² + bx + c = 0, the product of the roots is c / a.`,
[['x and y are positive integers and 3x − 2y = 5. What is 8ˣ / 4ʸ?', '32', '8', '16', '64', '2 to the power 3x − 2y = 2⁵ = 32.'],
 ['Choose the odd number pair.', '9, 8', '12, 4', '10, 6', '11, 5', 'The others add up to 16; 9 + 8 = 17.'],
 ['Which number is different from the others?', '221', '121', '169', '289', '121, 169 and 289 are squares; 221 is not.'],
 ['A number is picked at random from the first 50 prime numbers. What is the probability that it is even?', '1/50', '49/50', '1/2', '0', 'Only 2 is an even prime.'],
 ['What is 1005² − 1004²?', '2009', '2001', '1001', '2010', '(1005 − 1004)(1005 + 1004) = 2009.'],
 ['Which is the largest?', '3⁴⁰', '2⁵⁰', '4³⁰', '5²⁰', 'Compare 2⁵, 3⁴, 4³ and 5²: 81 is the largest.'],
 ['What is the product of the solutions of 6x² − 11x + 3 = 0?', '1/2', '11/6', '−1/2', '2', 'c / a = 3/6.'],
 ['m ≠ 0 and n/3 = m/4. What is n/m?', '3/4', '4/3', '1/4', '1/3', 'Multiply both sides by 3 and divide by m.'],
 ['What is 1/2 + 0.5 + 50/100 + 5/10 + 10/20?', '2.5', '1.5', '2.0', '3.0', 'Each term is 0.5, and there are five.']]);

ESI.unit(12, 'aptitude', 'Entrance practice set 2',
`A harder set from our Towards Brighter Future group.
## Tips
- Look for a pattern such as n² + 1 or n² − 1.
- A taxicab number is a sum of two cubes in two different ways.
- Compare large powers by taking the same root of each.`,
[['x and y are positive integers and 11x − 3y = 5. What is 2048ˣ / 8ʸ?', '32', '16', '64', '128', '2 to the power 11x − 3y = 2⁵ = 32.'],
 ['Which pair does not follow the same rule?', '15, 224', '13, 170', '11, 122', '9, 82', 'The others are n and n² + 1; 224 = 15² − 1.'],
 ['Which number is different from the others?', '2744', '1729', '4104', '13832', '2744 = 14³. The others are sums of two cubes in two ways.'],
 ['What is 5005² − 4995²?', '100,000', '10,000', '50,000', '200,000', '10 × 10,000.'],
 ['Which is the largest?', '3⁷⁵', '2¹⁰⁰', '4⁵⁰', '5⁴⁰', 'Compare 2²⁰, 3¹⁵, 4¹⁰ and 5⁸.'],
 ['What is the product of the solutions of (3/4)x² − (5/12)x − 1/2 = 0?', '−2/3', '−3/8', '5/9', '−1/2', '(−1/2) ÷ (3/4) = −2/3.'],
 ['a, b ≠ 0 and (3a + b)/b = 7. What is (a² + b²)/(ab)?', '5/2', '13/6', '25/12', '17/4', 'a/b = 2, so a/b + b/a = 2 + 1/2.'],
 ['What is 3/8 + 0.625 + 75/100 + 18/24 + 1.25 + 1/4?', '4.0', '3.5', '4.5', '5.0', '0.375 + 0.625 + 0.75 + 0.75 + 1.25 + 0.25 = 4.']]);
