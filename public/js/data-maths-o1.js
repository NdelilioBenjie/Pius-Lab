/* Pius-Lab lesson content: Basic Mathematics, Form One and Form Two (TIE textbook chapter order).
   Each chapter: notes, a self-marking quiz, a written assignment, and the working area (whiteboard). */
window.HL = window.HL || {};
HL.courses = HL.courses || [];
HL.courses.push({
  id: 'math1', subject: 'math', form: 1, title: 'Basic Mathematics, Form One',
  topics: [
    {
      id: 'concept', icon: 'sigma', title: 'Concept of Mathematics', sims: [], board: { grid: 'lines' },
      blurb: 'What mathematics is, where we use it, and the skills it builds.',
      notes: [
        ['What mathematics is', '<p>Mathematics is the study of <b>number</b>, <b>quantity</b>, <b>shape</b>, <b>space</b> and <b>pattern</b>, and of the logical reasoning that connects them. It gives us a precise language for describing the world.</p><p>Its main branches at this level are <b>arithmetic</b> (working with numbers), <b>algebra</b> (working with letters that stand for numbers), <b>geometry</b> (shape and space) and <b>statistics</b> (collecting and interpreting data).</p>'],
        ['Mathematics in daily life', '<ul><li><b>Trade and money:</b> prices, change, profit, loss, interest and budgets.</li><li><b>Time:</b> timetables, calendars, journey times.</li><li><b>Measurement:</b> building, tailoring, cooking, farming plots and land.</li><li><b>Data:</b> weather records, examination results, population figures.</li><li><b>Technology:</b> phones, computers and mobile money all run on mathematics.</li></ul>'],
        ['Skills mathematics builds', '<p>Learning mathematics develops <b>logical thinking</b>, <b>problem solving</b>, <b>accuracy</b>, <b>estimation</b> and <b>communication</b> of ideas with symbols, tables and graphs. Other subjects use it: physics, chemistry, geography, economics, book-keeping and engineering.</p>'],
        ['How to solve a problem', '<ol><li>Read and understand: what is given, what is asked?</li><li>Make a plan: draw a diagram, make a table, write an equation.</li><li>Carry out the plan carefully, showing your working.</li><li>Check: is the answer reasonable, in the right units?</li></ol><p>Use the <b>Working area</b> tab to show your working with a pen or your finger.</p>']
      ],
      quiz: [
        ['Which branch of mathematics mainly deals with shape and space?', ['Arithmetic', 'Geometry', 'Statistics', 'Algebra'], 1, 'Geometry studies points, lines, angles, shapes and space.'],
        ['Using letters such as x and y to stand for numbers is called…', ['algebra', 'statistics', 'geometry', 'arithmetic'], 0, 'Algebra uses symbols to represent numbers.'],
        ['A shopkeeper working out change for a customer is using…', ['geometry', 'arithmetic', 'calculus', 'trigonometry'], 1, 'Adding and subtracting money is arithmetic.'],
        ['Which is the first step in solving a word problem?', ['Check the answer', 'Understand what is given and what is asked', 'Write the final answer', 'Guess a number'], 1, 'You must understand the problem before planning a solution.'],
        ['Collecting and interpreting examination results is part of…', ['statistics', 'geometry', 'algebra', 'mensuration'], 0, 'Statistics deals with data.']
      ],
      asg: ['List five activities you did this week that needed mathematics. For each, name the branch of mathematics used.', 'A farmer has a rectangular plot 40 m long and 25 m wide. Explain, step by step, how he can find the length of fence needed and the area he can plant.', 'Write a short paragraph (about 80 words) explaining why mathematics is important for a future doctor, engineer or business person.']
    },
    {
      id: 'numbers', icon: 'hash', title: 'Numbers', sims: [], board: { grid: 'lines' },
      blurb: 'Natural numbers, integers, place value, factors, multiples, fractions and decimals.',
      notes: [
        ['Types of numbers', '<ul><li><b>Natural (counting) numbers:</b> 1, 2, 3, …</li><li><b>Whole numbers:</b> 0, 1, 2, 3, …</li><li><b>Integers:</b> …, −3, −2, −1, 0, 1, 2, 3, …</li><li><b>Even numbers</b> divide exactly by 2; <b>odd numbers</b> do not.</li><li><b>Prime numbers</b> have exactly two factors, 1 and themselves: 2, 3, 5, 7, 11, 13, … (1 is not prime).</li></ul>'],
        ['Place value', '<p>In 4 725 316 the digit 7 is worth 7 hundred thousands (700 000). Read it as “four million, seven hundred and twenty-five thousand, three hundred and sixteen”. Group digits in threes from the right.</p>'],
        ['Factors, multiples, HCF and LCM', '<p>Write each number as a product of primes: 60 = 2² × 3 × 5 and 84 = 2² × 3 × 7.</p><ul><li><b>HCF</b> (highest common factor): multiply the common primes with the lowest powers: 2² × 3 = <b>12</b>.</li><li><b>LCM</b> (lowest common multiple): multiply every prime with the highest powers: 2² × 3 × 5 × 7 = <b>420</b>.</li></ul><p>Check: HCF × LCM = 12 × 420 = 5 040 = 60 × 84.</p>'],
        ['Operations on integers', '<p>On a number line, adding a positive number moves right; adding a negative number moves left. (−7) + 3 = −4; 5 − (−2) = 7.</p><p>Multiplying or dividing: same signs give a positive answer, different signs give a negative answer. (−4) × (−6) = 24; (−18) ÷ 3 = −6.</p><p><b>Order of operations (BODMAS):</b> Brackets, Of, Division, Multiplication, Addition, Subtraction. 8 + 12 ÷ 4 × 2 = 8 + 6 = 14.</p>'],
        ['Fractions and decimals', '<p>To add fractions, use a common denominator: ⅔ + ¾ = 8⁄12 + 9⁄12 = 17⁄12 = 1 5⁄12. To divide, multiply by the reciprocal: ⅚ ÷ ⅖ = ⅚ × 5⁄2 = 25⁄12.</p><p>Decimals: 0.375 = 375⁄1000 = 3⁄8. A percentage is a fraction out of 100: 3⁄8 = 37.5%.</p>']
      ],
      quiz: [
        ['Which of these is a prime number?', ['21', '27', '29', '33'], 2, '29 has only the factors 1 and 29.'],
        ['The HCF of 18 and 30 is…', ['3', '6', '90', '12'], 1, '18 = 2 × 3², 30 = 2 × 3 × 5, so HCF = 2 × 3 = 6.'],
        ['The LCM of 4, 6 and 10 is…', ['60', '120', '30', '240'], 0, '2² × 3 × 5 = 60.'],
        ['(−9) − (−4) = ?', ['−13', '5', '−5', '13'], 2, 'Subtracting −4 is adding 4: −9 + 4 = −5.'],
        ['Evaluate 20 − 12 ÷ 4 × 3.', ['6', '11', '17', '24'], 1, 'Division and multiplication first: 12 ÷ 4 × 3 = 9, then 20 − 9 = 11.'],
        ['¾ written as a percentage is…', ['34%', '0.75%', '75%', '7.5%'], 2, '¾ × 100% = 75%.']
      ],
      asg: ['Express 252 and 588 as products of prime factors. Hence find their HCF and LCM.', 'Evaluate, showing all steps: (a) (−6) × 4 − (−15) ÷ 3 (b) 2⅓ + 1¾ − ⅚.', 'Three bells ring at intervals of 12, 15 and 20 minutes. They ring together at 8:00 a.m. When will they next ring together?']
    },
    {
      id: 'approx', icon: 'target', title: 'Approximations', sims: [], board: { grid: 'lines' },
      blurb: 'Rounding off, significant figures, decimal places and estimation.',
      notes: [
        ['Rounding whole numbers', '<p>Look at the digit to the right of the place you are rounding to. If it is 5 or more, round <b>up</b>; if it is less than 5, round <b>down</b>.</p><p>48 372 to the nearest thousand: the hundreds digit is 3, so it is <b>48 000</b>. To the nearest hundred: the tens digit is 7, so <b>48 400</b>.</p>'],
        ['Decimal places', '<p>3.14159 to 2 decimal places (d.p.) is <b>3.14</b>; to 3 d.p. it is <b>3.142</b>. Keep zeros that are needed: 2.597 to 2 d.p. is <b>2.60</b>.</p>'],
        ['Significant figures', '<p>Count significant figures (s.f.) from the first non-zero digit.</p><ul><li>0.004 06 to 2 s.f. is <b>0.0041</b>.</li><li>73 860 to 3 s.f. is <b>73 900</b> (zeros keep the place value).</li><li>Zeros between non-zero digits count: 5 007 has 4 s.f.</li></ul>'],
        ['Estimation', '<p>Round each number to 1 significant figure to check a calculation quickly: 49.8 × 0.21 ≈ 50 × 0.2 = <b>10</b> (the exact answer is 10.458).</p><p>Always estimate first; if your calculator answer is far from the estimate, check your working.</p>']
      ],
      quiz: [
        ['Round 6 849 to the nearest hundred.', ['6 800', '6 850', '6 900', '7 000'], 0, 'The tens digit is 4, less than 5, so round down to 6 800.'],
        ['Write 0.07263 correct to 2 significant figures.', ['0.07', '0.073', '0.0726', '0.072'], 1, 'The first two significant digits are 7 and 2; the next is 6, so round up: 0.073.'],
        ['4.9951 correct to 2 decimal places is…', ['4.99', '5.00', '4.995', '5.0'], 1, 'The third decimal is 5, so 4.99 rounds up to 5.00.'],
        ['How many significant figures are in 30.04?', ['2', '3', '4', '5'], 2, 'All four digits are significant because the zeros lie between non-zero digits.'],
        ['Estimate 312 × 19.6 by rounding to 1 s.f.', ['6 000', '600', '60 000', '3 000'], 0, '300 × 20 = 6 000.']
      ],
      asg: ['Round 0.0050849 to (a) 3 decimal places (b) 3 significant figures (c) 1 significant figure.', 'Estimate the value of (68.4 × 0.497) ÷ 3.12 by rounding each number to 1 significant figure. Then calculate the exact value and find the difference.', 'The population of a town is 247 863. Write it correct to the nearest thousand and to 2 significant figures. Which is better for a newspaper headline, and why?']
    },
    {
      id: 'ratios', icon: 'ratio', title: 'Ratios and proportions', sims: [], board: { grid: 'lines' },
      blurb: 'Ratios, sharing in a given ratio, direct and inverse proportion, percentages, profit and loss.',
      notes: [
        ['Ratios', '<p>A ratio compares quantities of the same kind in the same units. 40 cm : 2 m = 40 : 200 = <b>1 : 5</b>. Simplify a ratio as you would a fraction.</p>'],
        ['Sharing in a given ratio', '<p>Share TSh 72 000 between Asha and Neema in the ratio 5 : 3. Total parts = 8, one part = 72 000 ÷ 8 = 9 000. Asha gets 5 × 9 000 = <b>TSh 45 000</b>, Neema gets <b>TSh 27 000</b>.</p>'],
        ['Direct and inverse proportion', '<p><b>Direct:</b> as one quantity doubles, so does the other. If 5 exercise books cost TSh 6 000, 8 cost 6 000 ÷ 5 × 8 = <b>TSh 9 600</b>.</p><p><b>Inverse:</b> as one quantity doubles, the other halves. If 6 workers take 10 days, 4 workers take 6 × 10 ÷ 4 = <b>15 days</b>.</p>'],
        ['Percentages, profit and loss', '<p>Profit = selling price − buying price. <b>Percentage profit</b> = profit ÷ buying price × 100%.</p><p>A radio bought for TSh 40 000 and sold for TSh 46 000 gives a profit of 6 000, which is 6 000 ÷ 40 000 × 100% = <b>15%</b>.</p><p>Increase 80 by 25%: 80 × 1.25 = 100. Decrease 80 by 25%: 80 × 0.75 = 60.</p>']
      ],
      quiz: [
        ['Simplify the ratio 45 : 60.', ['3 : 4', '9 : 12', '4 : 3', '15 : 20'], 0, 'Divide both by 15.'],
        ['Share 600 in the ratio 1 : 2 : 3. The largest share is…', ['200', '300', '100', '360'], 1, '6 parts, one part = 100, largest = 3 × 100 = 300.'],
        ['If 3 kg of rice cost TSh 7 500, 5 kg cost…', ['TSh 12 500', 'TSh 12 000', 'TSh 10 500', 'TSh 15 000'], 0, '7 500 ÷ 3 = 2 500 per kg, × 5 = 12 500.'],
        ['12 pupils clear a field in 5 hours. How long would 20 pupils take at the same rate?', ['8 h 20 min', '3 hours', '4 hours', '2 h 30 min'], 1, 'Inverse proportion: 12 × 5 ÷ 20 = 3 hours.'],
        ['A phone bought for TSh 150 000 is sold for TSh 135 000. The percentage loss is…', ['15%', '11.1%', '10%', '9%'], 2, 'Loss 15 000 ÷ 150 000 × 100% = 10%.']
      ],
      asg: ['A school has 540 students. The ratio of girls to boys is 7 : 5. How many girls are there? If 30 more boys join, what is the new ratio in its simplest form?', 'A car uses 8 litres of fuel to travel 100 km. (a) How much fuel is needed for 340 km? (b) How far can it travel on 50 litres?', 'A trader buys 40 trays of eggs at TSh 9 000 each. Five trays break. She sells the rest at TSh 11 000 each. Find her profit or loss and express it as a percentage.']
    },
    {
      id: 'algebra1', icon: 'xy', title: 'Algebra', sims: [], board: { grid: 'lines' },
      blurb: 'Algebraic expressions, simplifying, substitution and solving linear equations.',
      notes: [
        ['Algebraic expressions', '<p>A <b>term</b> is a number, a letter or a product of them: 5x, −3ab, 7. <b>Like terms</b> have the same letters with the same powers: 4x² and −x² are like terms; 4x² and 4x are not.</p><p>Simplify by collecting like terms: 3a + 5b − a + 2b = <b>2a + 7b</b>.</p>'],
        ['Brackets', '<p>Multiply every term inside: 3(2x − 5) = 6x − 15; −2(a − 4) = −2a + 8.</p><p>Two brackets: (x + 3)(x − 2) = x² − 2x + 3x − 6 = <b>x² + x − 6</b>.</p>'],
        ['Substitution', '<p>If a = 3, b = −2: 2a² − 3b = 2(9) − 3(−2) = 18 + 6 = <b>24</b>.</p>'],
        ['Solving linear equations', '<p>Do the same thing to both sides to keep the balance.</p><p>5x − 7 = 2x + 8 ⇒ 5x − 2x = 8 + 7 ⇒ 3x = 15 ⇒ <b>x = 5</b>.</p><p>With fractions, multiply by the LCM of the denominators: x⁄3 + x⁄4 = 7 ⇒ 4x + 3x = 84 ⇒ x = 12.</p>'],
        ['Forming equations from words', '<p>“I think of a number, double it and add 9. The result is 35.” Let the number be n: 2n + 9 = 35, so n = 13.</p>']
      ],
      quiz: [
        ['Simplify 7p − 3q − 2p + 5q.', ['5p + 2q', '9p + 2q', '5p − 8q', '4pq'], 0, '7p − 2p = 5p and −3q + 5q = 2q.'],
        ['Expand −4(3 − 2y).', ['−12 − 8y', '−12 + 8y', '12 − 8y', '−7 + 2y'], 1, '−4 × 3 = −12 and −4 × −2y = +8y.'],
        ['If x = −2 and y = 5, find x² + 3y.', ['11', '19', '−1', '29'], 1, '(−2)² + 15 = 4 + 15 = 19.'],
        ['Solve 4(x − 1) = 2x + 10.', ['x = 7', 'x = 3', 'x = 5.5', 'x = 14'], 0, '4x − 4 = 2x + 10 ⇒ 2x = 14 ⇒ x = 7.'],
        ['Expand (x − 5)(x + 2).', ['x² − 3x − 10', 'x² + 3x − 10', 'x² − 7x − 10', 'x² − 3x + 10'], 0, 'x² + 2x − 5x − 10 = x² − 3x − 10.'],
        ['The sum of three consecutive integers is 72. The smallest is…', ['23', '24', '22', '25'], 0, 'n + (n+1) + (n+2) = 72 ⇒ 3n + 3 = 72 ⇒ n = 23.']
      ],
      asg: ['Simplify (a) 3(2a − b) − 2(a − 4b) (b) (2x + 3)(x − 4).', 'Solve: (a) 7 − 3x = 2(x + 11) (b) (x + 2)/5 − (x − 1)/3 = 1.', 'The length of a rectangle is 4 cm more than its width. Its perimeter is 44 cm. Form an equation and find the length and width.']
    },
    {
      id: 'coord1', icon: 'graph', title: 'Coordinate geometry', sims: [], board: { grid: 'graph', plot: ['2*x+1'] },
      blurb: 'The Cartesian plane, plotting points, gradient and straight-line graphs.',
      notes: [
        ['The Cartesian plane', '<p>Two perpendicular number lines, the <b>x-axis</b> (horizontal) and the <b>y-axis</b> (vertical), meet at the <b>origin</b> O(0, 0). A point is written (x, y): go x across, then y up. The axes divide the plane into four <b>quadrants</b>.</p>'],
        ['Gradient', '<p>The gradient (slope) of the line through A(x₁, y₁) and B(x₂, y₂) is <b>m = (y₂ − y₁) ÷ (x₂ − x₁)</b>.</p><p>Through (1, 2) and (4, 11): m = (11 − 2) ÷ (4 − 1) = 3. A positive gradient rises to the right, a negative one falls; a horizontal line has gradient 0.</p>'],
        ['Equation of a straight line', '<p><b>y = mx + c</b>, where m is the gradient and c is the y-intercept. y = 2x + 1 has gradient 2 and crosses the y-axis at (0, 1).</p><p>Through a point (x₁, y₁) with gradient m: y − y₁ = m(x − x₁).</p>'],
        ['Drawing a line graph', '<p>Make a table of values, plot the points and join them with a ruler. For y = 2x + 1: x = −1, 0, 1, 2 gives y = −1, 1, 3, 5.</p><p>Open the <b>Working area</b> and type an equation in “Plot” to see it drawn on graph paper.</p>']
      ],
      quiz: [
        ['In which quadrant is the point (−3, 4)?', ['First', 'Second', 'Third', 'Fourth'], 1, 'x negative, y positive: second quadrant.'],
        ['The gradient of the line through (2, 5) and (6, 13) is…', ['2', '½', '8', '4'], 0, '(13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2.'],
        ['The y-intercept of y = −3x + 7 is…', ['−3', '7', '3', '−7'], 1, 'In y = mx + c, c = 7.'],
        ['Which point lies on y = 4x − 2?', ['(1, 3)', '(2, 6)', '(0, 2)', '(3, 12)'], 1, '4(2) − 2 = 6.'],
        ['A horizontal line has gradient…', ['1', 'undefined', '0', '−1'], 2, 'y does not change, so the rise is 0.']
      ],
      asg: ['Find the gradient and the equation of the line through P(−2, 3) and Q(4, −9).', 'Copy and complete a table of values for y = 3 − 2x for x from −2 to 3. Draw the graph in the working area and read off x when y = 0.', 'Show that the points A(1, 1), B(3, 5) and C(5, 9) lie on one straight line.']
    }
  ]
});

HL.courses.push({
  id: 'math2', subject: 'math', form: 2, title: 'Basic Mathematics, Form Two',
  topics: [
    {
      id: 'rates', icon: 'speed', title: 'Rates and variations', sims: [], board: { grid: 'graph' },
      blurb: 'Rates, direct, inverse, joint and partial variation.',
      notes: [
        ['Rates', '<p>A rate compares two quantities of <b>different</b> kinds: speed in km/h, price in TSh per kg, flow in litres per minute. A car covering 180 km in 2.5 h has average speed 180 ÷ 2.5 = <b>72 km/h</b>.</p><p>Exchange rates: if 1 US$ = TSh 2 600, then US$ 150 = TSh 390 000.</p>'],
        ['Direct and inverse variation', '<p><b>Direct:</b> y ∝ x, so y = kx. If y = 12 when x = 4, then k = 3 and y = 3x.</p><p><b>Inverse:</b> y ∝ 1/x, so y = k/x. If y = 6 when x = 4, k = 24 and y = 24/x.</p><p>Variation can be with powers: y ∝ x² gives y = kx².</p>'],
        ['Joint and partial variation', '<p><b>Joint:</b> y varies as x and z together: y = kxz, or y = kx/z.</p><p><b>Partial:</b> y is partly constant and partly varies: y = a + bx. A taxi charging a fixed fee plus a charge per km is partial variation. Use two pairs of values to find a and b.</p>']
      ],
      quiz: [
        ['A tap fills a 600-litre tank in 40 minutes. Its rate is…', ['15 L/min', '24 L/min', '0.067 L/min', '640 L/min'], 0, '600 ÷ 40 = 15 litres per minute.'],
        ['y varies directly as x and y = 20 when x = 5. Find y when x = 8.', ['32', '28', '12.5', '40'], 0, 'k = 4, so y = 4 × 8 = 32.'],
        ['y varies inversely as x and y = 9 when x = 4. Find y when x = 6.', ['13.5', '6', '4', '2.7'], 1, 'k = 36, y = 36 ÷ 6 = 6.'],
        ['If y ∝ x² and x is doubled, y is…', ['doubled', 'halved', 'multiplied by 4', 'unchanged'], 2, '(2x)² = 4x².'],
        ['C = a + bn. C = 5 000 when n = 2 and C = 8 000 when n = 5. Find b.', ['1 000', '1 500', '3 000', '2 500'], 0, 'Subtract: 3b = 3 000, b = 1 000.']
      ],
      asg: ['A bus leaves Dodoma at 7:20 a.m. and reaches Dar es Salaam, 450 km away, at 1:50 p.m. Find its average speed.', 'The time t to dig a trench varies inversely as the number of workers n. If 8 workers take 15 days, find (a) the equation connecting t and n (b) the time 12 workers take.', 'The cost C of a school trip is partly fixed and partly varies with the number of students n. For 30 students C = TSh 450 000; for 50 students C = TSh 650 000. Find the cost for 42 students.']
    },
    {
      id: 'congruence', icon: 'triangle', title: 'Congruence', sims: [], board: { grid: 'dots' },
      blurb: 'Congruent figures, postulates and theorems, and proving triangles congruent.',
      notes: [
        ['Congruent figures', '<p>Two figures are <b>congruent</b> if they have exactly the same shape and size: one fits exactly on the other. We write △ABC ≅ △PQR, matching corresponding vertices in order.</p>'],
        ['Tests for congruent triangles', '<ul><li><b>SSS:</b> three sides equal.</li><li><b>SAS:</b> two sides and the included angle equal.</li><li><b>ASA</b> (or AAS): two angles and a corresponding side equal.</li><li><b>RHS:</b> right angle, hypotenuse and one other side equal.</li></ul><p>SSA (two sides and a non-included angle) is <b>not</b> a test.</p>'],
        ['Writing a proof', '<p>State what is given and what is to be proved, then give each step with a reason: “AB = AC (given)”, “∠BAD = ∠CAD (AD bisects ∠A)”, “AD is common”, so △ABD ≅ △ACD (SAS). Then corresponding parts are equal: BD = DC.</p>']
      ],
      quiz: [
        ['Which is NOT a valid test for congruent triangles?', ['SSS', 'SAS', 'SSA', 'RHS'], 2, 'Two sides and a non-included angle can give two different triangles.'],
        ['If △ABC ≅ △XYZ, which side equals BC?', ['XY', 'YZ', 'XZ', 'AC'], 1, 'B matches Y and C matches Z.'],
        ['Two right-angled triangles have equal hypotenuses and one other equal side. They are congruent by…', ['ASA', 'RHS', 'SSS', 'AAA'], 1, 'Right angle, Hypotenuse, Side.'],
        ['Triangles with all three angles equal are always…', ['congruent', 'similar', 'equal in area', 'right-angled'], 1, 'Equal angles give the same shape but not necessarily the same size.']
      ],
      asg: ['In the isosceles triangle PQR, PQ = PR and M is the midpoint of QR. Prove that △PQM ≅ △PRM and hence that PM is perpendicular to QR.', 'ABCD is a parallelogram. Prove that the diagonal AC divides it into two congruent triangles.', 'Draw two triangles that satisfy SSA but are not congruent. Use the working area to sketch them and explain the difference.']
    },
    {
      id: 'similarity', icon: 'similar', title: 'Similarity', sims: [], board: { grid: 'dots' },
      blurb: 'Similar figures, similar triangles, scale factors for lengths, areas and volumes.',
      notes: [
        ['Similar figures', '<p>Figures are <b>similar</b> if corresponding angles are equal and corresponding sides are in the same ratio, the <b>scale factor</b> k.</p>'],
        ['Similar triangles', '<p>Triangles are similar if (AAA) two angles are equal, (SSS) the three pairs of sides are in the same ratio, or (SAS) two sides are in the same ratio and the included angles are equal.</p><p>A line drawn parallel to one side of a triangle cuts off a smaller triangle similar to the whole.</p>'],
        ['Areas and volumes', '<p>If lengths are in the ratio k, areas are in the ratio <b>k²</b> and volumes in the ratio <b>k³</b>.</p><p>Two similar jugs have heights 10 cm and 15 cm (k = 1.5). If the small one holds 0.8 L, the large holds 0.8 × 1.5³ = <b>2.7 L</b>.</p>']
      ],
      quiz: [
        ['Two similar triangles have corresponding sides 4 cm and 10 cm. The ratio of their areas is…', ['2 : 5', '4 : 25', '8 : 125', '16 : 100'], 1, '(4/10)² = 4/25.'],
        ['A 1.5 m stick casts a 2 m shadow when a tree casts a 16 m shadow. The tree is…', ['12 m', '21.3 m', '10.7 m', '24 m'], 0, '1.5/2 = h/16, h = 12 m.'],
        ['Volumes of two similar cones are 8 : 27. The ratio of their heights is…', ['8 : 27', '2 : 3', '4 : 9', '64 : 729'], 1, 'Cube root: 2 : 3.'],
        ['Which pair of figures is always similar?', ['Two rectangles', 'Two circles', 'Two triangles', 'Two rhombuses'], 1, 'All circles have the same shape.']
      ],
      asg: ['In △ABC, DE is parallel to BC with D on AB and E on AC. AD = 4 cm, DB = 6 cm and DE = 5 cm. Find BC.', 'A map has scale 1 : 50 000. A farm on the map has area 6 cm². Find its real area in hectares.', 'Two similar water tanks have capacities 512 L and 1 000 L. The smaller is 1.6 m tall. Find the height of the larger.']
    },
    {
      id: 'algebra2', icon: 'xy', title: 'Algebra', sims: [], board: { grid: 'graph', plot: ['x^2-x-6'] },
      blurb: 'Binary operations, transposition of formulae, factorisation and quadratic equations.',
      notes: [
        ['Binary operations', '<p>A binary operation combines two numbers to give one. If a ∗ b = 2a + b², then 3 ∗ 4 = 6 + 16 = <b>22</b>. Check whether an operation is <b>commutative</b> (a ∗ b = b ∗ a).</p>'],
        ['Transposition of formulae', '<p>Make the required letter the subject by undoing operations in reverse order.</p><p>v = u + at ⇒ <b>t = (v − u) ÷ a</b>. &nbsp; A = πr² ⇒ <b>r = √(A/π)</b>.</p>'],
        ['Factorising quadratic expressions', '<p>For x² + bx + c, find two numbers with product c and sum b: x² + 5x + 6 = (x + 2)(x + 3).</p><p>For ax² + bx + c, find numbers with product ac and sum b, then split the middle term: 2x² + 7x + 3 = 2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = <b>(2x + 1)(x + 3)</b>.</p><p>Difference of two squares: a² − b² = (a − b)(a + b). Perfect squares: x² + 6x + 9 = (x + 3)².</p>'],
        ['Quadratic equations', '<ul><li><b>Factorisation:</b> x² − x − 6 = 0 ⇒ (x − 3)(x + 2) = 0 ⇒ x = 3 or x = −2.</li><li><b>Completing the square:</b> x² + 6x − 7 = 0 ⇒ (x + 3)² = 16 ⇒ x = 1 or −7.</li><li><b>Formula:</b> x = [−b ± √(b² − 4ac)] ÷ 2a.</li></ul><p>The roots are where the graph y = ax² + bx + c crosses the x-axis. The working area plots y = x² − x − 6 for you.</p>']
      ],
      quiz: [
        ['If a ∗ b = ab − a, find 5 ∗ 3.', ['10', '15', '12', '2'], 0, '5 × 3 − 5 = 10.'],
        ['Make r the subject of V = πr²h.', ['r = √(V/πh)', 'r = V/πh', 'r = √(Vπh)', 'r = (V/π)²h'], 0, 'r² = V/(πh), then take the square root.'],
        ['Factorise x² − 9x + 20.', ['(x − 4)(x − 5)', '(x + 4)(x + 5)', '(x − 2)(x − 10)', '(x − 4)(x + 5)'], 0, 'Product 20, sum −9: −4 and −5.'],
        ['Solve x² = 5x.', ['x = 5', 'x = 0 or 5', 'x = ±√5', 'x = −5'], 1, 'x² − 5x = 0 ⇒ x(x − 5) = 0.'],
        ['Factorise 4a² − 25.', ['(2a − 5)²', '(2a − 5)(2a + 5)', '(4a − 5)(a + 5)', '(2a + 5)²'], 1, 'Difference of two squares.'],
        ['The roots of 2x² + x − 3 = 0 are…', ['1 and −1.5', '−1 and 1.5', '3 and −1', '1 and 3'], 0, '(2x + 3)(x − 1) = 0.']
      ],
      asg: ['Make the letter in brackets the subject: (a) s = ut + ½at² (a) (b) T = 2π√(l/g) (l).', 'Factorise completely: (a) 6x² − 5x − 6 (b) 3x³ − 12x (c) 9p² − 30p + 25.', 'The product of two consecutive even numbers is 168. Form a quadratic equation and solve it to find the numbers. Check your answer by plotting the graph in the working area.']
    },
    {
      id: 'exponents', icon: 'power', title: 'Exponents and radicals', sims: [], board: { grid: 'lines' },
      blurb: 'Laws of exponents, exponential equations, fractional exponents and surds.',
      notes: [
        ['Laws of exponents', '<ul><li>aᵐ × aⁿ = aᵐ⁺ⁿ</li><li>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</li><li>(aᵐ)ⁿ = aᵐⁿ</li><li>a⁰ = 1 (a ≠ 0)</li><li>a⁻ⁿ = 1 ÷ aⁿ</li><li>(ab)ⁿ = aⁿbⁿ</li></ul><p>2⁵ × 2³ ÷ 2⁶ = 2² = 4.</p>'],
        ['Exponential equations', '<p>Write both sides with the same base, then equate powers: 9ˣ = 27 ⇒ 3²ˣ = 3³ ⇒ x = 3/2.</p>'],
        ['Fractional exponents', '<p>a^(1/n) = ⁿ√a and a^(m/n) = (ⁿ√a)ᵐ. So 8^(2/3) = (∛8)² = 4 and 16^(−3/4) = 1/8.</p>'],
        ['Radicals (surds)', '<p>Simplify by taking out square factors: √72 = √36 × √2 = 6√2. Like surds add: 3√5 + 2√5 = 5√5.</p><p><b>Rationalise</b> a denominator: 6/√3 = 6√3/3 = 2√3; 1/(2 + √3) = (2 − √3)/(4 − 3) = 2 − √3.</p>']
      ],
      quiz: [
        ['Simplify a⁷ × a⁻³ ÷ a².', ['a²', 'a⁸', 'a⁻²', 'a⁶'], 0, '7 − 3 − 2 = 2.'],
        ['Evaluate 27^(2/3).', ['9', '18', '6', '3'], 0, '∛27 = 3, 3² = 9.'],
        ['Solve 2ˣ⁺¹ = 32.', ['x = 4', 'x = 5', 'x = 16', 'x = 3'], 0, '32 = 2⁵, so x + 1 = 5.'],
        ['Simplify √50 + √18.', ['8√2', '√68', '2√17', '6√2'], 0, '5√2 + 3√2 = 8√2.'],
        ['Rationalise 10/√5.', ['2√5', '√5/2', '5√2', '10√5'], 0, '10√5/5 = 2√5.']
      ],
      asg: ['Simplify (a) (3x²y)³ ÷ 9x⁴y (b) (16/81)^(−3/4).', 'Solve: (a) 4ˣ = 1/64 (b) 3²ˣ − 10(3ˣ) + 9 = 0 (hint: let y = 3ˣ).', 'Simplify and rationalise: (a) √12 + √75 − √27 (b) (1 + √2)/(3 − √2).']
    },
    {
      id: 'logs', icon: 'log', title: 'Logarithms', sims: [], board: { grid: 'lines' },
      blurb: 'Standard form, logarithms, laws of logarithms and their use in calculation.',
      notes: [
        ['Standard form', '<p>Write a number as A × 10ⁿ with 1 ≤ A < 10: 45 600 = 4.56 × 10⁴; 0.000 32 = 3.2 × 10⁻⁴.</p>'],
        ['What a logarithm is', '<p>If aˣ = N then <b>logₐN = x</b>. log₂8 = 3 because 2³ = 8; log₁₀1000 = 3; logₐ1 = 0; logₐa = 1.</p>'],
        ['Laws of logarithms', '<ul><li>log(MN) = log M + log N</li><li>log(M/N) = log M − log N</li><li>log(Mⁿ) = n log M</li></ul><p>log 2 + log 50 = log 100 = 2. Solve 3ˣ = 20: x = log 20 ÷ log 3 ≈ 2.727.</p>'],
        ['Calculating with logarithms', '<p>Using tables or a calculator: to find 34.6 × 0.0812, add logs: 1.5391 + 2̄.9096 = 0.4487, antilog = <b>2.810</b>. Today we check with a calculator, but the method shows why the laws work.</p>']
      ],
      quiz: [
        ['Write 0.000 506 in standard form.', ['5.06 × 10⁻⁴', '5.06 × 10⁴', '50.6 × 10⁻⁵', '5.06 × 10⁻³'], 0, 'Move the decimal point 4 places right.'],
        ['log₃81 = ?', ['3', '4', '27', '9'], 1, '3⁴ = 81.'],
        ['log 5 + log 20 = ?', ['log 25', '2', '100', '1'], 1, 'log 100 = 2.'],
        ['Simplify log 8 ÷ log 2.', ['log 4', '3', '4', 'log 6'], 1, 'log 2³ ÷ log 2 = 3.'],
        ['If log x = 2.5, then x is about…', ['316', '250', '25', '3 162'], 0, '10^2.5 ≈ 316.2.']
      ],
      asg: ['Without a calculator, evaluate (a) log₂ 64 − log₃ 27 (b) 2 log 5 + log 4 (c) log 32 ÷ log 2.', 'Solve (a) logₓ 125 = 3 (b) log(x + 3) + log x = 1 (c) 5ˣ = 40, giving x to 3 decimal places.', 'Use logarithms to evaluate (47.3 × 0.0681) ÷ 2.15 correct to 3 significant figures. Show the log working, then check with a calculator.']
    },
    {
      id: 'sets', icon: 'venn', title: 'Sets', sims: [], board: { grid: 'none' },
      blurb: 'Types of sets, operations on sets and Venn diagrams.',
      notes: [
        ['Sets and their types', '<p>A set is a well-defined collection: A = {2, 4, 6, 8}. n(A) = 4 is the number of elements. Types: <b>empty</b> set ∅, <b>finite</b> and <b>infinite</b> sets, <b>equal</b> sets, <b>subsets</b> (B ⊂ A), and the <b>universal</b> set ξ.</p><p>A set with n elements has 2ⁿ subsets.</p>'],
        ['Operations', '<ul><li><b>Union</b> A ∪ B: in A or B (or both).</li><li><b>Intersection</b> A ∩ B: in both.</li><li><b>Complement</b> A′: in ξ but not in A.</li></ul>'],
        ['Venn diagrams', '<p>n(A ∪ B) = n(A) + n(B) − n(A ∩ B).</p><p>In a class of 40, 25 take Physics, 18 take Chemistry and 7 take neither. Then 33 take at least one, so both = 25 + 18 − 33 = <b>10</b>. Draw it in the working area: put 10 in the overlap first.</p>']
      ],
      quiz: [
        ['How many subsets has {a, b, c}?', ['3', '6', '8', '9'], 2, '2³ = 8, including ∅ and the set itself.'],
        ['If A = {1, 2, 3, 4} and B = {3, 4, 5}, A ∩ B = ?', ['{3, 4}', '{1, 2, 3, 4, 5}', '{1, 2}', '{5}'], 0, 'Elements in both sets.'],
        ['n(A) = 12, n(B) = 9, n(A ∩ B) = 4. Find n(A ∪ B).', ['21', '17', '25', '13'], 1, '12 + 9 − 4 = 17.'],
        ['The complement of A is…', ['elements in A and B', 'elements of ξ not in A', 'the empty set', 'elements in A only'], 1, 'A′ = ξ minus A.']
      ],
      asg: ['ξ = {1, 2, …, 12}, A = {multiples of 3}, B = {even numbers}. List A ∪ B, A ∩ B, A′ and (A ∪ B)′.', 'Of 60 Form Two students, 32 like football, 28 like netball and 10 like neither. Draw a Venn diagram in the working area and find how many like both.', 'Prove with a Venn diagram that (A ∪ B)′ = A′ ∩ B′.']
    },
    {
      id: 'trig2', icon: 'angle', title: 'Trigonometry', sims: [], board: { grid: 'dots' },
      blurb: 'Sine, cosine and tangent, special angles, angles of elevation and depression.',
      notes: [
        ['Trigonometric ratios', '<p>In a right-angled triangle with angle θ: <b>sin θ = opposite/hypotenuse</b>, <b>cos θ = adjacent/hypotenuse</b>, <b>tan θ = opposite/adjacent</b> (SOH CAH TOA).</p>'],
        ['Special angles', '<p>sin 30° = ½, cos 30° = √3/2, tan 30° = 1/√3; sin 45° = cos 45° = 1/√2, tan 45° = 1; sin 60° = √3/2, cos 60° = ½, tan 60° = √3.</p><p>Also tan θ = sin θ / cos θ and sin²θ + cos²θ = 1.</p>'],
        ['Any angle', '<p>Measure angles anticlockwise from the positive x-axis. Sin is positive in the 1st and 2nd quadrants, cos in the 1st and 4th, tan in the 1st and 3rd. sin 150° = sin 30° = ½; cos 120° = −cos 60° = −½.</p>'],
        ['Elevation and depression', '<p>The angle of <b>elevation</b> is measured up from the horizontal; the angle of <b>depression</b> down from the horizontal. From 30 m from a flagpole, the top is at elevation 35°: height = 30 tan 35° ≈ <b>21.0 m</b>.</p>']
      ],
      quiz: [
        ['In a right triangle, opposite = 5 and hypotenuse = 13. sin θ = ?', ['5/12', '5/13', '12/13', '13/5'], 1, 'sin = opposite/hypotenuse.'],
        ['tan 45° = ?', ['0', '½', '1', '√3'], 2, 'Opposite equals adjacent.'],
        ['cos 60° = ?', ['½', '√3/2', '1', '1/√2'], 0, 'Special angle.'],
        ['If sin θ = 0.6 and θ is acute, cos θ = ?', ['0.4', '0.8', '0.75', '1.6'], 1, 'cos² = 1 − 0.36 = 0.64.'],
        ['A ladder 6 m long makes 60° with the ground. How high up the wall does it reach?', ['3 m', '5.2 m', '6.9 m', '3.5 m'], 1, '6 sin 60° ≈ 5.2 m.']
      ],
      asg: ['Without tables, evaluate sin 30° cos 60° + cos 30° sin 60°.', 'From the top of a 40 m cliff, the angle of depression of a boat is 25°. How far is the boat from the foot of the cliff? Draw the diagram in the working area.', 'Find all angles between 0° and 360° for which (a) sin x = ½ (b) cos x = −0.5.']
    }
  ]
});
