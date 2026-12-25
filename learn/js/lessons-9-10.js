/* Starter lessons, Grade 9 and 10. Teachers should check and extend them. */
ESI.unit(9, 'maths', 'Unit 1: Further on sets',
`= n(A∪B) = n(A) + n(B) − n(A∩B)
- A set with n elements has 2ⁿ subsets.`,
[['A = {1, 5, 6, 8, 11} and B = {5, 8, 10, 11}. Find A∪B.', '{1, 5, 6, 8, 10, 11}', '{5, 8, 11}', '{1, 6}', '{10}', 'Compare the elements.'],
 ['n(A) = 29, n(B) = 25 and n(A∩B) = 5. Find n(A∪B).', '49', '54', '59', '4', 'n(A) + n(B) − n(A∩B).'],
 ['A = {4, 5, 8, 9, 11} and B = {3, 9, 10, 11}. Find A − B.', '{4, 5, 8}', '{9, 11}', '{3, 4, 5, 8, 9, 10, 11}', '{3, 10}', 'Compare the elements.'],
 ['n(A) = 23, n(B) = 17 and n(A∩B) = 2. Find n(A∪B).', '38', '40', '42', '6', 'n(A) + n(B) − n(A∩B).'],
 ['A = {4, 6, 8, 9, 11} and B = {5, 7, 8, 10}. Find A∩B.', '{8}', '{4, 5, 6, 7, 8, 9, 10, 11}', '{4, 6, 9, 11}', '{5, 7, 10}', 'Compare the elements.'],
 ['n(A) = 27, n(B) = 30 and n(A∩B) = 5. Find n(A∪B).', '52', '57', '62', '3', 'n(A) + n(B) − n(A∩B).'],
 ['A = {2, 5, 6, 10, 11} and B = {5, 9, 10, 11}. Find A∪B.', '{2, 5, 6, 9, 10, 11}', '{5, 10, 11}', '{2, 6}', '{9}', 'Compare the elements.'],
 ['n(A) = 18, n(B) = 19 and n(A∩B) = 9. Find n(A∪B).', '28', '37', '46', '1', 'n(A) + n(B) − n(A∩B).'],
 ['A = {2, 3, 7, 9, 10} and B = {5, 9, 10, 11}. Find A∪B.', '{2, 3, 5, 7, 9, 10, 11}', '{9, 10}', '{2, 3, 7}', '{5, 11}', 'Compare the elements.'],
 ['n(A) = 10, n(B) = 30 and n(A∩B) = 9. Find n(A∪B).', '31', '40', '49', '20', 'n(A) + n(B) − n(A∩B).']]);

ESI.unit(9, 'maths', 'Unit 2: The number system',
`- Rational numbers can be written as fractions; irrational numbers cannot.
= √(a²b) = a√b`,
[['What is the highest common factor of 35 and 40?', '5', '280', '7', '8', 'Largest number dividing both.'],
 ['Simplify √252.', '6√7', '7√6', '36√7', '7√7', '√(36 × 7).'],
 ['What is the lowest common multiple of 12 and 15?', '60', '180', '3', '27', 'Smallest number both divide.'],
 ['Simplify √405.', '9√5', '5√9', '81√5', '10√5', '√(81 × 5).'],
 ['What is the lowest common multiple of 14 and 16?', '112', '224', '2', '30', 'Smallest number both divide.'],
 ['Simplify √112.', '4√7', '7√4', '16√7', '5√7', '√(16 × 7).'],
 ['What is the lowest common multiple of 25 and 35?', '175', '875', '5', '60', 'Smallest number both divide.'],
 ['What is the lowest common multiple of 6 and 10?', '30', '60', '2', '16', 'Smallest number both divide.'],
 ['What is the lowest common multiple of 18 and 30?', '90', '540', '6', '48', 'Smallest number both divide.'],
 ['Simplify √243.', '9√3', '3√9', '81√3', '10√3', '√(81 × 3).']]);

ESI.unit(9, 'maths', 'Unit 3: Solving equations',
`- Do the same thing to both sides.
- Factorise to solve a quadratic equation.`,
[['Solve 9x − 12 = −57.', '−5', '−23/3', '−45', '5', 'Undo the addition, then divide.'],
 ['Solve x² + 5x − 36 = 0.', 'x = 4 or x = −9', 'x = −4 or x = 9', 'x = 4 or x = 9', 'x = −4 or x = −9', 'Factorise.'],
 ['x + y = 13 and x − y = 1. Find x.', '7', '6', '13', '14', 'Add the equations, then halve.'],
 ['Solve 8x + 4 = 76.', '9', '10', '72', '−9', 'Undo the addition, then divide.'],
 ['Solve x² − 6x = 0.', 'x = 0 or x = 6', 'x = 0 or x = −6', 'x = 6 or x = 0', 'x = 1 or x = 5', 'Factorise.'],
 ['x + y = 22 and x − y = −6. Find x.', '8', '14', '22', '16', 'Add the equations, then halve.'],
 ['Solve 5x + 11 = 51.', '8', '12.4', '40', '−8', 'Undo the addition, then divide.'],
 ['Solve x² − 14x + 48 = 0.', 'x = 8 or x = 6', 'x = −8 or x = −6', 'x = 8 or x = −6', 'x = −8 or x = 6', 'Factorise.'],
 ['x + y = 26 and x − y = 12. Find x.', '19', '7', '26', '38', 'Add the equations, then halve.'],
 ['Solve 4x + 2 = 6.', '1', '2', '4', '−1', 'Undo the addition, then divide.']]);

ESI.unit(9, 'maths', 'Unit 4: Solving inequalities',
`- Solve like an equation.
- Multiplying or dividing by a negative number turns the sign round.`,
[['Solve 5x + 3 > 28.', 'x > 5', 'x < 5', 'x > 6', 'x > −6', 'Subtract 3, then divide by 5.'],
 ['Solve 7x + 9 > −12.', 'x > −3', 'x < −3', 'x > −2', 'x > 2', 'Subtract 9, then divide by 7.'],
 ['Solve −2x + 5 < 9.', 'x > −2', 'x < −2', 'x > −1', 'x < 1', 'Dividing by a negative flips the sign.'],
 ['Solve 6x + 6 > 54.', 'x > 8', 'x < 8', 'x > 9', 'x > −9', 'Subtract 6, then divide by 6.'],
 ['Solve 5x + 6 > −4.', 'x > −2', 'x < −2', 'x > −1', 'x > 1', 'Subtract 6, then divide by 5.'],
 ['Solve −7x + 7 < 14.', 'x > −1', 'x < −1', 'x > 0', 'x < 0', 'Dividing by a negative flips the sign.'],
 ['Solve 4x + 1 > −7.', 'x > −2', 'x < −2', 'x > −1', 'x > 1', 'Subtract 1, then divide by 4.'],
 ['Solve 4x + 4 > −4.', 'x > −2', 'x < −2', 'x > −1', 'x > 1', 'Subtract 4, then divide by 4.'],
 ['Solve −7x + 12 < −9.', 'x > 3', 'x < 3', 'x > 4', 'x < −4', 'Dividing by a negative flips the sign.'],
 ['Solve −2x + 2 < −16.', 'x > 9', 'x < 9', 'x > 10', 'x < −10', 'Dividing by a negative flips the sign.']]);

ESI.unit(9, 'maths', 'Unit 5: Trigonometry',
`= sin = O/H      cos = A/H      tan = O/A`,
[['What is sin 180°?', '0', '1/2', '√3/2', '√2/2', 'Exact value from the special angles.'],
 ['What is tan 60°?', '√3', '1/2', '√3/2', '√2/2', 'Exact value from the special angles.'],
 ['In a right triangle the side opposite θ is 8, the adjacent side is 15 and the hypotenuse is 17. Find cos θ.', '15/17', '8/17', '8/15', '1.875', 'sin = O/H, cos = A/H, tan = O/A.'],
 ['What is sin 90°?', '1', '1/2', '√3/2', '√2/2', 'Exact value from the special angles.'],
 ['What is sin 45°?', '√2/2', '1/2', '√3/2', '1', 'Exact value from the special angles.'],
 ['In a right triangle the side opposite θ is 8, the adjacent side is 15 and the hypotenuse is 17. Find sin θ.', '8/17', '15/17', '8/15', '1.875', 'sin = O/H, cos = A/H, tan = O/A.'],
 ['What is cos 120°?', '−1/2', '1/2', '√3/2', '√2/2', 'Exact value from the special angles.'],
 ['What is cos 180°?', '−1', '1/2', '√3/2', '√2/2', 'Exact value from the special angles.'],
 ['In a right triangle the side opposite θ is 7, the adjacent side is 24 and the hypotenuse is 25. Find cos θ.', '0.96', '0.28', '7/24', '24/7', 'sin = O/H, cos = A/H, tan = O/A.'],
 ['In a right triangle the side opposite θ is 8, the adjacent side is 15 and the hypotenuse is 17. Find tan θ.', '8/15', '8/17', '15/17', '1.875', 'sin = O/H, cos = A/H, tan = O/A.']]);

ESI.unit(9, 'maths', 'Unit 6: Regular polygons',
`= sum of interior angles = (n − 2) × 180°
= each exterior angle = 360° ÷ n`,
[['Each exterior angle of a regular polygon is 18°. How many sides has it?', '20', '10', '22', '40', '360° ÷ exterior angle.'],
 ['What is the sum of the interior angles of a polygon with 9 sides?', '1260°', '1620°', '1440°', '360°', '(n − 2) × 180°.'],
 ['What is the sum of the interior angles of a polygon with 15 sides?', '2340°', '2700°', '2520°', '360°', '(n − 2) × 180°.'],
 ['What is each exterior angle of a regular polygon with 15 sides?', '24°', '12°', '156°', '360°', '360° ÷ n.'],
 ['What is each exterior angle of a regular polygon with 8 sides?', '45°', '22.5°', '135°', '360°', '360° ÷ n.'],
 ['What is the sum of the interior angles of a polygon with 3 sides?', '180°', '540°', '360°', '181°', '(n − 2) × 180°.'],
 ['What is each interior angle of a regular polygon with 24 sides?', '165°', '15°', '2160/11°', '180°', '180° − exterior angle.'],
 ['Each exterior angle of a regular polygon is 60°. How many sides has it?', '6', '3', '8', '12', '360° ÷ exterior angle.'],
 ['Each exterior angle of a regular polygon is 45°. How many sides has it?', '8', '4', '10', '16', '360° ÷ exterior angle.'],
 ['What is the sum of the interior angles of a polygon with 18 sides?', '2880°', '3240°', '3060°', '360°', '(n − 2) × 180°.']]);

ESI.unit(9, 'maths', 'Unit 7: Congruency and similarity',
`- Congruent shapes have the same size and shape.
- Similar shapes have equal angles and sides in proportion.
= area ratio = (length ratio)²`,
[['Two triangles are similar. Sides 9 cm and 12 cm of the small one match 45 cm and x in the large one. Find x.', '60 cm', '48 cm', '2.4 cm', '108 cm', 'Scale factor 5.'],
 ['Two triangles are similar. Sides 3 cm and 12 cm of the small one match 12 cm and x in the large one. Find x.', '48 cm', '21 cm', '3 cm', '36 cm', 'Scale factor 4.'],
 ['Two triangles are similar. Sides 5 cm and 13 cm of the small one match 15 cm and x in the large one. Find x.', '39 cm', '23 cm', '13/3 cm', '65 cm', 'Scale factor 3.'],
 ['Two triangles are similar. Sides 9 cm and 11 cm of the small one match 18 cm and x in the large one. Find x.', '22 cm', '20 cm', '5.5 cm', '99 cm', 'Scale factor 2.'],
 ['Two triangles are similar. Sides 6 cm and 13 cm of the small one match 24 cm and x in the large one. Find x.', '52 cm', '31 cm', '3.25 cm', '78 cm', 'Scale factor 4.'],
 ['Two triangles are similar. Sides 8 cm and 13 cm of the small one match 32 cm and x in the large one. Find x.', '52 cm', '37 cm', '3.25 cm', '104 cm', 'Scale factor 4.'],
 ['Two triangles are similar. Sides 9 cm and 15 cm of the small one match 45 cm and x in the large one. Find x.', '75 cm', '51 cm', '3 cm', '135 cm', 'Scale factor 5.'],
 ['Similar shapes have a length ratio of 1 : 4. The small area is 6 cm². What is the large area?', '96 cm²', '24 cm²', '48 cm²', '22 cm²', 'Area ratio is 4².'],
 ['Two triangles are similar. Sides 9 cm and 10 cm of the small one match 36 cm and x in the large one. Find x.', '40 cm', '37 cm', '2.5 cm', '90 cm', 'Scale factor 4.'],
 ['Two triangles are similar. Sides 3 cm and 13 cm of the small one match 12 cm and x in the large one. Find x.', '52 cm', '22 cm', '3.25 cm', '39 cm', 'Scale factor 4.']]);

ESI.unit(9, 'maths', 'Unit 8: Vectors in two dimensions',
`= |v| = √(x² + y²)
- Add vectors component by component.`,
[['What is the dot product of (−5, 5) and (−1, 3)?', '20', '−20', '−10', '2', 'ac + bd.'],
 ['u = (9, 7) and v = (3, 7). What is 2u − v?', '(15, 7)', '(21, 21)', '(6, 0)', '(12, 0)', 'Component by component.'],
 ['What is the magnitude of the vector (7, 24)?', '25', '31', '17', '625', '√(x² + y²).'],
 ['For which k are (5, 4) and (k, 4) perpendicular?', '−3.2', '3.2', '−5', '−2.2', 'Their dot product is 0.'],
 ['What is the dot product of (−4, 8) and (−7, 2)?', '44', '−64', '12', '−1', 'ac + bd.'],
 ['u = (8, 9) and v = (−2, −4). What is 3u − v?', '(26, 31)', '(22, 23)', '(10, 13)', '(30, 39)', 'Component by component.'],
 ['What is the magnitude of the vector (7, −24)?', '25', '31', '17', '625', '√(x² + y²).'],
 ['For which k are (5, 2) and (k, 3) perpendicular?', '−1.2', '1.2', '−7.5', '−10/3', 'Their dot product is 0.'],
 ['What is the dot product of (−6, −7) and (−1, 2)?', '−8', '−5', '20', '−12', 'ac + bd.'],
 ['u = (3, −4) and v = (−7, 7). What is 3u − v?', '(16, −19)', '(2, −5)', '(10, −11)', '(30, −33)', 'Component by component.']]);

ESI.unit(9, 'maths', 'Unit 9: Statistics and probability',
`= mean = sum ÷ n
= probability = favourable ÷ all outcomes`,
[['Find the range of 9, 22, 16, 4, 25.', '21', '25', '29', '13', 'Largest − smallest.'],
 ['Find the median of 4, 8, 5, 2, 28, 15.', '6.5', '31/3', '5', '8', 'Order the data; average the two middle values.'],
 ['Find the mean of 9, 7, 19, 21, 29.', '17', '19', '22', '21.25', 'Mean = sum ÷ number of values.'],
 ['Two dice are thrown. What is the probability that the total is 7?', '1/6', '0.5', '7/36', '7/6', '6 of the 36 outcomes.'],
 ['For the data 29, 11, 6, 18, 9, 24, 26, what is the inter-quartile range?', '17', '23', '18', '8.5', 'Q1 is the 2nd and Q3 the 6th of the 7 ordered values.'],
 ['A data set has mean 80 and standard deviation 6. What is its coefficient of variation?', '7.5%', '4000/3%', '0.075%', '74%', 'CV = σ/mean × 100%.'],
 ['Find the variance of the population 8, 8, 8, 8, 8.', '0', '8', '1', '−1', 'Variance = average of (x − mean)², mean = 8.'],
 ['Find the coefficient of range of 14, 2, 16, 24, 10.', '11/13', '22', '1/12', '13/11', '(L − S)/(L + S).'],
 ['Find the median of 28, 10, 23, 29, 17, 12.', '20', '119/6', '17', '23', 'Order the data; average the two middle values.'],
 ['Find the mean of 26, 24, 13, 16, 6.', '17', '16', '20', '21.25', 'Mean = sum ÷ number of values.']]);

ESI.unit(9, 'physics', 'Unit 1: Physics and human society',
`- Physics studies matter and energy.
- It is behind machines, medicine, communication and power.`,
[['Physics mainly studies', 'matter and energy', 'only plants', 'only languages', 'only money', 'Answer: matter and energy'],
 ['A home device that depends on physics is', 'an electric stove', 'a seed', 'a poem', 'soil', 'Answer: an electric stove'],
 ['The force that makes dropped objects fall is', 'gravity', 'friction', 'magnetism', 'air pressure', 'Answer: gravity'],
 ['Which is a branch of physics?', 'optics', 'botany', 'zoology', 'history', 'Answer: optics'],
 ['A telephone depends on the physics of', 'sound and electricity', 'soil', 'plants', 'grammar', 'Answer: sound and electricity'],
 ['A scientist famous for the laws of motion is', 'Newton', 'Mendel', 'Darwin', 'Linnaeus', 'Answer: Newton'],
 ['Measuring carefully matters in physics because it', 'gives reliable facts', 'replaces thinking', 'adds colour', 'removes all error', 'Answer: gives reliable facts'],
 ['A career that uses physics is', 'engineering', 'poetry', 'tailoring only', 'translation', 'Answer: engineering'],
 ['Hospitals use physics in', 'X-ray machines', 'folding bandages', 'writing menus', 'filing papers', 'Answer: X-ray machines'],
 ['Energy from sunlight is collected by', 'solar panels', 'candles', 'kerosene lamps', 'charcoal stoves', 'Answer: solar panels']]);

ESI.unit(9, 'physics', 'Unit 2: Physical quantities',
`- Base units include the metre, kilogram and second.
- A vector has direction; a scalar does not.
= density = mass ÷ volume`,
[['Which is a base quantity?', 'length', 'speed', 'area', 'force', 'Answer: length'],
 ['Which is a derived quantity?', 'area', 'mass', 'time', 'temperature', 'Answer: area'],
 ['The SI unit of length is the', 'metre', 'mile', 'foot', 'inch', 'Answer: metre'],
 ['A scalar quantity has', 'size only', 'direction only', 'size and direction', 'neither', 'Answer: size only'],
 ['Time is measured with a', 'stopwatch', 'ruler', 'balance', 'thermometer', 'Answer: stopwatch'],
 ['A vernier caliper measures', 'small lengths', 'time', 'mass', 'current', 'Answer: small lengths'],
 ['Write 5 hours in seconds.', '18000 s', '0.00139 s', '180000 s', '1800 s', 'Multiply by 3600.'],
 ['A liquid has density 3 g/cm³. What is the mass of 200 cm³?', '600 g', '200/3 g', '203 g', '6000 g', 'density × volume.'],
 ['Write 7 hours in seconds.', '25200 s', '0.00194 s', '252000 s', '2520 s', 'Multiply by 3600.'],
 ['A sample has mass 30 g and volume 10 cm³. What is its density?', '3 g/cm³', '1/3 g/cm³', '300 g/cm³', '20 g/cm³', 'mass ÷ volume.']]);

ESI.unit(9, 'physics', 'Unit 3: Motion in a straight line',
`= speed = distance ÷ time
= v = u + at
= s = ut + ½at²`,
[['Distance is a', 'scalar', 'vector', 'force', 'unit', 'Answer: scalar'],
 ['Displacement is distance in a', 'stated direction', 'circle only', 'stated time', 'stated mass', 'Answer: stated direction'],
 ['Speed is distance divided by', 'time', 'mass', 'force', 'area', 'Answer: time'],
 ['Velocity is speed in a', 'stated direction', 'stated time only', 'closed loop', 'stated unit', 'Answer: stated direction'],
 ['Acceleration is the rate of change of', 'velocity', 'mass', 'distance', 'temperature', 'Answer: velocity'],
 ['A car starts at 0 m/s and accelerates at 5 m/s² for 3 s. What is its final velocity?', '15 m/s', '5 m/s', '45 m/s', '16 m/s', 'v = u + at.'],
 ['A stone is dropped and falls for 6 s (g = 10 m/s²). How far does it fall?', '180 m', '360 m', '60 m', '30 m', 'h = ½gt².'],
 ['A bus covers 200 km in 4 h, then 100 km in 1 h. What is its average speed?', '60 km/h', '75 km/h', '300 km/h', '61 km/h', 'Total distance ÷ total time.'],
 ['A car starts at 4 m/s and accelerates at 4 m/s² for 5 s. What is its final velocity?', '24 m/s', '28 m/s', '100 m/s', '25 m/s', 'v = u + at.'],
 ['A stone is thrown straight up at 10 m/s (g = 10 m/s²). How long does it take to reach the top?', '1 s', '2 s', '10 s', '0.5 s', 't = u/g.']]);

ESI.unit(9, 'physics', 'Unit 4: Force, work, energy and power',
`= F = ma
= work = force × distance
= power = work ÷ time
- Energy changes form but is not destroyed.`,
[['A force is a', 'push or pull', 'kind of matter', 'unit of time', 'temperature', 'Answer: push or pull'],
 ['Work is done when a force', 'moves an object', 'rests on a still wall', 'is imagined', 'has no effect', 'Answer: moves an object'],
 ['Energy is the ability to', 'do work', 'stay still', 'cool down', 'weigh', 'Answer: do work'],
 ['Power is the rate of', 'doing work', 'gaining mass', 'turning', 'measuring length', 'Answer: doing work'],
 ['The energy of a moving body is', 'kinetic energy', 'potential energy', 'chemical energy', 'sound energy', 'Answer: kinetic energy'],
 ['A net force of 300 N gives a body an acceleration of 6 m/s². What is its mass?', '50 kg', '1800 kg', '0.02 kg', '294 kg', 'm = F/a.'],
 ['What is the kinetic energy of a 10 kg body moving at 10 m/s?', '500 J', '100 J', '1000 J', '50 J', 'KE = ½mv².'],
 ['A net force of 12 N acts on a 3 kg body. What is its acceleration?', '4 m/s²', '36 m/s²', '0.25 m/s²', '9 m/s²', 'a = F/m.'],
 ['A force of 8 N acts for 4 s. What impulse does it give?', '32 N·s', '2 N·s', '12 N·s', '128 N·s', 'J = FΔt.'],
 ['What is the weight of a 5 kg body (g = 10 m/s²)?', '50 N', '5 N', '0.5 N', '500 N', 'W = mg.']]);

ESI.unit(9, 'physics', 'Unit 5: Simple machines',
`= mechanical advantage = load ÷ effort
= efficiency = MA ÷ VR × 100
- Lever, pulley, inclined plane, wedge, screw, wheel and axle.`,
[['A simple machine makes work', 'easier', 'disappear', 'impossible', 'need no energy', 'Answer: easier'],
 ['A see-saw is a kind of', 'lever', 'pulley', 'screw', 'wedge', 'Answer: lever'],
 ['An axe head is a', 'wedge', 'pulley', 'wheel', 'screw', 'Answer: wedge'],
 ['A ramp is an', 'inclined plane', 'wheel and axle', 'pulley', 'screw', 'Answer: inclined plane'],
 ['A flag is raised with a', 'pulley', 'wedge', 'screw', 'lever', 'Answer: pulley'],
 ['A machine lifts a load of 400 N with an effort of 100 N. What is its mechanical advantage?', '4', '0.25', '300', '40000', 'load ÷ effort.'],
 ['A machine has mechanical advantage 6 and velocity ratio 8. What is its efficiency?', '75%', '400/3%', '48%', '94%', 'MA ÷ VR × 100.'],
 ['A machine has mechanical advantage 9 and velocity ratio 10. What is its efficiency?', '90%', '1000/9%', '91%', '89%', 'MA ÷ VR × 100.'],
 ['A machine has mechanical advantage 3 and velocity ratio 4. What is its efficiency?', '75%', '400/3%', '12%', '97%', 'MA ÷ VR × 100.'],
 ['A machine lifts a load of 100 N with an effort of 25 N. What is its mechanical advantage?', '4', '0.25', '75', '2500', 'load ÷ effort.']]);

ESI.unit(9, 'physics', 'Unit 6: Mechanical oscillation and sound',
`= f = 1/T
= v = fλ
- Sound needs a medium.`,
[['A to-and-fro movement is an', 'oscillation', 'rotation', 'orbit', 'diffusion', 'Answer: oscillation'],
 ['Sound is produced by', 'vibrations', 'light', 'magnets', 'heat', 'Answer: vibrations'],
 ['Sound cannot travel through a', 'vacuum', 'solid', 'liquid', 'gas', 'Answer: vacuum'],
 ['Frequency is measured in', 'hertz', 'seconds', 'metres', 'joules', 'Answer: hertz'],
 ['A reflected sound that we hear is an', 'echo', 'amplitude', 'pitch', 'beat', 'Answer: echo'],
 ['A swing makes 15 oscillations in 45 s. What is its period?', '3 s', '1/3 s', '30 s', '675 s', 'time ÷ number.'],
 ['A wave has frequency 2 Hz and wavelength 1.7 m. What is its speed?', '3.4 m/s', '20/17 m/s', '0.85 m/s', '3.7 m/s', 'v = fλ.'],
 ['A pendulum has a period of 2 s. What is its frequency?', '0.5 Hz', '2 Hz', '1 Hz', '20 Hz', 'f = 1/T.'],
 ['A wave travels at 17 m/s with wavelength 1.7 m. What is its frequency?', '10 Hz', '28.9 Hz', '0.1 Hz', '20 Hz', 'f = v/λ.'],
 ['A wave has frequency 100 Hz and wavelength 1.7 m. What is its speed?', '170 m/s', '1000/17 m/s', '0.017 m/s', '101.7 m/s', 'v = fλ.']]);

ESI.unit(9, 'physics', 'Unit 7: Temperature and thermometry',
`= K = °C + 273
= °F = 9/5 × °C + 32
- Heat flows from hot to cold.`,
[['Temperature tells us how', 'hot or cold something is', 'heavy it is', 'long it is', 'fast it moves as a whole', 'Answer: hot or cold something is'],
 ['The liquid in a thermometer expands when it is', 'heated', 'cooled', 'weighed', 'tilted', 'Answer: heated'],
 ['The freezing point of water is', '0 °C', '100 °C', '−273 °C', '32 °C', 'Answer: 0 °C'],
 ['The boiling point of water at sea level is', '100 °C', '0 °C', '37 °C', '212 °C', 'Answer: 100 °C'],
 ['Normal human body temperature is about', '37 °C', '20 °C', '50 °C', '98 °C', 'Answer: 37 °C'],
 ['Change 0 °C to kelvin.', '273 K', '−273 K', '100 K', '274 K', 'K = °C + 273.'],
 ['Change 10 °C to kelvin.', '283 K', '−263 K', '263 K', '110 K', 'K = °C + 273.'],
 ['Change 80 °C to kelvin.', '353 K', '−193 K', '193 K', '180 K', 'K = °C + 273.'],
 ['Change 5 °C to degrees Fahrenheit.', '41 °F', '313/9 °F', '−23 °F', '37 °F', 'F = 9C/5 + 32.'],
 ['Change 30 °C to kelvin.', '303 K', '−243 K', '243 K', '130 K', 'K = °C + 273.']]);

ESI.unit(9, 'chemistry', 'Unit 1: Chemistry and its importance',
`- Chemistry studies matter, its properties and its changes.
- It serves health, farming, food, industry and the environment.`,
[['Chemistry is the study of', 'matter and its changes', 'living cells only', 'stars only', 'language', 'Answer: matter and its changes'],
 ['Matter is anything that', 'has mass and takes up space', 'gives light', 'can think', 'has no volume', 'Answer: has mass and takes up space'],
 ['A substance made of one kind of atom is', 'an element', 'a compound', 'a mixture', 'a solution', 'Answer: an element'],
 ['Water is a', 'compound', 'element', 'mixture', 'metal', 'Answer: compound'],
 ['Air is a', 'mixture', 'compound', 'element', 'pure substance', 'Answer: mixture'],
 ['A change that makes a new substance is a', 'chemical change', 'physical change', 'change of state', 'change of shape', 'Answer: chemical change'],
 ['The melting of ice is a', 'physical change', 'chemical change', 'nuclear change', 'burning', 'Answer: physical change'],
 ['A scientist often called the father of modern chemistry is', 'Lavoisier', 'Newton', 'Darwin', 'Galileo', 'Answer: Lavoisier'],
 ['Fertilisers are chemistry\'s help to', 'farming', 'music', 'sport', 'printing', 'Answer: farming'],
 ['Medicines show the use of chemistry in', 'health', 'astronomy', 'history', 'art', 'Answer: health']]);

ESI.unit(9, 'chemistry', 'Unit 2: Measurements and scientific methods',
`- SI units: metre, kilogram, second, kelvin, mole.
= density = mass ÷ volume
- Observe, ask, test, conclude.`,
[['The SI unit of mass is the', 'kilogram', 'ounce', 'pound', 'litre', 'Answer: kilogram'],
 ['The SI unit of temperature is the', 'kelvin', 'degree Celsius', 'degree Fahrenheit', 'joule', 'Answer: kelvin'],
 ['A measuring cylinder measures', 'volume', 'mass', 'temperature', 'time', 'Answer: volume'],
 ['Accuracy means closeness to the', 'true value', 'next reading', 'largest value', 'zero', 'Answer: true value'],
 ['A balance measures', 'mass', 'volume', 'length', 'temperature', 'Answer: mass'],
 ['The amount of substance is measured in', 'moles', 'grams', 'litres', 'metres', 'Answer: moles'],
 ['A liquid has density 2.5 g/cm³. What is the mass of 20 cm³?', '50 g', '8 g', '22.5 g', '500 g', 'density × volume.'],
 ['A liquid has density 3 g/cm³. What is the mass of 400 cm³?', '1200 g', '400/3 g', '403 g', '12000 g', 'density × volume.'],
 ['A sample has mass 100 g and volume 20 cm³. What is its density?', '5 g/cm³', '0.2 g/cm³', '2000 g/cm³', '80 g/cm³', 'mass ÷ volume.'],
 ['A liquid has density 0.8 g/cm³. What is the mass of 10 cm³?', '8 g', '12.5 g', '10.8 g', '80 g', 'density × volume.']]);

ESI.unit(9, 'chemistry', 'Unit 3: Structure of the atom',
`- Protons and neutrons are in the nucleus; electrons move around it.
- Atomic number = protons. Mass number = protons + neutrons.`,
[['The positively charged particle is the', 'proton', 'neutron', 'electron', 'photon', 'Answer: proton'],
 ['The particle with no charge is the', 'neutron', 'proton', 'electron', 'ion', 'Answer: neutron'],
 ['The lightest of these particles is the', 'electron', 'proton', 'neutron', 'nucleus', 'Answer: electron'],
 ['Most of the mass of an atom is in the', 'nucleus', 'electron cloud', 'outer shell', 'empty space', 'Answer: nucleus'],
 ['Dalton said the atoms of one element are', 'alike', 'all different', 'split by heating', 'made of cells', 'Answer: alike'],
 ['Isotopes of an element have the same number of', 'protons', 'neutrons', 'nucleons', 'mass units', 'Answer: protons'],
 ['A neutral carbon atom has mass number 12 and atomic number 6. How many neutrons does it have?', '6', '12', '18', '7', 'A − Z.'],
 ['A neutral copper atom has mass number 63 and atomic number 29. How many neutrons does it have?', '34', '63', '29', '92', 'A − Z.'],
 ['A neutral calcium atom has mass number 40 and atomic number 20. How many electrons does it have?', '20', '40', '22', '21', 'Neutral: electrons = protons.'],
 ['A neutral sodium atom has mass number 23 and atomic number 11. How many electrons does it have?', '11', '23', '14', '13', 'Neutral: electrons = protons.']]);

ESI.unit(9, 'chemistry', 'Unit 4: Periodic classification of the elements',
`- Elements are arranged by atomic number.
- Rows are periods; columns are groups.
- A group shares the same number of outer electrons.`,
[['The modern periodic table is arranged by', 'atomic number', 'atomic mass only', 'colour', 'date of discovery', 'Answer: atomic number'],
 ['A column of the periodic table is a', 'group', 'period', 'shell', 'family tree', 'Answer: group'],
 ['A row of the periodic table is a', 'period', 'group', 'column', 'orbital', 'Answer: period'],
 ['Group I elements are the', 'alkali metals', 'halogens', 'noble gases', 'transition metals', 'Answer: alkali metals'],
 ['Group VII elements are the', 'halogens', 'alkali metals', 'noble gases', 'metalloids', 'Answer: halogens'],
 ['Group VIII elements are the', 'noble gases', 'halogens', 'alkaline earth metals', 'metalloids', 'Answer: noble gases'],
 ['A scientist who left gaps in the table for unknown elements was', 'Mendeleev', 'Dalton', 'Bohr', 'Avogadro', 'Answer: Mendeleev'],
 ['Sodium is in group', 'I', 'II', 'VII', 'VIII', 'Answer: I'],
 ['Chlorine is in group', 'VII', 'I', 'II', 'VIII', 'Answer: VII'],
 ['The noble gases are', 'very unreactive', 'very reactive', 'metals', 'liquids', 'Answer: very unreactive']]);

ESI.unit(9, 'chemistry', 'Unit 5: Chemical bonding',
`- Atoms bond to reach stable electron arrangements.
- Ionic: electrons move. Covalent: electrons are shared. Metallic: a sea of electrons.`,
[['Atoms bond mainly to become', 'more stable', 'radioactive', 'heavier in the nucleus', 'invisible', 'Answer: more stable'],
 ['A positive ion is called a', 'cation', 'anion', 'isotope', 'molecule', 'Answer: cation'],
 ['A negative ion is called an', 'anion', 'cation', 'atom', 'proton', 'Answer: anion'],
 ['The bond between sodium and chlorine is', 'ionic', 'covalent', 'metallic', 'hydrogen', 'Answer: ionic'],
 ['The bond in H₂ is', 'covalent', 'ionic', 'metallic', 'nuclear', 'Answer: covalent'],
 ['The bonding in copper wire is', 'metallic', 'ionic', 'covalent', 'hydrogen', 'Answer: metallic'],
 ['A sodium ion has a charge of', '+1', '−1', '+2', '0', 'Answer: +1'],
 ['A chloride ion has a charge of', '−1', '+1', '−2', '0', 'Answer: −1'],
 ['Carbon usually forms how many covalent bonds?', '4', '1', '2', '8', 'Answer: 4'],
 ['The octet rule says atoms tend to have how many outer electrons?', '8', '4', '6', '10', 'Answer: 8']]);

ESI.unit(9, 'biology', 'Unit 1: Introduction to biology',
`- Biology studies living things.
- Tools: microscope, hand lens, Petri dish.
- Observe, question, hypothesise, test, conclude.`,
[['Biology is the study of', 'living things', 'rocks', 'stars', 'money', 'Answer: living things'],
 ['Very small things are seen with a', 'microscope', 'telescope', 'barometer', 'ruler', 'Answer: microscope'],
 ['The study of plants is', 'botany', 'zoology', 'geology', 'astronomy', 'Answer: botany'],
 ['The study of animals is', 'zoology', 'botany', 'physics', 'geography', 'Answer: zoology'],
 ['An explanation that can be tested is a', 'hypothesis', 'proven theory', 'law', 'fact', 'Answer: hypothesis'],
 ['A laboratory safety rule is', 'do not taste chemicals', 'eat beside specimens', 'run between benches', 'point tubes at others', 'Answer: do not taste chemicals'],
 ['A Petri dish is used to', 'grow microbes', 'measure time', 'weigh rocks', 'cut glass', 'Answer: grow microbes'],
 ['A hand lens is used to', 'magnify small objects', 'measure mass', 'heat liquids', 'record sound', 'Answer: magnify small objects'],
 ['Doctors use biology to', 'understand and treat disease', 'build roads', 'study planets', 'print money', 'Answer: understand and treat disease'],
 ['The scientific method usually begins with', 'observation', 'conclusion', 'publication', 'theory', 'Answer: observation']]);

ESI.unit(9, 'biology', 'Unit 2: Characteristics and classification of organisms',
`- Living things move, respire, grow, reproduce, respond, feed and excrete.
- Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia.`,
[['A characteristic of all living things is', 'reproduction', 'walking on legs', 'being green', 'living in water', 'Answer: reproduction'],
 ['Putting organisms into groups is', 'classification', 'digestion', 'evaporation', 'photosynthesis', 'Answer: classification'],
 ['Mushrooms belong to the kingdom', 'Fungi', 'Plantae', 'Animalia', 'Monera', 'Answer: Fungi'],
 ['Bacteria belong to the kingdom', 'Monera', 'Fungi', 'Plantae', 'Animalia', 'Answer: Monera'],
 ['The two-name system of naming is', 'binomial nomenclature', 'a food chain', 'a census', 'a life cycle', 'Answer: binomial nomenclature'],
 ['In Homo sapiens, Homo is the name of the', 'genus', 'species', 'family', 'order', 'Answer: genus'],
 ['The smallest of these groups is the', 'species', 'genus', 'family', 'kingdom', 'Answer: species'],
 ['Amoeba belongs to the kingdom', 'Protista', 'Fungi', 'Plantae', 'Animalia', 'Answer: Protista'],
 ['A tool that identifies organisms through pairs of choices is a', 'dichotomous key', 'food web', 'scale bar', 'timeline', 'Answer: dichotomous key'],
 ['Plants differ from animals because they', 'make their own food', 'run from place to place', 'have nerves', 'eat animals', 'Answer: make their own food']]);

ESI.unit(9, 'biology', 'Unit 3: Cells',
`- The cell is the basic unit of life.
- Plant cells have a wall, chloroplasts and a large vacuole.
- Cells form tissues, organs and systems.`,
[['The basic unit of life is the', 'cell', 'atom', 'organ', 'tissue', 'Answer: cell'],
 ['The control centre of a cell is the', 'nucleus', 'vacuole', 'cell wall', 'ribosome', 'Answer: nucleus'],
 ['Respiration takes place mainly in the', 'mitochondria', 'nucleus', 'cell wall', 'vacuole', 'Answer: mitochondria'],
 ['A plant cell has, and an animal cell lacks, a', 'cell wall', 'nucleus', 'cell membrane', 'cytoplasm', 'Answer: cell wall'],
 ['The jelly-like material of a cell is the', 'cytoplasm', 'membrane', 'wall', 'nucleolus', 'Answer: cytoplasm'],
 ['The cell membrane', 'controls what enters and leaves', 'makes food from light', 'stores the genes', 'gives a green colour', 'Answer: controls what enters and leaves'],
 ['A group of similar cells doing one job is a', 'tissue', 'organ', 'system', 'organism', 'Answer: tissue'],
 ['Proteins are made on the', 'ribosomes', 'chloroplasts', 'vacuoles', 'cell walls', 'Answer: ribosomes'],
 ['Chloroplasts are found in', 'green plant cells', 'animal cells', 'viruses', 'red blood cells', 'Answer: green plant cells'],
 ['The movement of particles from high to low concentration is', 'diffusion', 'digestion', 'division', 'fertilisation', 'Answer: diffusion']]);

ESI.unit(9, 'biology', 'Unit 4: Reproduction',
`- Asexual reproduction needs one parent.
- Sexual reproduction joins two gametes.
- Flowers are the reproductive parts of flowering plants.`,
[['Asexual reproduction needs', 'one parent', 'two parents', 'two gametes', 'a seed', 'Answer: one parent'],
 ['Yeast reproduces by', 'budding', 'seeds', 'live birth', 'pollination', 'Answer: budding'],
 ['The male part of a flower is the', 'stamen', 'pistil', 'sepal', 'petal', 'Answer: stamen'],
 ['The female part of a flower is the', 'pistil', 'stamen', 'petal', 'anther', 'Answer: pistil'],
 ['The joining of male and female gametes is', 'fertilisation', 'pollination', 'germination', 'budding', 'Answer: fertilisation'],
 ['The male gamete of humans is the', 'sperm', 'egg', 'zygote', 'embryo', 'Answer: sperm'],
 ['The female gamete of humans is the', 'ovum', 'sperm', 'pollen', 'spore', 'Answer: ovum'],
 ['The first cell of a new organism is the', 'zygote', 'gamete', 'spore', 'ovary', 'Answer: zygote'],
 ['Growing a new plant from a stem cutting is', 'vegetative propagation', 'sexual reproduction', 'pollination', 'seed germination', 'Answer: vegetative propagation'],
 ['Puberty is a time of', 'body changes', 'losing all cells', 'no growth', 'shrinking bones', 'Answer: body changes']]);

ESI.unit(9, 'biology', 'Unit 5: Human health, nutrition and disease',
`- A balanced diet has carbohydrates, proteins, fats, vitamins, minerals, water and fibre.
- Germs include bacteria, viruses, fungi and protozoa.`,
[['The main energy food is', 'carbohydrate', 'water', 'vitamin', 'fibre', 'Answer: carbohydrate'],
 ['Body-building food is rich in', 'protein', 'sugar', 'salt', 'water', 'Answer: protein'],
 ['Lack of iron causes', 'anaemia', 'rickets', 'scurvy', 'goitre', 'Answer: anaemia'],
 ['Lack of vitamin C causes', 'scurvy', 'anaemia', 'goitre', 'night blindness', 'Answer: scurvy'],
 ['Lack of iodine causes', 'goitre', 'scurvy', 'rickets', 'beriberi', 'Answer: goitre'],
 ['A disease that passes from person to person is', 'communicable', 'non-communicable', 'only inherited', 'nutritional', 'Answer: communicable'],
 ['Malaria is spread by', 'mosquitoes', 'coins', 'house plants', 'touching', 'Answer: mosquitoes'],
 ['HIV attacks the', 'immune system', 'bones', 'hair', 'nails', 'Answer: immune system'],
 ['Clean water and toilets help to prevent', 'diarrhoeal diseases', 'broken bones', 'short sight', 'diabetes', 'Answer: diarrhoeal diseases'],
 ['A balanced diet contains', 'all food groups in suitable amounts', 'only bread', 'only meat', 'only sweets', 'Answer: all food groups in suitable amounts']]);

ESI.unit(9, 'biology', 'Unit 6: Ecology',
`- An ecosystem is living things together with their surroundings.
- Energy passes from producers to consumers to decomposers.`,
[['The study of organisms and their surroundings is', 'ecology', 'cytology', 'anatomy', 'genetics', 'Answer: ecology'],
 ['Green plants in a food chain are', 'producers', 'consumers', 'decomposers', 'predators', 'Answer: producers'],
 ['Animals that eat plants are', 'primary consumers', 'producers', 'decomposers', 'tertiary consumers', 'Answer: primary consumers'],
 ['Organisms that break down dead matter are', 'decomposers', 'producers', 'herbivores', 'predators', 'Answer: decomposers'],
 ['Many linked food chains make a', 'food web', 'rock cycle', 'water table', 'habitat', 'Answer: food web'],
 ['The place where an organism lives is its', 'habitat', 'niche', 'population', 'biomass', 'Answer: habitat'],
 ['The main source of energy for ecosystems is the', 'sun', 'soil', 'wind', 'moon', 'Answer: sun'],
 ['All members of one species in an area form a', 'population', 'community', 'biome', 'biosphere', 'Answer: population'],
 ['A relationship where both gain is', 'mutualism', 'parasitism', 'predation', 'competition', 'Answer: mutualism'],
 ['A tick on a cow is an example of', 'parasitism', 'mutualism', 'commensalism', 'competition', 'Answer: parasitism']]);

ESI.unit(9, 'english', 'Tenses',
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

ESI.unit(9, 'english', 'Conditionals, wishes and reported speech',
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

ESI.unit(9, 'english', 'Passive voice and clauses',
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

ESI.unit(9, 'english', 'Verb patterns and modals',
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

ESI.unit(9, 'english', 'Comparison, agreement and linking words',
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

ESI.unit(9, 'history', 'Unit 1: History, historiography and human evolution',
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

ESI.unit(9, 'history', 'Unit 2: Ancient civilizations up to c. 500 AD',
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

ESI.unit(9, 'history', 'Unit 3: Ethiopia and the Horn to the end of the 13th century',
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

ESI.unit(9, 'history', 'Unit 4: The Middle Ages and early modern world',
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

ESI.unit(9, 'history', 'Unit 5: Peoples and states of Africa to 1500',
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

ESI.unit(9, 'history', 'Unit 6: Africa and the outside world, 1500 to 1880s',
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

ESI.unit(9, 'history', 'Unit 7: Ethiopia, 13th to mid-16th century',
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

ESI.unit(9, 'history', 'Unit 8: Ethiopia, mid-16th to mid-19th century',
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

ESI.unit(9, 'history', 'Unit 9: The age of revolutions, 1789 to 1815',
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

ESI.unit(9, 'geography', 'Unit 1: Geography and maps',
`- Geography studies the earth, people and how they relate.
- Location is absolute (latitude, longitude) or relative.
= real distance = map distance × scale
- 15° of longitude = 1 hour.`,
[['The study and making of maps is', 'cartography', 'demography', 'geology', 'ecology', 'Answer: cartography'],
 ['The equator divides the earth into the', 'Northern and Southern Hemispheres', 'Eastern and Western Hemispheres', 'land and sea', 'day and night', 'Answer: Northern and Southern Hemispheres'],
 ['The prime meridian passes through', 'Greenwich in London', 'Addis Ababa', 'Cairo', 'New York', 'Answer: Greenwich in London'],
 ['Lines of longitude are also called', 'meridians', 'parallels', 'contours', 'isobars', 'Answer: meridians'],
 ['Lines of latitude are also called', 'parallels', 'meridians', 'isohyets', 'radii', 'Answer: parallels'],
 ['Ethiopia lies wholly in the', 'Northern Hemisphere', 'Southern Hemisphere', 'Western Hemisphere', 'Arctic region', 'Answer: Northern Hemisphere'],
 ['The standard time of Ethiopia is', 'UTC+3', 'UTC−3', 'UTC+0', 'UTC+8', 'Answer: UTC+3'],
 ['A geographic information system is used to', 'store and analyse map data', 'print money', 'measure blood', 'write poems', 'Answer: store and analyse map data'],
 ['The title of a map tells', 'what the map shows', 'its price', 'who owns the land', 'today\'s weather', 'Answer: what the map shows'],
 ['Map symbols are explained in the', 'legend', 'date line', 'border', 'scale bar', 'Answer: legend']]);

ESI.unit(9, 'geography', 'Unit 2: Landforms and drainage of Ethiopia and the Horn',
`- The Rift Valley splits the highlands.
- Highest peak: Ras Dashen. Lowest land: Danakil depression.
- Rivers drain to the Nile, to the Indian Ocean side, or stay inland.`,
[['Ras Dashen is in the', 'Simien Mountains', 'Bale Mountains', 'Arsi Mountains', 'Chercher highlands', 'Answer: Simien Mountains'],
 ['The Bale Mountains are in the', 'south-eastern highlands', 'north-western lowlands', 'Afar plain', 'Gambella plain', 'Answer: south-eastern highlands'],
 ['The Afar region is mostly', 'lowland', 'high mountain', 'dense forest', 'ice covered', 'Answer: lowland'],
 ['The Blue Nile meets the White Nile at', 'Khartoum', 'Cairo', 'Aswan', 'Juba', 'Answer: Khartoum'],
 ['The Awash River ends in', 'Lake Abbe', 'the Red Sea', 'Lake Victoria', 'the Indian Ocean', 'Answer: Lake Abbe'],
 ['The Genale and Dawa rivers join to form the', 'Juba', 'Nile', 'Congo', 'Omo', 'Answer: Juba'],
 ['Lake Tana is in the', 'Amhara region', 'Somali region', 'Afar region', 'Sidama region', 'Answer: Amhara region'],
 ['The Ethiopian highlands are often called the', 'water tower of the region', 'roof of Europe', 'desert belt', 'coastal plain', 'Answer: water tower of the region'],
 ['A drainage basin is the area', 'drained by a river and its branches', 'covered by a city', 'with no water', 'between two roads', 'Answer: drained by a river and its branches'],
 ['A volcano is', 'an opening where molten rock reaches the surface', 'a deep lake', 'a flat plain', 'a river mouth', 'Answer: an opening where molten rock reaches the surface']]);

ESI.unit(9, 'geography', 'Unit 3: Climate of Ethiopia and the Horn',
`- Temperature falls as altitude rises.
- Zones: Bereha, Kolla, Weyna Dega, Dega, Wurch.
- Seasons: Kiremt (main rains), Bega (dry), Belg (short rains).`,
[['As altitude increases, temperature usually', 'decreases', 'increases', 'stays the same', 'doubles', 'Answer: decreases'],
 ['Coffee grows mainly in the mild zone called', 'Weyna Dega', 'Wurch', 'Bereha', 'Dega frost land', 'Answer: Weyna Dega'],
 ['Barley grows well in the cool', 'Dega', 'Bereha', 'Kolla', 'coast', 'Answer: Dega'],
 ['Sorghum grows well in the warm', 'Kolla', 'Wurch', 'mountain tops', 'frost zone', 'Answer: Kolla'],
 ['The belt where trade winds meet, linked with seasonal rain, is the', 'ITCZ', 'ozone layer', 'date line', 'Ring of Fire', 'Answer: ITCZ'],
 ['The hottest parts of Ethiopia are in the', 'Afar lowlands', 'Simien peaks', 'Bale plateau', 'central highlands', 'Answer: Afar lowlands'],
 ['The heavy summer rains are called', 'Kiremt', 'Bega', 'Belg', 'Tsedey', 'Answer: Kiremt'],
 ['Drought is', 'a long time with too little rain', 'too much snow', 'a sudden flood', 'a strong earthquake', 'Answer: a long time with too little rain'],
 ['A thermometer measures', 'temperature', 'rainfall', 'wind speed', 'air pressure', 'Answer: temperature'],
 ['Wind direction is shown by a', 'wind vane', 'rain gauge', 'barometer', 'metre rule', 'Answer: wind vane']]);

ESI.unit(9, 'geography', 'Unit 4: Natural resources',
`- Renewable resources can be replaced; non-renewable ones cannot.
- Terracing, tree planting and crop rotation protect soil.
- National parks protect wildlife.`,
[['A natural resource is', 'something from nature that people use', 'anything made in a factory', 'only money', 'only buildings', 'Answer: something from nature that people use'],
 ['Overgrazing leads to', 'soil erosion', 'richer pasture', 'more forest', 'more rainfall', 'Answer: soil erosion'],
 ['A good answer to firewood shortage is', 'planting trees and using saving stoves', 'cutting young trees', 'burning all dung', 'clearing parks', 'Answer: planting trees and using saving stoves'],
 ['Nech Sar National Park is near', 'Arba Minch', 'Mekelle', 'Harar', 'Assosa', 'Answer: Arba Minch'],
 ['Wildlife is threatened mostly by', 'habitat loss and hunting', 'rainfall', 'national parks', 'tree planting', 'Answer: habitat loss and hunting'],
 ['Potash deposits are found in the', 'Danakil depression', 'Bale forests', 'Gojjam', 'Wollega', 'Answer: Danakil depression'],
 ['The large dam on the Blue Nile in Ethiopia is the', 'Grand Ethiopian Renaissance Dam', 'Aswan Dam', 'Kariba Dam', 'Akosombo Dam', 'Answer: Grand Ethiopian Renaissance Dam'],
 ['Solar and wind energy are', 'renewable', 'non-renewable', 'minerals', 'fossil fuels', 'Answer: renewable'],
 ['Water harvesting means', 'collecting rainwater for later use', 'draining lakes', 'wasting water', 'drilling for oil', 'Answer: collecting rainwater for later use'],
 ['Conservation means', 'using resources wisely for the future', 'using everything now', 'stopping all farming', 'selling all forests', 'Answer: using resources wisely for the future']]);

ESI.unit(9, 'geography', 'Unit 5: Population and economy',
`- A census counts people.
= natural increase = births − deaths
- Most people work in agriculture.
- Primary, secondary and tertiary activities.`,
[['The study of population is', 'demography', 'cartography', 'geology', 'astronomy', 'Answer: demography'],
 ['Births minus deaths gives the', 'natural increase', 'migration', 'density', 'census', 'Answer: natural increase'],
 ['People who move into a country are', 'immigrants', 'emigrants', 'tourists', 'residents born there', 'Answer: immigrants'],
 ['A population pyramid shows', 'age and sex structure', 'monthly rainfall', 'land height', 'trade routes', 'Answer: age and sex structure'],
 ['Urbanisation means', 'a rising share of people in towns', 'fewer towns', 'more farms only', 'leaving towns for villages', 'Answer: a rising share of people in towns'],
 ['Subsistence farming mainly feeds', 'the farming family', 'export markets', 'factories', 'tourists', 'Answer: the farming family'],
 ['A cash crop grown in Ethiopia is', 'coffee', 'pasture grass', 'weeds', 'hedge cactus', 'Answer: coffee'],
 ['A primary activity is', 'farming', 'teaching', 'banking', 'sewing in a factory', 'Answer: farming'],
 ['Growing flowers for export is a kind of', 'horticulture', 'pastoralism', 'mining', 'fishing', 'Answer: horticulture'],
 ['The tertiary sector provides', 'services', 'raw ore', 'crops', 'timber', 'Answer: services']]);

ESI.unit(9, 'aptitude', 'Words: synonyms, antonyms and analogies',
`- Read every option before choosing.
- In an analogy, say the relationship in a sentence first.`,
[['Choose the synonym of "begin".', 'start', 'end', 'wait', 'break', 'Answer: start'],
 ['Choose the synonym of "huge".', 'very large', 'tiny', 'narrow', 'light', 'Answer: very large'],
 ['Choose the antonym of "hard".', 'soft', 'solid', 'firm', 'tough', 'Answer: soft'],
 ['Choose the antonym of "rich".', 'poor', 'wealthy', 'full', 'large', 'Answer: poor'],
 ['Choose the synonym of "silent".', 'quiet', 'noisy', 'bright', 'rough', 'Answer: quiet'],
 ['Finger is to hand as toe is to', 'foot', 'arm', 'head', 'knee', 'Answer: foot'],
 ['Cow is to calf as horse is to', 'foal', 'kid', 'lamb', 'cub', 'Answer: foal'],
 ['Book is to library as money is to', 'bank', 'market', 'school', 'farm', 'Answer: bank'],
 ['Which is the odd one out: carrot, mango, banana or orange?', 'carrot', 'mango', 'banana', 'orange', 'Answer: carrot'],
 ['Which is the odd one out: triangle, cube, sphere or cylinder?', 'triangle', 'cube', 'sphere', 'cylinder', 'Answer: triangle']]);

ESI.unit(9, 'aptitude', 'Series and coding',
`- Check the differences or ratios between terms.
- In letter series and codes, count the steps in the alphabet.`,
[['What comes next: 5, 10, 17, 26, 37, …?', '50', '48', '49', '51', 'Squares of consecutive numbers, plus 1.'],
 ['What comes next: 11, 13, 16, 20, 25, …?', '31', '30', '27', '32', 'The differences go up by 1.'],
 ['What letter comes next: H, J, L, N, …?', 'P', 'Q', 'O', 'R', 'Skip 1 letters each time.'],
 ['What comes next: 5, 15, 45, 135, 405, …?', '1215', '540', '408', '1216', 'Each term is 3 times the one before.'],
 ['In a code, SALT is written as VDOW. How is DOOR written?', 'GRRU', 'HSSV', 'ALLO', 'FQQT', 'Each letter moves 3 places.'],
 ['What comes next: 16, 25, 36, 49, 64, …?', '81', '79', '82', '80', 'Squares of consecutive numbers, plus 0.'],
 ['What comes next: 15, 22, 31, 42, 55, …?', '70', '68', '62', '71', 'The differences go up by 2.'],
 ['In a code, DESK is written as CDRJ. How is SEED written?', 'RDDC', 'SEED', 'TFFE', 'QCCB', 'Each letter moves -1 places.'],
 ['What comes next: 17, 26, 37, 50, 65, …?', '82', '80', '81', '83', 'Squares of consecutive numbers, plus 1.'],
 ['What comes next: 4, 9, 17, 28, 42, …?', '59', '56', '47', '60', 'The differences go up by 3.']]);

ESI.unit(9, 'aptitude', 'Quantitative reasoning',
`= percentage = part ÷ whole × 100
= average = sum ÷ count
= speed = distance ÷ time`,
[['What is 25% of 600?', '150', '24', '625', '2400', 'Multiply by the percentage over 100.'],
 ['The average of four marks is 63. Three of them are 59, 64, 83. What is the fourth?', '46', '63', '129', '68', 'Fourth = 4 × average − sum of the others.'],
 ['A father is 2 times as old as his son. Their ages add up to 45. How old is the son?', '15', '30', '22', '16', 'son × (1 + 2) = total.'],
 ['Boys and girls in a class are in the ratio 2 : 8. There are 24 boys. How many students are there altogether?', '120', '96', '32', '34', 'One part = 12.'],
 ['How long does it take to travel 288 km at 72 km/h?', '4 hours', '0.25 hours', '8 hours', '216 hours', 'Time = distance ÷ speed.'],
 ['What is 40% of 200?', '80', '5', '240', '500', 'Multiply by the percentage over 100.'],
 ['What is the average of 50, 40, 60, 78?', '57', '228', '38', '76', 'Sum ÷ count.'],
 ['How long does it take to travel 160 km at 40 km/h?', '4 hours', '0.25 hours', '8 hours', '120 hours', 'Time = distance ÷ speed.'],
 ['The average of four marks is 69. Three of them are 61, 71, 62. What is the fourth?', '82', '69', '144', '64', 'Fourth = 4 × average − sum of the others.'],
 ['Boys and girls in a class are in the ratio 2 : 5. There are 8 boys. How many students are there altogether?', '28', '20', '13', '15', 'One part = 4.']]);

ESI.unit(9, 'aptitude', 'Logic and data',
`- In syllogisms, use only what the statements say.
- In data questions, read the labels before calculating.`,
[['All oranges are fruits. No fruits are stones. Which must be true?', 'No oranges are stones.', 'Some oranges are stones.', 'All stones are oranges.', 'All fruits are oranges.', 'Oranges are inside a group that excludes stones.'],
 ['A school enrolled these students: 2021: 24, 2022: 80, 2023: 30, 2024: 72. In which year was enrolment highest?', '2022', '2021', '2023', '2024', 'Compare the values.'],
 ['A school enrolled these students: 2021: 50, 2022: 40, 2023: 45, 2024: 36. What was the average per year?', '42.75', '171', '57', '14', 'Total ÷ 4.'],
 ['All lakes are water bodies. All water bodies are natural features. Which must be true?', 'All lakes are natural features.', 'All natural features are lakes.', 'No lakes are natural features.', 'All water bodies are lakes.', 'The chain passes on.'],
 ['A school enrolled these students: 2021: 24, 2022: 60, 2023: 30, 2024: 36. What was the average per year?', '37.5', '150', '50', '36', 'Total ÷ 4.'],
 ['A school enrolled these students: 2021: 36, 2022: 24, 2023: 60, 2024: 30. What was the average per year?', '37.5', '150', '50', '36', 'Total ÷ 4.'],
 ['A school enrolled these students: 2021: 20, 2022: 24, 2023: 72, 2024: 45. How many were enrolled in all?', '161', '116', '72', '141', 'Add the four values.'],
 ['A school enrolled these students: 2021: 20, 2022: 60, 2023: 50, 2024: 36. By how many did enrolment differ between 2021 and 2024?', '16', '56', '30', '24', 'Subtract.'],
 ['A school enrolled these students: 2021: 60, 2022: 36, 2023: 30, 2024: 24. How many were enrolled in all?', '150', '126', '60', '151', 'Add the four values.'],
 ['A school enrolled these students: 2021: 60, 2022: 24, 2023: 30, 2024: 36. How many were enrolled in all?', '150', '114', '60', '126', 'Add the four values.']]);

ESI.unit(10, 'maths', 'Unit 1: Relations and functions',
`- A function gives exactly one output for each input.
= (f∘g)(x) = f(g(x))
- Inverse: solve y = f(x) for x.`,
[['f(x) = 2x + 2 and g(x) = 3x + 4. Find f(g(2)).', '22', '60', '16', '23', 'First g, then f.'],
 ['f(x) = 3x + 4. Find f(−3).', '−5', '4', '−13', '−9', 'Substitute x.'],
 ['f(x) = 5x − 7. Find f⁻¹(13).', '4', '58', '1.2', '20', 'Solve 5x − 7 = the value.'],
 ['f(x) = 2x + 5 and g(x) = x + 5. Find f(g(3)).', '21', '16', '88', '19', 'First g, then f.'],
 ['f(x) = 4x − 2. Find f(4).', '14', '6', '18', '−4', 'Substitute x.'],
 ['f(x) = 5x − 7. Find f⁻¹(18).', '5', '83', '2.2', '25', 'Solve 5x − 7 = the value.'],
 ['What is the domain of f(x) = 1/(x − 7)?', 'all real x except 7', 'all real x except −7', 'x > 7', 'all real x', 'The bottom cannot be 0.'],
 ['f(x) = 3x + 5 and g(x) = 3x + 4. Find f(g(2)).', '35', '37', '110', '21', 'First g, then f.'],
 ['f(x) = 4x + 5. Find f(2).', '13', '11', '3', '14', 'Substitute x.'],
 ['f(x) = 5x − 2. Find f⁻¹(3).', '1', '13', '0.2', '5', 'Solve 5x − 2 = the value.']]);

ESI.unit(10, 'maths', 'Unit 2: Polynomial functions',
`- The degree is the highest power of x.
- Remainder theorem: dividing P(x) by x − a leaves P(a).
- A zero is a value that makes P(x) = 0.`,
[['P(x) = 4x² + 6x + 8. Find P(1).', '18', '6', '10', '19', 'Substitute x.'],
 ['What is the remainder when x² − 5x − 8 is divided by x − 2?', '−14', '6', '−8', '−11', 'Remainder theorem: P(2).'],
 ['What are the zeros of P(x) = (x − 8)(x − 3)?', '8 and 3', '−8 and −3', '8 and −3', '−8 and 3', 'Set each factor to 0.'],
 ['P(x) = 3x² − 6x − 7. Find P(3).', '2', '−16', '38', '−52', 'Substitute x.'],
 ['What is the remainder when x² − 8 is divided by x + 2?', '−4', '−8', '−10', '−3', 'Remainder theorem: P(−2).'],
 ['What are the zeros of P(x) = (x + 8)(x + 4)?', '−8 and −4', '8 and 4', '−8 and 4', '8 and −4', 'Set each factor to 0.'],
 ['P(x) = 3x² − 4x. Find P(−2).', '20', '2', '4', '−4', 'Substitute x.'],
 ['What is the degree of (x^4 + 1)(x^2 − 2)?', '6', '8', '4', '2', 'Add the degrees.'],
 ['What is the remainder when x² − 3x + 9 is divided by x − 3?', '9', '27', '10', '8', 'Remainder theorem: P(3).'],
 ['What are the zeros of P(x) = (x)(x + 8)?', '0 and −8', '0 and 8', '1 and −7', '−1 and −9', 'Set each factor to 0.']]);

ESI.unit(10, 'maths', 'Unit 3: Exponential and logarithmic functions',
`= log base b of x = n means bⁿ = x
= log(xy) = log x + log y`,
[['log base 10 of 1000 = ?', '3', '10', '100', '30', '10 to the power 3.'],
 ['Solve 7^x = 2401.', '4', '343', '7', '11', 'Write both sides with base 7.'],
 ['log base 2 of 16 = ?', '4', '2', '8', '5', '2 to the power 4.'],
 ['log base 6 of 216 = ?', '3', '6', '36', '18', '6 to the power 3.'],
 ['Solve 6^x = 216.', '3', '36', '6', '9', 'Write both sides with base 6.'],
 ['log 5 + log 200 = ? (base 10)', '3', '205', '4', '100', 'log(5 × 200) = log 1000.'],
 ['log base 5 of 125 = ?', '3', '5', '25', '15', '5 to the power 3.'],
 ['log base 3 of 27 = ?', '3', '9', '4', '2', '3 to the power 3.'],
 ['Solve 2^x = 8.', '3', '4', '2', '5', 'Write both sides with base 2.'],
 ['Solve 5^x = 625.', '4', '125', '5', '9', 'Write both sides with base 5.']]);

ESI.unit(10, 'maths', 'Unit 4: Trigonometric functions',
`= sin = O/H      cos = A/H      tan = O/A
= 180° = π radians`,
[['Write 360° in radians.', '2π', '2π/2', '4π', '3π', 'Multiply by π/180.'],
 ['What is sin 60°?', '√3/2', '1/2', '√2/2', '1', 'Exact value from the special angles.'],
 ['In a right triangle the side opposite θ is 9, the adjacent side is 12 and the hypotenuse is 15. Find cos θ.', '0.8', '0.6', '0.75', '4/3', 'sin = O/H, cos = A/H, tan = O/A.'],
 ['Write 120° in radians.', '2π/3', '2π/6', '4π/3', '3π/3', 'Multiply by π/180.'],
 ['In a right triangle the side opposite θ is 9, the adjacent side is 12 and the hypotenuse is 15. Find sin θ.', '0.6', '0.8', '0.75', '4/3', 'sin = O/H, cos = A/H, tan = O/A.'],
 ['What is tan 0°?', '0', '1/2', '√3/2', '√2/2', 'Exact value from the special angles.'],
 ['Write 45° in radians.', 'π/4', 'π/8', '2π/4', '4π/2', 'Multiply by π/180.'],
 ['In a right triangle the side opposite θ is 12, the adjacent side is 16 and the hypotenuse is 20. Find tan θ.', '0.75', '0.6', '0.8', '4/3', 'sin = O/H, cos = A/H, tan = O/A.'],
 ['What is sin 30°?', '1/2', '√3/2', '√2/2', '1', 'Exact value from the special angles.'],
 ['In a right triangle the side opposite θ is 9, the adjacent side is 12 and the hypotenuse is 15. Find tan θ.', '0.75', '0.6', '0.8', '4/3', 'sin = O/H, cos = A/H, tan = O/A.']]);

ESI.unit(10, 'maths', 'Unit 5: Circles',
`= arc length = θ/360 × 2πr
= sector area = θ/360 × πr²
- The angle at the centre is twice the angle at the circumference.`,
[['Find the area of a sector of angle 30° and radius 42 cm (π = 22/7).', '462 cm²', '22 cm²', '5544 cm²', '924 cm²', 'θ/360 × πr².'],
 ['An angle at the circumference is 36°. What is the angle at the centre on the same arc?', '72°', '36°', '18°', '144°', 'Twice the angle at the circumference.'],
 ['Find the length of an arc of angle 45° in a circle of radius 28 cm (π = 22/7).', '22 cm', '308 cm', '44 cm', '88 cm', 'θ/360 × 2πr.'],
 ['One angle of a cyclic quadrilateral is 22°. What is the opposite angle?', '158°', '22°', '68°', '338°', 'Opposite angles add to 180°.'],
 ['Find the area of a sector of angle 120° and radius 28 cm (π = 22/7).', '2464/3 cm²', '176/3 cm²', '2464 cm²', '4928/3 cm²', 'θ/360 × πr².'],
 ['One angle of a cyclic quadrilateral is 46°. What is the opposite angle?', '134°', '46°', '44°', '314°', 'Opposite angles add to 180°.'],
 ['Find the area of a sector of angle 120° and radius 42 cm (π = 22/7).', '1848 cm²', '88 cm²', '5544 cm²', '3696 cm²', 'θ/360 × πr².'],
 ['An angle at the circumference is 58°. What is the angle at the centre on the same arc?', '116°', '58°', '29°', '122°', 'Twice the angle at the circumference.'],
 ['Find the length of an arc of angle 120° in a circle of radius 35 cm (π = 22/7).', '220/3 cm', '3850/3 cm', '440/3 cm', '110 cm', 'θ/360 × 2πr.'],
 ['One angle of a cyclic quadrilateral is 78°. What is the opposite angle?', '102°', '78°', '12°', '282°', 'Opposite angles add to 180°.']]);

ESI.unit(10, 'maths', 'Unit 6: Solid figures',
`= cylinder V = πr²h
= cone V = πr²h/3
= cuboid V = lwh`,
[['Find the volume of a cone of radius 14 cm and height 12 cm (π = 22/7).', '2464 cm³', '7392 cm³', '528 cm³', '4928 cm³', 'V = πr²h/3.'],
 ['Find the volume of a cuboid 12 cm by 3 cm by 3 cm.', '108 cm³', '18 cm³', '162 cm³', '39 cm³', 'V = lwh.'],
 ['Find the total surface area of a cube of side 5 cm.', '150 cm²', '125 cm²', '100 cm²', '60 cm²', '6s².'],
 ['Find the volume of a cylinder of radius 21 cm and height 15 cm (π = 22/7).', '20790 cm³', '1980 cm³', '6930 cm³', '990 cm³', 'V = πr²h.'],
 ['Find the total surface area of a cube of side 11 cm.', '726 cm²', '1331 cm²', '484 cm²', '132 cm²', '6s².'],
 ['Find the volume of a cuboid 9 cm by 4 cm by 8 cm.', '288 cm³', '21 cm³', '280 cm³', '44 cm³', 'V = lwh.'],
 ['Find the total surface area of a cube of side 4 cm.', '96 cm²', '64 cm²', '48 cm²', '97 cm²', '6s².'],
 ['Find the volume of a cuboid 9 cm by 9 cm by 5 cm.', '405 cm³', '23 cm³', '342 cm³', '86 cm³', 'V = lwh.'],
 ['Find the volume of a cuboid 5 cm by 8 cm by 2 cm.', '80 cm³', '15 cm³', '132 cm³', '42 cm³', 'V = lwh.'],
 ['Find the volume of a cone of radius 7 cm and height 6 cm (π = 22/7).', '308 cm³', '924 cm³', '132 cm³', '616 cm³', 'V = πr²h/3.']]);

ESI.unit(10, 'maths', 'Unit 7: Coordinate geometry',
`= distance = √(Δx² + Δy²)
= midpoint = averages of the coordinates
= slope = Δy/Δx`,
[['Find the slope of the line through (1, −4) and (5, −24).', '−5', '−0.2', '5', '−20', 'Δy ÷ Δx.'],
 ['Find the distance between (−3, −2) and (0, 2).', '5', '7', '1', '25', '√(Δx² + Δy²).'],
 ['Find the midpoint of (12, −4) and (−12, 12).', '(0, 4)', '(0, 8)', '(−12, 8)', '(4, 0)', 'Average the coordinates.'],
 ['Find the slope of the line through (−4, 0) and (−3, 3).', '3', '1/3', '−3', '4', 'Δy ÷ Δx.'],
 ['Find the distance between (−3, 1) and (4, 25).', '25', '31', '17', '625', '√(Δx² + Δy²).'],
 ['Find the midpoint of (−6, −2) and (−10, −6).', '(−8, −4)', '(−16, −8)', '(−2, −2)', '(−4, −8)', 'Average the coordinates.'],
 ['Find the slope of the line through (4, 0) and (8, −8).', '−2', '−0.5', '2', '−8', 'Δy ÷ Δx.'],
 ['Find the distance between (2, −2) and (10, 13).', '17', '23', '7', '289', '√(Δx² + Δy²).'],
 ['Find the midpoint of (4, −10) and (−8, −6).', '(−2, −8)', '(−4, −16)', '(−6, 2)', '(−8, −2)', 'Average the coordinates.'],
 ['Find the slope of the line through (5, 2) and (8, 17).', '5', '0.2', '−5', '15', 'Δy ÷ Δx.']]);

ESI.unit(10, 'physics', 'Unit 1: Vector quantities',
`- A vector has size and direction.
= R = √(A² + B²)
= Fx = F cos θ      Fy = F sin θ`,
[['A vector quantity has', 'size and direction', 'size only', 'direction only', 'neither', 'Answer: size and direction'],
 ['Which of these is a vector?', 'displacement', 'distance', 'time', 'mass', 'Answer: displacement'],
 ['Which of these is a scalar?', 'speed', 'force', 'velocity', 'acceleration', 'Answer: speed'],
 ['Two equal and opposite vectors have a resultant of', 'zero', 'twice one of them', 'one of them', 'their product', 'Answer: zero'],
 ['A vector is usually drawn as', 'an arrow', 'a circle', 'a dot', 'a table', 'Answer: an arrow'],
 ['Two forces of 120 N and 160 N act in the same direction. What is the size of the resultant?', '280 N', '200 N', '40 N', '40000 N', 'Add them.'],
 ['A ball is thrown at 100 m/s 37° above the horizontal (cos 37° = 0.8). What is its horizontal component?', '80 m/s', '60 m/s', '100 m/s', '125 m/s', 'v cos θ.'],
 ['Two displacements of 80 m and 150 m act at right angles. What is the size of the resultant?', '170 m', '230 m', '70 m', '28900 m', 'R = √(A² + B²).'],
 ['A force of 20 N acts 37° above the horizontal (cos 37° = 0.8). What is its horizontal component?', '16 N', '12 N', '20 N', '25 N', 'F cos θ.'],
 ['Two forces of 6 N and 8 N act at right angles. What is the size of the resultant?', '10 N', '14 N', '2 N', '100 N', 'R = √(A² + B²).']]);

ESI.unit(10, 'physics', 'Unit 2: Uniformly accelerated motion',
`= v = u + at
= s = ut + ½at²
= v² = u² + 2as
- In free fall g is about 10 m/s².`,
[['Uniform acceleration means velocity changes', 'by equal amounts in equal times', 'randomly', 'only at the start', 'not at all', 'Answer: by equal amounts in equal times'],
 ['The unit of acceleration is', 'm/s²', 'm/s', 'm', 's', 'Answer: m/s²'],
 ['A body starting from rest has initial velocity', 'zero', '10 m/s', 'equal to g', 'unknown', 'Answer: zero'],
 ['The slope of a velocity–time graph gives', 'acceleration', 'distance', 'mass', 'force', 'Answer: acceleration'],
 ['The acceleration of free fall on earth is about', '10 m/s²', '1 m/s²', '100 m/s²', '0 m/s²', 'Answer: 10 m/s²'],
 ['A car goes from 0 m/s to 12 m/s in 6 s. What is its acceleration?', '2 m/s²', '12 m/s²', '3 m/s²', '1 m/s²', 'a = (v − u)/t.'],
 ['A car starts at 2 m/s and accelerates at 5 m/s² for 5 s. What is its final velocity?', '27 m/s', '29 m/s', '15 m/s', '125 m/s', 'v = u + at.'],
 ['A car starts at 2 m/s and accelerates at 3 m/s² for 3 s. What is its final velocity?', '11 m/s', '13 m/s', '9 m/s', '27 m/s', 'v = u + at.'],
 ['A car goes from 2 m/s to 22 m/s in 4 s. What is its acceleration?', '5 m/s²', '5.5 m/s²', '20 m/s²', '6 m/s²', 'a = (v − u)/t.'],
 ['A stone is thrown straight up at 80 m/s (g = 10 m/s²). How long does it take to reach the top?', '8 s', '16 s', '640 s', '4 s', 't = u/g.']]);

ESI.unit(10, 'physics', 'Unit 3: Elasticity and static equilibrium',
`= F = kx
= moment = force × perpendicular distance
- Equilibrium: no net force and no net moment.`,
[['A material that returns to its shape when the force is removed is', 'elastic', 'plastic', 'brittle', 'liquid', 'Answer: elastic'],
 ['Hooke\'s law says that extension is proportional to', 'the force', 'the time', 'the temperature', 'the colour', 'Answer: the force'],
 ['The turning effect of a force is its', 'moment', 'momentum', 'pressure', 'power', 'Answer: moment'],
 ['The unit of moment is', 'N·m', 'N', 'J/s', 'kg', 'Answer: N·m'],
 ['A body in equilibrium has no net force and no net', 'moment', 'mass', 'volume', 'density', 'Answer: moment'],
 ['A 30 N weight sits 2 m from a pivot. Where on the other side must a 40 N weight sit to balance it?', '1.5 m', '8/3 m', '2400 m', '2 m', 'Clockwise = anticlockwise moments.'],
 ['A 40 N weight sits 1 m from a pivot. Where on the other side must a 5 N weight sit to balance it?', '8 m', '0.125 m', '200 m', '1 m', 'Clockwise = anticlockwise moments.'],
 ['A 15 N weight sits 4 m from a pivot. Where on the other side must a 30 N weight sit to balance it?', '2 m', '8 m', '1800 m', '4 m', 'Clockwise = anticlockwise moments.'],
 ['A force of 20 N stretches a spring 0.05 m. What is the spring constant?', '400 N/m', '1 N/m', '0.0025 N/m', '800 N/m', 'k = F/x.'],
 ['A 20 N weight sits 3 m from a pivot. Where on the other side must a 20 N weight sit to balance it?', '3 m', '1200 m', '4 m', '2 m', 'Clockwise = anticlockwise moments.']]);

ESI.unit(10, 'physics', 'Unit 4: Static and current electricity',
`= V = IR
= P = VI
= series: R = R₁ + R₂
= parallel: 1/R = 1/R₁ + 1/R₂`,
[['Electric current is a flow of', 'charge', 'mass', 'sound', 'light', 'Answer: charge'],
 ['The unit of resistance is the', 'ohm', 'volt', 'ampere', 'watt', 'Answer: ohm'],
 ['Like charges', 'repel', 'attract', 'do nothing', 'vanish', 'Answer: repel'],
 ['An ammeter is connected', 'in series', 'in parallel', 'across the battery only', 'to the earth', 'Answer: in series'],
 ['A voltmeter is connected', 'in parallel', 'in series', 'inside the wire', 'to the earth', 'Answer: in parallel'],
 ['40 V is applied across 20 Ω. What current flows?', '2 A', '800 A', '0.5 A', '4 A', 'I = V/R.'],
 ['Resistors of 8 Ω and 8 Ω are in parallel. What is the total resistance?', '4 Ω', '16 Ω', '64 Ω', '8 Ω', 'R = ab/(a + b).'],
 ['A current of 5 A flows through 6 Ω. What is the voltage?', '30 V', '1.2 V', '11 V', '150 V', 'V = IR.'],
 ['Resistors of 3 Ω and 6 Ω are in series. What is the total resistance?', '9 Ω', '2 Ω', '18 Ω', '3 Ω', 'Add them.'],
 ['20 V is applied across 4 Ω. What current flows?', '5 A', '80 A', '0.2 A', '10 A', 'I = V/R.']]);

ESI.unit(10, 'physics', 'Unit 5: Magnetism',
`- Like poles repel; unlike poles attract.
- A current makes a magnetic field.
- A changing field induces a voltage.`,
[['Like magnetic poles', 'repel', 'attract', 'cancel', 'merge', 'Answer: repel'],
 ['A freely hanging magnet points', 'north and south', 'east and west', 'up and down', 'anywhere', 'Answer: north and south'],
 ['A material attracted by a magnet is', 'iron', 'wood', 'copper', 'plastic', 'Answer: iron'],
 ['The region around a magnet where it acts is its', 'magnetic field', 'electric charge', 'shadow', 'mass', 'Answer: magnetic field'],
 ['Field lines outside a magnet run from', 'north to south', 'south to north', 'east to west', 'top to bottom', 'Answer: north to south'],
 ['A coil with an iron core carrying current is an', 'electromagnet', 'insulator', 'battery', 'resistor', 'Answer: electromagnet'],
 ['The earth behaves like a', 'large magnet', 'small battery', 'light source', 'lens', 'Answer: large magnet'],
 ['A compass needle is a small', 'magnet', 'capacitor', 'resistor', 'lens', 'Answer: magnet'],
 ['Cutting a bar magnet in half gives', 'two magnets, each with two poles', 'one north piece and one south piece', 'no magnets', 'a battery', 'Answer: two magnets, each with two poles'],
 ['Soft iron is used in electromagnets because it', 'loses its magnetism easily', 'stays magnetised for ever', 'cannot be magnetised', 'is an insulator', 'Answer: loses its magnetism easily']]);

ESI.unit(10, 'physics', 'Unit 6: Electromagnetic waves and optics',
`= v = fλ
- Angle of incidence = angle of reflection.
- Light bends when it changes medium.
= magnification = image height ÷ object height`,
[['Light travels in a vacuum at about', '3 × 10⁸ m/s', '340 m/s', '3 × 10³ m/s', '1500 m/s', 'Answer: 3 × 10⁸ m/s'],
 ['Electromagnetic waves need', 'no medium', 'air', 'water', 'a solid', 'Answer: no medium'],
 ['The image in a plane mirror is', 'virtual and upright', 'real and inverted', 'smaller', 'upside down', 'Answer: virtual and upright'],
 ['The bending of light as it enters glass is', 'refraction', 'reflection', 'absorption', 'emission', 'Answer: refraction'],
 ['A converging lens is', 'thicker in the middle', 'thinner in the middle', 'flat', 'a mirror', 'Answer: thicker in the middle'],
 ['A wave has frequency 10 Hz and wavelength 0.5 m. What is its speed?', '5 m/s', '20 m/s', '0.05 m/s', '10.5 m/s', 'v = fλ.'],
 ['An object 4 cm tall gives an image 6 cm tall. What is the magnification?', '1.5', '2/3', '2', '24', 'image height ÷ object height.'],
 ['A wave has frequency 100 Hz and wavelength 5 m. What is its speed?', '500 m/s', '20 m/s', '0.05 m/s', '105 m/s', 'v = fλ.'],
 ['An object 5 cm tall gives an image 15 cm tall. What is the magnification?', '3', '1/3', '10', '75', 'image height ÷ object height.'],
 ['A wave travels at 680 m/s with wavelength 2 m. What is its frequency?', '340 Hz', '1360 Hz', '0.00294 Hz', '680 Hz', 'f = v/λ.']]);

ESI.unit(10, 'chemistry', 'Unit 1: Chemical reactions and stoichiometry',
`- A balanced equation has the same atoms on both sides.
= moles = mass ÷ molar mass
- The limiting reactant is used up first.`,
[['In a balanced equation each kind of atom is', 'equal in number on both sides', 'more in the products', 'more in the reactants', 'not counted', 'Answer: equal in number on both sides'],
 ['In 2H₂ + O₂ → 2H₂O, how much O₂ reacts with 4 mol of H₂?', '2 mol', '4 mol', '1 mol', '8 mol', 'Answer: 2 mol'],
 ['A reaction where two substances join into one is', 'combination', 'decomposition', 'displacement', 'neutralisation', 'Answer: combination'],
 ['A reaction where one substance breaks into others is', 'decomposition', 'combination', 'combustion', 'precipitation', 'Answer: decomposition'],
 ['The reactant that is used up first is the', 'limiting reactant', 'excess reactant', 'catalyst', 'product', 'Answer: limiting reactant'],
 ['Avogadro\'s number is about', '6.02 × 10²³', '3.00 × 10⁸', '9.81 × 10²', '1.60 × 10⁻¹⁹', 'Answer: 6.02 × 10²³'],
 ['What is the mass of 1.5 mol of carbon dioxide (44 g/mol)?', '66 g', '88/3 g', '45.5 g', '660 g', 'mass = n × M.'],
 ['How many moles are in 45 g of glucose (180 g/mol)?', '0.25 mol', '8100 mol', '4 mol', '2.5 mol', 'n = mass ÷ molar mass.'],
 ['What is the mass of 0.1 mol of ammonia (17 g/mol)?', '1.7 g', '170 g', '17.1 g', '17 g', 'mass = n × M.'],
 ['How many moles are in 48 g of oxygen gas (32 g/mol)?', '1.5 mol', '1536 mol', '2/3 mol', '15 mol', 'n = mass ÷ molar mass.']]);

ESI.unit(10, 'chemistry', 'Unit 2: Solutions',
`= molarity = moles of solute ÷ litres of solution
= mass % = mass of solute ÷ mass of solution × 100`,
[['The substance that dissolves in a solution is the', 'solute', 'solvent', 'precipitate', 'catalyst', 'Answer: solute'],
 ['In salt water the solvent is', 'water', 'salt', 'air', 'glass', 'Answer: water'],
 ['A solution that can dissolve no more solute is', 'saturated', 'unsaturated', 'dilute', 'pure', 'Answer: saturated'],
 ['Adding water to a solution makes it', 'more dilute', 'more concentrated', 'saturated', 'solid', 'Answer: more dilute'],
 ['As temperature rises, most solids become', 'more soluble', 'less soluble', 'insoluble', 'gases', 'Answer: more soluble'],
 ['A mixture that is the same throughout is', 'homogeneous', 'heterogeneous', 'a suspension', 'an element', 'Answer: homogeneous'],
 ['How many moles of solute are in 4 L of a 1 M solution?', '4 mol', '0.25 mol', '5 mol', '3 mol', 'M × V.'],
 ['20 g of salt is dissolved to make 400 g of solution. What is the mass percent?', '5%', '100/19%', '20%', '6%', 'solute ÷ solution × 100.'],
 ['How many moles of solute are in 4 L of a 3 M solution?', '12 mol', '0.75 mol', '4/3 mol', '7 mol', 'M × V.'],
 ['0.5 mol of solute is in 0.25 L of solution. What is the molarity?', '2 M', '0.125 M', '0.5 M', '4 M', 'moles ÷ litres.']]);

ESI.unit(10, 'chemistry', 'Unit 3: Important inorganic compounds',
`- Oxides, acids, bases and salts.
= acid + base → salt + water
- pH below 7 is acidic; above 7 is basic.`,
[['An acid in water releases', 'H⁺ ions', 'OH⁻ ions', 'electrons', 'neutrons', 'Answer: H⁺ ions'],
 ['A base turns red litmus', 'blue', 'green', 'colourless', 'yellow', 'Answer: blue'],
 ['The pH of pure water at 25 °C is', '7', '0', '14', '1', 'Answer: 7'],
 ['An acid and a base give a salt and', 'water', 'oxygen', 'hydrogen', 'carbon dioxide', 'Answer: water'],
 ['The acid in the stomach is', 'hydrochloric acid', 'sulfuric acid', 'nitric acid', 'ethanoic acid', 'Answer: hydrochloric acid'],
 ['The formula of sulfuric acid is', 'H₂SO₄', 'HCl', 'HNO₃', 'H₃PO₄', 'Answer: H₂SO₄'],
 ['The formula of sodium hydroxide is', 'NaOH', 'NaCl', 'Na₂O', 'NaHCO₃', 'Answer: NaOH'],
 ['A metal oxide is usually', 'basic', 'acidic', 'a gas', 'a salt', 'Answer: basic'],
 ['A non-metal oxide such as SO₂ is', 'acidic', 'basic', 'metallic', 'neutral', 'Answer: acidic'],
 ['The common name of calcium oxide is', 'quicklime', 'baking soda', 'washing soda', 'table salt', 'Answer: quicklime']]);

ESI.unit(10, 'chemistry', 'Unit 4: Energy changes and electrochemistry',
`- Exothermic reactions release heat; endothermic ones take it in.
- Oxidation is loss of electrons; reduction is gain.
- Electrolysis uses electricity to cause a chemical change.`,
[['A reaction that takes in heat is', 'endothermic', 'exothermic', 'neutral', 'nuclear', 'Answer: endothermic'],
 ['Oxidation is', 'loss of electrons', 'gain of electrons', 'loss of protons', 'gain of neutrons', 'Answer: loss of electrons'],
 ['Reduction is', 'gain of electrons', 'loss of electrons', 'loss of mass', 'burning', 'Answer: gain of electrons'],
 ['In electrolysis the positive electrode is the', 'anode', 'cathode', 'electrolyte', 'salt bridge', 'Answer: anode'],
 ['In electrolysis positive ions move to the', 'cathode', 'anode', 'voltmeter', 'switch', 'Answer: cathode'],
 ['A liquid that conducts and is broken down by current is an', 'electrolyte', 'insulator', 'element', 'alloy', 'Answer: electrolyte'],
 ['Electrolysis of water gives hydrogen and', 'oxygen', 'nitrogen', 'carbon', 'chlorine', 'Answer: oxygen'],
 ['A device that turns chemical energy into electricity is a', 'galvanic cell', 'motor', 'transformer', 'heater', 'Answer: galvanic cell'],
 ['Respiration in cells is', 'exothermic', 'endothermic', 'electrolysis', 'not a reaction', 'Answer: exothermic'],
 ['The rusting of iron is an example of', 'oxidation', 'sublimation', 'melting', 'filtration', 'Answer: oxidation']]);

ESI.unit(10, 'chemistry', 'Unit 5: Metals and non-metals',
`- Metals conduct, shine and can be shaped; they form positive ions.
- Non-metals mostly do not conduct; they gain or share electrons.`,
[['A property of most metals is that they', 'conduct electricity well', 'are brittle', 'float on water', 'are gases', 'Answer: conduct electricity well'],
 ['A metal that is liquid at room temperature is', 'mercury', 'iron', 'copper', 'aluminium', 'Answer: mercury'],
 ['A non-metal form that conducts electricity is', 'graphite', 'sulfur', 'phosphorus', 'oxygen', 'Answer: graphite'],
 ['Metals usually form', 'positive ions', 'negative ions', 'no ions', 'neutrons', 'Answer: positive ions'],
 ['The most common metal in the earth\'s crust is', 'aluminium', 'iron', 'gold', 'copper', 'Answer: aluminium'],
 ['An alloy of copper and zinc is', 'brass', 'bronze', 'steel', 'solder', 'Answer: brass'],
 ['Steel is mainly iron with', 'carbon', 'sodium', 'sulfur', 'helium', 'Answer: carbon'],
 ['The most common gas in air is', 'nitrogen', 'oxygen', 'argon', 'carbon dioxide', 'Answer: nitrogen'],
 ['The most reactive of these metals is', 'potassium', 'iron', 'copper', 'gold', 'Answer: potassium'],
 ['A metal that does not rust and is used in jewellery is', 'gold', 'iron', 'sodium', 'calcium', 'Answer: gold']]);

ESI.unit(10, 'chemistry', 'Unit 6: Hydrocarbons and their natural sources',
`= alkanes CₙH₂ₙ₊₂      alkenes CₙH₂ₙ      alkynes CₙH₂ₙ₋₂
- Petroleum is separated by fractional distillation.`,
[['Hydrocarbons contain only', 'carbon and hydrogen', 'carbon and oxygen', 'hydrogen and oxygen', 'nitrogen and carbon', 'Answer: carbon and hydrogen'],
 ['The simplest alkane is', 'methane', 'ethane', 'ethene', 'propane', 'Answer: methane'],
 ['Alkenes contain a', 'carbon to carbon double bond', 'triple bond', 'metal atom', 'ionic bond', 'Answer: carbon to carbon double bond'],
 ['Petroleum is separated by', 'fractional distillation', 'filtration', 'a magnet', 'sieving', 'Answer: fractional distillation'],
 ['The main part of natural gas is', 'methane', 'butane', 'oxygen', 'nitrogen', 'Answer: methane'],
 ['Complete burning of a hydrocarbon gives water and', 'carbon dioxide', 'carbon', 'hydrogen', 'ammonia', 'Answer: carbon dioxide'],
 ['How many hydrogen atoms are in an alkane with 7 carbon atoms?', '16', '14', '12', '7', 'Use the general formula.'],
 ['How many hydrogen atoms are in an alkane with 5 carbon atoms?', '12', '10', '8', '5', 'Use the general formula.'],
 ['How many hydrogen atoms are in an alkene with 2 carbon atoms?', '4', '6', '2', '5', 'Use the general formula.'],
 ['How many hydrogen atoms are in an alkane with 2 carbon atoms?', '6', '4', '2', '7', 'Use the general formula.']]);

ESI.unit(10, 'biology', 'Unit 1: Biotechnology',
`- Biotechnology uses living things to make useful products.
- Microbes ferment bread, yoghurt and alcohol.
- Genetic engineering moves genes between organisms.`,
[['Biotechnology is the use of', 'living things to make useful products', 'only metals to build machines', 'rocks to make fuel', 'light to send messages', 'Answer: living things to make useful products'],
 ['Bread rises because yeast releases', 'carbon dioxide', 'oxygen', 'nitrogen', 'hydrogen', 'Answer: carbon dioxide'],
 ['Milk is turned into yoghurt by', 'bacteria', 'viruses', 'algae', 'insects', 'Answer: bacteria'],
 ['Yeast is a kind of', 'fungus', 'bacterium', 'plant', 'animal', 'Answer: fungus'],
 ['An antibiotic first found in a mould is', 'penicillin', 'insulin', 'quinine', 'aspirin', 'Answer: penicillin'],
 ['Insulin for patients can be made by', 'genetically modified bacteria', 'boiling leaves', 'grinding rocks', 'freezing milk', 'Answer: genetically modified bacteria'],
 ['Making genetically identical copies is called', 'cloning', 'pollination', 'mutation', 'digestion', 'Answer: cloning'],
 ['Tissue culture grows new plants from', 'small pieces of tissue', 'soil', 'minerals', 'smoke', 'Answer: small pieces of tissue'],
 ['Compost is made by the action of', 'decomposers', 'glaciers', 'sunlight alone', 'salt', 'Answer: decomposers'],
 ['Most fermentation happens', 'without oxygen', 'only in bright light', 'only in space', 'without any microbes', 'Answer: without oxygen']]);

ESI.unit(10, 'biology', 'Unit 2: Heredity',
`- Genes on chromosomes pass traits from parents to children.
- Alleles can be dominant or recessive.
= Tt × Tt → 1 TT : 2 Tt : 1 tt`,
[['The passing of traits from parents to offspring is', 'heredity', 'digestion', 'respiration', 'erosion', 'Answer: heredity'],
 ['A section of DNA that controls a trait is a', 'gene', 'cell', 'tissue', 'organ', 'Answer: gene'],
 ['A plant with genotype tt shows the', 'recessive trait', 'dominant trait', 'both traits', 'no trait', 'Answer: recessive trait'],
 ['The genetic make-up of an organism is its', 'genotype', 'phenotype', 'habitat', 'niche', 'Answer: genotype'],
 ['A table of the possible offspring of a cross is a', 'Punnett square', 'food web', 'bar scale', 'key', 'Answer: Punnett square'],
 ['Human males have the sex chromosomes', 'XY', 'XX', 'YY', 'OO', 'Answer: XY'],
 ['Crossing Tt with tt gives tall and short in the ratio', '1 : 1', '3 : 1', '1 : 0', '9 : 3', 'Answer: 1 : 1'],
 ['Differences between members of a species are called', 'variation', 'isolation', 'diffusion', 'osmosis', 'Answer: variation'],
 ['Red-green colour blindness is more common in', 'males', 'females', 'plants', 'bacteria', 'Answer: males'],
 ['A mutation is a change in', 'DNA', 'body temperature', 'the weather', 'diet', 'Answer: DNA']]);

ESI.unit(10, 'biology', 'Unit 3: Human body systems',
`- Organ systems work together.
- The heart pumps blood, the lungs exchange gases and the kidneys filter the blood.
- Nerves and hormones carry messages.`,
[['The organ that pumps blood is the', 'heart', 'liver', 'kidney', 'stomach', 'Answer: heart'],
 ['Gas exchange in the lungs happens in the', 'alveoli', 'trachea', 'larynx', 'nose', 'Answer: alveoli'],
 ['The kidneys remove', 'urea and extra water', 'oxygen', 'red blood cells', 'solid food', 'Answer: urea and extra water'],
 ['Most digested food is absorbed in the', 'small intestine', 'large intestine', 'mouth', 'oesophagus', 'Answer: small intestine'],
 ['Vessels that carry blood away from the heart are', 'arteries', 'veins', 'nerves', 'ureters', 'Answer: arteries'],
 ['The control centre of the body is the', 'brain', 'spleen', 'gall bladder', 'pancreas', 'Answer: brain'],
 ['Red blood cells carry', 'oxygen', 'hormones only', 'waste food', 'antibodies only', 'Answer: oxygen'],
 ['The hormone that lowers blood sugar is', 'insulin', 'adrenaline', 'thyroxine', 'oestrogen', 'Answer: insulin'],
 ['Bile is made in the', 'liver', 'stomach', 'kidney', 'lung', 'Answer: liver'],
 ['The basic unit of the nervous system is the', 'neuron', 'nephron', 'alveolus', 'villus', 'Answer: neuron']]);

ESI.unit(10, 'biology', 'Unit 4: Food making and growth in plants',
`= carbon dioxide + water → glucose + oxygen (with light)
- Photosynthesis happens in chloroplasts.
- Xylem carries water; phloem carries food.`,
[['Plants make their food by', 'photosynthesis', 'digestion', 'excretion', 'fermentation', 'Answer: photosynthesis'],
 ['The green pigment that traps light is', 'chlorophyll', 'haemoglobin', 'melanin', 'keratin', 'Answer: chlorophyll'],
 ['The gas given off in photosynthesis is', 'oxygen', 'carbon dioxide', 'nitrogen', 'methane', 'Answer: oxygen'],
 ['Water is carried up a plant by the', 'xylem', 'phloem', 'pith', 'bark', 'Answer: xylem'],
 ['Food made in the leaves is carried by the', 'phloem', 'xylem', 'root hairs', 'stomata', 'Answer: phloem'],
 ['Gases enter a leaf through the', 'stomata', 'veins', 'root cap', 'cuticle', 'Answer: stomata'],
 ['Water is taken in mainly by the', 'root hairs', 'petals', 'fruits', 'thorns', 'Answer: root hairs'],
 ['The loss of water vapour from leaves is', 'transpiration', 'respiration', 'germination', 'pollination', 'Answer: transpiration'],
 ['To germinate, seeds need water, air and a suitable', 'temperature', 'noise', 'colour', 'salt', 'Answer: temperature'],
 ['A plant grows in length at its', 'root and shoot tips', 'old wood', 'petals', 'fallen leaves', 'Answer: root and shoot tips']]);

ESI.unit(10, 'biology', 'Unit 5: Conservation of natural resources',
`- Soil, water, forests and wildlife are natural resources.
- Terraces, tree planting, protected areas and wise use keep them.`,
[['Using resources wisely so that they last is', 'conservation', 'consumption', 'pollution', 'erosion', 'Answer: conservation'],
 ['Planting trees where forest was cut is', 'reforestation', 'deforestation', 'overgrazing', 'urbanisation', 'Answer: reforestation'],
 ['Terraces on slopes help to', 'hold soil and water', 'speed erosion', 'remove nutrients', 'cause floods', 'Answer: hold soil and water'],
 ['An animal found only in Ethiopia is the', 'mountain nyala', 'impala', 'elephant', 'buffalo', 'Answer: mountain nyala'],
 ['A national park is set up to', 'protect wildlife and habitats', 'dig mines', 'build factories', 'dump waste', 'Answer: protect wildlife and habitats'],
 ['Water is polluted by', 'untreated waste', 'clean rain', 'sunlight', 'fish', 'Answer: untreated waste'],
 ['Reusing and recycling', 'reduce waste', 'increase waste', 'destroy forests', 'raise erosion', 'Answer: reduce waste'],
 ['Soil stays fertile with', 'crop rotation', 'one crop every year', 'burning all residues', 'removing topsoil', 'Answer: crop rotation'],
 ['Illegal hunting is called', 'poaching', 'grazing', 'farming', 'logging', 'Answer: poaching'],
 ['Energy from the sun is', 'renewable', 'non-renewable', 'a mineral', 'a fossil fuel', 'Answer: renewable']]);

ESI.unit(10, 'english', 'Tenses',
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

ESI.unit(10, 'english', 'Conditionals, wishes and reported speech',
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

ESI.unit(10, 'english', 'Passive voice and clauses',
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

ESI.unit(10, 'english', 'Verb patterns and modals',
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

ESI.unit(10, 'english', 'Comparison, articles and prepositions',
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

ESI.unit(10, 'english', 'Agreement, linkers and vocabulary',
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

ESI.unit(10, 'history', 'Unit 1: Capitalism and nationalism, 1815 to 1914',
`- Industry and capitalism spread.
- Italy and Germany were unified.
- Socialism grew as an answer to hard factory life.`,
[['Capitalism rests mainly on', 'private ownership and profit', 'state ownership of everything', 'barter', 'forced labour by law', 'Answer: private ownership and profit'],
 ['Nationalism means', 'loyalty to one\'s nation', 'rejecting all states', 'a way of farming', 'a religion', 'Answer: loyalty to one\'s nation'],
 ['Italy was unified in the', '19th century', '15th century', '21st century', '10th century', 'Answer: 19th century'],
 ['The state that led German unification was', 'Prussia', 'Austria', 'France', 'Spain', 'Answer: Prussia'],
 ['The statesman who led German unification was', 'Bismarck', 'Napoleon', 'Churchill', 'Cavour', 'Answer: Bismarck'],
 ['Socialism stresses', 'shared ownership and equality', 'private monopoly', 'rule by kings', 'conquest', 'Answer: shared ownership and equality'],
 ['Karl Marx was a co-author of', 'The Communist Manifesto', 'The Wealth of Nations', 'Magna Carta', 'The Origin of Species', 'Answer: The Communist Manifesto'],
 ['Industrial growth drew many people to', 'cities', 'deserts', 'the open sea', 'forests', 'Answer: cities'],
 ['Imperialism grew partly from the search for', 'raw materials and markets', 'festivals', 'fewer ships', 'smaller armies', 'Answer: raw materials and markets'],
 ['The American Civil War was fought in the', '1860s', '1760s', '1920s', '1950s', 'Answer: 1860s']]);

ESI.unit(10, 'history', 'Unit 2: Africa and the colonial experience',
`- The Berlin Conference guided the partition of Africa.
- Africans resisted in many places.
- Independence came mostly after 1950.`,
[['The Berlin Conference met in', '1884 and 1885', '1815', '1919', '1945', 'Answer: 1884 and 1885'],
 ['The European rush to take African land is the', 'Scramble for Africa', 'Cold War', 'Reformation', 'Renaissance', 'Answer: Scramble for Africa'],
 ['Besides Ethiopia, a state that stayed independent was', 'Liberia', 'Ghana', 'Angola', 'Senegal', 'Answer: Liberia'],
 ['British rule through local chiefs was called', 'indirect rule', 'assimilation', 'federalism', 'apartheid', 'Answer: indirect rule'],
 ['The French policy of making Africans culturally French was', 'assimilation', 'indirect rule', 'isolation', 'neutrality', 'Answer: assimilation'],
 ['The Maji Maji rising was against', 'German rule', 'Italian rule', 'Ottoman rule', 'American rule', 'Answer: German rule'],
 ['Samori Toure resisted the', 'French', 'Japanese', 'Russians', 'Americans', 'Answer: French'],
 ['The first colony south of the Sahara to win independence after 1945 is usually given as', 'Ghana', 'Angola', 'Zimbabwe', 'Namibia', 'Answer: Ghana'],
 ['Colonial economies mainly sent Europe', 'raw materials', 'finished machines', 'free schools', 'factories', 'Answer: raw materials'],
 ['Apartheid was a system of racial separation in', 'South Africa', 'Egypt', 'Mali', 'Somalia', 'Answer: South Africa']]);

ESI.unit(10, 'history', 'Unit 3: Ethiopia, mid-19th century to 1941',
`- Tewodros II, Yohannes IV and Menelik II built a stronger state.
- Victory at Adwa, 1896.
- Italian occupation, 1936 to 1941.`,
[['The emperor who began to reunite Ethiopia in 1855 was', 'Tewodros II', 'Menelik II', 'Yohannes IV', 'Haile Selassie', 'Answer: Tewodros II'],
 ['The British expedition against Tewodros ended at', 'Maqdala', 'Adwa', 'Metemma', 'Dogali', 'Answer: Maqdala'],
 ['Yohannes IV died after the battle of', 'Metemma', 'Adwa', 'Maqdala', 'Maychew', 'Answer: Metemma'],
 ['The Battle of Adwa was fought in', '1896', '1868', '1936', '1889', 'Answer: 1896'],
 ['Addis Ababa was founded by', 'Menelik II and Empress Taytu', 'Tewodros II', 'Yohannes IV', 'Iyasu V', 'Answer: Menelik II and Empress Taytu'],
 ['The disputed article of the Wuchale Treaty was', 'Article 17', 'Article 3', 'Article 25', 'Article 100', 'Answer: Article 17'],
 ['Menelik II opened a modern school in', '1908', '1855', '1941', '1974', 'Answer: 1908'],
 ['Haile Selassie was crowned emperor in', '1930', '1916', '1896', '1941', 'Answer: 1930'],
 ['Ethiopia\'s first written constitution came in', '1931', '1955', '1987', '1995', 'Answer: 1931'],
 ['In 1936 Ethiopian forces were defeated by Italy at', 'Maychew', 'Adwa', 'Gundet', 'Gura', 'Answer: Maychew']]);

ESI.unit(10, 'history', 'Unit 4: The age of the world wars, 1914 to 1945',
`- Two world wars and the Great Depression.
- Fascism and Nazism.
- The League of Nations, then the United Nations.`,
[['The First World War began in', '1914', '1918', '1939', '1905', 'Answer: 1914'],
 ['The Second World War began in', '1939', '1914', '1945', '1950', 'Answer: 1939'],
 ['The peace treaty imposed on Germany in 1919 was the', 'Treaty of Versailles', 'Treaty of Wuchale', 'Treaty of Rome', 'Treaty of Berlin', 'Answer: Treaty of Versailles'],
 ['The Bolsheviks took power in Russia in', '1917', '1905', '1922', '1939', 'Answer: 1917'],
 ['The leader of Nazi Germany was', 'Hitler', 'Mussolini', 'Stalin', 'Franco', 'Answer: Hitler'],
 ['Mussolini led', 'Fascist Italy', 'Nazi Germany', 'Soviet Russia', 'Spain', 'Answer: Fascist Italy'],
 ['The Great Depression began in', '1929', '1918', '1945', '1910', 'Answer: 1929'],
 ['The world body formed after the First World War was the', 'League of Nations', 'United Nations', 'African Union', 'NATO', 'Answer: League of Nations'],
 ['The Axis powers were Germany, Italy and', 'Japan', 'Britain', 'France', 'the USA', 'Answer: Japan'],
 ['The Second World War ended in', '1945', '1944', '1950', '1939', 'Answer: 1945']]);

ESI.unit(10, 'history', 'Unit 5: The world since 1945',
`- The United Nations, the Cold War and decolonisation.
- The OAU, founded in Addis Ababa in 1963, became the African Union.`,
[['The Marshall Plan helped to rebuild', 'Western Europe', 'South Africa', 'India', 'China', 'Answer: Western Europe'],
 ['The rivalry between the USA and the USSR was the', 'Cold War', 'Great War', 'Scramble', 'Crusade', 'Answer: Cold War'],
 ['The Organisation of African Unity was founded in', '1963', '1945', '1990', '2002', 'Answer: 1963'],
 ['The OAU was founded in', 'Addis Ababa', 'Cairo', 'Accra', 'Nairobi', 'Answer: Addis Ababa'],
 ['The OAU was followed by the', 'African Union', 'Arab League', 'Commonwealth', 'ECOWAS', 'Answer: African Union'],
 ['States that joined neither Cold War side formed the', 'Non-Aligned Movement', 'Warsaw Pact', 'NATO', 'Axis', 'Answer: Non-Aligned Movement'],
 ['India became independent from Britain in', '1947', '1919', '1960', '1975', 'Answer: 1947'],
 ['The Communists took power in China in', '1949', '1917', '1965', '1989', 'Answer: 1949'],
 ['NATO is a', 'military alliance', 'trade bank', 'health agency', 'sports body', 'Answer: military alliance'],
 ['The UN agency for education, science and culture is', 'UNESCO', 'WHO', 'FAO', 'IMF', 'Answer: UNESCO']]);

ESI.unit(10, 'history', 'Unit 6: Ethiopia, 1941 to 1991',
`- Restoration in 1941 and federation with Eritrea in 1952.
- Revolution of 1974 and rule by the Derg.
- Change of government in 1991.`,
[['The Italian occupation of Ethiopia lasted about', 'five years', 'fifty years', 'one month', 'twenty years', 'Answer: five years'],
 ['The Ethiopians who fought the occupation are called', 'Patriots', 'the Derg', 'Crusaders', 'Boers', 'Answer: Patriots'],
 ['Haile Selassie returned to Addis Ababa in', '1941', '1936', '1950', '1960', 'Answer: 1941'],
 ['Ethiopian Airlines was founded in the', '1940s', '1890s', '1980s', '2000s', 'Answer: 1940s'],
 ['A famous slogan of the student movement was', 'Land to the Tiller', 'No Taxes Ever', 'Liberty and Steel', 'One Crown', 'Answer: Land to the Tiller'],
 ['Protests before 1974 were about', 'famine, prices and land', 'a football match', 'a new calendar', 'colonial rule', 'Answer: famine, prices and land'],
 ['The Derg declared that it followed', 'socialism', 'monarchism', 'free-market capitalism', 'feudalism', 'Answer: socialism'],
 ['The Derg organised townspeople into', 'kebeles', 'guilds', 'gults', 'castles', 'Answer: kebeles'],
 ['The armed struggle in Eritrea began in', '1961', '1945', '1991', '1975', 'Answer: 1961'],
 ['Mengistu left the country in', '1991', '1987', '1977', '2000', 'Answer: 1991']]);

ESI.unit(10, 'history', 'Unit 7: Africa since the 1960s',
`- Many states became independent around 1960.
- Problems: coups, conflict and weak economies.
- Apartheid ended in the 1990s.`,
[['An early aim of the OAU was to', 'end colonial rule', 'restore monarchies', 'stop all trade', 'move to Europe', 'Answer: end colonial rule'],
 ['Pan-Africanism seeks', 'unity of African peoples', 'a return of colonies', 'separation of peoples', 'one religion', 'Answer: unity of African peoples'],
 ['In a one-party state there is', 'only one legal party', 'a choice of many parties', 'no government', 'foreign rule', 'Answer: only one legal party'],
 ['The headquarters of the African Union is in', 'Addis Ababa', 'Pretoria', 'Lagos', 'Tunis', 'Answer: Addis Ababa'],
 ['A common problem after independence was', 'weak economies and conflict', 'too many factories', 'no resources anywhere', 'no people', 'Answer: weak economies and conflict'],
 ['The Soweto uprising took place in', 'South Africa', 'Kenya', 'Angola', 'Sudan', 'Answer: South Africa'],
 ['The leader of Libya from 1969 to 2011 was', 'Gaddafi', 'Nasser', 'Ben Bella', 'Bourguiba', 'Answer: Gaddafi'],
 ['Algeria won independence from France in', '1962', '1956', '1975', '1945', 'Answer: 1962'],
 ['IGAD is a body of states in', 'the Horn and East Africa', 'West Africa', 'southern Europe', 'North America', 'Answer: the Horn and East Africa'],
 ['The African Continental Free Trade Area aims to', 'increase trade among African states', 'close borders', 'end farming', 'restore colonies', 'Answer: increase trade among African states']]);

ESI.unit(10, 'history', 'Unit 8: Ethiopia since 1991',
`- Transitional government in 1991.
- A federal constitution adopted in 1994, in force from 1995.
- Three branches: legislative, executive and judicial.`,
[['Ethiopia\'s government works at federal and', 'regional levels', 'colonial levels', 'royal levels', 'foreign levels', 'Answer: regional levels'],
 ['The highest law of the country is the', 'constitution', 'budget', 'newspaper', 'custom', 'Answer: constitution'],
 ['Courts belong to the', 'judiciary', 'legislature', 'executive', 'press', 'Answer: judiciary'],
 ['Making laws is the work of the', 'legislature', 'judiciary', 'army', 'police', 'Answer: legislature'],
 ['Carrying out laws is the work of the', 'executive', 'legislature', 'judiciary', 'voters', 'Answer: executive'],
 ['Choosing representatives by voting is an', 'election', 'audit', 'census', 'inspection', 'Answer: election'],
 ['A referendum is', 'a direct vote of the people on a question', 'a court case', 'a royal order', 'a military drill', 'Answer: a direct vote of the people on a question'],
 ['Federalism shares power between', 'central and regional governments', 'two kings', 'schools and markets', 'two armies', 'Answer: central and regional governments'],
 ['The seat of the federal government is', 'Addis Ababa', 'Adama', 'Bahir Dar', 'Dire Dawa', 'Answer: Addis Ababa'],
 ['The working language of Oromia regional state is', 'Afaan Oromoo', 'Tigrinya', 'Somali', 'Italian', 'Answer: Afaan Oromoo']]);

ESI.unit(10, 'history', 'Unit 9: Indigenous knowledge and heritage',
`- Indigenous knowledge grows in a community over generations.
- Heritage can be tangible or intangible.
- Gadaa, Meskel, Fichee-Chambalaalla and Irreecha are living heritage.`,
[['Tangible heritage is heritage that can be', 'touched, such as a building', 'only sung', 'only remembered', 'only spoken', 'Answer: touched, such as a building'],
 ['Intangible heritage includes', 'festivals and oral traditions', 'castles', 'stelae', 'fossils', 'Answer: festivals and oral traditions'],
 ['UNESCO keeps a list of', 'World Heritage Sites', 'school exams', 'car makers', 'taxes', 'Answer: World Heritage Sites'],
 ['The Simien Mountains are listed as a', 'natural World Heritage Site', 'market', 'factory zone', 'capital', 'Answer: natural World Heritage Site'],
 ['The Oromo system of leadership by age grades is', 'Gadaa', 'Gult', 'Rist', 'Kebele', 'Answer: Gadaa'],
 ['The Oromo institution that protects women\'s rights and respect is', 'Siinqee', 'Shifta', 'Gebar', 'Zemecha', 'Answer: Siinqee'],
 ['An Ethiopian ceremony shared with guests is built around', 'coffee', 'cocoa', 'soda', 'milk powder', 'Answer: coffee'],
 ['Museums help by', 'protecting and showing objects', 'selling off heritage', 'destroying records', 'hiding history', 'Answer: protecting and showing objects'],
 ['The National Museum in Addis Ababa is well known for', 'Lucy', 'the Rosetta Stone', 'Roman armour', 'a space rocket', 'Answer: Lucy'],
 ['Indigenous farming knowledge includes', 'terracing and crop rotation', 'burning all soil', 'drilling for oil', 'building satellites', 'Answer: terracing and crop rotation']]);

ESI.unit(10, 'geography', 'Unit 1: Landforms of Africa',
`- Africa is mainly old plateau land.
- The Great Rift Valley runs from the Red Sea to Mozambique.
- Fold mountains: Atlas. Highest peak: Kilimanjaro.`,
[['The shape of Africa\'s relief is mainly', 'plateaus', 'wide fold mountain chains', 'ice sheets', 'coral islands', 'Answer: plateaus'],
 ['The Red Sea was formed by', 'plates pulling apart', 'a glacier', 'wind erosion', 'river deposits', 'Answer: plates pulling apart'],
 ['Table Mountain is in', 'South Africa', 'Egypt', 'Ghana', 'Somalia', 'Answer: South Africa'],
 ['The Niger delta opens into the', 'Gulf of Guinea', 'Red Sea', 'Mediterranean', 'Indian Ocean', 'Answer: Gulf of Guinea'],
 ['The Nile delta opens into the', 'Mediterranean Sea', 'Red Sea', 'Indian Ocean', 'Lake Victoria', 'Answer: Mediterranean Sea'],
 ['Mount Cameroon is a', 'volcanic mountain', 'sand dune', 'coral reef', 'delta', 'Answer: volcanic mountain'],
 ['The Limpopo River flows to the', 'Indian Ocean', 'Atlantic Ocean', 'Mediterranean', 'Lake Chad', 'Answer: Indian Ocean'],
 ['The Senegal River flows to the', 'Atlantic Ocean', 'Indian Ocean', 'Red Sea', 'Lake Turkana', 'Answer: Atlantic Ocean'],
 ['A large lake shared by Kenya, Uganda and Tanzania is', 'Victoria', 'Malawi', 'Chad', 'Tana', 'Answer: Victoria'],
 ['The Ruwenzori mountains are near the border of Uganda and', 'the DR Congo', 'Egypt', 'Senegal', 'Namibia', 'Answer: the DR Congo']]);

ESI.unit(10, 'geography', 'Unit 2: Climate and vegetation of Africa',
`- Latitude is the main control of Africa's climate.
- Belts: equatorial, savanna, desert, Mediterranean, highland.
- Cold currents help make the coastal deserts.`,
[['The largest hot desert in the world is the', 'Sahara', 'Kalahari', 'Namib', 'Danakil', 'Answer: Sahara'],
 ['Rainforest in Africa grows mainly in the', 'Congo Basin', 'Sahara', 'Atlas peaks', 'Cape', 'Answer: Congo Basin'],
 ['The grassland with scattered trees is the', 'savanna', 'tundra', 'taiga', 'mangrove', 'Answer: savanna'],
 ['Cold ocean currents near a coast usually make it', 'drier', 'rainier', 'snowy', 'much hotter', 'Answer: drier'],
 ['Mediterranean areas of Africa have summers that are', 'hot and dry', 'cold and wet', 'snowy', 'rainy every day', 'Answer: hot and dry'],
 ['Rainfall in Africa generally ___ away from the equator', 'decreases', 'increases', 'stays the same', 'doubles', 'Answer: decreases'],
 ['A baobab is typical of the', 'savanna', 'rainforest floor', 'polar lands', 'salt lake', 'Answer: savanna'],
 ['The dry dusty wind of West Africa in winter is the', 'Harmattan', 'monsoon of India', 'Mistral', 'sea breeze', 'Answer: Harmattan'],
 ['A semi-desert belt on the southern edge of the Sahara is the', 'Sahel', 'Veld', 'Maghreb', 'Rift', 'Answer: Sahel'],
 ['Vegetation that grows in salty tidal water is', 'mangrove', 'steppe', 'cactus', 'conifer', 'Answer: mangrove']]);

ESI.unit(10, 'geography', 'Unit 3: Natural resources of Africa',
`- Minerals: oil, gold, diamonds, copper, cobalt, phosphate.
- Large rivers give hydropower.
- Forests and fish need careful use.`,
[['Petroleum is a major export of', 'Angola', 'Lesotho', 'Rwanda', 'Malawi', 'Answer: Angola'],
 ['The copper belt is shared by Zambia and', 'the DR Congo', 'Egypt', 'Morocco', 'Ghana', 'Answer: the DR Congo'],
 ['South Africa is a leading producer of', 'platinum', 'cocoa', 'cloves', 'phosphates only', 'Answer: platinum'],
 ['A main export of Guinea is', 'bauxite', 'tea', 'cotton cloth', 'cars', 'Answer: bauxite'],
 ['Liquefied natural gas is exported by', 'Algeria', 'Burundi', 'Lesotho', 'Comoros', 'Answer: Algeria'],
 ['Sunshine in the Sahara offers great potential for', 'solar power', 'ice farming', 'tidal power', 'peat', 'Answer: solar power'],
 ['Poaching mainly threatens', 'elephants and rhinos', 'crop seeds', 'minerals', 'rivers', 'Answer: elephants and rhinos'],
 ['A non-renewable resource is', 'crude oil', 'sunshine', 'wind', 'rainwater', 'Answer: crude oil'],
 ['Cutting tropical forest faster than it grows is', 'unsustainable', 'afforestation', 'terracing', 'irrigation', 'Answer: unsustainable'],
 ['Raw minerals earn more when they are', 'processed at home', 'left unsorted', 'given away', 'buried again', 'Answer: processed at home']]);

ESI.unit(10, 'geography', 'Unit 4: Population of Africa',
`- Africa's population is young and growing fast.
- Settlement is dense in the Nile valley, coasts and highlands.
- Migration changes where people live.`,
[['Africa\'s population growth rate compared with other continents is', 'the highest', 'the lowest', 'zero', 'negative', 'Answer: the highest'],
 ['The Nile valley is crowded because of', 'water and fertile soil', 'snow', 'thick forest', 'high mountains', 'Answer: water and fertile soil'],
 ['A densely populated highland area is', 'Rwanda and Burundi', 'the central Sahara', 'the Namib', 'the Ogaden desert', 'Answer: Rwanda and Burundi'],
 ['The capital of Kenya is', 'Nairobi', 'Mombasa', 'Arusha', 'Kampala', 'Answer: Nairobi'],
 ['Johannesburg grew largely because of', 'gold', 'fishing', 'coffee', 'rubber', 'Answer: gold'],
 ['Emigration means', 'moving out of a country', 'moving into a country', 'staying at home', 'being born', 'Answer: moving out of a country'],
 ['The dependency ratio is high where there are many', 'children', 'working adults', 'empty houses', 'factories', 'Answer: children'],
 ['Life expectancy rises with better', 'health care and food', 'drought', 'conflict', 'disease', 'Answer: health care and food'],
 ['A census is usually taken', 'at set intervals of years', 'every hour', 'only once ever', 'every night', 'Answer: at set intervals of years'],
 ['Family planning mainly helps to', 'manage population growth', 'increase deforestation', 'raise death rates', 'close schools', 'Answer: manage population growth']]);

ESI.unit(10, 'geography', 'Unit 5: Economy and regional cooperation',
`- Agriculture employs most people.
- Exports are mainly raw materials.
- AU, ECOWAS, SADC, IGAD and COMESA help cooperation.`,
[['COMESA is a', 'common market of eastern and southern Africa', 'mountain range', 'desert', 'type of soil', 'Answer: common market of eastern and southern Africa'],
 ['The AfCFTA aims to create', 'a continent-wide free trade area', 'a single desert park', 'a new ocean', 'one language', 'Answer: a continent-wide free trade area'],
 ['Kenya\'s cut flowers are mostly sold to', 'Europe', 'Antarctica', 'the Sahara', 'Madagascar only', 'Answer: Europe'],
 ['The port of Durban is in', 'South Africa', 'Tanzania', 'Senegal', 'Sudan', 'Answer: South Africa'],
 ['The port of Mombasa serves Kenya and', 'Uganda', 'Morocco', 'Ghana', 'Namibia', 'Answer: Uganda'],
 ['Shifting cultivation involves', 'clearing a plot, farming, then moving', 'irrigating all year', 'growing in greenhouses', 'raising fish', 'Answer: clearing a plot, farming, then moving'],
 ['Cotton, coffee and cocoa are', 'cash crops', 'staple minerals', 'timber types', 'fuels', 'Answer: cash crops'],
 ['A landlocked African country is', 'Chad', 'Kenya', 'Ghana', 'Angola', 'Answer: Chad'],
 ['Poor roads and railways make trade', 'costly', 'free', 'faster', 'safer', 'Answer: costly'],
 ['Diversifying an economy means', 'earning from many kinds of activity', 'selling one crop only', 'closing factories', 'stopping exports', 'Answer: earning from many kinds of activity']]);

ESI.unit(10, 'aptitude', 'Words: synonyms, antonyms and analogies',
`- Read every option before choosing.
- In an analogy, say the relationship in a sentence first.`,
[['Choose the synonym of "accurate".', 'correct', 'careless', 'slow', 'rough', 'Answer: correct'],
 ['Choose the synonym of "permanent".', 'lasting', 'brief', 'movable', 'weak', 'Answer: lasting'],
 ['Choose the antonym of "increase".', 'reduce', 'expand', 'add', 'raise', 'Answer: reduce'],
 ['Choose the antonym of "optimistic".', 'pessimistic', 'hopeful', 'cheerful', 'certain', 'Answer: pessimistic'],
 ['Choose the synonym of "diligent".', 'hardworking', 'lazy', 'clever', 'proud', 'Answer: hardworking'],
 ['Author is to book as composer is to', 'music', 'painting', 'building', 'law', 'Answer: music'],
 ['Thermometer is to temperature as scale is to', 'weight', 'length', 'time', 'speed', 'Answer: weight'],
 ['Island is to water as oasis is to', 'desert', 'forest', 'ocean', 'city', 'Answer: desert'],
 ['Which is the odd one out: whale, shark, tilapia or perch?', 'whale', 'shark', 'tilapia', 'perch', 'Answer: whale'],
 ['Which is the odd one out: wood, gold, iron or copper?', 'wood', 'gold', 'iron', 'copper', 'Answer: wood']]);

ESI.unit(10, 'aptitude', 'Series and coding',
`- Check the differences or ratios between terms.
- In letter series and codes, count the steps in the alphabet.`,
[['In a code, DESK is written as CDRJ. How is SEED written?', 'RDDC', 'SEED', 'TFFE', 'QCCB', 'Each letter moves -1 places.'],
 ['What comes next: 2, 8, 32, 128, 512, …?', '2048', '640', '516', '2049', 'Each term is 4 times the one before.'],
 ['What comes next: 8, 15, 25, 38, 54, …?', '73', '70', '61', '74', 'The differences go up by 3.'],
 ['What letter comes next: D, H, L, P, …?', 'T', 'U', 'S', 'V', 'Skip 3 letters each time.'],
 ['In a code, ROAD is written as URDG. How is BIRD written?', 'ELUG', 'FMVH', 'YFOA', 'DKTF', 'Each letter moves 3 places.'],
 ['What comes next: 65, 82, 101, 122, 145, …?', '170', '168', '169', '171', 'Squares of consecutive numbers, plus 1.'],
 ['What comes next: 16, 20, 27, 37, 50, …?', '66', '63', '54', '67', 'The differences go up by 3.'],
 ['In a code, NILE is written as OJMF. How is HILL written?', 'IJMM', 'JKNN', 'GHKK', 'HILL', 'Each letter moves 1 places.'],
 ['What comes next: 17, 26, 37, 50, 65, …?', '82', '80', '81', '83', 'Squares of consecutive numbers, plus 1.'],
 ['What comes next: 6, 24, 96, 384, 1536, …?', '6144', '1920', '1540', '6145', 'Each term is 4 times the one before.']]);

ESI.unit(10, 'aptitude', 'Quantitative reasoning',
`= percentage = part ÷ whole × 100
= average = sum ÷ count
= speed = distance ÷ time`,
[['A father is 5 times as old as his son. Their ages add up to 48. How old is the son?', '8', '40', '9', '32', 'son × (1 + 5) = total.'],
 ['A can do a job in 15 days and B in 30 days. Working together, how many days do they need?', '10', '22.5', '45', '15', 'Add the rates: 1/a + 1/b.'],
 ['The average of four marks is 64. Three of them are 43, 41, 87. What is the fourth?', '85', '64', '172', '57', 'Fourth = 4 × average − sum of the others.'],
 ['How long does it take to travel 288 km at 72 km/h?', '4 hours', '0.25 hours', '8 hours', '216 hours', 'Time = distance ÷ speed.'],
 ['Boys and girls in a class are in the ratio 3 : 5. There are 12 boys. How many students are there altogether?', '32', '20', '17', '33', 'One part = 4.'],
 ['24 is 30% of which number?', '80', '7.2', '54', '70', 'Divide by the percentage over 100.'],
 ['A can do a job in 12 days and B in 4 days. Working together, how many days do they need?', '3', '8', '16', '4', 'Add the rates: 1/a + 1/b.'],
 ['What is the average of 95, 46, 78, 53?', '68', '272', '49', '90', 'Sum ÷ count.'],
 ['A bus travels at 80 km/h for 1.5 hours. How far does it go?', '120 km', '81.5 km', '160/3 km', '240 km', 'Distance = speed × time.'],
 ['Boys and girls in a class are in the ratio 3 : 8. There are 15 boys. How many students are there altogether?', '55', '40', '23', '26', 'One part = 5.']]);

ESI.unit(10, 'aptitude', 'Logic and data',
`- In syllogisms, use only what the statements say.
- In data questions, read the labels before calculating.`,
[['All squares are rectangles. All rectangles are shapes. Which must be true?', 'All squares are shapes.', 'All shapes are squares.', 'No squares are shapes.', 'All rectangles are squares.', 'The chain passes on.'],
 ['A school enrolled these students: 2021: 60, 2022: 36, 2023: 30, 2024: 24. How many were enrolled in all?', '150', '126', '60', '151', 'Add the four values.'],
 ['A school enrolled these students: 2021: 60, 2022: 24, 2023: 30, 2024: 36. By how many did enrolment differ between 2021 and 2024?', '24', '96', '30', '12', 'Subtract.'],
 ['A school enrolled these students: 2021: 40, 2022: 24, 2023: 72, 2024: 80. What was the average per year?', '54', '216', '72', '56', 'Total ÷ 4.'],
 ['A school enrolled these students: 2021: 60, 2022: 30, 2023: 36, 2024: 24. In which year was enrolment highest?', '2021', '2022', '2023', '2024', 'Compare the values.'],
 ['A school enrolled these students: 2021: 60, 2022: 30, 2023: 24, 2024: 36. How many were enrolled in all?', '150', '114', '60', '126', 'Add the four values.'],
 ['A school enrolled these students: 2021: 36, 2022: 30, 2023: 60, 2024: 24. In which year was enrolment highest?', '2023', '2021', '2022', '2024', 'Compare the values.'],
 ['All goats are animals. Some goats are red. Which must be true?', 'Some animals are red.', 'All animals are red.', 'No animals are red.', 'All goats are red.', 'Those red goats are also animals.'],
 ['A school enrolled these students: 2021: 60, 2022: 30, 2023: 24, 2024: 36. What was the average per year?', '37.5', '150', '50', '36', 'Total ÷ 4.'],
 ['A school enrolled these students: 2021: 50, 2022: 60, 2023: 30, 2024: 40. In which year was enrolment highest?', '2022', '2021', '2023', '2024', 'Compare the values.']]);

