/* Pius-Lab lesson content: Basic Mathematics, Form Three and Form Four (TIE textbook chapter order). */
window.HL = window.HL || {};
HL.courses = HL.courses || [];
HL.courses.push({
  id: 'math3', subject: 'math', form: 3, title: 'Basic Mathematics, Form Three',
  topics: [
    {
      id: 'relations', icon: 'arrows', title: 'Relations', sims: [], board: { grid: 'graph' },
      blurb: 'Ordered pairs, representing relations, domain, range and inverse relations.',
      notes: [
        ['What a relation is', '<p>A relation is a set of <b>ordered pairs</b> linking elements of one set to another. R = {(1, 2), (2, 4), (3, 6)} relates each number to its double.</p><p>The <b>domain</b> is the set of first elements, {1, 2, 3}; the <b>range</b> is the set of second elements, {2, 4, 6}.</p>'],
        ['Representing relations', '<p>A relation can be shown as a list of pairs, an <b>arrow diagram</b>, a <b>graph</b> on the Cartesian plane, or a rule such as y = 2x or y &gt; x + 1. An inequality relation is shown by shading a region, with a dashed boundary for &lt; or &gt; and a solid one for ≤ or ≥.</p>'],
        ['Inverse of a relation', '<p>Swap the elements of each pair: R⁻¹ = {(2, 1), (4, 2), (6, 3)}. For a rule, swap x and y and make y the subject: y = 2x + 1 has inverse y = (x − 1)/2. The graph of R⁻¹ is the reflection of R in the line y = x.</p>']
      ],
      quiz: [
        ['The domain of {(2, 5), (3, 7), (4, 9)} is…', ['{5, 7, 9}', '{2, 3, 4}', '{2, 5}', '{9}'], 1, 'The first elements.'],
        ['The inverse of y = 3x − 6 is…', ['y = (x + 6)/3', 'y = 3x + 6', 'y = x/3 − 6', 'y = 6 − 3x'], 0, 'Swap: x = 3y − 6 ⇒ y = (x + 6)/3.'],
        ['The graph of a relation and its inverse are reflections in…', ['the x-axis', 'the y-axis', 'the line y = x', 'the origin'], 2, 'Swapping x and y reflects in y = x.'],
        ['For the region y < 2x, the boundary line is drawn…', ['solid', 'dashed', 'not at all', 'thick and shaded'], 1, 'Points on the line are not included.']
      ],
      asg: ['A = {1, 2, 3, 4}. List the relation R = {(x, y): y = x² − 1, x ∈ A}, its domain, range and inverse.', 'Sketch the region y ≥ x − 2 and y < 4 in the working area. Use dashed and solid lines correctly.', 'Find the inverse of y = (2x − 3)/5 and check it with x = 4.']
    },
    {
      id: 'functions', icon: 'func', title: 'Functions', sims: [], board: { grid: 'graph', plot: ['x^2-2*x-3'] },
      blurb: 'Functions, notation, inverse functions, quadratic and step functions and their graphs.',
      notes: [
        ['What a function is', '<p>A function is a relation in which <b>every element of the domain has exactly one image</b>. On a graph, a vertical line cuts a function at most once (the vertical line test).</p><p>Notation: f(x) = 2x + 3 means f(4) = 11.</p>'],
        ['Inverse functions', '<p>Only one-to-one functions have inverses. For f(x) = (x − 1)/4, write y = (x − 1)/4, swap: x = (y − 1)/4, so f⁻¹(x) = 4x + 1.</p>'],
        ['Quadratic functions', '<p>f(x) = ax² + bx + c draws a parabola. If a &gt; 0 it opens upwards (minimum); if a &lt; 0 it opens downwards (maximum). The turning point is at x = −b/(2a).</p><p>For f(x) = x² − 2x − 3: x = 1, f(1) = −4, so the minimum point is (1, −4); roots are x = −1 and 3.</p>'],
        ['Other functions', '<p><b>Step functions</b> (for example, postage charged per 100 g) jump between levels. <b>Absolute value</b> |x| makes a V shape. Plot any function in the working area to see its shape.</p>']
      ],
      quiz: [
        ['If f(x) = 3x² − 1, then f(−2) = ?', ['11', '−13', '35', '−11'], 0, '3(4) − 1 = 11.'],
        ['Which relation is NOT a function?', ['{(1, 2), (2, 3)}', '{(1, 2), (1, 3)}', '{(1, 5), (2, 5)}', '{(0, 0)}'], 1, '1 has two images.'],
        ['The inverse of f(x) = 2x − 8 is…', ['(x + 8)/2', '(x − 8)/2', '2x + 8', '½x − 8'], 0, 'Swap and solve.'],
        ['The turning point of y = x² − 6x + 5 is at x = …', ['3', '−3', '6', '5'], 0, '−b/(2a) = 6/2 = 3.'],
        ['y = −2x² + 4 has a…', ['minimum at (0, 4)', 'maximum at (0, 4)', 'minimum at (0, −2)', 'maximum at (4, 0)'], 1, 'a < 0 opens downwards.']
      ],
      asg: ['Given f(x) = x² − 4x and g(x) = 2x + 1, find (a) f(3) (b) g⁻¹(x) (c) the values of x for which f(x) = g(x).', 'Draw y = x² − 2x − 3 for −2 ≤ x ≤ 4 (the working area can plot it). From the graph find the roots, the turning point and the range of values of y.', 'A taxi charges TSh 3 000 for the first 2 km and TSh 1 000 for each further km or part of a km. Sketch this step function for 0 < d ≤ 6.']
    },
    {
      id: 'lp3', icon: 'region', title: 'Linear programming', sims: [], board: { grid: 'graph' },
      blurb: 'Linear inequalities, the feasible region and finding a maximum or minimum.',
      notes: [
        ['Forming inequalities', '<p>Turn each condition into an inequality. “A trader can buy at most 40 bags” gives x + y ≤ 40; “at least 10 of type A” gives x ≥ 10. Always include x ≥ 0 and y ≥ 0.</p>'],
        ['The feasible region', '<p>Draw each boundary line and shade away the <b>unwanted</b> side (or shade the wanted side, but be consistent). The region satisfying all inequalities is the <b>feasible region</b>.</p>'],
        ['The objective function', '<p>To maximise profit P = 300x + 500y, evaluate P at each corner (vertex) of the feasible region; the best value is always at a vertex. Alternatively, slide a <b>search line</b> 300x + 500y = k across the region.</p>']
      ],
      quiz: [
        ['“The number of buses x must be at least 3” is written…', ['x ≤ 3', 'x > 3', 'x ≥ 3', 'x < 3'], 2, 'At least means greater than or equal.'],
        ['The maximum of an objective function occurs…', ['at the origin', 'at a vertex of the feasible region', 'at the centre of the region', 'outside the region'], 1, 'Linear functions take extreme values at corners.'],
        ['Which point satisfies x + y ≤ 6 and x ≥ 2?', ['(1, 3)', '(3, 4)', '(2, 3)', '(5, 2)'], 2, '2 + 3 = 5 ≤ 6 and x = 2.'],
        ['The vertices of a region are (0, 0), (4, 0), (2, 3), (0, 4). Maximum of P = 3x + 2y is…', ['12', '8', '18', '10'], 0, '(4, 0) gives 12; (2, 3) gives 12 too; (0, 4) gives 8.']
      ],
      asg: ['A tailor makes shirts (x) and dresses (y). A shirt needs 2 m of cloth and a dress 3 m; she has 60 m. She makes at most 25 garments in total. Write the inequalities.', 'Draw the feasible region for question 1 in the working area and list its vertices.', 'Profit is TSh 4 000 per shirt and TSh 7 000 per dress. How many of each should she make to get the largest profit? What is that profit?']
    },
    {
      id: 'sequences', icon: 'sequence', title: 'Sequences and series', sims: [], board: { grid: 'lines' },
      blurb: 'Arithmetic and geometric progressions, their sums, and compound interest.',
      notes: [
        ['Arithmetic progressions (AP)', '<p>Each term adds a common difference d: 3, 7, 11, 15, … (d = 4).</p><p>nth term: <b>Tₙ = a + (n − 1)d</b>. Sum: <b>Sₙ = n/2 [2a + (n − 1)d]</b> = n/2 (a + l).</p><p>Sum of the first 20 terms of 3, 7, 11, …: 20/2 [6 + 19 × 4] = 10 × 82 = 820.</p>'],
        ['Geometric progressions (GP)', '<p>Each term is multiplied by a common ratio r: 2, 6, 18, 54, … (r = 3).</p><p><b>Tₙ = arⁿ⁻¹</b>; <b>Sₙ = a(rⁿ − 1)/(r − 1)</b> for r ≠ 1. If |r| &lt; 1 the sum to infinity is <b>S∞ = a/(1 − r)</b>.</p>'],
        ['Compound interest', '<p>Money grows as a GP. Amount after n years: <b>A = P(1 + R/100)ⁿ</b>. TSh 500 000 at 8% per year for 3 years: 500 000 × 1.08³ = <b>TSh 629 856</b>.</p>']
      ],
      quiz: [
        ['The 10th term of 5, 9, 13, … is…', ['41', '45', '40', '49'], 0, '5 + 9 × 4 = 41.'],
        ['The common ratio of 81, 27, 9, … is…', ['3', '⅓', '−3', '54'], 1, '27 ÷ 81 = ⅓.'],
        ['Sum of the first 10 natural numbers…', ['55', '50', '100', '45'], 0, '10/2 × (1 + 10) = 55.'],
        ['S∞ of 12 + 6 + 3 + … is…', ['24', '21', '18', 'infinite'], 0, '12 ÷ (1 − ½) = 24.'],
        ['TSh 100 000 at 10% compound interest for 2 years becomes…', ['TSh 120 000', 'TSh 121 000', 'TSh 110 000', 'TSh 122 000'], 1, '100 000 × 1.1² = 121 000.']
      ],
      asg: ['The 3rd term of an AP is 14 and the 8th term is 39. Find the first term, the common difference and the sum of the first 25 terms.', 'A GP has first term 4 and 4th term 108. Find the common ratio and the sum of the first 6 terms.', 'Mr Juma saves TSh 20 000 in January and increases his saving by TSh 5 000 every month. How much has he saved by the end of December? Compare with putting TSh 300 000 in a bank at 12% compound interest for one year.']
    },
    {
      id: 'circles', icon: 'circle', title: 'Circles', sims: [], board: { grid: 'dots' },
      blurb: 'Parts of a circle, arc length, sector area, circle theorems and tangents.',
      notes: [
        ['Parts and measures', '<p>Radius, diameter, chord, arc, sector, segment, tangent. Circumference C = 2πr; area A = πr².</p><p><b>Arc length</b> = θ/360 × 2πr; <b>sector area</b> = θ/360 × πr².</p>'],
        ['Angle theorems', '<ul><li>The angle at the centre is twice the angle at the circumference on the same arc.</li><li>Angles in the same segment are equal.</li><li>The angle in a semicircle is 90°.</li><li>Opposite angles of a cyclic quadrilateral add to 180°.</li></ul>'],
        ['Chords and tangents', '<ul><li>The perpendicular from the centre bisects a chord.</li><li>A tangent is perpendicular to the radius at the point of contact.</li><li>Tangents from an external point are equal in length.</li><li>Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.</li></ul>']
      ],
      quiz: [
        ['The angle at the centre is 110°. The angle at the circumference on the same arc is…', ['55°', '110°', '220°', '70°'], 0, 'Half the angle at the centre.'],
        ['The angle in a semicircle is…', ['45°', '90°', '180°', '60°'], 1, 'Theorem: angle in a semicircle.'],
        ['In a cyclic quadrilateral one angle is 75°. The opposite angle is…', ['75°', '105°', '115°', '285°'], 1, '180° − 75°.'],
        ['Arc length of a 90° sector of radius 14 cm (π = 22/7) is…', ['22 cm', '44 cm', '154 cm', '11 cm'], 0, '¼ × 2 × 22/7 × 14 = 22 cm.'],
        ['A tangent meets the radius at…', ['45°', '90°', '60°', '180°'], 1, 'Tangent ⟂ radius.']
      ],
      asg: ['A chord of length 16 cm is 6 cm from the centre of a circle. Find the radius.', 'Find the area of a sector of angle 72° in a circle of radius 10 cm, and the area of the minor segment cut off by its chord.', 'Prove that the angle subtended by an arc at the centre is twice the angle it subtends at the circumference. Draw the diagram in the working area.']
    }
  ]
});

HL.courses.push({
  id: 'math4', subject: 'math', form: 4, title: 'Basic Mathematics, Form Four',
  topics: [
    {
      id: 'coord4', icon: 'graph', title: 'Coordinate geometry', sims: [], board: { grid: 'graph', plot: ['-0.5*x+3', '2*x-2'] },
      blurb: 'Distance, midpoint, parallel and perpendicular lines.',
      notes: [
        ['Distance and midpoint', '<p>Distance between (x₁, y₁) and (x₂, y₂): <b>d = √[(x₂ − x₁)² + (y₂ − y₁)²]</b>. Midpoint: <b>((x₁ + x₂)/2, (y₁ + y₂)/2)</b>.</p><p>A(1, 2), B(7, 10): AB = √(36 + 64) = 10; midpoint (4, 6).</p>'],
        ['Parallel and perpendicular lines', '<p>Parallel lines have equal gradients: m₁ = m₂. Perpendicular lines have gradients whose product is −1: m₁m₂ = −1.</p><p>The line perpendicular to y = 2x − 2 through (2, 2) has gradient −½: y − 2 = −½(x − 2), so y = −½x + 3.</p>'],
        ['Perpendicular bisector', '<p>To find the perpendicular bisector of AB: find the midpoint, find the gradient of AB, take the negative reciprocal, and write the line through the midpoint.</p>']
      ],
      quiz: [
        ['The distance between (−2, 1) and (4, 9) is…', ['10', '14', '8', '√52'], 0, '√(36 + 64) = 10.'],
        ['The midpoint of (3, −4) and (7, 6) is…', ['(5, 1)', '(10, 2)', '(2, 5)', '(5, −1)'], 0, '((3+7)/2, (−4+6)/2).'],
        ['A line perpendicular to a line of gradient 3 has gradient…', ['3', '−3', '⅓', '−⅓'], 3, 'Product must be −1.'],
        ['Lines y = 4x + 1 and 2y = 8x − 5 are…', ['perpendicular', 'parallel', 'the same line', 'intersecting at (0, 1)'], 1, 'Both have gradient 4.']
      ],
      asg: ['Find the equation of the perpendicular bisector of the line joining P(2, −1) and Q(6, 5).', 'Show that the triangle with vertices A(1, 1), B(5, 3) and C(3, 7) is right-angled. Find its area.', 'Find the point where the lines 3x + y = 7 and x − 2y = 0 meet. Check by plotting both in the working area.']
    },
    {
      id: 'areas', icon: 'area', title: 'Areas and perimeters', sims: [], board: { grid: 'dots' },
      blurb: 'Perimeters and areas of triangles, quadrilaterals, regular polygons and circles.',
      notes: [
        ['Triangles', '<p>A = ½ × base × height. With two sides and the included angle: <b>A = ½ab sin C</b>. Hero’s formula: A = √[s(s − a)(s − b)(s − c)], where s is half the perimeter.</p>'],
        ['Quadrilaterals', '<ul><li>Rectangle: A = lw, P = 2(l + w).</li><li>Parallelogram: A = bh.</li><li>Trapezium: A = ½(a + b)h.</li><li>Rhombus or kite: A = ½d₁d₂.</li></ul>'],
        ['Regular polygons and circles', '<p>A regular n-sided polygon of side s and circumradius r has area <b>½nr² sin(360°/n)</b>. Circle: A = πr², C = 2πr.</p>']
      ],
      quiz: [
        ['Area of a triangle with sides 6 cm and 8 cm and included angle 30°…', ['12 cm²', '24 cm²', '48 cm²', '20.8 cm²'], 0, '½ × 6 × 8 × ½ = 12.'],
        ['Trapezium with parallel sides 7 and 11 cm and height 4 cm has area…', ['36 cm²', '72 cm²', '44 cm²', '30 cm²'], 0, '½ × 18 × 4 = 36.'],
        ['Hero’s formula needs…', ['two sides and an angle', 'three sides', 'base and height', 'two angles'], 1, 'Uses a, b, c and s.'],
        ['A rhombus has diagonals 10 cm and 24 cm. Its area is…', ['120 cm²', '240 cm²', '34 cm²', '60 cm²'], 0, '½ × 10 × 24.']
      ],
      asg: ['Use Hero’s formula to find the area of a triangle with sides 13 cm, 14 cm and 15 cm.', 'A regular hexagon has side 8 cm. Find its area.', 'A school compound is a rectangle 120 m by 80 m with a circular garden of diameter 20 m in the middle. Find the area left for playing and the cost of grassing it at TSh 2 500 per m².']
    },
    {
      id: 'solids', icon: 'cube', title: 'Three-dimensional figures', sims: [], board: { grid: 'dots' },
      blurb: 'Surface area and volume of prisms, pyramids, cylinders, cones and spheres; angles in solids.',
      notes: [
        ['Volumes', '<ul><li>Prism or cylinder: V = base area × height (cylinder πr²h).</li><li>Pyramid or cone: V = ⅓ × base area × height (cone ⅓πr²h).</li><li>Sphere: V = 4/3 πr³.</li></ul>'],
        ['Surface areas', '<ul><li>Cylinder: 2πr² + 2πrh.</li><li>Cone: πr² + πrl, where l is the slant height.</li><li>Sphere: 4πr².</li></ul>'],
        ['Angles in solids', '<p>The angle between a line and a plane is the angle between the line and its projection on the plane. In a cuboid 4 × 3 × 12, the diagonal is √(16 + 9 + 144) = 13, and it makes angle θ with the base where sin θ = 12/13.</p>']
      ],
      quiz: [
        ['Volume of a cylinder of radius 7 cm and height 10 cm (π = 22/7)…', ['1 540 cm³', '440 cm³', '220 cm³', '4 620 cm³'], 0, '22/7 × 49 × 10 = 1 540.'],
        ['A cone has the same base and height as a cylinder of volume 90 cm³. Its volume is…', ['30 cm³', '45 cm³', '90 cm³', '270 cm³'], 0, 'One third.'],
        ['Surface area of a sphere of radius 3 cm…', ['36π cm²', '12π cm²', '9π cm²', '27π cm²'], 0, '4π × 9.'],
        ['The space diagonal of a 3 × 4 × 12 cuboid is…', ['13', '19', '12.6', '15'], 0, '√(9 + 16 + 144) = 13.']
      ],
      asg: ['A water tank is a cylinder of diameter 2.8 m and height 3 m. How many litres does it hold? (1 m³ = 1 000 L)', 'A cone has radius 6 cm and slant height 10 cm. Find its height, volume and total surface area.', 'A pyramid VABCD has a square base of side 8 cm and vertex V 10 cm above the centre. Find the angle between VA and the base.']
    },
    {
      id: 'probability', icon: 'dice', title: 'Probability', sims: [], board: { grid: 'lines' },
      blurb: 'Experimental and theoretical probability, combined events and tree diagrams.',
      notes: [
        ['Probability of an event', '<p>P(E) = number of favourable outcomes ÷ total number of equally likely outcomes. 0 ≤ P ≤ 1; P(not E) = 1 − P(E).</p><p>Experimental probability = number of times E happened ÷ number of trials.</p>'],
        ['Combined events', '<p><b>Mutually exclusive</b> (cannot happen together): P(A or B) = P(A) + P(B).</p><p><b>Independent</b> (one does not affect the other): P(A and B) = P(A) × P(B).</p>'],
        ['Tree diagrams', '<p>Multiply along branches, add between outcomes. A bag has 3 red and 2 blue balls; two are taken without replacement. P(both red) = 3/5 × 2/4 = <b>3/10</b>.</p>']
      ],
      quiz: [
        ['A fair die is thrown. P(a number greater than 4) = ?', ['⅓', '½', '⅔', '⅙'], 0, '5 or 6: 2/6.'],
        ['P(rain) = 0.35. P(no rain) = ?', ['0.35', '0.65', '0.5', '1.35'], 1, '1 − 0.35.'],
        ['Two coins are tossed. P(two heads) = ?', ['½', '¼', '⅓', '¾'], 1, '½ × ½.'],
        ['A card is drawn from 52. P(a king or a queen) = ?', ['2/13', '1/13', '1/169', '4/13'], 0, '8/52.']
      ],
      asg: ['Two fair dice are thrown. Draw a table of outcomes in the working area and find the probability that (a) the sum is 8 (b) the sum is a prime number (c) both show the same number.', 'A box has 5 red, 4 green and 3 white pens. Two are picked without replacement. Draw a tree diagram and find P(two of the same colour).', 'Toss a coin 50 times (or simulate it) and record the number of heads. Compare the experimental probability with the theoretical one.']
    },
    {
      id: 'trig4', icon: 'angle', title: 'Trigonometry', sims: [], board: { grid: 'graph', plot: ['sin(x)'] },
      blurb: 'The unit circle, graphs of sine and cosine, sine and cosine rules, compound angles.',
      notes: [
        ['The unit circle and graphs', '<p>On a circle of radius 1, the point at angle θ is (cos θ, sin θ). y = sin x and y = cos x repeat every 360°, with values between −1 and 1. (The working area plots in radians: 2π ≈ 6.28 for a full turn.)</p>'],
        ['Sine and cosine rules', '<p><b>Sine rule:</b> a/sin A = b/sin B = c/sin C. Use it with two angles and a side, or two sides and a non-included angle.</p><p><b>Cosine rule:</b> a² = b² + c² − 2bc cos A. Use it with three sides, or two sides and the included angle.</p>'],
        ['Compound angles', '<p>sin(A ± B) = sin A cos B ± cos A sin B; cos(A ± B) = cos A cos B ∓ sin A sin B. So sin 75° = sin 45° cos 30° + cos 45° sin 30° = (√6 + √2)/4.</p>']
      ],
      quiz: [
        ['In △ABC, a = 7, b = 5, C = 60°. c² = ?', ['39', '74', '109', '35'], 0, '49 + 25 − 2 × 35 × ½ = 39.'],
        ['The maximum value of 3 sin x is…', ['1', '3', '−3', '0'], 1, 'sin x ≤ 1.'],
        ['cos(90° − θ) = ?', ['sin θ', 'cos θ', '−sin θ', 'tan θ'], 0, 'Complementary angles.'],
        ['Which rule do you use with three sides known?', ['Sine rule', 'Cosine rule', 'Pythagoras only', 'Area rule'], 1, 'Cosine rule gives an angle from three sides.']
      ],
      asg: ['In triangle PQR, PQ = 9 cm, QR = 11 cm and angle PQR = 48°. Find PR and the area of the triangle.', 'Two ships leave port at the same time on bearings 040° and 130°, at 20 km/h and 15 km/h. How far apart are they after 2 hours?', 'Without tables, find cos 15° and tan 105° in surd form.']
    },
    {
      id: 'vectors4', icon: 'vector', title: 'Vectors', sims: [], board: { grid: 'graph' },
      blurb: 'Vector notation, magnitude and direction, operations and position vectors.',
      notes: [
        ['Vectors and scalars', '<p>A vector has magnitude and direction (displacement, velocity, force). Write it as AB⃗, <b>a</b> or as a column (x, y). Magnitude |(3, 4)| = √(9 + 16) = 5.</p>'],
        ['Operations', '<p>Add column by column: (2, 1) + (−1, 4) = (1, 5). Multiply by a scalar: 3(2, −1) = (6, −3). AB⃗ = OB⃗ − OA⃗ (position vectors).</p>'],
        ['Unit vectors and direction', '<p>In terms of i and j, (3, 4) = 3i + 4j; the unit vector is (3i + 4j)/5. The direction makes angle tan⁻¹(4/3) ≈ 53.1° with the x-axis.</p>']
      ],
      quiz: [
        ['|−6i + 8j| = ?', ['10', '14', '2', '√28'], 0, '√(36 + 64).'],
        ['If A(1, 2) and B(4, 6), AB⃗ = ?', ['(3, 4)', '(5, 8)', '(−3, −4)', '(4, 3)'], 0, 'B − A.'],
        ['2(3, −1) − (1, 4) = ?', ['(5, −6)', '(7, −2)', '(5, 2)', '(6, −6)'], 0, '(6 − 1, −2 − 4).'],
        ['Two vectors are parallel if…', ['their magnitudes are equal', 'one is a scalar multiple of the other', 'they start at the origin', 'they are perpendicular'], 1, 'Parallel vectors: a = kb.']
      ],
      asg: ['Given a = 2i − 3j and b = −i + 5j, find |a + 2b| and the unit vector in the direction of a − b.', 'OABC is a parallelogram with OA⃗ = a and OC⃗ = c. M is the midpoint of AB. Express OM⃗ and CM⃗ in terms of a and c.', 'A boat heads due north at 12 km/h across a river flowing east at 5 km/h. Find its resultant speed and direction. Draw the vectors in the working area.']
    },
    {
      id: 'matrices', icon: 'matrix', title: 'Matrices and transformations', sims: [], board: { grid: 'graph' },
      blurb: 'Matrix operations, determinants, inverses, simultaneous equations and transformations.',
      notes: [
        ['Matrix operations', '<p>Add matrices of the same order element by element. Multiply row by column: (1 2; 3 4)(5; 6) = (17; 39). Matrix multiplication is generally <b>not commutative</b>.</p>'],
        ['Determinant and inverse', '<p>For M = (a b; c d): det M = ad − bc, and <b>M⁻¹ = 1/(ad − bc) × (d −b; −c a)</b>. If det M = 0 the matrix is singular and has no inverse.</p>'],
        ['Simultaneous equations', '<p>2x + y = 7, x − y = 2 is (2 1; 1 −1)(x; y) = (7; 2). det = −3, so (x; y) = −⅓(−1 −1; −1 2)(7; 2) = (3; 1).</p>'],
        ['Transformations', '<ul><li>Reflection in the x-axis: (1 0; 0 −1); in y = x: (0 1; 1 0).</li><li>Rotation by θ about O: (cos θ −sin θ; sin θ cos θ).</li><li>Enlargement by k about O: (k 0; 0 k). Area scale factor = |det|.</li></ul>']
      ],
      quiz: [
        ['det (3 2; 1 4) = ?', ['10', '14', '12', '11'], 0, '12 − 2.'],
        ['A matrix with determinant 0 is…', ['the identity', 'singular', 'symmetric', 'orthogonal'], 1, 'It has no inverse.'],
        ['The matrix for a rotation of 90° anticlockwise about O is…', ['(0 −1; 1 0)', '(0 1; −1 0)', '(1 0; 0 −1)', '(−1 0; 0 −1)'], 0, 'cos 90° = 0, sin 90° = 1.'],
        ['Under (2 0; 0 2), a shape of area 5 cm² has image area…', ['10 cm²', '20 cm²', '5 cm²', '25 cm²'], 1, '|det| = 4.']
      ],
      asg: ['Use the matrix method to solve 3x − 2y = 4 and 5x + y = 11.', 'Triangle A(1, 1), B(4, 1), C(1, 3) is reflected in the line y = x and then rotated 90° clockwise about O. Find the final coordinates and the single matrix for the combined transformation.', 'Find the inverse of M = (4 3; 2 2) and verify that MM⁻¹ = I.']
    },
    {
      id: 'lp4', icon: 'region', title: 'Linear programming', sims: [], board: { grid: 'graph' },
      blurb: 'Formulating and solving optimisation problems in production, transport and diet.',
      notes: [
        ['Formulating the problem', '<p>Define the variables clearly (x = number of …), write the <b>constraints</b> from each limited resource, add x, y ≥ 0, and write the <b>objective function</b> to maximise (profit) or minimise (cost).</p>'],
        ['Solving graphically', '<p>Draw the constraints, identify the feasible region and its vertices, then test the objective function at each vertex. When the answer must be whole numbers (buses, people), check nearby integer points.</p>'],
        ['Example', '<p>A school hires buses (60 seats, TSh 300 000) and minibuses (30 seats, TSh 180 000) for 420 people, with at most 9 drivers. Constraints: 60x + 30y ≥ 420, x + y ≤ 9. Minimise C = 300 000x + 180 000y. The best choice is 7 buses and 0 minibuses (TSh 2 100 000) — check the vertices yourself.</p>']
      ],
      quiz: [
        ['The function to be maximised or minimised is called the…', ['constraint', 'objective function', 'feasible region', 'boundary'], 1, 'It measures what we want to optimise.'],
        ['Why do we include x ≥ 0 and y ≥ 0?', ['Quantities cannot be negative', 'To make the graph smaller', 'They are always the answer', 'To find the gradient'], 0, 'Real quantities are non-negative.'],
        ['The optimum lies…', ['inside the region', 'at a vertex of the feasible region', 'on the x-axis only', 'at the origin'], 1, 'Linear objective, linear constraints.']
      ],
      asg: ['A farmer has 10 ha for maize and beans. Maize needs 3 workers per ha, beans 2; he has 24 workers. Profit is TSh 600 000/ha for maize and TSh 450 000/ha for beans. Formulate and solve to maximise profit.', 'Draw the feasible region for question 1 in the working area and mark the optimal point.', 'Write your own real-life linear programming problem from your school or home and solve it.']
    }
  ]
});
