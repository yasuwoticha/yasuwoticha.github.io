/* Starter lessons, Grade 11 and 12. Teachers should check and extend them. */
ESI.unit(11, 'maths', 'Unit 1: Relations and functions',
`- A function gives exactly one output for each input.
= (f∘g)(x) = f(g(x))
- Inverse: solve y = f(x) for x.
- You cannot divide by zero or take the square root of a negative number.`,
[['f(x) = 2x + 5 and g(x) = 2x + 5. Find f(g(3)).', '27', '121', '22', '28', 'First g, then f.'],
 ['f(x) = 5x − 8. Find f(−3).', '−23', '−6', '−7', '29', 'Substitute x.'],
 ['f(x) = 2x − 4. Find f⁻¹(4).', '4', '0', '8', '5', 'Solve 2x − 4 = the value.'],
 ['What is the domain of f(x) = 1/(x + 5)?', 'all real x except −5', 'all real x except 5', 'x > −5', 'all real x', 'The bottom cannot be 0.'],
 ['f(x) = 2x + 3 and g(x) = 2x + 4. Find f(g(1)).', '15', '14', '30', '11', 'First g, then f.'],
 ['f(x) = 3x − 9. Find f(−2).', '−15', '−8', '3', '21', 'Substitute x.'],
 ['f(x) = 3x − 1. Find f⁻¹(5).', '2', '14', '4/3', '6', 'Solve 3x − 1 = the value.'],
 ['What is the domain of f(x) = √(x + 5)?', 'x ≥ −5', 'x ≤ −5', 'x ≥ 5', 'all real x', 'The inside cannot be negative.'],
 ['f(x) = 3x + 2 and g(x) = 4x + 3. Find f(g(2)).', '35', '88', '19', '36', 'First g, then f.'],
 ['f(x) = 4x − 9. Find f(2).', '−1', '−3', '17', '−14', 'Substitute x.']]);

ESI.unit(11, 'maths', 'Unit 2: Rational expressions and functions',
`- A rational expression is one polynomial divided by another.
= (x² − a²)/(x − a) = x + a, when x ≠ a
- Vertical asymptote: where the bottom is 0.
- Equal degrees: the horizontal asymptote is the ratio of the leading coefficients.`,
[['Solve 49/(x − 1) = 7.', '8', '344', '7', '6', 'x − 1 = 49/7.'],
 ['Solve 24/(x − 2) = 8.', '5', '194', '3', '1', 'x − 2 = 24/8.'],
 ['What is the horizontal asymptote of y = (8x + 9)/(x − 3)?', 'y = 8', 'y = 3', 'x = 8', 'y = 0', 'Ratio of the leading coefficients.'],
 ['Solve 21/(x − 1) = 7.', '4', '148', '3', '2', 'x − 1 = 21/7.'],
 ['What is the vertical asymptote of y = (x + 9)/(x − 6)?', 'x = 6', 'x = −6', 'x = −9', 'y = 6', 'Set the bottom to 0.'],
 ['Find the value of (x² − 81)/(x − 9) when x = 16.', '25', '7', '175', '26', 'It simplifies to x + 9.'],
 ['What is the horizontal asymptote of y = (8x + 1)/(2x − 5)?', 'y = 4', 'y = 0.2', 'x = 4', 'y = 0', 'Ratio of the leading coefficients.'],
 ['Solve 14/(x − 2) = 2.', '9', '30', '7', '5', 'x − 2 = 14/2.'],
 ['What is the vertical asymptote of y = (x + 8)/(x − 6)?', 'x = 6', 'x = −6', 'x = −8', 'y = 6', 'Set the bottom to 0.'],
 ['Find the value of (x² − 4)/(x − 2) when x = 19.', '21', '17', '357', '22', 'It simplifies to x + 2.']]);

ESI.unit(11, 'maths', 'Unit 3: Matrices',
`- Add entry by entry; multiply by a number entry by entry.
- AB exists when the columns of A match the rows of B.
- Multiply row by column.`,
[['A = [1 5; 3 4] and B = [1 1; 3 1] (rows separated by ;). What is AB?', '[16 6; 15 7]', '[1 5; 9 4]', '[16 15; 6 7]', '[2 6; 6 5]', 'Row times column.'],
 ['A = [6 9; 6 7] and B = [5 6; 5 7]. What is 3A + B?', '[23 33; 23 28]', '[11 15; 11 14]', '[33 45; 33 42]', '[21 27; 21 28]', 'Multiply each entry, then add.'],
 ['A is a 2 × 5 matrix and B is 5 × 3. What is the order of AB?', '2 × 3', '5 × 5', '3 × 2', '2 × 5', 'Outer numbers.'],
 ['A = [4 5; 2 5] and B = [2 4; 3 5] (rows separated by ;). What is AB?', '[23 41; 19 33]', '[8 20; 6 25]', '[23 19; 41 33]', '[6 9; 5 10]', 'Row times column.'],
 ['A = [9 6; 6 6] and B = [9 9; 5 7]. What is 2A + B?', '[27 21; 17 19]', '[18 15; 11 13]', '[36 30; 22 26]', '[27 24; 16 20]', 'Multiply each entry, then add.'],
 ['A = [4 1; 4 4] and B = [1 2; 1 2] (rows separated by ;). What is AB?', '[5 10; 8 16]', '[4 2; 4 8]', '[5 8; 10 16]', '[5 3; 5 6]', 'Row times column.'],
 ['A = [7 7; 8 2] and B = [5 5; 2 8]. What is 2A + B?', '[19 19; 18 12]', '[12 12; 10 10]', '[24 24; 20 20]', '[17 17; 12 18]', 'Multiply each entry, then add.'],
 ['A = [5 5; 3 1] and B = [1 2; 1 3] (rows separated by ;). What is AB?', '[10 25; 4 9]', '[5 10; 3 3]', '[10 4; 25 9]', '[6 7; 4 4]', 'Row times column.'],
 ['A = [4 1; 6 1] and B = [9 6; 8 6]. What is 2A + B?', '[17 8; 20 8]', '[13 7; 14 7]', '[26 14; 28 14]', '[22 13; 22 13]', 'Multiply each entry, then add.'],
 ['A is a 3 × 4 matrix and B is 4 × 2. What is the order of AB?', '3 × 2', '4 × 4', '2 × 3', '3 × 4', 'Outer numbers.']]);

ESI.unit(11, 'maths', 'Unit 4: Determinants',
`= det [a b; c d] = ad − bc
- A matrix is singular when its determinant is 0.
- For a triangular matrix, multiply the main diagonal.`,
[['For which value of k is the matrix [k 6; 2 2] singular?', '6', '24', '1/6', '7', 'Determinant 0: 2k − 12 = 0.'],
 ['What is the determinant of [6 3; -2 -2]?', '−6', '−18', '6', '−5', 'ad − bc.'],
 ['Find the determinant of the upper triangular matrix [3 3 6; 0 6 1; 0 0 1].', '18', '10', '36', '19', 'Product of the main diagonal.'],
 ['For which value of k is the matrix [k 4; 3 2] singular?', '6', '24', '1/6', '5', 'Determinant 0: 2k − 12 = 0.'],
 ['What is the determinant of [6 4; 0 -1]?', '−6', '4', '6', '−5', 'ad − bc.'],
 ['Find the determinant of the upper triangular matrix [4 1 1; 0 4 6; 0 0 2].', '32', '10', '38', '6', 'Product of the main diagonal.'],
 ['For which value of k is the matrix [k 2; 2 1] singular?', '4', '0.25', '3', '5', 'Determinant 0: 1k − 4 = 0.'],
 ['What is the determinant of [3 1; -6 9]?', '33', '21', '−27', '−33', 'ad − bc.'],
 ['Find the determinant of the upper triangular matrix [3 6 2; 0 1 3; 0 0 1].', '3', '5', '39', '36', 'Product of the main diagonal.'],
 ['For which value of k is the matrix [k 4; 2 2] singular?', '4', '16', '0.25', '5', 'Determinant 0: 2k − 8 = 0.']]);

ESI.unit(11, 'maths', 'Unit 5: Vectors',
`= |v| = √(x² + y²)
= u · v = x₁x₂ + y₁y₂
- Perpendicular vectors have a dot product of 0.`,
[['What is the magnitude of the vector (7, −24)?', '25', '31', '17', '625', '√(x² + y²).'],
 ['What is the dot product of (−6, 0) and (5, 7)?', '−30', '−42', '6', '−29', 'ac + bd.'],
 ['u = (−6, 0) and v = (−4, 3). What is 3u − v?', '(−14, −3)', '(−22, 3)', '(−2, −3)', '(−6, −9)', 'Component by component.'],
 ['For which k are (3, 3) and (k, 3) perpendicular?', '−3', '3', '−2', '−4', 'Their dot product is 0.'],
 ['What is the magnitude of the vector (9, 12)?', '15', '21', '3', '225', '√(x² + y²).'],
 ['What is the dot product of (8, −3) and (0, 5)?', '−15', '40', '15', '10', 'ac + bd.'],
 ['u = (2, 7) and v = (−6, −5). What is 2u − v?', '(10, 19)', '(−2, 9)', '(8, 12)', '(16, 24)', 'Component by component.'],
 ['For which k are (2, 2) and (k, 9) perpendicular?', '−9', '9', '−4/9', '−8', 'Their dot product is 0.'],
 ['What is the magnitude of the vector (−5, −12)?', '13', '17', '7', '169', '√(x² + y²).'],
 ['What is the dot product of (−3, 5) and (−6, 6)?', '48', '−48', '−12', '2', 'ac + bd.']]);

ESI.unit(11, 'maths', 'Unit 6: Transformations of the plane',
`- Reflect in the x-axis: (x, y) → (x, −y). In the y-axis: (−x, y).
- Reflect in y = x: (y, x).
- Rotate 90° anticlockwise: (−y, x). Rotate 180°: (−x, −y).
- Translate by (h, k): (x + h, y + k).`,
[['The point (4, 8) is reflected in the x-axis. Where is it now?', '(4, −8)', '(−4, 8)', '(8, 4)', '(−8, 4)', 'Apply the rule of the transformation.'],
 ['The point (1, 8) is reflected in the line y = x. Where is it now?', '(8, 1)', '(1, −8)', '(−1, 8)', '(−8, 1)', 'Apply the rule of the transformation.'],
 ['The point (3, 7) is reflected in the y-axis. Where is it now?', '(−3, 7)', '(3, −7)', '(7, 3)', '(−7, 3)', 'Apply the rule of the transformation.'],
 ['The point (3, 9) is reflected in the y-axis. Where is it now?', '(−3, 9)', '(3, −9)', '(9, 3)', '(−9, 3)', 'Apply the rule of the transformation.'],
 ['The point (5, 9) is reflected in the x-axis. Where is it now?', '(5, −9)', '(−5, 9)', '(9, 5)', '(−9, 5)', 'Apply the rule of the transformation.'],
 ['The point (5, 7) is reflected in the x-axis. Where is it now?', '(5, −7)', '(−5, 7)', '(7, 5)', '(−7, 5)', 'Apply the rule of the transformation.'],
 ['The point (4, 8) is translated by (3, −2). Where is it now?', '(7, 6)', '(4, −8)', '(−4, 8)', '(8, 4)', 'Apply the rule of the transformation.'],
 ['The point (4, 7) is reflected in the line y = x. Where is it now?', '(7, 4)', '(4, −7)', '(−4, 7)', '(−7, 4)', 'Apply the rule of the transformation.'],
 ['The point (2, 9) is translated by (2, 1). Where is it now?', '(4, 10)', '(2, −9)', '(−2, 9)', '(9, 2)', 'Apply the rule of the transformation.'],
 ['The point (1, 9) is reflected in the y-axis. Where is it now?', '(−1, 9)', '(1, −9)', '(9, 1)', '(−9, 1)', 'Apply the rule of the transformation.']]);

ESI.unit(11, 'maths', 'Unit 7: Statistics',
`= mean = sum ÷ n
= variance = Σ(x − mean)² ÷ n
= standard deviation = √variance
- Median: the middle value after ordering.`,
[['Find the median of 9, 29, 11, 18, 26, 15.', '16.5', '18', '15', '17.5', 'Order the data; average the two middle values.'],
 ['For the data 28, 19, 24, 6, 8, 21, 16, what is the inter-quartile range?', '16', '22', '19', '8', 'Q1 is the 2nd and Q3 the 6th of the 7 ordered values.'],
 ['Find the variance of the population 31, 33, 35, 37, 29.', '8', '40', '10', '33', 'Variance = average of (x − mean)², mean = 33.'],
 ['Find the mean of 5, 6, 26, 18, 15.', '14', '15', '21', '17.5', 'Mean = sum ÷ number of values.'],
 ['Find the coefficient of range of 24, 13, 28, 20, 22.', '15/41', '15', '13/28', '41/15', '(L − S)/(L + S).'],
 ['Find the median of 5, 7, 11, 16, 18, 3.', '9', '10', '7', '11', 'Order the data; average the two middle values.'],
 ['For the data 13, 7, 16, 24, 6, 22, 17, what is the quartile deviation?', '7.5', '15', '14.5', '16', 'QD = (Q3 − Q1)/2.'],
 ['Find the variance of the population 39, 35, 31, 47, 43.', '32', '160', '40', '39', 'Variance = average of (x − mean)², mean = 39.'],
 ['Find the mean of 5, 7, 25, 12, 16.', '13', '12', '20', '16.25', 'Mean = sum ÷ number of values.'],
 ['Find the coefficient of range of 26, 16, 6, 24, 2.', '6/7', '24', '1/13', '7/6', '(L − S)/(L + S).']]);

ESI.unit(11, 'maths', 'Unit 8: Probability',
`= probability = favourable outcomes ÷ all outcomes
- For independent events, multiply.
- Without replacement, the numbers change after each draw.`,
[['A bag has 2 red and 7 blue balls. Two are drawn without replacement. Probability both are red?', '1/36', '0.0494', '2/9', '4/9', 'a/(a+b) × (a−1)/(a+b−1).'],
 ['A bag has 4 red and 8 blue balls. Two are drawn without replacement. Probability both are red?', '1/11', '1/9', '1/3', '2/3', 'a/(a+b) × (a−1)/(a+b−1).'],
 ['A bag has 6 red and 7 blue balls. Two are drawn without replacement. Probability both are red?', '5/26', '0.213', '6/13', '12/13', 'a/(a+b) × (a−1)/(a+b−1).'],
 ['Two dice are thrown. What is the probability that the total is 6?', '5/36', '5/12', '1/6', '41/36', '5 of the 36 outcomes.'],
 ['A bag has 2 red and 4 blue balls. Two are drawn without replacement. Probability both are red?', '1/15', '1/9', '1/3', '2/3', 'a/(a+b) × (a−1)/(a+b−1).'],
 ['A bag has 3 red and 5 blue balls. Two are drawn without replacement. Probability both are red?', '3/28', '0.141', '0.375', '0.75', 'a/(a+b) × (a−1)/(a+b−1).'],
 ['Two dice are thrown. What is the probability that the total is 12?', '1/36', '1/12', '1/3', '1/18', '1 of the 36 outcomes.'],
 ['A bag has 4 red and 3 blue balls. Two are drawn without replacement. Probability both are red?', '2/7', '16/49', '4/7', '8/7', 'a/(a+b) × (a−1)/(a+b−1).'],
 ['A bag has 5 red and 5 blue balls. Two are drawn without replacement. Probability both are red?', '2/9', '0.25', '0.5', '1', 'a/(a+b) × (a−1)/(a+b−1).'],
 ['A bag has 5 red and 6 blue balls. Two are drawn without replacement. Probability both are red?', '2/11', '0.207', '5/11', '10/11', 'a/(a+b) × (a−1)/(a+b−1).']]);

ESI.unit(11, 'physics', 'Unit 1: Physics and human society',
`- Physics studies matter, energy and their interactions.
- Base SI units include the metre, kilogram, second and ampere.
- Accuracy is closeness to the true value; precision is closeness of repeated readings.`,
[['The branch of physics that studies heat is', 'thermodynamics', 'optics', 'acoustics', 'mechanics', 'Answer: thermodynamics'],
 ['The study of light is', 'optics', 'acoustics', 'mechanics', 'geology', 'Answer: optics'],
 ['The study of sound is', 'acoustics', 'optics', 'nuclear physics', 'astronomy', 'Answer: acoustics'],
 ['Which is a step in the scientific method?', 'testing a hypothesis', 'ignoring data', 'only guessing the result', 'copying a neighbour', 'Answer: testing a hypothesis'],
 ['One kilometre equals', '1000 m', '100 m', '10 000 m', '10 m', 'Answer: 1000 m'],
 ['One hour equals', '3600 s', '60 s', '360 s', '1000 s', 'Answer: 3600 s'],
 ['Which quantity has the unit kg/m³?', 'density', 'pressure', 'speed', 'force', 'Answer: density'],
 ['A prefix meaning one thousandth is', 'milli', 'kilo', 'centi', 'mega', 'Answer: milli'],
 ['The smallest division on a metre rule is usually', '1 mm', '1 cm', '0.01 mm', '1 m', 'Answer: 1 mm'],
 ['Mobile phones depend mainly on the physics of', 'electromagnetic waves', 'levers only', 'heat engines only', 'floating only', 'Answer: electromagnetic waves']]);

ESI.unit(11, 'physics', 'Unit 2: Vectors',
`- A scalar has size only; a vector has size and direction.
## Perpendicular vectors
= R = √(A² + B²)
## Components
= Fx = F cos θ      Fy = F sin θ`,
[['Two displacements of 7 m and 24 m act in opposite directions. What is the size of the resultant?', '17 m', '25 m', '31 m', '625 m', 'Subtract them.'],
 ['A force of 50 N acts 37° above the horizontal (sin 37° = 0.6). What is its vertical component?', '30 N', '40 N', '50 N', '250/3 N', 'F sin θ.'],
 ['Two displacements of 120 m and 160 m act at right angles. What is the size of the resultant?', '200 m', '280 m', '40 m', '40000 m', 'R = √(A² + B²).'],
 ['Two velocities of 70 m/s and 240 m/s act in opposite directions. What is the size of the resultant?', '170 m/s', '250 m/s', '310 m/s', '62500 m/s', 'Subtract them.'],
 ['A ball is thrown at 100 m/s 53° above the horizontal (cos 53° = 0.6). What is its horizontal component?', '60 m/s', '80 m/s', '100 m/s', '500/3 m/s', 'v cos θ.'],
 ['Two displacements of 9 m and 12 m act in opposite directions. What is the size of the resultant?', '3 m', '15 m', '21 m', '225 m', 'Subtract them.'],
 ['A force of 50 N acts 37° above the horizontal (cos 37° = 0.8). What is its horizontal component?', '40 N', '30 N', '50 N', '62.5 N', 'F cos θ.'],
 ['Two displacements of 80 m and 150 m act in the same direction. What is the size of the resultant?', '230 m', '170 m', '70 m', '28900 m', 'Add them.'],
 ['A force of 200 N acts 37° above the horizontal (cos 37° = 0.8). What is its horizontal component?', '160 N', '120 N', '200 N', '250 N', 'F cos θ.'],
 ['Two velocities of 36 m/s and 48 m/s act at right angles. What is the size of the resultant?', '60 m/s', '84 m/s', '12 m/s', '3600 m/s', 'R = √(A² + B²).']]);

ESI.unit(11, 'physics', 'Unit 3: Kinematics',
`= v = u + at
= s = ut + ½at²
= v² = u² + 2as
= average speed = total distance ÷ total time
- In free fall g is about 10 m/s².`,
[['A car starts at 0 m/s and accelerates at 3 m/s² for 2 s. How far does it travel?', '6 m', '12 m', '7 m', '5 m', 's = ut + ½at².'],
 ['A car goes from 4 m/s to 24 m/s in 5 s. What is its acceleration?', '4 m/s²', '4.8 m/s²', '20 m/s²', '5.6 m/s²', 'a = (v − u)/t.'],
 ['A car starts at 2 m/s and accelerates at 4 m/s² for 3 s. What is its final velocity?', '14 m/s', '16 m/s', '10 m/s', '36 m/s', 'v = u + at.'],
 ['A car starts at 10 m/s and accelerates at 2 m/s² for 4 s. How far does it travel?', '56 m', '72 m', '16 m', '57 m', 's = ut + ½at².'],
 ['A car starts at 0 m/s and accelerates at 4 m/s² for 6 s. What is its final velocity?', '24 m/s', '4 m/s', '144 m/s', '25 m/s', 'v = u + at.'],
 ['A car starts at 5 m/s and accelerates at 5 m/s² for 6 s. What is its final velocity?', '35 m/s', '40 m/s', '180 m/s', '36 m/s', 'v = u + at.'],
 ['A car starts at 10 m/s and accelerates at 4 m/s² for 5 s. What is its final velocity?', '30 m/s', '40 m/s', '54 m/s', '100 m/s', 'v = u + at.'],
 ['A car starts at 2 m/s and accelerates at 5 m/s² for 5 s. What is its final velocity?', '27 m/s', '29 m/s', '15 m/s', '125 m/s', 'v = u + at.'],
 ['A car goes from 4 m/s to 13 m/s in 3 s. What is its acceleration?', '3 m/s²', '13/3 m/s²', '9 m/s²', '17/3 m/s²', 'a = (v − u)/t.'],
 ['A car starts at 0 m/s and accelerates at 5 m/s² for 3 s. What is its final velocity?', '15 m/s', '5 m/s', '45 m/s', '16 m/s', 'v = u + at.']]);

ESI.unit(11, 'physics', 'Unit 4: Dynamics',
`= F = ma
= W = mg
= friction f = μN
= momentum p = mv      impulse = FΔt
= work W = Fd      power P = W/t
= kinetic energy = ½mv²`,
[['A net force of 10 N acts on a 2 kg body. What is its acceleration?', '5 m/s²', '20 m/s²', '0.2 m/s²', '8 m/s²', 'a = F/m.'],
 ['A force of 12 N moves a box 4 m in the direction of the force. How much work is done?', '48 J', '3 J', '16 J', '480 J', 'W = Fd.'],
 ['A 40 kg box slides on a level floor with coefficient of friction 0.5 (g = 10 m/s²). What is the friction force?', '200 N', '20 N', '400 N', '800 N', 'f = μmg.'],
 ['A net force of 8 N acts on a 2 kg body. What is its acceleration?', '4 m/s²', '16 m/s²', '0.25 m/s²', '6 m/s²', 'a = F/m.'],
 ['What is the kinetic energy of a 5 kg body moving at 8 m/s?', '160 J', '40 J', '320 J', '20 J', 'KE = ½mv².'],
 ['What is the momentum of a 5 kg body moving at 8 m/s?', '40 kg·m/s', '13 kg·m/s', '320 kg·m/s', '1.6 kg·m/s', 'p = mv.'],
 ['A 2 kg box slides on a level floor with coefficient of friction 0.5 (g = 10 m/s²). What is the friction force?', '10 N', '1 N', '20 N', '40 N', 'f = μmg.'],
 ['A 10 kg box slides on a level floor with coefficient of friction 0.4 (g = 10 m/s²). What is the friction force?', '40 N', '4 N', '100 N', '250 N', 'f = μmg.'],
 ['A 40 kg box slides on a level floor with coefficient of friction 0.1 (g = 10 m/s²). What is the friction force?', '40 N', '4 N', '400 N', '4000 N', 'f = μmg.'],
 ['A net force of 6 N acts on a 2 kg body. What is its acceleration?', '3 m/s²', '12 m/s²', '1/3 m/s²', '4 m/s²', 'a = F/m.']]);

ESI.unit(11, 'chemistry', 'Unit 1: Atomic structure',
`- Atomic number = protons. Mass number = protons + neutrons.
- Isotopes have different numbers of neutrons.
= E = hν
- Electrons fill the lowest energy orbitals first.`,
[['The mass number is the number of', 'protons plus neutrons', 'protons only', 'electrons only', 'neutrons minus protons', 'Answer: protons plus neutrons'],
 ['The charge of a neutron is', 'zero', '+1', '−1', '+2', 'Answer: zero'],
 ['An atom that loses an electron becomes', 'a positive ion', 'a negative ion', 'an isotope', 'a neutron', 'Answer: a positive ion'],
 ['The shape of an s orbital is', 'spherical', 'dumbbell', 'clover', 'cube', 'Answer: spherical'],
 ['The electron arrangement of sodium is', '2, 8, 1', '2, 8, 2', '2, 7, 2', '2, 8, 8', 'Answer: 2, 8, 1'],
 ['Elements in the same group have the same number of', 'outer electrons', 'neutrons', 'shells', 'protons', 'Answer: outer electrons'],
 ['A neutral phosphorus atom has mass number 31 and atomic number 15. How many neutrons does it have?', '16', '31', '15', '46', 'A − Z.'],
 ['A neutral aluminium atom has mass number 27 and atomic number 13. How many electrons does it have?', '13', '27', '16', '15', 'Neutral: electrons = protons.'],
 ['A neutral calcium atom has mass number 40 and atomic number 20. How many neutrons does it have?', '20', '40', '60', '21', 'A − Z.'],
 ['A neutral copper atom has mass number 63 and atomic number 29. How many protons does it have?', '29', '63', '36', '92', 'Z.']]);

ESI.unit(11, 'chemistry', 'Unit 2: Chemical bonding',
`- Ionic: electrons are transferred. Covalent: electrons are shared.
- Metallic: positive ions in a sea of electrons.
- Electron pairs repel, which decides the shape of a molecule.`,
[['The bond in MgO is', 'ionic', 'covalent', 'metallic', 'hydrogen bonding only', 'Answer: ionic'],
 ['A double covalent bond shares', 'two pairs of electrons', 'one pair', 'three pairs', 'no electrons', 'Answer: two pairs of electrons'],
 ['The molecule O₂ has a', 'double bond', 'single bond', 'triple bond', 'ionic bond', 'Answer: double bond'],
 ['Metals conduct electricity because of', 'electrons that can move', 'fixed ions only', 'neutrons', 'strong molecules', 'Answer: electrons that can move'],
 ['Which molecule is linear?', 'HCl', 'H₂O', 'NH₃', 'CH₄', 'Answer: HCl'],
 ['In a coordinate covalent bond the shared pair comes from', 'one atom', 'both atoms equally', 'neither atom', 'the nucleus', 'Answer: one atom'],
 ['Which molecule is non-polar?', 'CO₂', 'H₂O', 'NH₃', 'HCl', 'Answer: CO₂'],
 ['Ionic compounds usually have', 'high melting points', 'very low melting points', 'no charged particles', 'the gas state at room temperature', 'Answer: high melting points'],
 ['The bond angle in methane is about', '109.5°', '90°', '120°', '180°', 'Answer: 109.5°'],
 ['The number of lone pairs on oxygen in water is', '2', '1', '0', '4', 'Answer: 2']]);

ESI.unit(11, 'chemistry', 'Unit 3: Physical states of matter',
`- Gas particles move randomly and are far apart.
= Boyle: P₁V₁ = P₂V₂ (constant temperature)
= Charles: V₁/T₁ = V₂/T₂ (constant pressure, kelvin)`,
[['In a solid, particles', 'vibrate about fixed positions', 'move freely everywhere', 'have no energy', 'are very far apart', 'Answer: vibrate about fixed positions'],
 ['The pressure of a gas is caused by', 'particles hitting the walls', 'particles standing still', 'gravity only', 'the colour of the gas', 'Answer: particles hitting the walls'],
 ['The change from gas to liquid is', 'condensation', 'evaporation', 'melting', 'sublimation', 'Answer: condensation'],
 ['At constant temperature, doubling the pressure of a gas makes its volume', 'half', 'double', 'four times as large', 'unchanged', 'Answer: half'],
 ['The SI unit of pressure is the', 'pascal', 'joule', 'kelvin', 'mole', 'Answer: pascal'],
 ['A temperature of 27 °C in kelvin is', '300 K', '27 K', '246 K', '327 K', 'Answer: 300 K'],
 ['A gas occupies 12 L at 1 atm. At the same temperature, what is its volume at 3 atm?', '4 L', '36 L', '12 L', '5 L', 'P₁V₁ = P₂V₂.'],
 ['A gas occupies 2 L at 3 atm. At the same temperature, what is its volume at 9 atm?', '2/3 L', '6 L', '2 L', '5/3 L', 'P₁V₁ = P₂V₂.'],
 ['A gas occupies 6 L at 300 K. At the same pressure, what is its volume at 600 K?', '12 L', '3 L', '306 L', '6 L', 'V₁/T₁ = V₂/T₂.'],
 ['A gas occupies 4 L at 2 atm. At the same temperature, what is its volume at 6 atm?', '4/3 L', '12 L', '4 L', '2 L', 'P₁V₁ = P₂V₂.']]);

ESI.unit(11, 'chemistry', 'Unit 4: Chemical kinetics',
`- Rate is the change in concentration with time.
- Concentration, temperature, surface area and catalysts affect the rate.
- A catalyst lowers the activation energy and is not used up.`,
[['As reactants are used up, the rate of a reaction usually', 'decreases', 'increases', 'stays the same', 'becomes infinite', 'Answer: decreases'],
 ['At the end of a reaction, a catalyst is', 'unchanged in amount', 'used up', 'doubled', 'turned into product', 'Answer: unchanged in amount'],
 ['On an energy profile, the top of the curve is the', 'transition state', 'product', 'reactant', 'solvent', 'Answer: transition state'],
 ['Which reacts fastest with acid?', 'powdered marble', 'one large lump of marble', 'a lump of marble in ice', 'a lump in very dilute cold acid', 'Answer: powdered marble'],
 ['The order of a reaction is found', 'by experiment', 'from the balanced equation alone', 'from the colour', 'from the molar mass', 'Answer: by experiment'],
 ['A unit of reaction rate is', 'mol per litre per second', 'mol per litre', 'second', 'gram per mole', 'Answer: mol per litre per second'],
 ['A reactant falls from 1.9 M to 0.7 M in 20 s. What is the average rate of disappearance?', '0.06 M/s', '0.035 M/s', '0.13 M/s', '0.095 M/s', 'rate = change in concentration ÷ time.'],
 ['A reactant falls from 1.2 M to 0.2 M in 25 s. What is the average rate of disappearance?', '0.04 M/s', '0.008 M/s', '0.056 M/s', '0.048 M/s', 'rate = change in concentration ÷ time.'],
 ['A reactant falls from 0.5 M to 0.3 M in 100 s. What is the average rate of disappearance?', '0.002 M/s', '0.003 M/s', '0.008 M/s', '0.005 M/s', 'rate = change in concentration ÷ time.'],
 ['A reactant falls from 0.8 M to 0.6 M in 100 s. What is the average rate of disappearance?', '0.002 M/s', '0.006 M/s', '0.014 M/s', '0.008 M/s', 'rate = change in concentration ÷ time.']]);

ESI.unit(11, 'chemistry', 'Unit 5: Chemical equilibrium',
`- A reversible reaction reaches equilibrium when both rates are equal.
- Le Chatelier: the system shifts to oppose a change.
= Kc = concentrations of products ÷ reactants, each raised to its coefficient`,
[['A reversible reaction is written with the sign', '⇌', '→', '=', '↑', 'Answer: ⇌'],
 ['At equilibrium the concentrations of reactants and products', 'stay constant', 'are always equal', 'keep changing', 'become zero', 'Answer: stay constant'],
 ['Adding more reactant shifts an equilibrium', 'towards the products', 'towards the reactants', 'nowhere', 'until the reaction stops', 'Answer: towards the products'],
 ['The product of the Haber process is', 'ammonia', 'sulfuric acid', 'nitric oxide', 'methane', 'Answer: ammonia'],
 ['In the Kc expression the concentrations of products are', 'on top', 'at the bottom', 'left out', 'added to the reactants', 'Answer: on top'],
 ['A very small Kc means that at equilibrium there are', 'mostly reactants', 'mostly products', 'no reactants', 'only catalysts', 'Answer: mostly reactants'],
 ['For H₂ + I₂ ⇌ 2HI at equilibrium: [H₂] = 4 M, [I₂] = 2 M, [HI] = 4 M. What is Kc?', '2', '0.5', '4/3', '3', 'Kc = [HI]²/([H₂][I₂]).'],
 ['For H₂ + I₂ ⇌ 2HI at equilibrium: [H₂] = 0.5 M, [I₂] = 1 M, [HI] = 8 M. What is Kc?', '128', '16', '0.00781', '32/3', 'Kc = [HI]²/([H₂][I₂]).'],
 ['For H₂ + I₂ ⇌ 2HI at equilibrium: [H₂] = 2 M, [I₂] = 4 M, [HI] = 2 M. What is Kc?', '0.5', '0.25', '2', '2/3', 'Kc = [HI]²/([H₂][I₂]).'],
 ['For H₂ + I₂ ⇌ 2HI at equilibrium: [H₂] = 1 M, [I₂] = 1 M, [HI] = 8 M. What is Kc?', '64', '8', '0.0156', '65', 'Kc = [HI]²/([H₂][I₂]).']]);

ESI.unit(11, 'biology', 'The science of biology',
`- Observe, ask, form a hypothesis, experiment, analyse, conclude.
- A control group lets you compare.
- A theory is supported by much evidence.`,
[['A possible explanation that can be tested is a', 'hypothesis', 'fact', 'law', 'result', 'Answer: hypothesis'],
 ['What should follow an experiment?', 'analysing the data', 'observing the problem', 'forming a hypothesis', 'asking the question', 'Answer: analysing the data'],
 ['The branch of biology that studies cells is', 'cytology', 'ecology', 'taxonomy', 'palaeontology', 'Answer: cytology'],
 ['The study of microorganisms is', 'microbiology', 'zoology', 'botany', 'anatomy', 'Answer: microbiology'],
 ['The study of plants is', 'botany', 'zoology', 'mycology', 'entomology', 'Answer: botany'],
 ['The study of organisms and their environment is', 'ecology', 'genetics', 'histology', 'embryology', 'Answer: ecology'],
 ['Making yoghurt is an example of', 'biotechnology', 'astronomy', 'geology', 'mechanics', 'Answer: biotechnology'],
 ['An experiment that keeps all other factors the same is a', 'fair test', 'biased test', 'guess', 'survey', 'Answer: fair test'],
 ['Bars used to compare categories make a', 'bar graph', 'map', 'essay', 'label', 'Answer: bar graph'],
 ['A vaccine protects by', 'preparing the immune system', 'killing all body cells', 'replacing the blood', 'lowering body temperature', 'Answer: preparing the immune system']]);

ESI.unit(11, 'biology', 'Animals',
`- Vertebrates have a backbone; invertebrates do not.
- Homeotherms keep a constant body temperature.
- Insects may go through complete or incomplete metamorphosis.`,
[['Animals with moist skin that live both in water and on land are', 'amphibians', 'reptiles', 'birds', 'mammals', 'Answer: amphibians'],
 ['Which has a hard outer skeleton?', 'an insect', 'an earthworm', 'a fish', 'a jellyfish', 'Answer: an insect'],
 ['A crab belongs to the', 'arthropods', 'molluscs', 'annelids', 'echinoderms', 'Answer: arthropods'],
 ['A snail belongs to the', 'molluscs', 'arthropods', 'chordates', 'cnidarians', 'Answer: molluscs'],
 ['A starfish belongs to the', 'echinoderms', 'annelids', 'sponges', 'reptiles', 'Answer: echinoderms'],
 ['Simple animals with many pores in their bodies are', 'sponges', 'flatworms', 'insects', 'fishes', 'Answer: sponges'],
 ['The animal group with the most species is', 'arthropods', 'mammals', 'birds', 'amphibians', 'Answer: arthropods'],
 ['Animals that eat only plants are', 'herbivores', 'carnivores', 'omnivores', 'decomposers', 'Answer: herbivores'],
 ['Reptiles are covered with', 'dry scales', 'feathers', 'hair', 'moist skin', 'Answer: dry scales'],
 ['The body temperature of a frog', 'changes with the surroundings', 'stays constant', 'is always 37 °C', 'is always above 40 °C', 'Answer: changes with the surroundings']]);

ESI.unit(11, 'biology', 'Enzymes',
`- Enzymes are protein catalysts with an active site.
- Temperature, pH and substrate concentration change their rate.
- Inhibitors slow them; cofactors help them.`,
[['The substance an enzyme acts on is its', 'substrate', 'product', 'cofactor', 'inhibitor', 'Answer: substrate'],
 ['Enzymes are made in cells by', 'ribosomes', 'lysosomes', 'the cell wall', 'vacuoles', 'Answer: ribosomes'],
 ['At low temperature most enzymes work', 'slowly', 'at their fastest', 'never again', 'twice as fast', 'Answer: slowly'],
 ['After a reaction an enzyme is', 'free to be used again', 'destroyed', 'turned into product', 'stored as fat', 'Answer: free to be used again'],
 ['Salivary amylase starts digestion in the', 'mouth', 'stomach', 'large intestine', 'liver', 'Answer: mouth'],
 ['Which enzyme digests proteins?', 'trypsin', 'amylase', 'lipase', 'catalase', 'Answer: trypsin'],
 ['A metal ion needed by an enzyme is a', 'cofactor', 'substrate', 'inhibitor', 'product', 'Answer: cofactor'],
 ['Raising the substrate concentration at first', 'increases the rate', 'stops the reaction', 'denatures the enzyme', 'lowers the temperature', 'Answer: increases the rate'],
 ['The lock and key idea explains why enzymes are', 'specific', 'coloured', 'large', 'heavy', 'Answer: specific'],
 ['Poisons such as cyanide often act as enzyme', 'inhibitors', 'activators', 'substrates', 'coenzymes', 'Answer: inhibitors']]);

ESI.unit(11, 'biology', 'Genetics',
`- A gene is a length of DNA; alleles are its forms.
- A dominant allele shows when one copy is present.
- Mitosis gives identical cells; meiosis gives gametes.`,
[['Chromosomes are made of DNA and', 'protein', 'starch', 'cellulose', 'fat', 'Answer: protein'],
 ['The shape of DNA is a', 'double helix', 'single ring', 'flat sheet', 'sphere', 'Answer: double helix'],
 ['The first offspring of two pure-breeding parents are the', 'F1 generation', 'parent generation', 'F2 generation', 'gametes', 'Answer: F1 generation'],
 ['A heterozygous genotype is', 'Aa', 'AA', 'aa', 'A', 'Answer: Aa'],
 ['If T (tall) is dominant, a Tt plant is', 'tall', 'short', 'medium', 'of no height', 'Answer: tall'],
 ['Mitosis produces', 'two identical cells', 'four different cells', 'one cell', 'gametes', 'Answer: two identical cells'],
 ['Sickle cell anaemia is caused by', 'a gene mutation', 'a virus', 'lack of exercise', 'cold weather', 'Answer: a gene mutation'],
 ['The sex of a child depends on whether the father passes on', 'an X or a Y chromosome', 'a mitochondrion', 'a ribosome', 'a cell wall', 'Answer: an X or a Y chromosome'],
 ['A chart showing inheritance in a family is a', 'pedigree', 'rainfall graph', 'food web', 'key', 'Answer: pedigree'],
 ['The position of a gene on a chromosome is its', 'locus', 'codon', 'allele', 'gamete', 'Answer: locus']]);

ESI.unit(11, 'biology', 'Population and natural resources',
`= growth = (births + immigration) − (deaths + emigration)
- Carrying capacity is the largest population an area can support.
- Renewable resources can be replaced; non-renewable ones cannot.`,
[['The number of births per 1000 people in a year is the', 'birth rate', 'death rate', 'growth rate', 'density', 'Answer: birth rate'],
 ['Movement of individuals out of an area is', 'emigration', 'immigration', 'natality', 'mortality', 'Answer: emigration'],
 ['An S-shaped growth curve is called', 'logistic', 'exponential', 'linear', 'random', 'Answer: logistic'],
 ['Which factor does not depend on population density?', 'drought', 'competition', 'disease', 'predation', 'Answer: drought'],
 ['Renewable resources', 'can be replaced naturally', 'can never be replaced', 'are all minerals', 'do not exist', 'Answer: can be replaced naturally'],
 ['Planting trees on bare land is', 'afforestation', 'deforestation', 'desertification', 'urbanisation', 'Answer: afforestation'],
 ['The clearing of forests is', 'deforestation', 'afforestation', 'irrigation', 'conservation', 'Answer: deforestation'],
 ['A species in danger of disappearing is', 'endangered', 'common', 'domestic', 'invasive', 'Answer: endangered'],
 ['Biodiversity means', 'the variety of living things', 'the number of people', 'the area of a country', 'the amount of rain', 'Answer: the variety of living things'],
 ['The Ethiopian wolf lives mainly in the', 'highlands', 'lowland deserts', 'Red Sea', 'rainforests', 'Answer: highlands']]);

ESI.unit(11, 'english', 'Tenses',
`- Present perfect: have/has + past participle.
- Past perfect: had + past participle (the earlier past action).
- Past continuous: was/were + -ing.`,
[['She ___ here since 2020.', 'has lived', 'lives', 'is living', 'live', 'Answer: has lived'],
 ['When we arrived, the match ___.', 'had started', 'has started', 'starts', 'is starting', 'Answer: had started'],
 ['By next June I ___ my studies.', 'will have finished', 'finished', 'have finished', 'finish', 'Answer: will have finished'],
 ['Look! The children ___ in the yard.', 'are playing', 'play', 'played', 'has played', 'Answer: are playing'],
 ['Water ___ at 100 °C at sea level.', 'boils', 'is boiling', 'boiled', 'boil', 'Answer: boils'],
 ['I ___ my keys yesterday.', 'lost', 'have lost', 'lose', 'had been losing', 'Answer: lost'],
 ['He ___ dinner when the phone rang.', 'was cooking', 'cooks', 'has cooked', 'is cooking', 'Answer: was cooking'],
 ['They ___ for two hours before the bus came.', 'had been waiting', 'are waiting', 'have waited', 'wait', 'Answer: had been waiting'],
 ['This time tomorrow we ___ to Adama.', 'will be travelling', 'travelled', 'have travelled', 'travel', 'Answer: will be travelling'],
 ['I ___ this film already.', 'have seen', 'see', 'am seeing', 'had see', 'Answer: have seen']]);

ESI.unit(11, 'english', 'Conditionals, wishes and reported speech',
`- If + present, will + verb.
- If + had done, would have done.
- wish + past for now; wish + had done for the past.
- Reported speech moves the tense back.`,
[['If you mix blue and yellow, you ___ green.', 'get', 'got', 'would get', 'had got', 'Answer: get'],
 ['If I had studied, I ___ the test.', 'would have passed', 'will pass', 'passed', 'pass', 'Answer: would have passed'],
 ['I wish I ___ more time now.', 'had', 'have', 'will have', 'am having', 'Answer: had'],
 ['If she ___ early, she will catch the bus.', 'leaves', 'left', 'had left', 'would leave', 'Answer: leaves'],
 ['He asked me where I ___.', 'lived', 'do live', 'am live', 'living', 'Answer: lived'],
 ['She said she ___ come the next day.', 'would', 'will', 'shall', 'can', 'Answer: would'],
 ['Unless you hurry, you ___ late.', 'will be', 'would have been', 'are being', 'were', 'Answer: will be'],
 ['If only I ___ harder last year!', 'had worked', 'work', 'have worked', 'would work', 'Answer: had worked'],
 ['"Don\'t be late," he told us. → He told us ___ late.', 'not to be', 'to not being', 'don\'t be', 'not being', 'Answer: not to be'],
 ['The nurse asked whether I ___ any pain.', 'had', 'have got do', 'am having', 'do have', 'Answer: had']]);

ESI.unit(11, 'english', 'Passive voice and clauses',
`- Passive: be + past participle.
- who (people), which (things), whose (possession), where (place).`,
[['The window ___ by the wind last night.', 'was broken', 'broke', 'is breaking', 'has break', 'Answer: was broken'],
 ['Coffee ___ in the Kaffa area for centuries.', 'has been grown', 'has grown by', 'is growing', 'have grown', 'Answer: has been grown'],
 ['The bridge ___ when we visited.', 'was being built', 'built', 'is building', 'has built', 'Answer: was being built'],
 ['The man ___ car was stolen called the police.', 'whose', 'who', 'which', 'whom', 'Answer: whose'],
 ['I remember the day ___ we met.', 'when', 'which', 'who', 'whose', 'Answer: when'],
 ['The book ___ you gave me is useful.', 'that', 'who', 'where', 'whose', 'Answer: that'],
 ['Teff ___ by many farmers here.', 'is grown', 'grows by', 'is growing', 'grew', 'Answer: is grown'],
 ['The work must ___ today.', 'be finished', 'finish', 'be finishing', 'finished', 'Answer: be finished'],
 ['___ by the noise, the baby woke up.', 'Disturbed', 'Disturbing', 'Disturb', 'To disturb', 'Answer: Disturbed'],
 ['The woman ___ next to me is a doctor.', 'sitting', 'sat to', 'sits', 'who sit', 'Answer: sitting']]);

ESI.unit(11, 'english', 'Verb patterns and modals',
`- avoid, stop, look forward to + -ing.
- decide, want + to.
- make, let + person + verb.
- must (duty, sure), mustn't (forbidden).`,
[['She avoided ___ the question.', 'answering', 'to answer', 'answer', 'answered', 'Answer: answering'],
 ['We decided ___ early.', 'to leave', 'leaving', 'leave', 'left', 'Answer: to leave'],
 ['My mother made me ___ my room.', 'clean', 'to clean', 'cleaning', 'cleaned', 'Answer: clean'],
 ['You ___ smoke here; it is forbidden.', 'mustn\'t', 'needn\'t', 'don\'t have to', 'might', 'Answer: mustn\'t'],
 ['He looks exhausted; he ___ have worked all night.', 'must', 'can\'t', 'shouldn\'t', 'needn\'t', 'Answer: must'],
 ['I look forward to ___ from you.', 'hearing', 'hear', 'heard', 'be heard', 'Answer: hearing'],
 ['You ___ see a doctor; that is my advice.', 'should', 'mustn\'t', 'can\'t', 'would', 'Answer: should'],
 ['He stopped ___ because it harms health.', 'smoking', 'to smoke', 'smoke', 'smoked', 'Answer: smoking'],
 ['They let us ___ the library.', 'use', 'to use', 'using', 'used', 'Answer: use'],
 ['___ I borrow your pen, please?', 'May', 'Must', 'Should to', 'Ought', 'Answer: May']]);

ESI.unit(11, 'english', 'Comparison, agreement and linking words',
`- -er than, the -est, the more ..., the more ...
- Each + singular verb.
- although + clause; despite + noun.`,
[['Today is ___ than yesterday.', 'hotter', 'hot', 'hottest', 'more hot', 'Answer: hotter'],
 ['She is the ___ student in class.', 'most hardworking', 'more hardworking', 'hardworkinger', 'much hardworking', 'Answer: most hardworking'],
 ['The sooner we start, ___ we finish.', 'the sooner', 'the soonest', 'sooner the', 'more soon', 'Answer: the sooner'],
 ['I bought ___ umbrella.', 'an', 'a', 'the a', 'some an', 'Answer: an'],
 ['He is interested ___ science.', 'in', 'at', 'on', 'of', 'Answer: in'],
 ['Each of the boys ___ a book.', 'has', 'have', 'having', 'are', 'Answer: has'],
 ['Neither the teacher nor the students ___ here.', 'are', 'is', 'am', 'be', 'Answer: are'],
 ['___ the rain, we went out.', 'Despite', 'Although', 'Because', 'However', 'Answer: Despite'],
 ['He was ill, ___ he stayed at home.', 'so', 'because', 'although', 'despite', 'Answer: so'],
 ['She prefers tea ___ coffee.', 'to', 'than', 'from', 'that', 'Answer: to']]);

ESI.unit(11, 'aptitude', 'Words: synonyms, antonyms and analogies',
`- Read every option before choosing.
- In an analogy, say the relationship in a sentence first.`,
[['Choose the synonym of "rapid".', 'fast', 'slow', 'weak', 'late', 'Answer: fast'],
 ['Choose the synonym of "assist".', 'help', 'stop', 'refuse', 'delay', 'Answer: help'],
 ['Choose the antonym of "accept".', 'refuse', 'receive', 'agree', 'take', 'Answer: refuse'],
 ['Choose the antonym of "ancient".', 'modern', 'old', 'early', 'past', 'Answer: modern'],
 ['Choose the synonym of "difficult".', 'hard', 'easy', 'soft', 'plain', 'Answer: hard'],
 ['Choose the antonym of "arrive".', 'depart', 'reach', 'enter', 'come', 'Answer: depart'],
 ['Bird is to nest as bee is to', 'hive', 'den', 'stable', 'kennel', 'Answer: hive'],
 ['Pen is to write as knife is to', 'cut', 'sew', 'paint', 'dig', 'Answer: cut'],
 ['Doctor is to hospital as teacher is to', 'school', 'farm', 'court', 'market', 'Answer: school'],
 ['Hot is to cold as light is to', 'dark', 'lamp', 'sun', 'bright', 'Answer: dark']]);

ESI.unit(11, 'aptitude', 'Series and coding',
`- Check the differences or ratios between terms.
- In letter series and codes, count the steps in the alphabet.`,
[['What comes next: 7, 10, 13, 16, 19, …?', '22', '23', '21', '44', 'The differences go up by 0.'],
 ['What letter comes next: G, I, K, M, …?', 'O', 'P', 'N', 'Q', 'Skip 1 letters each time.'],
 ['In a code, TEFF is written as UFGG. How is GOLD written?', 'HPME', 'IQNF', 'FNKC', 'GOLD', 'Each letter moves 1 places.'],
 ['What comes next: 24, 35, 48, 63, 80, …?', '99', '97', '100', '98', 'Squares of consecutive numbers, plus -1.'],
 ['What comes next: 16, 19, 25, 34, 46, …?', '61', '58', '49', '62', 'The differences go up by 3.'],
 ['What letter comes next: G, J, M, P, …?', 'S', 'T', 'R', 'U', 'Skip 2 letters each time.'],
 ['What comes next: 35, 48, 63, 80, 99, …?', '120', '118', '121', '119', 'Squares of consecutive numbers, plus -1.'],
 ['What comes next: 19, 22, 25, 28, 31, …?', '34', '35', '33', '68', 'The differences go up by 0.'],
 ['In a code, SALT is written as RZKS. How is BIRD written?', 'AHQC', 'BIRD', 'CJSE', 'ZGPB', 'Each letter moves -1 places.'],
 ['What comes next: 38, 51, 66, 83, 102, …?', '123', '121', '124', '122', 'Squares of consecutive numbers, plus 2.']]);

ESI.unit(11, 'aptitude', 'Quantitative reasoning',
`= percentage = part ÷ whole × 100
= average = sum ÷ count
= speed = distance ÷ time
- For work problems, add the rates.`,
[['A can do a job in 8 days and B in 24 days. Working together, how many days do they need?', '6', '16', '32', '7', 'Add the rates: 1/a + 1/b.'],
 ['A father is 2 times as old as his son. Their ages add up to 24. How old is the son?', '8', '16', '12', '9', 'son × (1 + 2) = total.'],
 ['What is 30% of 400?', '120', '40/3', '430', '4000/3', 'Multiply by the percentage over 100.'],
 ['The average of four marks is 62. Three of them are 45, 42, 75. What is the fourth?', '86', '62', '161', '54', 'Fourth = 4 × average − sum of the others.'],
 ['Boys and girls in a class are in the ratio 2 : 7. There are 20 boys. How many students are there altogether?', '90', '70', '27', '29', 'One part = 10.'],
 ['A car covers 360 km in 4 hours. What is its speed?', '90 km/h', '1440 km/h', '356 km/h', '45 km/h', 'Speed = distance ÷ time.'],
 ['What is 10% of 80?', '8', '90', '800', '9', 'Multiply by the percentage over 100.'],
 ['What is the average of 70, 41, 72, 57?', '60', '240', '31', '80', 'Sum ÷ count.'],
 ['How long does it take to travel 80 km at 40 km/h?', '2 hours', '0.5 hours', '4 hours', '40 hours', 'Time = distance ÷ speed.'],
 ['A father is 3 times as old as his son. Their ages add up to 52. How old is the son?', '13', '39', '17', '26', 'son × (1 + 3) = total.']]);

ESI.unit(11, 'aptitude', 'Logic and data',
`- In syllogisms, use only what the statements say.
- In data questions, read the labels before calculating.`,
[['A school enrolled these students: 2021: 24, 2022: 36, 2023: 30, 2024: 60. What was the average per year?', '37.5', '150', '50', '36', 'Total ÷ 4.'],
 ['All pilots are adults. All adults are people. Which must be true?', 'All pilots are people.', 'All people are pilots.', 'No pilots are people.', 'All adults are pilots.', 'The chain passes on.'],
 ['A school enrolled these students: 2021: 60, 2022: 24, 2023: 36, 2024: 30. By how many did enrolment differ between 2021 and 2024?', '30', '90', '24', '6', 'Subtract.'],
 ['A school enrolled these students: 2021: 30, 2022: 20, 2023: 60, 2024: 50. In which year was enrolment highest?', '2023', '2021', '2022', '2024', 'Compare the values.'],
 ['A school enrolled these students: 2021: 30, 2022: 80, 2023: 45, 2024: 40. What was the average per year?', '48.75', '195', '65', '50', 'Total ÷ 4.'],
 ['A school enrolled these students: 2021: 36, 2022: 24, 2023: 60, 2024: 30. What was the average per year?', '37.5', '150', '50', '36', 'Total ÷ 4.'],
 ['A school enrolled these students: 2021: 80, 2022: 24, 2023: 45, 2024: 60. What was the average per year?', '52.25', '209', '209/3', '56', 'Total ÷ 4.'],
 ['A school enrolled these students: 2021: 36, 2022: 24, 2023: 60, 2024: 30. How many were enrolled in all?', '150', '120', '60', '126', 'Add the four values.'],
 ['A school enrolled these students: 2021: 20, 2022: 36, 2023: 60, 2024: 50. By how many did enrolment differ between 2021 and 2024?', '30', '70', '40', '14', 'Subtract.'],
 ['A school enrolled these students: 2021: 36, 2022: 80, 2023: 60, 2024: 30. How many were enrolled in all?', '206', '176', '80', '207', 'Add the four values.']]);

ESI.unit(11, 'history', 'Unit 1: History, historiography and human evolution',
`- History is studied from written, oral and material sources.
- Primary sources come from the time of the event.
- Ethiopia has some of the oldest human ancestor fossils.`,
[['The writing of history and its methods is', 'historiography', 'geography', 'astronomy', 'biology', 'Answer: historiography'],
 ['A first-hand account from the time of an event is a', 'primary source', 'secondary source', 'textbook', 'rumour', 'Answer: primary source'],
 ['The study of past life through dug-up remains is', 'archaeology', 'astronomy', 'meteorology', 'economics', 'Answer: archaeology'],
 ['Oral traditions are passed on by', 'word of mouth', 'printed books only', 'computers', 'satellites', 'Answer: word of mouth'],
 ['Lucy belongs to the group', 'Australopithecus', 'Homo sapiens', 'Neanderthal', 'dinosaur', 'Answer: Australopithecus'],
 ['The area where Lucy was found is', 'Hadar in the Afar region', 'Aksum', 'Lalibela', 'Harar', 'Answer: Hadar in the Afar region'],
 ['The time before writing is called', 'prehistory', 'the modern age', 'the Middle Ages', 'antiquity', 'Answer: prehistory'],
 ['The age of the first stone tools is the', 'Stone Age', 'Iron Age', 'Bronze Age', 'Space Age', 'Answer: Stone Age'],
 ['The change from hunting and gathering to farming is the', 'Neolithic revolution', 'Industrial Revolution', 'French Revolution', 'Green Revolution', 'Answer: Neolithic revolution'],
 ['Homo sapiens means', 'wise human', 'upright ape', 'handy ape', 'ancient fish', 'Answer: wise human']]);

ESI.unit(11, 'history', 'Unit 2: Ancient civilizations up to c. 500 AD',
`- Early civilizations grew in river valleys: Nile, Tigris and Euphrates, Indus, Huang He.
- Greece and Rome shaped government and law.`,
[['The rulers of ancient Egypt were called', 'pharaohs', 'consuls', 'sultans', 'tsars', 'Answer: pharaohs'],
 ['The picture writing of Egypt was', 'hieroglyphics', 'cuneiform', 'Ge\'ez', 'Latin', 'Answer: hieroglyphics'],
 ['The writing of the Sumerians was', 'cuneiform', 'hieroglyphics', 'the Latin alphabet', 'Chinese characters', 'Answer: cuneiform'],
 ['The kingdom of Kush lay in', 'Nubia', 'Greece', 'India', 'Persia', 'Answer: Nubia'],
 ['Athens is known for an early form of', 'democracy', 'feudalism', 'communism', 'colonialism', 'Answer: democracy'],
 ['The Great Wall was built in', 'China', 'Egypt', 'Rome', 'Peru', 'Answer: China'],
 ['The Roman Republic was led by elected', 'consuls', 'pharaohs', 'emperors', 'popes', 'Answer: consuls'],
 ['Alexander the Great came from', 'Macedonia', 'Carthage', 'Babylon', 'Rome', 'Answer: Macedonia'],
 ['The ancient Chinese invented', 'paper', 'the telephone', 'the steam engine', 'the radio', 'Answer: paper'],
 ['The Western Roman Empire fell in', '476 AD', '1453 AD', '44 BC', '800 AD', 'Answer: 476 AD']]);

ESI.unit(11, 'history', 'Unit 3: Ethiopia and the Horn to the end of the 13th century',
`- D'mt came before Aksum.
- Aksum traded on the Red Sea and minted coins.
- The Zagwe built the churches of Lalibela.
- Muslim states such as Shewa grew.`,
[['The Cushitic, Semitic and Omotic languages belong to the family', 'Afro-Asiatic', 'Nilo-Saharan', 'Indo-European', 'Niger-Congo', 'Answer: Afro-Asiatic'],
 ['The state before Aksum, linked with the temple at Yeha, was', 'D\'mt', 'Zagwe', 'Adal', 'Kaffa', 'Answer: D\'mt'],
 ['The Aksumite king who sent an army to South Arabia was', 'Kaleb', 'Lalibela', 'Susenyos', 'Menelik II', 'Answer: Kaleb'],
 ['The decline of Aksum is partly linked to', 'the loss of Red Sea trade', 'the Italian invasion', 'the printing press', 'steamships', 'Answer: the loss of Red Sea trade'],
 ['The Zagwe centre was', 'Roha (Lalibela)', 'Gondar', 'Harar', 'Adulis', 'Answer: Roha (Lalibela)'],
 ['Before world religions spread, peoples of the Horn mostly followed', 'their own traditional religions', 'Buddhism', 'Hinduism', 'Shinto', 'Answer: their own traditional religions'],
 ['The best known Zagwe king is', 'Lalibela', 'Ezana', 'Tewodros', 'Iyasu', 'Answer: Lalibela'],
 ['Aksumite coins show that the state had', 'organised trade', 'no rulers', 'barter only', 'no writing', 'Answer: organised trade'],
 ['The Sultanate of Shewa was a', 'Muslim state', 'monastery', 'Roman colony', 'Greek city', 'Answer: Muslim state'],
 ['Aksumite inscriptions were written in Ge\'ez and also', 'Greek', 'French', 'Chinese', 'Swahili', 'Answer: Greek']]);

ESI.unit(11, 'history', 'Unit 4: The Middle Ages and early modern world',
`- Feudal Europe was based on land held for service.
- Islam spread from the 7th century.
- Renaissance, Reformation and voyages of exploration followed.`,
[['Feudalism was based on', 'land given in return for service', 'factory wages', 'equal voting', 'free trade', 'Answer: land given in return for service'],
 ['The Byzantine capital was', 'Constantinople', 'Rome', 'Paris', 'London', 'Answer: Constantinople'],
 ['Islam arose in the', '7th century', '1st century', '12th century', '16th century', 'Answer: 7th century'],
 ['The Crusades were fought mainly for control of', 'the Holy Land', 'the Americas', 'China', 'Australia', 'Answer: the Holy Land'],
 ['The Ottomans took Constantinople in', '1453', '1492', '1066', '1789', 'Answer: 1453'],
 ['Columbus reached the Americas in', '1492', '1453', '1521', '1776', 'Answer: 1492'],
 ['The Protestant Reformation is linked with', 'Martin Luther', 'Napoleon', 'Galileo', 'Isaac Newton', 'Answer: Martin Luther'],
 ['Gutenberg is known for the', 'printing press', 'compass', 'steam engine', 'telescope', 'Answer: printing press'],
 ['The painter of the Mona Lisa was', 'Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Donatello', 'Answer: Leonardo da Vinci'],
 ['A medieval European serf was', 'tied to the land', 'owner of the kingdom', 'a free merchant', 'head of the church', 'Answer: tied to the land']]);

ESI.unit(11, 'history', 'Unit 5: Peoples and states of Africa to 1500',
`- African language families: Afro-Asiatic, Niger-Congo, Nilo-Saharan, Khoisan.
- Ghana, Mali and Songhai grew with the trans-Saharan trade.
- Swahili towns traded across the Indian Ocean.`,
[['Khoisan languages are known for their', 'click sounds', 'lack of consonants', 'Latin origin', 'Semitic roots', 'Answer: click sounds'],
 ['The capital of ancient Ghana was', 'Koumbi Saleh', 'Timbuktu', 'Great Zimbabwe', 'Carthage', 'Answer: Koumbi Saleh'],
 ['The founder of the Mali empire was', 'Sundiata Keita', 'Sonni Ali', 'Shaka', 'Ezana', 'Answer: Sundiata Keita'],
 ['The ruler who greatly expanded Songhai in the 15th century was', 'Sonni Ali', 'Sundiata', 'Kaleb', 'Menelik', 'Answer: Sonni Ali'],
 ['The Berbers lived mainly in', 'North Africa', 'southern Africa', 'Madagascar', 'Central Africa', 'Answer: North Africa'],
 ['Swahili grew from contact between Bantu speakers and', 'Arab traders', 'Vikings', 'Aztecs', 'Japanese sailors', 'Answer: Arab traders'],
 ['The wealth of Great Zimbabwe was linked to', 'gold and cattle', 'oil', 'silk farming', 'whaling', 'Answer: gold and cattle'],
 ['A major good carried north across the Sahara was', 'gold', 'ice', 'rubber', 'cocoa', 'Answer: gold'],
 ['The Fatimids came to rule', 'Egypt', 'Ghana', 'Kongo', 'Great Zimbabwe', 'Answer: Egypt'],
 ['Nilo-Saharan languages are spoken mainly in', 'parts of the Nile and Sahel areas', 'western Europe', 'the Cape only', 'Madagascar', 'Answer: parts of the Nile and Sahel areas']]);

ESI.unit(11, 'history', 'Unit 6: Africa and the outside world, 1500 to 1880s',
`- The Atlantic slave trade took millions of Africans to the Americas.
- Portuguese, Dutch, Omani and other powers held coastal points.
- Abolition brought a change to trade in goods.`,
[['The Portuguese built the fort of Elmina in today\'s', 'Ghana', 'Kenya', 'Egypt', 'Namibia', 'Answer: Ghana'],
 ['The Atlantic slave trade was driven by the demand for labour on', 'American plantations', 'Asian railways', 'Russian farms', 'European ships only', 'Answer: American plantations'],
 ['Olaudah Equiano is known for', 'writing about his life under slavery', 'founding Mali', 'building Gondar', 'inventing the compass', 'Answer: writing about his life under slavery'],
 ['The Omanis drove the Portuguese from much of the', 'East African coast', 'Mediterranean', 'Congo basin', 'Niger delta', 'Answer: East African coast'],
 ['The Great Trek was made by', 'Boers moving inland', 'Zulus to Europe', 'Portuguese to Brazil', 'Egyptians to Sudan', 'Answer: Boers moving inland'],
 ['Samori Toure built a state in', 'West Africa', 'southern Africa', 'the Horn', 'Madagascar', 'Answer: West Africa'],
 ['The king of Buganda who received explorers and missionaries was', 'Mutesa I', 'Shaka', 'Askia', 'Lalibela', 'Answer: Mutesa I'],
 ['Lewanika was a ruler of the', 'Lozi', 'Asante', 'Somali', 'Tuareg', 'Answer: Lozi'],
 ['The Asante state was centred on', 'Kumasi', 'Lagos', 'Dakar', 'Zanzibar', 'Answer: Kumasi'],
 ['Abolitionists were people who', 'wanted to end slavery', 'traded captives', 'built slave forts', 'opposed schools', 'Answer: wanted to end slavery']]);

ESI.unit(11, 'history', 'Unit 7: Ethiopia, 13th to mid-16th century',
`- The "Solomonic" dynasty took power in 1270.
- Muslim sultanates, especially Ifat and Adal, grew.
- Imam Ahmad's war; Portuguese help; battle of Wayna Daga, 1543.`,
[['The Christian kingdom of this period lay mainly in the', 'central and northern highlands', 'Red Sea islands', 'far south-west lowlands', 'Nubian desert', 'Answer: central and northern highlands'],
 ['Royal chronicles of the time were written mainly in', 'Ge\'ez', 'Latin', 'Swahili', 'French', 'Answer: Ge\'ez'],
 ['The Council of Debre Mitmaq under Zara Yaqob dealt with', 'church disputes such as the Sabbath', 'a tax on cars', 'a sea battle', 'printing', 'Answer: church disputes such as the Sabbath'],
 ['The state of Hadiya was in the', 'south', 'far north', 'Red Sea coast', 'Nubia', 'Answer: south'],
 ['An important military advantage of Imam Ahmad\'s army was', 'firearms', 'tanks', 'aircraft', 'steam ships', 'Answer: firearms'],
 ['The battle of Shimbra Kure (1529) was won by', 'Imam Ahmad', 'Lebna Dengel', 'Galawdewos', 'the Portuguese', 'Answer: Imam Ahmad'],
 ['Galawdewos is the emperor who', 'fought back after Imam Ahmad\'s conquests', 'signed the Wuchale treaty', 'founded Addis Ababa', 'built Aksum', 'Answer: fought back after Imam Ahmad\'s conquests'],
 ['The Portuguese force of 1541 was led by', 'Christopher da Gama', 'Columbus', 'Magellan', 'Henry the Navigator', 'Answer: Christopher da Gama'],
 ['The royal woman who sought contact with Portugal was Queen', 'Eleni', 'Taytu', 'Zewditu', 'Mentewab', 'Answer: Eleni'],
 ['Adal\'s war leader Imam Ahmad was also known as', 'Gragn', 'Abba Jifar', 'Sehul', 'Amlak', 'Answer: Gragn']]);

ESI.unit(11, 'history', 'Unit 8: Ethiopia, mid-16th to mid-19th century',
`- The Oromo movement and the Gadaa system.
- Gondar was the royal centre from the 1630s.
- Era of the Princes, ended with Tewodros II (1855).`,
[['The Gadaa system divides society into', 'grades that pass through in turn', 'hereditary castes only', 'provinces with kings', 'trade guilds', 'Answer: grades that pass through in turn'],
 ['The general assembly under Gadaa is the', 'Gumi (Caffee)', 'Senate', 'Parliament of Gondar', 'Divan', 'Answer: Gumi (Caffee)'],
 ['The leader chosen for one Gadaa term is the', 'Abba Gadaa', 'Ras', 'Negus', 'Sultan', 'Answer: Abba Gadaa'],
 ['Moggaasa was a way of', 'adopting people into a clan', 'paying tax', 'crowning emperors', 'building walls', 'Answer: adopting people into a clan'],
 ['The old city of Harar was protected by', 'its wall (jugol)', 'a sea moat', 'a glacier', 'a Roman fort', 'Answer: its wall (jugol)'],
 ['Mentewab was a powerful', 'empress in Gondar', 'sultan of Harar', 'king of Kaffa', 'Portuguese captain', 'Answer: empress in Gondar'],
 ['Ras Mikael Sehul came from', 'Tigray', 'Shewa', 'Harar', 'Jimma', 'Answer: Tigray'],
 ['In the early 19th century the kingdom of Shewa was expanded by', 'Sahle Selassie', 'Susenyos', 'Abba Jifar', 'Imam Ahmad', 'Answer: Sahle Selassie'],
 ['The Gibe states grew partly through', 'long-distance trade', 'whaling', 'oil exports', 'railways', 'Answer: long-distance trade'],
 ['Kassa Hailu took the throne name', 'Tewodros II', 'Yohannes IV', 'Menelik II', 'Takla Giyorgis', 'Answer: Tewodros II']]);

ESI.unit(11, 'history', 'Unit 9: The age of revolutions, 1789 to 1815',
`- The Industrial Revolution began in Britain.
- The American (1776) and French (1789) revolutions.
- Napoleon's rise and fall; the Congress of Vienna.`,
[['The first industry changed by new machines in Britain was', 'textiles', 'computing', 'aircraft', 'plastics', 'Answer: textiles'],
 ['James Watt is known for improving the', 'steam engine', 'telephone', 'aeroplane', 'printing press', 'Answer: steam engine'],
 ['The first president of the United States was', 'George Washington', 'Thomas Jefferson', 'Abraham Lincoln', 'Benjamin Franklin', 'Answer: George Washington'],
 ['Before 1789, French society was divided into three', 'Estates', 'castes', 'age grades', 'dynasties', 'Answer: Estates'],
 ['The prison stormed at the start of the French Revolution was the', 'Bastille', 'Kremlin', 'Colosseum', 'Alamo', 'Answer: Bastille'],
 ['The Declaration of the Rights of Man was made in', 'France', 'Russia', 'Japan', 'Egypt', 'Answer: France'],
 ['The French king executed during the revolution was', 'Louis XVI', 'Louis XIV', 'Napoleon III', 'Charles I', 'Answer: Louis XVI'],
 ['Napoleon became emperor in', '1804', '1789', '1815', '1871', 'Answer: 1804'],
 ['The harsh period led by Robespierre is called the', 'Reign of Terror', 'Renaissance', 'Cold War', 'Great Depression', 'Answer: Reign of Terror'],
 ['The Congress of Vienna met because of the defeat of', 'Napoleon', 'Hitler', 'Caesar', 'Shaka', 'Answer: Napoleon']]);

ESI.unit(11, 'geography', 'Landforms of Africa',
`- Africa is mostly plateau.
- The Great Rift Valley was formed by faulting.
- Highest peaks: Kilimanjaro (Africa), Ras Dashen (Ethiopia).`,
[['Africa is often described as a', 'plateau continent', 'island continent', 'frozen continent', 'continent of plains only', 'Answer: plateau continent'],
 ['The highest mountain in Africa is', 'Kilimanjaro', 'Ras Dashen', 'Mount Kenya', 'Toubkal', 'Answer: Kilimanjaro'],
 ['The highest mountains of Ethiopia are the', 'Simien Mountains', 'Atlas Mountains', 'Drakensberg', 'Ahaggar', 'Answer: Simien Mountains'],
 ['The Great Rift Valley was formed by', 'faulting', 'wind erosion', 'glaciers', 'coral growth', 'Answer: faulting'],
 ['Lake Tana is the source of the', 'Blue Nile', 'White Nile', 'Awash', 'Omo', 'Answer: Blue Nile'],
 ['The Omo River flows into', 'Lake Turkana', 'the Red Sea', 'Lake Tana', 'the Atlantic Ocean', 'Answer: Lake Turkana'],
 ['The mountains of north-west Africa are the', 'Atlas', 'Drakensberg', 'Simien', 'Ruwenzori', 'Answer: Atlas'],
 ['The Drakensberg mountains are in', 'southern Africa', 'West Africa', 'the Horn', 'North Africa', 'Answer: southern Africa'],
 ['The Sahara is a', 'desert', 'rainforest', 'mountain range', 'river delta', 'Answer: desert'],
 ['The Afar depression lies in the', 'north-east of Ethiopia', 'far south-west of Ethiopia', 'Cape region', 'Congo basin', 'Answer: north-east of Ethiopia']]);

ESI.unit(11, 'geography', 'Climate and drainage of Africa',
`- Climate zones run from equatorial to Mediterranean.
- Drainage goes to the Atlantic, Indian and Mediterranean, or stays inland.
- Temperature falls as altitude rises.`,
[['An inland drainage basin in Africa is the', 'Lake Chad basin', 'Congo basin', 'Niger basin', 'Orange basin', 'Answer: Lake Chad basin'],
 ['A Mediterranean climate has its rain mainly in', 'winter', 'summer', 'every season equally', 'no season', 'Answer: winter'],
 ['An equatorial climate has', 'high rainfall all year', 'no rain', 'very cold winters', 'frequent snow', 'Answer: high rainfall all year'],
 ['The savanna climate is also called', 'tropical continental', 'polar', 'tundra', 'marine west coast', 'Answer: tropical continental'],
 ['The Nile flows into the', 'Mediterranean Sea', 'Red Sea', 'Atlantic Ocean', 'Indian Ocean', 'Answer: Mediterranean Sea'],
 ['Africa\'s largest ocean drainage system is that of the', 'Atlantic', 'Indian', 'Pacific', 'Arctic', 'Answer: Atlantic'],
 ['The Congo River flows into the', 'Atlantic Ocean', 'Indian Ocean', 'Red Sea', 'Mediterranean Sea', 'Answer: Atlantic Ocean'],
 ['A desert receives', 'very little rain', 'very heavy rain', 'snow all year', 'daily monsoon floods', 'Answer: very little rain'],
 ['As altitude rises, temperature usually', 'falls', 'rises', 'stays the same', 'doubles', 'Answer: falls'],
 ['Tropical rainforest grows mainly near the', 'equator', 'poles', 'Cape', 'centre of the Sahara', 'Answer: equator']]);

ESI.unit(11, 'geography', 'Population',
`= birth rate = births ÷ population × 1000
= natural increase % = (birth rate − death rate) ÷ 10
= dependency ratio = (young + old) ÷ working age × 100
= doubling time ≈ 70 ÷ growth rate`,
[['A town has 2,450,000 males and 2,500,000 females. What is the sex ratio (males per 100 females)?', '98', '102', '49.5', '−50000', 'Males ÷ females × 100.'],
 ['A country has 10,000,000 people and 350,000 live births in a year. What is the crude birth rate per 1000?', '35', '350', '3.5', '28.6', 'CBR = births ÷ population × 1000.'],
 ['A population grows at 7% a year. Using the rule of 70, in about how many years will it double?', '10 years', '490 years', '100/7 years', '20 years', 'Doubling time ≈ 70 ÷ growth rate.'],
 ['The crude birth rate is 32 per 1000 and the crude death rate 10 per 1000. What is the rate of natural increase in per cent?', '2.2%', '22%', '4.2%', '0.22%', '(CBR − CDR) ÷ 10.'],
 ['A town has 50,000 males and 40,000 females. What is the sex ratio (males per 100 females)?', '125', '80', '55.6', '10000', 'Males ÷ females × 100.'],
 ['A region has 80,000 people and a density of 200 per km². What is its area in km²?', '400', '80000', '4000', '40', 'Area = population ÷ density.'],
 ['38% of a population is under 15 and 10% is over 64. What is the age dependency ratio per 100 working-age people (1 decimal place)?', '92.3', '48', '52', '73.1', 'Dependants ÷ working-age × 100.'],
 ['The crude birth rate is 35 per 1000 and the crude death rate 15 per 1000. What is the rate of natural increase in per cent?', '2%', '20%', '5%', '0.2%', '(CBR − CDR) ÷ 10.'],
 ['A town has 110,000 males and 100,000 females. What is the sex ratio (males per 100 females)?', '110', '90.9', '52.4', '10000', 'Males ÷ females × 100.'],
 ['A country has 8,000,000 people and 320,000 live births in a year. What is the crude birth rate per 1000?', '40', '400', '4', '25', 'CBR = births ÷ population × 1000.']]);

ESI.unit(11, 'geography', 'Economy and natural resources',
`- Primary: farming, fishing, mining.
- Secondary: making goods.
- Tertiary: services.
- Coffee is a leading Ethiopian export.`,
[['Farming, fishing and mining are', 'primary activities', 'secondary activities', 'tertiary activities', 'quaternary activities', 'Answer: primary activities'],
 ['Making cloth in a factory is a', 'secondary activity', 'primary activity', 'tertiary activity', 'hunting activity', 'Answer: secondary activity'],
 ['Teaching and banking are', 'tertiary activities', 'primary activities', 'secondary activities', 'extracting activities', 'Answer: tertiary activities'],
 ['Subsistence farming mainly produces food for', 'the family', 'export', 'factories abroad', 'tourists', 'Answer: the family'],
 ['A leading export crop of Ethiopia is', 'coffee', 'rubber', 'cocoa', 'palm oil', 'Answer: coffee'],
 ['Nigeria\'s main export is', 'petroleum', 'coffee', 'tea', 'wool', 'Answer: petroleum'],
 ['South Africa is well known for mining', 'gold and diamonds', 'coral', 'amber', 'pearls', 'Answer: gold and diamonds'],
 ['Pastoralism is mainly practised in', 'dry lowlands', 'dense rainforest', 'polar ice', 'city centres', 'Answer: dry lowlands'],
 ['Trade between countries is', 'international trade', 'barter', 'retail', 'subsistence', 'Answer: international trade'],
 ['Ecotourism lets visitors', 'enjoy nature with little damage', 'open mines', 'cut forests', 'hunt rare animals', 'Answer: enjoy nature with little damage']]);

ESI.unit(11, 'geography', 'Environment and map work',
`- Removing plants speeds erosion; terraces and trees slow it.
= real distance = map distance × scale
- Contours join places of equal height.`,
[['Soil erosion is increased by', 'removing plant cover', 'planting trees', 'terracing', 'contour ploughing', 'Answer: removing plant cover'],
 ['Terracing helps to', 'reduce erosion on slopes', 'increase runoff', 'remove soil', 'dry up rivers', 'Answer: reduce erosion on slopes'],
 ['The key of a map shows', 'what the symbols mean', 'the news date', 'the price of land', 'the author\'s age', 'Answer: what the symbols mean'],
 ['The direction opposite to north-east is', 'south-west', 'south-east', 'north-west', 'west', 'Answer: south-west'],
 ['Desertification means', 'land becoming like desert', 'forests spreading', 'lakes forming', 'cities shrinking', 'Answer: land becoming like desert'],
 ['Global warming is linked mainly to', 'greenhouse gases', 'phases of the moon', 'earthquakes', 'tides', 'Answer: greenhouse gases'],
 ['A renewable source of electricity used in Ethiopia is', 'hydropower', 'coal', 'diesel', 'petroleum', 'Answer: hydropower'],
 ['A contour line joins places of equal', 'height', 'rainfall', 'temperature', 'population', 'Answer: height'],
 ['Lines of latitude run', 'east to west', 'north to south', 'through both poles', 'diagonally', 'Answer: east to west'],
 ['GIS stands for', 'Geographic Information System', 'General Island Survey', 'Global Iron Source', 'Ground Ice Station', 'Answer: Geographic Information System']]);

ESI.unit(11, 'economics', 'Demand and supply',
`- Law of demand: other things equal, when price rises, quantity demanded falls.
- Law of supply: when price rises, quantity supplied rises.
- Equilibrium: quantity demanded equals quantity supplied.
- Above equilibrium price there is a surplus; below it, a shortage.`,
[['When the price of a good rises, quantity demanded usually', 'falls', 'rises', 'stays fixed', 'doubles', 'The law of demand.'],
 ['At equilibrium', 'demand equals supply', 'there is a surplus', 'there is a shortage', 'price is zero', 'The market clears.'],
 ['A price above equilibrium causes a', 'surplus', 'shortage', 'higher demand', 'tax', 'Sellers offer more than buyers want.'],
 ['The supply curve normally slopes', 'upward', 'downward', 'not at all', 'backward only', 'Higher price, more supplied.']]);

ESI.unit(12, 'maths', 'Unit 1: Sequences and series',
`- Arithmetic: add the same difference d.
= aₙ = a₁ + (n − 1)d
= Sₙ = n/2 (2a₁ + (n − 1)d)
- Geometric: multiply by the same ratio r.
= aₙ = a₁rⁿ⁻¹
= S∞ = a₁/(1 − r), when |r| < 1`,
[['In an arithmetic sequence, term 4 is 19 and term 9 is 44. What is the common difference?', '5', '10', '6', '25', 'd = (aₙ − aₘ) / (n − m).'],
 ['Find the 8th term of the arithmetic sequence 8, 13, 18, 23, …', '43', '48', '38', '40', 'aₙ = a₁ + (n − 1)d with d = 5.'],
 ['Find the sum of the first 4 terms of a geometric sequence with a₁ = 1 and r = 3.', '40', '27', '80', '81', 'Sₙ = a₁(rⁿ − 1)/(r − 1).'],
 ['What is the limit of aₙ = (2n + 4)/(n + 5) as n grows without bound?', '2', '0.8', '1', '0', 'Compare the leading coefficients.'],
 ['Find the sum of the first 20 terms of the arithmetic sequence with first term 8 and common difference 2.', '540', '460', '1080', '46', 'Sₙ = n/2 (2a₁ + (n − 1)d).'],
 ['Find the sum of the infinite geometric series 8 − 4 + 2 + …', '16/3', '16', '−8/3', '12', 'S = a₁/(1 − r), since |r| < 1.'],
 ['What is the common ratio of the geometric sequence 108, 72, 48, …?', '2/3', '1.5', '−2/3', '−36', 'r = a₂ / a₁.'],
 ['Evaluate the sum of (4k + 2) for k = 1 to 6.', '96', '86', '36', '26', 'Sum = p·n(n + 1)/2 + qn.'],
 ['In an arithmetic sequence, term 3 is 9 and term 12 is 45. What is the common difference?', '4', '44/3', '5', '36', 'd = (aₙ − aₘ) / (n − m).'],
 ['Find the 20th term of the arithmetic sequence 8, 11, 14, 17, …', '65', '68', '62', '60', 'aₙ = a₁ + (n − 1)d with d = 3.']]);

ESI.unit(12, 'maths', 'Unit 2: Introduction to calculus',
`= d/dx (xⁿ) = nxⁿ⁻¹
- A turning point is where f′(x) = 0.
= ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C`,
[['The cost of making x items is C(x) = 2x² + 15x + 100 birr. What is the marginal cost at x = 20?', '95', '1200', '55', '60', 'Marginal cost = C′(x).'],
 ['f(x) = 3x³ + 6x. Find f′(3).', '87', '99', '249', '81', 'f′(x) = 9x² + 6.'],
 ['What is the minimum value of f(x) = x² − 6x + 7?', '−2', '7', '3', '2', 'Substitute x = −b/(2a).'],
 ['What is the derivative of e^(7x)?', '7e^(7x)', 'e^(7x)', '7xe^(7x)', 'e^(7x)/7', 'Chain rule.'],
 ['What is the gradient of the tangent to y = x² − 4x + 4 at x = 4?', '4', '8', '0', '5', 'Gradient = dy/dx at that x.'],
 ['What is the derivative of 2x⁴ + 5x?', '8x³ + 5', '8x⁴ + 5', '2x³ + 5', '8x³ + 5x', 'Use the power rule term by term.'],
 ['Find the area under y = 3x² from x = 0 to x = 4.', '64', '48', '192', '24', 'Area = ∫ from 0 to k = ak³/3.'],
 ['A body moves so that s(t) = 2t³ + 6t² metres. What is its acceleration at t = 4 s?', '60 m/s²', '144 m/s²', '48 m/s²', '14 m/s²', 'a = d²s/dt².'],
 ['Evaluate the integral of (4x + 5) from 0 to 5.', '75', '25', '20', '76', 'The antiderivative is 2x² + 5x.'],
 ['Integrate: ∫ 6x⁵ dx', 'x⁶ + C', '30x⁴ + C', '6x⁶ + C', 'x⁵ + C', '∫xⁿ dx = xⁿ⁺¹/(n + 1) + C.']]);

ESI.unit(12, 'maths', 'Unit 3: Statistics',
`- Range = largest − smallest.
= QD = (Q3 − Q1)/2
= variance = average of (x − mean)²
= CV = σ / mean × 100%`,
[['For the data 19, 13, 22, 20, 17, 2, 23, what is the quartile deviation?', '4.5', '9', '17.5', '19', 'QD = (Q3 − Q1)/2.'],
 ['The variance of a data set is 16. What is its standard deviation?', '4', '16', '8', '5', 'σ = √variance.'],
 ['Find the coefficient of range of 21, 17, 27, 29, 20.', '6/23', '12', '17/29', '23/6', '(L − S)/(L + S).'],
 ['Find the mean deviation about the mean of 21, 15, 20, 22, 27.', '2.8', '0', '14.8', '12', 'Average of the absolute deviations.'],
 ['Find the mean of 4, 11, 16, 25, 24.', '16', '21', '20', '17', 'Mean = sum ÷ number of values.'],
 ['Find the variance of the population 44, 46, 42, 42, 46.', '3.2', '16', '4', '44', 'Variance = average of (x − mean)², mean = 44.'],
 ['Find the median of 15, 16, 11, 19, 10, 28.', '15.5', '16.5', '15', '16', 'Order the data; average the two middle values.'],
 ['For the data 22, 20, 25, 24, 12, 23, 4, what is the quartile deviation?', '6', '12', '18', '22', 'QD = (Q3 − Q1)/2.'],
 ['A distribution has mean 18 and median 24. It is most likely', 'negatively skewed', 'positively skewed', 'symmetrical', 'uniform', 'A mean above the median points to a long right tail.'],
 ['Find the coefficient of range of 24, 9, 17, 25, 16.', '8/17', '16', '0.36', '2.125', '(L − S)/(L + S).']]);

ESI.unit(12, 'maths', 'Unit 4: Linear programming',
`- Draw each inequality and find the region that satisfies all of them.
- The best value of z is at a corner of that region.`,
[['The lines x + y = 12 and 2x + y = 18 meet at which corner point?', '(6, 6)', '(7, 6)', '(12, 0)', '(0, 18)', 'Subtract the equations to get x.'],
 ['Minimise z = 3x + 4y subject to x + y ≥ 12, x ≥ 0, y ≥ 0. What is the minimum?', '36', '48', '0', '84', 'The corners are (12,0) and (0,12).'],
 ['Maximise z = 3x + 3y subject to x + y ≤ 12, x ≤ 3, x ≥ 0, y ≥ 0. What is the maximum?', '36', '45', '9', '37', 'Check the corner points (0,0), (3,0), (3,9), (0,12).'],
 ['Which point satisfies x + y ≤ 6, x ≥ 3 and y ≥ 0?', '(3, 3)', '(4, 3)', '(2, 0)', '(6, 1)', 'Test each inequality.'],
 ['The lines x + y = 9 and 2x + y = 14 meet at which corner point?', '(5, 4)', '(4, 5)', '(9, 0)', '(0, 14)', 'Subtract the equations to get x.'],
 ['Minimise z = 7x + 8y subject to x + y ≥ 8, x ≥ 0, y ≥ 0. What is the minimum?', '56', '64', '0', '120', 'The corners are (8,0) and (0,8).'],
 ['Maximise z = 4x + 6y subject to x + y ≤ 6, x ≤ 5, x ≥ 0, y ≥ 0. What is the maximum?', '36', '56', '24', '26', 'Check the corner points (0,0), (5,0), (5,1), (0,6).'],
 ['Which point satisfies x + y ≤ 7, x ≥ 4 and y ≥ 0?', '(4, 3)', '(5, 3)', '(3, 0)', '(7, 1)', 'Test each inequality.'],
 ['The lines x + y = 8 and 2x + y = 11 meet at which corner point?', '(3, 5)', '(5, 3)', '(8, 0)', '(0, 11)', 'Subtract the equations to get x.'],
 ['Minimise z = 5x + 4y subject to x + y ≥ 6, x ≥ 0, y ≥ 0. What is the minimum?', '24', '30', '0', '54', 'The corners are (6,0) and (0,6).']]);

ESI.unit(12, 'maths', 'Unit 5: Mathematics in business',
`= I = PRT
= A = P(1 + r)ᵗ
= FV = R((1 + i)ⁿ − 1)/i
- VAT in these questions is 15%.`,
[['500 birr is deposited at the end of each year at 10% compound interest. What is the total after 2 deposits?', '1050 birr', '1000 birr', '605 birr', '1155 birr', 'FV = R((1 + i)ⁿ − 1)/i.'],
 ['A price goes from 200 birr to 280 birr. What is the percentage increase?', '40%', '200/7%', '80%', '140%', 'Change ÷ old × 100.'],
 ['4000 birr is saved at 6% simple interest a year. What is the total amount after 4 years?', '4960 birr', '960 birr', '4240 birr', '4494.4 birr', 'A = P(1 + rt).'],
 ['A worker earns 5000 birr. The first 600 birr is tax-free and the rest is taxed at 10%. How much tax is paid?', '440 birr', '500 birr', '4400 birr', '4560 birr', 'Tax only the part above the free amount.'],
 ['5000 birr earns 10% a year, compounded yearly. What is it worth after 3 years?', '6655 birr', '6500 birr', '1655 birr', '6050 birr', 'A = P(1 + r)ᵗ.'],
 ['1200 birr is shared between A and B in the ratio 5 : 7. How much does A get?', '500 birr', '700 birr', '600 birr', '100 birr', 'One part = total ÷ sum of the ratio.'],
 ['A machine costs 120000 birr, lasts 10 years and is then worth 20000 birr. What is the straight-line depreciation each year?', '10000 birr', '12000 birr', '14000 birr', '100000 birr', '(Cost − salvage) ÷ life.'],
 ['VAT is 15%. A radio is priced at 1500 birr before VAT. What does the buyer pay?', '1725 birr', '225 birr', '1515 birr', '1275 birr', 'Price × 1.15.'],
 ['1000 birr is deposited at the end of each year at 20% compound interest. What is the total after 2 deposits?', '2200 birr', '2000 birr', '1440 birr', '2640 birr', 'FV = R((1 + i)ⁿ − 1)/i.'],
 ['A price goes from 400 birr to 560 birr. What is the percentage increase?', '40%', '200/7%', '160%', '140%', 'Change ÷ old × 100.']]);

ESI.unit(12, 'physics', 'Unit 1: Physics in other fields',
`- Physics supports chemistry, biology, geology, astronomy and engineering.
- Medicine: X-ray, CT, MRI, ultrasound, PET and radiation therapy.
- Defence: radar (radio waves), sonar (sound), night vision (infrared).
- Communication: electromagnetic waves, optical fibres and satellites.`,
[['Which part of physics explains how the eye forms an image?', 'Optics', 'Thermodynamics', 'Nuclear fission', 'Fluid statics', 'The eye bends light onto the retina.'],
 ['Why do X-ray staff stand behind a lead screen?', 'To block ionising radiation', 'To keep warm', 'To block sound', 'To improve the picture colour', 'X-rays can damage cells.'],
 ['Bones show clearly on an X-ray picture because they', 'absorb more X-rays than soft tissue', 'give out X-rays', 'reflect visible light', 'are magnetic', 'Less radiation passes through bone.'],
 ['Which tool is used for very precise eye surgery?', 'A laser', 'A sonar', 'A radar', 'A transformer', 'A laser beam is narrow and exact.'],
 ['Which field joins physics with the study of living things?', 'Biophysics', 'Astrophysics', 'Geophysics', 'Metallurgy', 'Bio means life.'],
 ['Earthquake waves are recorded with a', 'seismograph', 'barometer', 'spectroscope', 'voltmeter', 'It records ground motion.'],
 ['Which instrument splits light into its wavelengths?', 'Spectroscope', 'Periscope', 'Stethoscope', 'Manometer', 'It shows a spectrum.'],
 ['A mobile phone talks to the nearest mast using', 'radio waves', 'sound waves', 'water waves', 'seismic waves', 'These are electromagnetic waves.'],
 ['Which engineering field designs engines and machines?', 'Mechanical engineering', 'Astronomy', 'Medicine', 'Linguistics', 'It uses mechanics and thermodynamics.'],
 ['Which power station depends on nuclear physics?', 'A nuclear power station', 'A hydroelectric dam', 'A wind farm', 'A solar cooker', 'It uses nuclear fission.']]);

ESI.unit(12, 'physics', 'Unit 2: Two-dimensional motion',
`- Projectile: horizontal velocity stays the same, vertical acceleration is g downward.
= T = 2u sinθ / g
= H = u² sin²θ / 2g
= R = u² sin2θ / g
- Rotation: the same equations as straight-line motion, with θ, ω and α.
= v = rω
= τ = rF sinθ
= I = mr²
= τ = Iα
- Gravitation and Kepler:
= F = Gm₁m₂ / r²
= T² ∝ r³`,
[['A stone is thrown horizontally at 4 m/s from a roof 20 m high (g = 10 m/s²). When does it land?', '2 s', '4 s', '1 s', '5 s', '20 = ½ × 10 × t².'],
 ['That stone, thrown at 4 m/s and falling for 2 s, lands how far from the building?', '8 m', '4 m', '16 m', '20 m', 'x = vt = 4 × 2.'],
 ['A ball is launched at 40 m/s, 30° above level ground (g = 10 m/s²). What is its time of flight?', '4 s', '2 s', '8 s', '6 s', 'T = 2 × 40 × 0.5 / 10.'],
 ['What maximum height does that ball (40 m/s at 30°) reach?', '20 m', '40 m', '10 m', '80 m', 'Vertical speed 20 m/s, so H = 400/20.'],
 ['At the highest point of a projectile launched at an angle, its velocity is', 'horizontal', 'zero', 'vertical', 'at 45°', 'Only the vertical part is zero.'],
 ['A wheel turns at a steady 10 rad/s. Through what angle does it turn in 3 s?', '30 rad', '13 rad', '90 rad', '3 rad', 'θ = ωt.'],
 ['A point 2 m from an axis turns at 3 rad/s. What is its linear speed?', '6 m/s', '1.5 m/s', '5 m/s', '18 m/s', 'v = rω.'],
 ['A 10 N force acts at right angles, 3 m from a pivot. What is the torque?', '30 N·m', '13 N·m', '7 N·m', '0 N·m', 'τ = rF.'],
 ['Compared with a low satellite, a satellite in a larger orbit has', 'a longer period and a lower speed', 'a shorter period and a higher speed', 'the same period and speed', 'a longer period and a higher speed', 'T² ∝ r³ and v = √(GM/r).'],
 ['On the Moon, compared with on Earth, your', 'mass is the same and weight is less', 'mass is less and weight is the same', 'mass and weight are both less', 'mass and weight are unchanged', 'Weight depends on g.']]);

ESI.unit(12, 'physics', 'Unit 3: Fluid mechanics',
`= ρ = m/V      P = F/A      P = ρgh      P(absolute) = P(atm) + ρgh
- Pascal: a pressure change in an enclosed fluid reaches every part.
= F₂ = F₁ × A₂/A₁
- Archimedes: buoyant force = weight of fluid displaced = ρVg.
= A₁v₁ = A₂v₂
= Q = Av
- Faster flow means lower pressure (Bernoulli).`,
[['A force of 500 N acts on 2 m². What is the pressure?', '250 Pa', '1000 Pa', '502 Pa', '0.004 Pa', 'P = F/A.'],
 ['What is the gauge pressure 3 m under water (g = 10 m/s²)?', '30000 Pa', '3000 Pa', '130000 Pa', '300 Pa', '1000 × 10 × 3.'],
 ['3 kg of a metal takes up 0.001 m³. What is its density?', '3000 kg/m³', '0.003 kg/m³', '300 kg/m³', '30 kg/m³', 'ρ = m/V.'],
 ['A 0.003 m³ solid is fully under water. What is the buoyant force (g = 10 m/s²)?', '30 N', '3 N', '0.03 N', '300 N', '1000 × 0.003 × 10.'],
 ['Wood of density 500 kg/m³ floats in water. How much of it is under water?', '50%', '20%', '100%', '5%', '500/1000.'],
 ['A press has a large piston 4 times the area of the small one. 30 N on the small one gives', '120 N', '7.5 N', '34 N', '480 N', 'F₂ = 30 × 4.'],
 ['Water at 6 m/s enters a section with half the area. Its new speed is', '12 m/s', '3 m/s', '6 m/s', '24 m/s', 'A₁v₁ = A₂v₂.'],
 ['3 m³ of water leaves a pipe in 6 s. What is the flow rate?', '0.5 m³/s', '2 m³/s', '18 m³/s', '9 m³/s', 'Q = V/t.'],
 ['Which of these has the greatest viscosity?', 'Honey', 'Water', 'Air', 'Petrol', 'It resists flowing most.'],
 ['A strong wind can lift a roof off because', 'fast air above lowers the pressure there', 'the air inside turns cold', 'gravity becomes weaker', 'the roof starts to float in water', 'Bernoulli\'s principle.']]);

ESI.unit(12, 'physics', 'Unit 4: Electromagnetism',
`- Like poles repel, unlike poles attract. Field lines form closed loops.
= B = μ₀I / 2πr
= F = BIL sinθ
= F = qvB sinθ
- A changing magnetic flux induces an emf. Lenz: it opposes the change.
= Φ = BA cosθ
= emf = N ΔΦ/Δt
- Transformer (AC only):
= Vs/Vp = Ns/Np`,
[['Two like magnetic poles', 'repel', 'attract', 'feel no force', 'disappear', 'Unlike poles attract.'],
 ['A compass needle settles pointing roughly', 'north–south', 'east–west', 'straight up', 'in any direction', 'It lines up with the Earth\'s field.'],
 ['The current in a long straight wire is doubled. The field at a fixed point', 'doubles', 'halves', 'stays the same', 'becomes four times', 'B ∝ I.'],
 ['The distance from a long straight wire is doubled. The field is then', 'half', 'double', 'a quarter', 'unchanged', 'B ∝ 1/r.'],
 ['A 1 m wire carrying 2 A is at right angles to a 3 T field. What force acts on it?', '6 N', '1.5 N', '5 N', '0.6 N', 'F = BIL.'],
 ['A current-carrying wire lying parallel to a magnetic field feels', 'no force', 'the greatest force', 'half the greatest force', 'a force along the wire', 'sin 0° = 0.'],
 ['Which device turns electrical energy into motion?', 'An electric motor', 'A generator', 'A transformer', 'A rectifier', 'A generator does the reverse.'],
 ['The flux through a 20-turn coil changes by 0.5 Wb in 2 s. What is the emf?', '5 V', '0.25 V', '20 V', '2 V', '20 × 0.5 / 2.'],
 ['A transformer has 100 primary and 300 secondary turns. 12 V AC in gives', '36 V', '4 V', '12 V', '212 V', 'Vs = 12 × 3.'],
 ['A transformer does not work from a battery because the battery gives', 'a steady current, so the flux does not change', 'too high a voltage', 'no resistance', 'alternating current', 'Induction needs a changing flux.']]);

ESI.unit(12, 'physics', 'Unit 5: Basics of electronics',
`- Semiconductors (silicon, germanium) conduct better as temperature rises.
- Doping: five-electron atoms give n-type; three-electron atoms give p-type.
- A diode conducts when forward biased; used to rectify AC into DC.
- Transistor: emitter, base, collector. Used to amplify or to switch.
= IE = IB + IC
- Gates: AND, OR, NOT, NAND, NOR (NAND and NOR are universal).`,
[['Which of these is a semiconductor?', 'Germanium', 'Copper', 'Glass', 'Rubber', 'It is between a conductor and an insulator.'],
 ['Doping silicon with a trivalent element gives', 'p-type material', 'n-type material', 'a perfect insulator', 'a metal', 'It leaves holes.'],
 ['A forward-biased diode', 'lets current pass', 'blocks all current', 'stores charge like a battery', 'makes AC from DC', 'Its resistance is low.'],
 ['The arrow of a diode symbol points the way of', 'conventional current when it conducts', 'electron flow when it conducts', 'the magnetic field', 'reverse current', 'From anode to cathode.'],
 ['How many p-n junctions does a bipolar transistor have?', '2', '1', '3', '4', 'Emitter-base and base-collector.'],
 ['The output of an AND gate with A = 1 and B = 0 is', '0', '1', 'both 0 and 1', '2', 'Both inputs must be 1.'],
 ['The output of an OR gate with A = 1 and B = 0 is', '1', '0', 'both 0 and 1', '2', 'One input at 1 is enough.'],
 ['The output of a NAND gate with A = 1 and B = 1 is', '0', '1', 'both 0 and 1', '2', 'NOT of AND.'],
 ['The output of a NOR gate with A = 0 and B = 0 is', '1', '0', 'both 0 and 1', '2', 'NOT of OR.'],
 ['Which device changes AC into DC?', 'A rectifier', 'A transformer', 'An amplifier', 'A switch', 'It uses diodes.']]);

ESI.unit(12, 'chemistry', 'Unit 1: Acid-base equilibria',
`- Brønsted: acids donate protons, bases accept them.
= pH = −log[H⁺]
= [H⁺][OH⁻] = 10⁻¹⁴
= pH = pKa + log([salt]/[acid])`,
[['A species that donates a proton is a Brønsted–Lowry', 'acid', 'base', 'salt', 'catalyst', 'Proton donor.'],
 ['The conjugate base of HNO₃ is', 'NO₃⁻', 'H₂NO₃⁺', 'NO₂', 'OH⁻', 'Remove H⁺.'],
 ['Which mixture is a buffer?', 'ethanoic acid and sodium ethanoate', 'hydrochloric acid and sodium chloride', 'sodium hydroxide and water', 'two salts of strong acids', 'Weak acid with its salt.'],
 ['A solution of potassium nitrate is', 'neutral', 'acidic', 'basic', 'a buffer', 'Strong acid, strong base.'],
 ['What is the pH of 1.0 × 10⁻¹ M NaOH at 25 °C?', '13', '1', '8', '15', 'pOH = 1, pH = 14 − pOH.'],
 ['What is [H⁺] in a solution of pH 5?', '1.0 × 10⁻⁵ M', '1.0 × 10⁻⁹ M', '5.0 M', '1.0 × 10⁻⁶ M', '[H⁺] = 10⁻ᵖᴴ.'],
 ['What volume of 0.1 M NaOH neutralises 50 cm³ of 0.1 M HCl?', '50 cm³', '100 cm³', '51 cm³', '49 cm³', 'M₁V₁ = M₂V₂.'],
 ['What volume of 0.5 M NaOH neutralises 20 cm³ of 0.25 M HCl?', '10 cm³', '40 cm³', '20 cm³', '11 cm³', 'M₁V₁ = M₂V₂.'],
 ['A solution has [H⁺] = 1.0 × 10⁻⁵ M at 25 °C. What is [OH⁻]?', '1.0 × 10⁻⁹ M', '1.0 × 10⁻⁵ M', '1.0 × 10⁻¹⁰ M', '1.0 × 10⁻⁸ M', '[H⁺][OH⁻] = 10⁻¹⁴.'],
 ['What volume of 0.5 M NaOH neutralises 25 cm³ of 0.25 M HCl?', '12.5 cm³', '50 cm³', '25 cm³', '13.5 cm³', 'M₁V₁ = M₂V₂.']]);

ESI.unit(12, 'chemistry', 'Unit 2: Electrochemistry',
`- Oxidation is loss of electrons, reduction is gain.
- Oxidation at the anode, reduction at the cathode.
= Q = It
= E°cell = E°cathode − E°anode`,
[['When Fe²⁺ becomes Fe³⁺ it is', 'oxidised', 'reduced', 'unchanged', 'precipitated', 'It loses an electron.'],
 ['In a voltaic cell the cathode is where', 'reduction happens', 'oxidation happens', 'no reaction happens', 'the salt bridge is made', 'Reduction.'],
 ['Electrolysis uses electricity to', 'force a non-spontaneous reaction', 'make heat only', 'stop all reactions', 'weigh ions', 'It drives the reaction.'],
 ['The charge on one mole of electrons is about', '96500 C', '965 C', '6.02 × 10²³ C', '1.6 × 10⁻¹⁹ C', 'One faraday.'],
 ['What is the oxidation number of Mn in MnO₂?', '+4', '−4', '+6', '+3', 'The oxidation numbers add to the total charge.'],
 ['E°(Fe²⁺/Fe) = −0.44 V and E°(Ni²⁺/Ni) = −0.25 V. Which metal is the anode of the voltaic cell?', 'Fe', 'Ni', 'Pt', 'both', 'The half cell with the lower E° is oxidised.'],
 ['What mass of calcium is deposited by a current of 4.825 A in 2000 s? (Ca = 40 g/mol, Ca²⁺ ion, F = 96500 C/mol)', '2 g', '4 g', '8 g', '1 g', 'n(e⁻) = It/F, then divide by the charge and multiply by molar mass.'],
 ['What is the oxidation number of S in SO₂?', '+4', '−4', '+6', '+3', 'The oxidation numbers add to the total charge.'],
 ['E°(Fe²⁺/Fe) = −0.44 V and E°(Pb²⁺/Pb) = −0.13 V. What is E°cell of the voltaic cell built from them?', '0.31 V', '−0.57 V', '−0.31 V', '−0.13 V', 'E°cell = E°cathode − E°anode.'],
 ['What mass of aluminium is deposited by a current of 19.3 A in 500 s? (Al = 27 g/mol, Al³⁺ ion, F = 96500 C/mol)', '0.9 g', '2.7 g', '8.1 g', '0.45 g', 'n(e⁻) = It/F, then divide by the charge and multiply by molar mass.']]);

ESI.unit(12, 'chemistry', 'Unit 3: Industrial chemistry',
`- Haber: N₂ + 3H₂ ⇌ 2NH₃, iron catalyst.
- Contact process: sulphuric acid, V₂O₅.
- Ostwald: nitric acid, Pt–Rh.
- Fertilisers supply N, P and K.`,
[['The product of the Haber process is', 'ammonia', 'ozone', 'methane', 'sulphur', 'NH₃.'],
 ['The contact process turns SO₂ into', 'SO₃', 'S', 'H₂S', 'CO₂', 'Then sulphuric acid.'],
 ['Urea is used as a', 'nitrogen fertiliser', 'herbicide', 'detergent', 'refrigerant only', 'It supplies nitrogen.'],
 ['Cement is made by heating limestone with', 'clay', 'salt', 'sugar', 'wood pulp', 'In a kiln.'],
 ['Glass is mainly made from', 'silica', 'cellulose', 'alumina only', 'gypsum', 'Sand.'],
 ['Soap is made by heating fat with', 'sodium hydroxide', 'hydrochloric acid', 'ethanol', 'chlorine', 'Saponification.'],
 ['Yeast changes sugar into ethanol and', 'carbon dioxide', 'oxygen', 'hydrogen', 'nitrogen', 'Fermentation.'],
 ['Leather is made from hide by', 'tanning', 'cracking', 'electrolysis', 'distillation', 'Tanning.'],
 ['A catalyst changes the', 'rate of reaction', 'position of equilibrium', 'value of K', 'masses of products', 'It speeds both directions.'],
 ['Limestone is mainly', 'calcium carbonate', 'calcium chloride', 'sodium carbonate', 'silicon dioxide', 'CaCO₃.']]);

ESI.unit(12, 'chemistry', 'Unit 4: Polymers',
`- Polymers are long chains of monomers.
- Addition: no other product. Condensation: a small molecule is released.
- Thermoplastics soften on heating; thermosetting plastics do not.`,
[['The repeating small unit of a polymer comes from a', 'monomer', 'proton', 'catalyst', 'solvent', 'Monomers join.'],
 ['Polythene is made by', 'addition polymerisation', 'condensation polymerisation', 'electrolysis', 'neutralisation', 'Ethene adds to itself.'],
 ['Cellulose is built from', 'glucose', 'amino acids', 'ethene', 'glycerol', 'A natural polymer.'],
 ['Which is synthetic?', 'Nylon', 'Wool', 'Silk', 'Cotton', 'Made in industry.'],
 ['The link in a protein is the', 'peptide bond', 'ionic bond', 'metallic bond', 'ether only', 'Amide link.'],
 ['PVC is commonly used for', 'pipes and cable insulation', 'food for animals', 'fuel', 'fertiliser', 'It is tough and insulating.'],
 ['Natural rubber is made stronger by', 'vulcanisation', 'fermentation', 'distillation', 'filtration', 'Sulphur cross-links.'],
 ['A biodegradable plastic can be', 'broken down by microorganisms', 'never broken down', 'melted into metal', 'eaten as food', 'Microbes decompose it.'],
 ['Teflon (PTFE) is used for', 'non-stick pans', 'glass windows', 'cement', 'soap', 'It is very unreactive.'],
 ['Recycling plastics mainly', 'reduces waste and saves raw materials', 'adds pollution', 'destroys ozone', 'has no use', 'Reuse of material.']]);

ESI.unit(12, 'chemistry', 'Unit 5: Environmental chemistry',
`- Spheres: atmosphere, hydrosphere, lithosphere, biosphere.
- Greenhouse gases trap heat.
- Green chemistry prevents waste and hazards.`,
[['Ozone high in the stratosphere protects us from', 'ultraviolet radiation', 'radio waves', 'sound', 'gravity', 'It absorbs UV.'],
 ['The gas that makes up about 21% of dry air is', 'oxygen', 'nitrogen', 'argon', 'methane', 'Oxygen.'],
 ['Sulphur dioxide in moist air leads to', 'acid rain', 'ozone repair', 'soil building', 'snow only', 'It forms acids.'],
 ['CFCs were once used in', 'refrigerators', 'fertilisers', 'cement', 'bread', 'As coolants.'],
 ['A greenhouse gas among these is', 'water vapour', 'argon', 'helium', 'nitrogen', 'It absorbs infrared.'],
 ['Untreated sewage in a river mainly lowers the water\'s', 'dissolved oxygen', 'temperature to zero', 'salt to zero', 'colour', 'Microbes use it up.'],
 ['Green chemistry prefers reactions with', 'high atom economy', 'toxic solvents', 'large waste', 'very high energy use', 'Less waste.'],
 ['Recycling and reuse help the', 'lithosphere', 'only the Moon', 'Sun', 'ionosphere only', 'Less land waste.'],
 ['A heavy metal pollutant is', 'lead', 'nitrogen', 'oxygen', 'neon', 'Toxic and persistent.'],
 ['The carbon cycle moves carbon between', 'air, living things, oceans and rocks', 'only rocks', 'only the Sun and Moon', 'two metals', 'Natural cycle.']]);

ESI.unit(12, 'biology', 'Unit 1: Applications of biology',
`- Food security: better crops and livestock.
- Conservation: use resources wisely.
- Biotechnology and medicine improve lives.`,
[['Improved seed varieties mainly aim to', 'raise yield and resist disease', 'reduce rainfall', 'remove soil', 'stop pollination', 'Better harvests.'],
 ['Yeast is used to make', 'bread', 'glass', 'steel', 'cement', 'Fermentation.'],
 ['A vaccine is given to', 'prevent a disease', 'cure a broken bone', 'lower rainfall', 'feed plants', 'Immunity.'],
 ['Composting turns plant waste into', 'organic fertiliser', 'plastic', 'petrol', 'metal', 'Decomposition.'],
 ['Overfishing is a failure of', 'conservation', 'photosynthesis', 'digestion', 'respiration', 'Resources not renewed.'],
 ['Genetically modified organisms have', 'genes changed by technology', 'no genes', 'only one cell always', 'no proteins', 'Genetic engineering.'],
 ['A doctor studies biology to work in', 'medicine', 'masonry', 'accounting', 'carpentry', 'Health.'],
 ['Protecting a forest mainly conserves', 'biodiversity', 'iron ore', 'electricity', 'salt', 'Many species.'],
 ['Food can be kept longer by', 'refrigeration', 'leaving it in the sun uncovered', 'adding soil', 'wetting it', 'Cold slows microbes.'],
 ['Sewage treatment ponds rely on', 'bacteria', 'magnets', 'lasers', 'sand alone', 'Microbes digest waste.']]);

ESI.unit(12, 'biology', 'Unit 2: Microorganisms',
`- Bacteria and archaea are prokaryotes; fungi and protozoa are eukaryotes.
- Viruses reproduce only inside cells.
- Many microbes are useful; some cause disease.`,
[['Which has a true nucleus?', 'A yeast cell', 'A bacterium', 'An archaeon', 'A bacteriophage', 'Fungi are eukaryotes.'],
 ['The protein coat of a virus is the', 'capsid', 'cell wall', 'membrane of mitochondria', 'plasmid', 'Capsid.'],
 ['AIDS is caused by', 'HIV', 'a mosquito', 'a fungus', 'a tapeworm', 'Human immunodeficiency virus.'],
 ['Washing hands with soap mainly', 'reduces the spread of microbes', 'increases bacteria', 'cures HIV', 'makes vaccines', 'Hygiene.'],
 ['Which disease is spread through the air by coughing?', 'Tuberculosis', 'Malaria', 'Rickets', 'Goitre', 'Droplets.'],
 ['Bed nets help prevent', 'malaria', 'scurvy', 'diabetes', 'anaemia from diet', 'They stop mosquito bites.'],
 ['Bacteria usually divide by', 'binary fission', 'mitosis of a nucleus', 'spores only', 'pollination', 'One becomes two.'],
 ['The fungus used in brewing is', 'yeast', 'Penicillium only', 'ringworm', 'mushroom only', 'Saccharomyces.'],
 ['Which organisms are the main decomposers?', 'Bacteria and fungi', 'Viruses and mammals', 'Birds and fish', 'Grasses', 'They break down dead matter.'],
 ['A plasmid is useful in genetic engineering because it can', 'carry genes into bacteria', 'digest food', 'move the cell', 'make a cell wall', 'A vector.']]);

ESI.unit(12, 'biology', 'Unit 3: Energy transformation',
`= 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light)
= C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP
- Light reactions: thylakoids. Calvin cycle: stroma.
- Glycolysis: cytoplasm. Krebs cycle: matrix.`,
[['Plants make their food by', 'photosynthesis', 'fermentation', 'digestion', 'transpiration', 'Using light.'],
 ['Which molecule stores energy for immediate use?', 'ATP', 'cellulose', 'water', 'oxygen', 'Energy currency.'],
 ['The green pigment of leaves is', 'chlorophyll', 'keratin', 'insulin', 'pepsin', 'Chlorophyll.'],
 ['Oxygen released by plants is used by organisms for', 'respiration', 'photosynthesis only', 'cell walls', 'digestion only', 'Aerobic respiration.'],
 ['The cell part where most ATP is made is the', 'mitochondrion', 'ribosome', 'nucleus', 'vacuole', 'Powerhouse.'],
 ['Which sugar is transported in human blood?', 'glucose', 'sucrose', 'cellulose', 'starch', 'Glucose.'],
 ['Without oxygen, yeast makes', 'ethanol and carbon dioxide', 'lactic acid and oxygen', 'water only', 'glycogen', 'Alcoholic fermentation.'],
 ['Muscle cramp after hard exercise is linked with', 'lactate build-up', 'oxygen excess', 'too much chlorophyll', 'starch', 'Anaerobic work.'],
 ['Proteins are built from', 'amino acids', 'fatty acids', 'monosaccharides', 'nucleotides', 'Amino acids.'],
 ['An enzyme\'s active site binds its', 'substrate', 'chromosome', 'cell wall', 'membrane lipid only', 'Specific fit.']]);

ESI.unit(12, 'biology', 'Unit 4: Evolution',
`- Theories of origin of life, including biochemical origin.
- Natural selection: variation, survival, reproduction.
- Evidence: fossils, anatomy, embryos, DNA.
- Mutation, drift and gene flow change allele frequencies.`,
[['The author of On the Origin of Species is', 'Charles Darwin', 'Louis Pasteur', 'Gregor Mendel', 'Isaac Newton', '1859.'],
 ['The preserved remains of ancient organisms are', 'fossils', 'gametes', 'hormones', 'pathogens', 'Fossils.'],
 ['Variation in a population is important because', 'natural selection needs it', 'it stops evolution', 'it removes genes', 'it causes extinction always', 'Selection acts on differences.'],
 ['A giraffe stretching its neck and passing it on is an idea of', 'Lamarck', 'Darwin', 'Pasteur', 'Miller', 'Acquired characteristics.'],
 ['Human arms and whale flippers are', 'homologous', 'analogous', 'unrelated', 'vestigial', 'Same basic bones.'],
 ['Antibiotic resistance in bacteria is an example of', 'natural selection', 'special creation', 'use and disuse', 'spontaneous generation', 'Resistant ones survive.'],
 ['The founder effect is a kind of', 'genetic drift', 'photosynthesis', 'digestion', 'respiration', 'Few founders.'],
 ['Comparing DNA sequences shows', 'how closely species are related', 'the weather', 'soil type', 'blood pressure', 'Molecular evidence.'],
 ['Early Earth\'s atmosphere is thought to have had very little', 'free oxygen', 'nitrogen', 'water vapour', 'hydrogen compounds', 'Oxygen came later.'],
 ['An organism best suited to its environment tends to', 'leave more offspring', 'die first always', 'stop reproducing', 'lose all genes', 'Fitness.']]);

ESI.unit(12, 'biology', 'Unit 5: Human body systems',
`- Nervous system: fast electrical signals.
- Endocrine system: hormones in the blood.
- Sense organs: skin, tongue, nose, eye, ear.
- Homeostasis: negative feedback keeps conditions steady.`,
[['The spinal cord is protected by the', 'backbone', 'skull only', 'ribs only', 'pelvis only', 'Vertebral column.'],
 ['Messages between glands and organs are carried by', 'hormones in the blood', 'air in the lungs', 'bile', 'lymph nodes only', 'Hormones.'],
 ['Which part of the eye controls the amount of light entering?', 'iris', 'retina', 'optic nerve', 'sclera', 'It changes the pupil size.'],
 ['Taste buds are found mainly on the', 'tongue', 'skin of the hand', 'eardrum', 'cornea', 'Tongue.'],
 ['Diabetes mellitus is linked with poor control of', 'blood glucose', 'body height', 'hair growth', 'eye colour', 'Insulin.'],
 ['The kidneys make', 'urine', 'bile', 'insulin', 'saliva', 'Excretion.'],
 ['Sweating mainly helps to', 'cool the body', 'digest food', 'make hormones', 'carry oxygen', 'Evaporation.'],
 ['The nose detects', 'smells', 'sounds', 'light', 'balance', 'Olfaction.'],
 ['A reflex is fast because', 'the signal takes a short path through the spinal cord', 'it needs long thought', 'hormones carry it', 'it uses the stomach', 'Reflex arc.'],
 ['Which habit protects the nervous system?', 'avoiding drug abuse', 'heavy drinking', 'smoking daily', 'chewing khat often', 'Health.']]);

ESI.unit(12, 'biology', 'Unit 6: Climate change',
`- Greenhouse gases: CO₂, methane, nitrous oxide, water vapour.
- Effects: heat, drought, floods, rising seas.
- Mitigation reduces causes; adaptation adjusts to effects.`,
[['Burning charcoal releases', 'carbon dioxide', 'oxygen', 'neon', 'helium', 'Combustion.'],
 ['A way to mitigate climate change is', 'planting trees', 'cutting forests', 'burning waste', 'wasting fuel', 'Carbon sink.'],
 ['Growing drought-resistant crops is', 'adaptation', 'mitigation of CO₂ only', 'pollution', 'erosion', 'Adjusting to effects.'],
 ['Global warming causes ice to', 'melt', 'thicken', 'turn to sand', 'disappear into space', 'Heat.'],
 ['Which gas is released from rice paddies?', 'methane', 'argon', 'ozone only', 'fluorine', 'Anaerobic bacteria.'],
 ['The Kyoto Protocol is about', 'greenhouse gas emissions', 'vaccines', 'road traffic', 'school exams', 'Emission targets.'],
 ['Weather differs from climate because weather is', 'short-term', 'the average of 30 years', 'only about oceans', 'only about rocks', 'Days, not decades.'],
 ['Farmers are affected by climate change mainly through', 'changes in rainfall', 'the number of months', 'gravity', 'the speed of light', 'Crops need rain.'],
 ['Which saves energy at home?', 'switching off unused lights', 'leaving lamps on', 'open fires all day', 'burning tyres', 'Less fuel.'],
 ['Loss of habitat from warming can lead to', 'loss of species', 'more fossils at once', 'new continents', 'longer years', 'Biodiversity.']]);

ESI.unit(12, 'english', 'Tenses',
`- Present perfect: have/has + past participle (since, for, so far).
- Past perfect: had + past participle (the earlier past action).
- Future perfect: will have + past participle (by next year).`,
[['I ___ here since morning.', 'have been', 'was being', 'am', 'will be been', 'Answer: have been'],
 ['They ___ football every Friday.', 'play', 'are play', 'playing', 'has play', 'Answer: play'],
 ['When the bell rang, we ___ the test.', 'were writing', 'write', 'are writing', 'have write', 'Answer: were writing'],
 ['By 2030, she ___ her degree.', 'will have finished', 'finished', 'has finished', 'had finish', 'Answer: will have finished'],
 ['He ___ the letter before I came.', 'had written', 'has written', 'writes', 'is writing', 'Answer: had written'],
 ['We ___ to Jimma last month.', 'went', 'have gone', 'go', 'had been going now', 'Answer: went'],
 ['Listen! Somebody ___ at the door.', 'is knocking', 'knocks yesterday', 'knocked', 'has knock', 'Answer: is knocking'],
 ['The earth ___ round the sun.', 'goes', 'is going yesterday', 'went', 'has gone', 'Answer: goes'],
 ['I ___ him yet.', 'haven\'t met', 'didn\'t met', 'don\'t met', 'am not met', 'Answer: haven\'t met'],
 ['She ___ for an hour before the bus arrived.', 'had been waiting', 'has waited', 'waits', 'is waiting', 'Answer: had been waiting']]);

ESI.unit(12, 'english', 'Conditionals, wishes and reported speech',
`- If + present, will: If it rains, we will stay.
- If + past, would: If I were you, I would study.
- If + had done, would have done.
- Reported speech moves the tense back.`,
[['If you study, you ___ pass.', 'will', 'would have', 'had', 'were', 'Answer: will'],
 ['If he had a map, he ___ the way.', 'would find', 'will found', 'finds', 'had find', 'Answer: would find'],
 ['I wish it ___ a holiday today.', 'were', 'is', 'will be', 'has been', 'Answer: were'],
 ['"I like maths," she said. → She said that she ___ maths.', 'liked', 'like', 'is liking', 'will liked', 'Answer: liked'],
 ['"We have finished," they said. → They said they ___.', 'had finished', 'have finish', 'finishes', 'are finish', 'Answer: had finished'],
 ['He asked me where I ___.', 'was going', 'am I going', 'did go I', 'going', 'Answer: was going'],
 ['If they ___ earlier, they would have caught the train.', 'had left', 'leave', 'left yesterday would', 'have leave', 'Answer: had left'],
 ['Unless it stops raining, we ___ go out.', 'won\'t', 'would', 'didn\'t', 'hadn\'t', 'Answer: won\'t'],
 ['"Open your books," the teacher said. → The teacher told us ___ our books.', 'to open', 'open', 'opening', 'that open', 'Answer: to open'],
 ['If only I ___ harder last year.', 'had worked', 'work', 'will work', 'am working', 'Answer: had worked']]);

ESI.unit(12, 'english', 'Passive voice and clauses',
`- Passive: be + past participle.
- who (people), which (things), whose (possession), where (place).
- Having done ... shows an earlier action.`,
[['The room ___ every day.', 'is cleaned', 'cleans', 'is cleaning', 'cleaned it', 'Answer: is cleaned'],
 ['The window ___ by the boy yesterday.', 'was broken', 'broke', 'is break', 'has break', 'Answer: was broken'],
 ['This bridge ___ next year.', 'will be repaired', 'will repair', 'repairs', 'is repair', 'Answer: will be repaired'],
 ['The man ___ car was stolen called the police.', 'whose', 'who', 'which', 'where', 'Answer: whose'],
 ['The hotel ___ we stayed was quiet.', 'where', 'who', 'whose', 'whom', 'Answer: where'],
 ['The song ___ you like is on the radio.', 'which', 'who', 'whose', 'where', 'Answer: which'],
 ['___ the work, they rested.', 'Having finished', 'Finished being', 'Finishing to', 'To have finish', 'Answer: Having finished'],
 ['The girl ___ a red dress is my cousin.', 'wearing', 'wears', 'wore who', 'is wear', 'Answer: wearing'],
 ['A cake ___ for the party.', 'is being made', 'is making', 'being makes', 'made is', 'Answer: is being made'],
 ['The boy ___ won the prize is here.', 'who', 'which', 'whose', 'whom to', 'Answer: who']]);

ESI.unit(12, 'english', 'Verb patterns and modals',
`- enjoy, avoid, finish + -ing.   want, decide, hope + to.
- make/let + person + verb.
- must (duty, sure), mustn't (forbidden), needn't (not necessary).`,
[['I avoid ___ late at night.', 'eating', 'to eat', 'eat', 'ate', 'Answer: eating'],
 ['She hopes ___ a pilot.', 'to become', 'becoming', 'become', 'became', 'Answer: to become'],
 ['My parents let me ___ late on Saturday.', 'stay', 'to stay', 'staying', 'stayed', 'Answer: stay'],
 ['You ___ touch that wire. It is dangerous.', 'mustn\'t', 'needn\'t', 'may', 'could', 'Answer: mustn\'t'],
 ['It\'s Sunday, so you ___ get up early.', 'don\'t have to', 'mustn\'t', 'must', 'ought', 'Answer: don\'t have to'],
 ['He finished ___ the report.', 'writing', 'to write', 'write', 'wrote', 'Answer: writing'],
 ['They agreed ___ us.', 'to help', 'helping', 'help', 'helped', 'Answer: to help'],
 ['The lights are on. They ___ be home.', 'must', 'can\'t', 'mustn\'t', 'needn\'t', 'Answer: must'],
 ['___ you swim when you were six?', 'Could', 'Must', 'Should to', 'Ought', 'Answer: Could'],
 ['I\'m tired of ___ the same food.', 'eating', 'eat', 'to eat', 'ate', 'Answer: eating']]);

ESI.unit(12, 'english', 'Comparison, articles and prepositions',
`- -er than / more ... than / the -est.
- The more ..., the more ....
- a/an for one of many, the for a particular one.
- good at, afraid of, interested in.`,
[['A lion is ___ than a cat.', 'stronger', 'strong', 'strongest', 'more strong', 'Answer: stronger'],
 ['It is the ___ day of my life.', 'happiest', 'happier', 'more happy', 'happy', 'Answer: happiest'],
 ['The sooner, the ___.', 'better', 'best', 'good', 'well', 'Answer: better'],
 ['She plays ___ guitar.', 'the', 'a', 'an', 'some', 'Answer: the'],
 ['I saw ___ eagle.', 'an', 'a', 'the one of', 'some a', 'Answer: an'],
 ['He is interested ___ history.', 'in', 'on', 'at', 'of', 'Answer: in'],
 ['They arrived ___ Monday morning.', 'on', 'at', 'in', 'by of', 'Answer: on'],
 ['We have ___ friends in the town.', 'a few', 'a little', 'much', 'less', 'Answer: a few'],
 ['There isn\'t ___ milk left.', 'much', 'many', 'few', 'several', 'Answer: much'],
 ['This book is different ___ that one.', 'from', 'than of', 'with', 'at', 'Answer: from']]);

ESI.unit(12, 'english', 'Agreement, linkers and vocabulary',
`- Each, everyone + singular verb.
- although/despite, because/because of, so/therefore.
- prefer A to B; would rather A than B.`,
[['Everyone in the class ___ present.', 'is', 'are', 'were', 'have', 'Answer: is'],
 ['My scissors ___ sharp.', 'are', 'is', 'was', 'has', 'Answer: are'],
 ['___ he is young, he is wise.', 'Although', 'Despite', 'Because of', 'However of', 'Answer: Although'],
 ['She stayed home ___ illness.', 'because of', 'because', 'although', 'so that', 'Answer: because of'],
 ['The road was closed; ___, we walked.', 'therefore', 'although', 'whereas', 'unless', 'Answer: therefore'],
 ['I would rather read ___ watch television.', 'than', 'to', 'from', 'over to', 'Answer: than'],
 ['Choose the synonym of "assist".', 'help', 'stop', 'wait', 'leave', 'Answer: help'],
 ['Choose the antonym of "cheap".', 'expensive', 'low', 'small', 'free', 'Answer: expensive'],
 ['"To run out of fuel" means to', 'have no fuel left', 'buy fuel', 'waste time running', 'leave a car', 'Answer: have no fuel left'],
 ['Choose the noun of "explain".', 'explanation', 'explaining one', 'explanatory', 'explain', 'Answer: explanation']]);

ESI.unit(12, 'aptitude', 'Words: synonyms, antonyms and analogies',
`- Read every option before choosing.
- In an analogy, name the relationship in a sentence first.`,
[['Synonym of "enhance":', 'improve', 'reduce', 'hide', 'copy', 'Answer: improve'],
 ['Synonym of "scarce":', 'rare', 'plentiful', 'cheap', 'clear', 'Answer: rare'],
 ['Antonym of "accept":', 'reject', 'receive', 'admit', 'agree', 'Answer: reject'],
 ['Antonym of "ancient":', 'modern', 'old', 'historic', 'aged', 'Answer: modern'],
 ['Cow : milk :: sheep : ___', 'wool', 'egg', 'honey', 'silk', 'Answer: wool'],
 ['Clock : time :: compass : ___', 'direction', 'distance', 'weight', 'heat', 'Answer: direction'],
 ['Which does not belong?', 'chair', 'apple', 'banana', 'guava', 'Answer: chair'],
 ['Which does not belong?', 'Saturn', 'Sun', 'Mars', 'Venus', 'Answer: Saturn'],
 ['Synonym of "rapid":', 'swift', 'slow', 'heavy', 'soft', 'Answer: swift'],
 ['Antonym of "victory":', 'defeat', 'win', 'success', 'glory', 'Answer: defeat']]);

ESI.unit(12, 'aptitude', 'Series and coding',
`- Check the differences or ratios between terms.
- In letter series and codes, count the steps in the alphabet.`,
[['What comes next: 6, 12, 20, 30, 42, …?', '56', '54', '48', '57', 'The differences go up by 2.'],
 ['In a code, CITY is written as EKVA. How is DOOR written?', 'FQQT', 'GRRU', 'BMMP', 'EPPS', 'Each letter moves 2 places.'],
 ['What comes next: 18, 27, 38, 51, 66, …?', '83', '81', '84', '82', 'Squares of consecutive numbers, plus 2.'],
 ['What letter comes next: A, D, G, J, …?', 'M', 'N', 'L', 'O', 'Skip 2 letters each time.'],
 ['What comes next: 2, 7, 14, 23, 34, …?', '47', '45', '39', '48', 'The differences go up by 2.'],
 ['In a code, ROAD is written as TQCF. How is RAIN written?', 'TCKP', 'UDLQ', 'PYGL', 'SBJO', 'Each letter moves 2 places.'],
 ['What comes next: 26, 37, 50, 65, 82, …?', '101', '99', '100', '102', 'Squares of consecutive numbers, plus 1.'],
 ['What comes next: 15, 22, 30, 39, 49, …?', '60', '59', '56', '61', 'The differences go up by 1.'],
 ['In a code, MILK is written as LHKJ. How is HILL written?', 'GHKK', 'HILL', 'IJMM', 'FGJJ', 'Each letter moves -1 places.'],
 ['What comes next: 10, 16, 24, 34, 46, …?', '60', '58', '52', '61', 'The differences go up by 2.']]);

ESI.unit(12, 'aptitude', 'Quantitative reasoning',
`= percentage = part ÷ whole × 100
= average = sum ÷ count
= speed = distance ÷ time
- For work problems, add the rates.`,
[['Boys and girls in a class are in the ratio 4 : 5. There are 40 boys. How many students are there altogether?', '90', '50', '45', '49', 'One part = 10.'],
 ['What is 10% of 600?', '60', '610', '6000', '61', 'Multiply by the percentage over 100.'],
 ['A bus travels at 45 km/h for 2.5 hours. How far does it go?', '112.5 km', '47.5 km', '18 km', '225 km', 'Distance = speed × time.'],
 ['A father is 4 times as old as his son. Their ages add up to 50. How old is the son?', '10', '40', '12', '30', 'son × (1 + 4) = total.'],
 ['The average of four marks is 58. Three of them are 86, 50, 40. What is the fourth?', '56', '58', '96', '57', 'Fourth = 4 × average − sum of the others.'],
 ['Boys and girls in a class are in the ratio 5 : 8. There are 25 boys. How many students are there altogether?', '65', '40', '33', '38', 'One part = 5.'],
 ['A can do a job in 12 days and B in 4 days. Working together, how many days do they need?', '3', '8', '16', '4', 'Add the rates: 1/a + 1/b.'],
 ['60 is 10% of which number?', '600', '6', '70', '90', 'Divide by the percentage over 100.'],
 ['How long does it take to travel 112.5 km at 45 km/h?', '2.5 hours', '0.4 hours', '5 hours', '67.5 hours', 'Time = distance ÷ speed.'],
 ['A father is 4 times as old as his son. Their ages add up to 35. How old is the son?', '7', '28', '8', '21', 'son × (1 + 4) = total.']]);

ESI.unit(12, 'aptitude', 'Logic and data',
`- In syllogisms, use only what the statements say.
- In data questions, read the labels before calculating.`,
[['A school enrolled these students: 2021: 30, 2022: 24, 2023: 36, 2024: 60. How many were enrolled in all?', '150', '90', '60', '126', 'Add the four values.'],
 ['A school enrolled these students: 2021: 45, 2022: 50, 2023: 72, 2024: 30. In which year was enrolment highest?', '2023', '2021', '2022', '2024', 'Compare the values.'],
 ['A school enrolled these students: 2021: 30, 2022: 36, 2023: 24, 2024: 60. By how many did enrolment differ between 2021 and 2024?', '30', '90', '6', '24', 'Subtract.'],
 ['A school enrolled these students: 2021: 24, 2022: 36, 2023: 30, 2024: 60. In which year was enrolment highest?', '2024', '2021', '2022', '2023', 'Compare the values.'],
 ['A school enrolled these students: 2021: 24, 2022: 36, 2023: 60, 2024: 30. What was the average per year?', '37.5', '150', '50', '36', 'Total ÷ 4.'],
 ['All oranges are fruits. No fruits are stones. Which must be true?', 'No oranges are stones.', 'Some oranges are stones.', 'All stones are oranges.', 'All fruits are oranges.', 'Oranges are inside a group that excludes stones.'],
 ['A school enrolled these students: 2021: 72, 2022: 30, 2023: 40, 2024: 50. In which year was enrolment highest?', '2021', '2022', '2023', '2024', 'Compare the values.'],
 ['A school enrolled these students: 2021: 36, 2022: 24, 2023: 60, 2024: 30. By how many did enrolment differ between 2021 and 2024?', '6', '66', '24', '7', 'Subtract.'],
 ['A school enrolled these students: 2021: 72, 2022: 30, 2023: 20, 2024: 45. By how many did enrolment differ between 2021 and 2024?', '27', '117', '52', '15', 'Subtract.'],
 ['A school enrolled these students: 2021: 24, 2022: 36, 2023: 30, 2024: 60. By how many did enrolment differ between 2021 and 2024?', '36', '84', '6', '24', 'Subtract.']]);

ESI.unit(12, 'history', 'Human origins and the ancient world',
`- History studies the human past using written, oral and material sources.
- Early fossils such as Lucy were found in Ethiopia.
- Farming led to settled life and the first civilizations.`,
[['A person who studies and writes history is a', 'historian', 'geologist', 'biologist', 'surveyor', 'Answer: historian'],
 ['Which is a material source?', 'a coin', 'a song only', 'a rumour', 'a modern opinion', 'Answer: a coin'],
 ['Lucy was discovered in the year', '1974', '1896', '1941', '2001', 'Answer: 1974'],
 ['The first civilizations grew mainly in', 'river valleys', 'polar regions', 'mountain tops only', 'open oceans', 'Answer: river valleys'],
 ['Which river was central to ancient Egypt?', 'Nile', 'Danube', 'Amazon', 'Volga', 'Answer: Nile'],
 ['The Sumerians lived in', 'Mesopotamia', 'Italy', 'Mexico', 'China', 'Answer: Mesopotamia'],
 ['A polis was a', 'Greek city-state', 'Roman coin', 'Egyptian tomb', 'Chinese wall', 'Answer: Greek city-state'],
 ['Rome was first ruled by an emperor under', 'Augustus', 'Romulus only', 'Hannibal', 'Pericles', 'Answer: Augustus'],
 ['The Indus valley is mainly in present-day', 'Pakistan and India', 'Peru', 'Nigeria', 'France', 'Answer: Pakistan and India'],
 ['Iron working in ancient Africa is linked with', 'Meroe', 'Sparta', 'Babylon', 'Tenochtitlan', 'Answer: Meroe']]);

ESI.unit(12, 'history', 'Ethiopia and the Horn to the 16th century',
`- Aksum traded through the port of Adulis and minted coins.
- King Ezana adopted Christianity in the 4th century.
- The Zagwe built the churches of Lalibela; Yekuno Amlak took power in 1270.
- Muslim sultanates grew in the Horn.`,
[['The port of Adulis lay on the', 'Red Sea', 'Atlantic', 'Mediterranean', 'Lake Tana', 'Answer: Red Sea'],
 ['Aksum is famous for tall stone', 'stelae', 'pyramids of Giza', 'amphitheatres', 'pagodas', 'Answer: stelae'],
 ['Christianity spread widely in Aksum in the', '4th century', '12th century', '16th century', '19th century', 'Answer: 4th century'],
 ['The rock-hewn churches are at', 'Lalibela', 'Harar', 'Jimma', 'Awash', 'Answer: Lalibela'],
 ['The first Hijra brought Muslims to', 'Aksum', 'Rome', 'Baghdad', 'Cordoba', 'Answer: Aksum'],
 ['The year the Solomonic dynasty was restored is', '1270', '1855', '615', '1529', 'Answer: 1270'],
 ['Harar became an important centre of', 'Islamic learning and trade', 'Greek theatre', 'steel industry', 'ocean shipping', 'Answer: Islamic learning and trade'],
 ['The Gadaa system is organised around', 'age sets that take turns in leadership', 'a single king for life', 'a caste of priests only', 'foreign governors', 'Answer: age sets that take turns in leadership'],
 ['Ge\'ez is today used mainly in', 'church liturgy', 'daily market speech', 'computer code', 'sports', 'Answer: church liturgy'],
 ['The language family of Oromo is', 'Afro-Asiatic', 'Indo-European', 'Niger-Congo', 'Sino-Tibetan', 'Answer: Afro-Asiatic']]);

ESI.unit(12, 'history', 'Renaissance to revolutions',
`- The Renaissance and Reformation changed Europe.
- Voyages of exploration linked the continents.
- The American and French Revolutions; the unification of Italy and Germany.`,
[['Leonardo da Vinci is a figure of the', 'Renaissance', 'Cold War', 'Stone Age', 'Zagwe period', 'Answer: Renaissance'],
 ['The Reformation divided the Western', 'Church', 'Roman army', 'Silk Road', 'calendar only', 'Answer: Church'],
 ['Exploration led Europeans to reach the Americas in the late', '15th century', '9th century', '19th century', '20th century', 'Answer: 15th century'],
 ['The slogan "Liberty, Equality, Fraternity" belongs to the', 'French Revolution', 'Meiji Restoration', 'Russian Tsardom', 'Aksumite state', 'Answer: French Revolution'],
 ['The thirteen colonies broke away from', 'Britain', 'France', 'Spain', 'Portugal', 'Answer: Britain'],
 ['Germany was unified in', '1871', '1815', '1914', '1945', 'Answer: 1871'],
 ['The Industrial Revolution moved work from homes to', 'factories', 'farms only', 'temples', 'ships', 'Answer: factories'],
 ['A country\'s desire to rule other lands is', 'imperialism', 'federalism', 'pacifism', 'feudalism', 'Answer: imperialism'],
 ['Napoleon was finally defeated at', 'Waterloo', 'Adwa', 'Metemma', 'Verdun', 'Answer: Waterloo'],
 ['Mercantilism valued', 'gold, silver and a trade surplus', 'no trade at all', 'equal land shares', 'free serfs', 'Answer: gold, silver and a trade surplus']]);

ESI.unit(12, 'history', 'Africa and Ethiopia in the colonial age',
`- The Berlin Conference (1884–1885) guided the partition of Africa.
- Africans resisted: Samori Toure, the Maji Maji, the Battle of Adwa.
- Italy occupied Ethiopia from 1936 to 1941.`,
[['Europeans divided most of Africa in the late', '19th century', '15th century', '18th century', '21st century', 'Answer: 19th century'],
 ['The Victory of Adwa was won against', 'Italy', 'Britain', 'France', 'Egypt', 'Answer: Italy'],
 ['Menelik II\'s wife who played a major role was Empress', 'Taytu', 'Zewditu', 'Menen', 'Seble Wongel', 'Answer: Taytu'],
 ['The system of taking land and labour for a colonial power is', 'colonialism', 'democracy', 'neutrality', 'diplomacy', 'Answer: colonialism'],
 ['Which country was never colonised apart from a short occupation?', 'Ethiopia', 'Ghana', 'Angola', 'Algeria', 'Answer: Ethiopia'],
 ['The Congo Free State was notorious for', 'brutal forced labour', 'free elections', 'universal schooling', 'no taxes', 'Answer: brutal forced labour'],
 ['The Treaty of Wuchale was signed with', 'Italy', 'Britain', 'Turkey', 'Portugal', 'Answer: Italy'],
 ['Haile Selassie spoke to the League of Nations in', '1936', '1896', '1963', '1991', 'Answer: 1936'],
 ['African soldiers and resistance fighters who opposed Italy in 1936–1941 are honoured as', 'Patriots', 'Crusaders', 'Conquistadors', 'Jacobins', 'Answer: Patriots'],
 ['Colonial borders often', 'split peoples between states', 'followed language lines exactly', 'were set by Africans', 'changed every year', 'Answer: split peoples between states']]);

ESI.unit(12, 'history', 'The 20th century and after',
`- Two world wars, the League of Nations and the United Nations.
- The Cold War and African independence.
- Ethiopia: revolution of 1974, the Derg, and the 1995 federal constitution.`,
[['The League of Nations was set up after the', 'First World War', 'Second World War', 'Cold War', 'Gulf War', 'Answer: First World War'],
 ['The Second World War ended in', '1945', '1918', '1953', '1991', 'Answer: 1945'],
 ['The two superpowers of the Cold War were the USA and the', 'USSR', 'UK', 'China only', 'Germany', 'Answer: USSR'],
 ['The OAU was founded in the year', '1963', '1945', '1974', '2002', 'Answer: 1963'],
 ['The Derg came to power after the fall of', 'Haile Selassie I', 'Menelik II', 'Tewodros II', 'Lij Iyasu', 'Answer: Haile Selassie I'],
 ['"Land to the tiller" was a demand of', 'the Ethiopian student movement', 'the Italian army', 'the Berlin Conference', 'the Crusaders', 'Answer: the Ethiopian student movement'],
 ['Ethiopia\'s present federal constitution dates from', '1995', '1931', '1955', '1987', 'Answer: 1995'],
 ['South Africa\'s system of racial separation was', 'apartheid', 'gadaa', 'gult', 'federalism', 'Answer: apartheid'],
 ['Decolonisation means', 'colonies becoming independent', 'colonies growing larger', 'ending all trade', 'joining one empire', 'Answer: colonies becoming independent'],
 ['The headquarters of the African Union is in', 'Addis Ababa', 'Geneva', 'Pretoria', 'Dakar', 'Answer: Addis Ababa']]);

ESI.unit(12, 'geography', 'Geography, maps and research',
`- Contours join places of equal height; close contours mean a steep slope.
= real distance = map distance × scale
- Research: problem, hypothesis, data, analysis, conclusion.
- GIS stores and analyses map data.`,
[['Which shows direction on a map?', 'a north arrow', 'the title', 'the date of printing', 'the paper size', 'Answer: a north arrow'],
 ['A map\'s scale tells', 'the ratio of map distance to real distance', 'who drew it', 'its price', 'the weather', 'Answer: the ratio of map distance to real distance'],
 ['A questionnaire collects', 'primary data', 'contour lines', 'satellite orbits', 'rock samples', 'Answer: primary data'],
 ['In GIS, a town is often shown as a', 'point', 'contour', 'raster of rainfall', 'legend', 'Answer: point'],
 ['On a map of scale 1:25,000, two towns are 10 cm apart. What is the real distance?', '2.5 km', '25 km', '0.25 km', '3.5 km', 'Multiply by the scale, then convert cm to km.'],
 ['On a map of scale 1:250,000, two towns are 5 cm apart. What is the real distance?', '12.5 km', '125 km', '1.25 km', '13.5 km', 'Multiply by the scale, then convert cm to km.'],
 ['The real distance between two places is 10 km. How far apart are they on a 1:250,000 map?', '4 cm', '40 cm', '0.4 cm', '10 cm', 'Map distance = real distance ÷ scale.'],
 ['On a map of scale 1:250,000, two towns are 8 cm apart. What is the real distance?', '20 km', '200 km', '2 km', '21 km', 'Multiply by the scale, then convert cm to km.'],
 ['The real distance between two places is 1.25 km. How far apart are they on a 1:25,000 map?', '5 cm', '50 cm', '0.5 cm', '1.25 cm', 'Map distance = real distance ÷ scale.'],
 ['On a map of scale 1:100,000, two towns are 10 cm apart. What is the real distance?', '10 km', '100 km', '1 km', '11 km', 'Multiply by the scale, then convert cm to km.']]);

ESI.unit(12, 'geography', 'Physical geography of Africa and Ethiopia',
`- Africa is mostly plateau; the Rift Valley crosses Ethiopia.
- The Nile is the longest river.
- Climate zones: Bereha, Kolla, Weyna Dega, Dega, Wurch.`,
[['The Abbay is the Ethiopian name of the', 'Blue Nile', 'Awash', 'Omo', 'Baro', 'Answer: Blue Nile'],
 ['Ethiopia\'s Rift Valley contains a chain of', 'lakes', 'glaciers', 'coral reefs', 'sand seas', 'Answer: lakes'],
 ['The coolest of these zones is', 'Wurch', 'Kolla', 'Bereha', 'Weyna Dega', 'Answer: Wurch'],
 ['The Omo River ends in', 'Lake Turkana', 'the Red Sea', 'Lake Tana', 'the Mediterranean', 'Answer: Lake Turkana'],
 ['A volcano that is active in the Afar region is', 'Erta Ale', 'Kilimanjaro', 'Etna', 'Fuji', 'Answer: Erta Ale'],
 ['The Equator crosses', 'central Africa', 'southern Europe', 'North America', 'Australia', 'Answer: central Africa'],
 ['Contour ploughing helps to', 'reduce soil erosion', 'speed run-off', 'remove topsoil', 'dry out rivers', 'Answer: reduce soil erosion'],
 ['A river\'s beginning is its', 'source', 'mouth', 'delta', 'estuary', 'Answer: source'],
 ['The Sahel is', 'the semi-arid belt south of the Sahara', 'a mountain in Ethiopia', 'a lake in Kenya', 'a sea', 'Answer: the semi-arid belt south of the Sahara'],
 ['Most Ethiopian rivers rise in the', 'highlands', 'Danakil', 'coast', 'lowland deserts', 'Answer: highlands']]);

ESI.unit(12, 'geography', 'Population',
`= CBR = births ÷ population × 1000
= natural increase % = (CBR − CDR) ÷ 10
= dependency ratio = (young + old) ÷ working age × 100
= doubling time ≈ 70 ÷ growth rate`,
[['The crude birth rate is 28 per 1000 and the crude death rate 6 per 1000. What is the rate of natural increase in per cent?', '2.2%', '22%', '3.4%', '0.22%', '(CBR − CDR) ÷ 10.'],
 ['In a year there were 80,000 live births and 4,800 deaths of children under one. What is the infant mortality rate per 1000?', '60', '6', '50/3', '600', 'IMR = infant deaths ÷ live births × 1000.'],
 ['A region has 50,000 people and a density of 50 per km². What is its area in km²?', '1000', '50000', '10000', '100', 'Area = population ÷ density.'],
 ['48% of a population is under 15 and 3% is over 64. What is the age dependency ratio per 100 working-age people (1 decimal place)?', '104.1', '51', '49', '98', 'Dependants ÷ working-age × 100.'],
 ['A population grows at 2.8% a year. Using the rule of 70, in about how many years will it double?', '25 years', '196 years', '250/7 years', '50 years', 'Doubling time ≈ 70 ÷ growth rate.'],
 ['A town has 420,000 males and 400,000 females. What is the sex ratio (males per 100 females)?', '105', '95.2', '51.2', '20000', 'Males ÷ females × 100.'],
 ['The crude birth rate is 20 per 1000 and the crude death rate 8 per 1000. What is the rate of natural increase in per cent?', '1.2%', '12%', '2.8%', '0.12%', '(CBR − CDR) ÷ 10.'],
 ['A region has 80,000 people and a density of 80 per km². What is its area in km²?', '1000', '80000', '10000', '100', 'Area = population ÷ density.'],
 ['42% of a population is under 15 and 2% is over 64. What is the age dependency ratio per 100 working-age people (1 decimal place)?', '78.6', '44', '56', '75', 'Dependants ÷ working-age × 100.'],
 ['A population grows at 7% a year. Using the rule of 70, in about how many years will it double?', '10 years', '490 years', '100/7 years', '20 years', 'Doubling time ≈ 70 ÷ growth rate.']]);

ESI.unit(12, 'geography', 'Economy, settlement and transport',
`- Primary, secondary and tertiary activities.
- Linear, nucleated and dispersed settlements.
- Urbanisation is the growing share of people in towns.
- Regional bodies: IGAD, ECOWAS, SADC, COMESA.`,
[['Fishing is a', 'primary activity', 'secondary activity', 'tertiary activity', 'government office', 'Answer: primary activity'],
 ['A textile factory belongs to', 'manufacturing', 'mining', 'farming', 'banking', 'Answer: manufacturing'],
 ['A compact village with houses close together is', 'nucleated', 'dispersed', 'linear only', 'empty', 'Answer: nucleated'],
 ['Coffee grown mainly for sale is a', 'cash crop', 'subsistence crop only', 'wild grass', 'fodder', 'Answer: cash crop'],
 ['Which body includes Ethiopia?', 'IGAD', 'ECOWAS', 'the European Union', 'ASEAN', 'Answer: IGAD'],
 ['Rail transport is good for', 'heavy goods over long distances', 'crossing oceans', 'door-to-door parcels in villages', 'carrying electricity', 'Answer: heavy goods over long distances'],
 ['A service job is', 'nursing', 'mining', 'planting', 'weaving cloth', 'Answer: nursing'],
 ['A pull factor of cities is', 'jobs and services', 'crop failure', 'drought', 'land shortage', 'Answer: jobs and services'],
 ['Mining of potash or gold is', 'primary', 'secondary', 'tertiary', 'quaternary', 'Answer: primary'],
 ['Trade between countries is', 'international trade', 'home cooking', 'subsistence', 'census taking', 'Answer: international trade']]);

ESI.unit(12, 'geography', 'Environment and sustainability',
`- Deforestation and overgrazing cause erosion and desertification.
- Renewable energy and tree planting help.
- Sustainable development meets today's needs without harming the future.`,
[['Which restores forest cover?', 'planting and protecting trees', 'charcoal burning', 'free grazing everywhere', 'burning grassland', 'Answer: planting and protecting trees'],
 ['Hydropower is energy from', 'moving water', 'coal', 'oil', 'wood', 'Answer: moving water'],
 ['Desertification is worst where', 'dry land is overused', 'rain falls daily', 'there are dense forests', 'it is very cold', 'Answer: dry land is overused'],
 ['Waste can be reduced by', 'reusing things', 'burning everything', 'dumping in rivers', 'buying single-use items', 'Answer: reusing things'],
 ['Endemic species need protection because they', 'live nowhere else', 'are very common', 'harm all crops', 'cannot reproduce', 'Answer: live nowhere else'],
 ['Climate change in Ethiopia is likely to bring more', 'droughts and floods', 'snow in the lowlands', 'ocean tides', 'earthquakes', 'Answer: droughts and floods'],
 ['A biosphere reserve aims to', 'protect nature while people use it wisely', 'build factories', 'mine all minerals', 'drain wetlands', 'Answer: protect nature while people use it wisely'],
 ['Using manure instead of burning it helps', 'keep soil fertile', 'pollute rivers', 'remove nitrogen', 'spread deserts', 'Answer: keep soil fertile'],
 ['Which gas do trees absorb?', 'carbon dioxide', 'oxygen only', 'helium', 'argon', 'Answer: carbon dioxide'],
 ['The main cause of highland soil erosion is', 'loss of vegetation on slopes', 'too many terraces', 'cold nights', 'high latitude', 'Answer: loss of vegetation on slopes']]);

ESI.unit(12, 'economics', 'National income and inflation',
`- GDP: the value of all final goods and services produced in a country in a year.
- Real GDP removes the effect of price changes.
- Inflation: a continuing rise in the general price level.
- It is often measured with the consumer price index (CPI).`,
[['GDP counts', 'final goods and services', 'every resale', 'only exports', 'only farm goods', 'This avoids double counting.'],
 ['Inflation is a', 'continuing rise in the general price level', 'fall in all prices', 'rise in one price', 'rise in population', 'It is general and sustained.'],
 ['Real GDP is corrected for', 'price changes', 'population', 'exports', 'weather', 'It uses constant prices.'],
 ['A common measure of inflation is the', 'CPI', 'GPS', 'ATM', 'VAT', 'Consumer price index.']]);
