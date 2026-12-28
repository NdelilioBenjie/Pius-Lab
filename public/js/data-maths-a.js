/* Pius-Lab lesson content: Advanced Mathematics, Form Five and Form Six (TIE textbook chapter order). */
window.HL = window.HL || {};
HL.courses = HL.courses || [];
HL.courses.push({
  id: 'math5', subject: 'math', form: 5, level: 'A', title: 'Advanced Mathematics, Form Five',
  topics: [
    {
      id: 'sets5', icon: 'venn', title: 'Sets', sims: [], board: { grid: 'none' },
      blurb: 'Set algebra, laws of sets, and counting with three sets.',
      notes: [
        ['Laws of set algebra', '<ul><li>Commutative: A ∪ B = B ∪ A; A ∩ B = B ∩ A.</li><li>Associative and distributive: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C).</li><li>De Morgan: (A ∪ B)′ = A′ ∩ B′; (A ∩ B)′ = A′ ∪ B′.</li><li>A − B = A ∩ B′.</li></ul><p>Use the laws to simplify expressions step by step, naming the law at each step.</p>'],
        ['Three sets', '<p>n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C).</p><p>In a Venn diagram, always fill the centre region first, then the pairwise overlaps, then the “only” regions.</p>']
      ],
      quiz: [
        ['By De Morgan’s law, (A ∩ B)′ = ?', ['A′ ∩ B′', 'A′ ∪ B′', 'A ∪ B', 'A − B'], 1, 'Complement of an intersection is the union of complements.'],
        ['A − B equals…', ['A ∩ B′', 'A′ ∩ B', 'A ∪ B′', 'B − A'], 0, 'Elements of A not in B.'],
        ['n(A) = 20, n(B) = 15, n(C) = 10, each pair shares 5, all three share 2. n(A ∪ B ∪ C) = ?', ['32', '30', '45', '27'], 0, '45 − 15 + 2 = 32.']
      ],
      asg: ['Simplify, giving the law used at each step: (A ∪ B) ∩ (A ∪ B′).', 'In a survey of 100 students, 45 study Physics, 50 Chemistry, 40 Mathematics; 15 study P and C, 20 C and M, 10 P and M, and 5 study all three. How many study none of the three?', 'Prove that A − (B ∪ C) = (A − B) ∩ (A − C).']
    },
    {
      id: 'logic', icon: 'logic', title: 'Logic', sims: [], board: { grid: 'lines' },
      blurb: 'Statements, connectives, truth tables, laws of logic, arguments and switching circuits.',
      notes: [
        ['Statements and connectives', '<p>A statement is either true or false. Connectives: negation ¬p, conjunction p ∧ q, disjunction p ∨ q, implication p → q, biconditional p ↔ q.</p><p>p → q is false only when p is true and q is false.</p>'],
        ['Truth tables and laws', '<p>A <b>tautology</b> is always true; a <b>contradiction</b> is always false. p → q ≡ ¬p ∨ q ≡ ¬q → ¬p (the contrapositive). De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q.</p>'],
        ['Arguments and circuits', '<p>An argument is valid if [(premises) → conclusion] is a tautology. Switching circuits: switches in series represent ∧, in parallel represent ∨.</p>']
      ],
      quiz: [
        ['p → q is false when…', ['p false, q true', 'p true, q false', 'both false', 'both true'], 1, 'Only true ⇒ false fails.'],
        ['The contrapositive of p → q is…', ['q → p', '¬p → ¬q', '¬q → ¬p', 'p ∧ ¬q'], 2, 'Logically equivalent to p → q.'],
        ['p ∨ ¬p is a…', ['contradiction', 'tautology', 'contingency', 'biconditional'], 1, 'Always true.'],
        ['Switches in parallel represent…', ['∧', '∨', '¬', '→'], 1, 'Current flows if either is closed.']
      ],
      asg: ['Construct a truth table for (p → q) ∧ (q → p) and show it is equivalent to p ↔ q.', 'Test the validity of the argument: If it rains, the match is cancelled. The match is not cancelled. Therefore it did not rain.', 'Draw a switching circuit for (p ∧ q) ∨ (¬p ∧ r) in the working area and simplify the expression if possible.']
    },
    {
      id: 'coordgeo1', icon: 'graph', title: 'Coordinate geometry I', sims: [], board: { grid: 'graph' },
      blurb: 'Ratio theorem, angle between lines, distance from a point to a line, and the circle.',
      notes: [
        ['Ratio theorem', '<p>The point dividing AB internally in the ratio m : n is ((nx₁ + mx₂)/(m + n), (ny₁ + my₂)/(m + n)). For external division, replace n by −n.</p>'],
        ['Angle between lines', '<p>tan θ = |(m₁ − m₂)/(1 + m₁m₂)|. Distance from (x₀, y₀) to ax + by + c = 0 is <b>|ax₀ + by₀ + c| / √(a² + b²)</b>.</p>'],
        ['The circle', '<p>Centre (a, b), radius r: (x − a)² + (y − b)² = r². General form x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius √(g² + f² − c). The tangent at a point is perpendicular to the radius there.</p>']
      ],
      quiz: [
        ['Centre of x² + y² − 6x + 4y − 3 = 0 is…', ['(3, −2)', '(−3, 2)', '(6, −4)', '(−6, 4)'], 0, '(−g, −f) with g = −3, f = 2.'],
        ['Its radius is…', ['4', '16', '√10', '3'], 0, '√(9 + 4 + 3) = 4.'],
        ['Distance from (1, 2) to 3x + 4y − 1 = 0 is…', ['2', '10', '1', '2.5'], 0, '|3 + 8 − 1|/5 = 2.']
      ],
      asg: ['Find the point dividing A(2, −3), B(8, 9) internally in the ratio 1 : 2 and externally in the ratio 3 : 1.', 'Find the acute angle between the lines 2x − y + 1 = 0 and x + 3y − 4 = 0.', 'Find the equation of the circle through (0, 0), (4, 0) and (0, 6), and the equation of the tangent at (4, 0).']
    },
    {
      id: 'functions5', icon: 'func', title: 'Functions', sims: [], board: { grid: 'graph', plot: ['(x+1)/(x-2)'] },
      blurb: 'Types of functions, composite and inverse functions, rational, exponential and logarithmic graphs.',
      notes: [
        ['Composite and inverse', '<p>(f∘g)(x) = f(g(x)). If f(x) = 2x + 1 and g(x) = x², then f(g(x)) = 2x² + 1 and g(f(x)) = (2x + 1)². A function has an inverse only if it is one-to-one on its domain.</p>'],
        ['Rational functions', '<p>For y = (x + 1)/(x − 2): vertical asymptote x = 2 (denominator zero), horizontal asymptote y = 1 (ratio of leading coefficients), x-intercept −1, y-intercept −½. Plot it in the working area.</p>'],
        ['Exponential and logarithmic functions', '<p>y = aˣ (a &gt; 0) passes through (0, 1); y = logₐx is its inverse, passing through (1, 0). y = eˣ and y = ln x are reflections in y = x.</p>'],
        ['Even, odd and periodic', '<p>Even: f(−x) = f(x) (symmetric about the y-axis). Odd: f(−x) = −f(x) (rotational symmetry about O). Periodic: f(x + T) = f(x).</p>']
      ],
      quiz: [
        ['f(x) = x + 3, g(x) = 2x. f(g(4)) = ?', ['11', '14', '8', '7'], 0, 'g(4) = 8, f(8) = 11.'],
        ['The vertical asymptote of y = 3/(x + 5) is…', ['x = 5', 'x = −5', 'y = 0', 'x = 3'], 1, 'Denominator zero at x = −5.'],
        ['Which function is odd?', ['x²', 'cos x', 'x³', '|x|'], 2, '(−x)³ = −x³.'],
        ['The inverse of y = eˣ is…', ['y = ln x', 'y = e⁻ˣ', 'y = 1/eˣ', 'y = log x²'], 0, 'Natural logarithm.']
      ],
      asg: ['Given f(x) = (2x − 1)/(x + 3), find f⁻¹(x), and state the values excluded from the domain and range of f.', 'Sketch y = (x² − 4)/(x² − 1), showing intercepts and asymptotes. Check with the plotter.', 'Show that f(x) = x/(x² + 1) is odd, and find its maximum value.']
    },
    {
      id: 'algebra5', icon: 'xy', title: 'Algebra', sims: [], board: { grid: 'lines' },
      blurb: 'Series and induction, binomial theorem, partial fractions, polynomials, inequalities and matrices.',
      notes: [
        ['Series and induction', '<p>Σr = n(n + 1)/2, Σr² = n(n + 1)(2n + 1)/6, Σr³ = [n(n + 1)/2]². Mathematical induction: prove for n = 1, assume for n = k, then prove for n = k + 1.</p>'],
        ['Binomial theorem', '<p>(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ. For any real n and |x| &lt; 1: (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + … So √1.02 ≈ 1 + 0.01 − 0.00005 = 1.00995.</p>'],
        ['Partial fractions', '<p>(5x + 1)/[(x + 1)(x − 1)] = A/(x + 1) + B/(x − 1). Put x = 1: 6 = 2B, B = 3; x = −1: −4 = −2A, A = 2.</p>'],
        ['Polynomials and remainders', '<p>Remainder theorem: f(x) ÷ (x − a) leaves remainder f(a). Factor theorem: (x − a) is a factor if f(a) = 0. Sum of roots of ax² + bx + c = 0 is −b/a; product is c/a.</p>']
      ],
      quiz: [
        ['Σ r from 1 to 20 = ?', ['210', '200', '420', '190'], 0, '20 × 21 / 2.'],
        ['The coefficient of x² in (1 + 2x)⁵ is…', ['10', '40', '20', '80'], 1, '⁵C₂ × 4 = 40.'],
        ['Remainder when x³ − 2x + 5 is divided by x − 2…', ['9', '5', '1', '13'], 0, '8 − 4 + 5 = 9.'],
        ['Sum of roots of 2x² − 7x + 3 = 0…', ['7/2', '3/2', '−7/2', '7'], 0, '−b/a.']
      ],
      asg: ['Prove by induction that Σ r(r + 1) from r = 1 to n = n(n + 1)(n + 2)/3.', 'Expand (1 − 3x)^(−1/3) up to the term in x³ and state the range of x for which it is valid.', 'Express (3x² + 2x + 1)/[(x − 1)(x² + 1)] in partial fractions.']
    },
    {
      id: 'trig5', icon: 'angle', title: 'Trigonometry', sims: [], board: { grid: 'graph', plot: ['sin(x)', 'cos(x)'] },
      blurb: 'Radians, identities, compound and multiple angles, R-formula and trigonometric equations.',
      notes: [
        ['Radian measure', '<p>π rad = 180°. Arc length s = rθ, sector area = ½r²θ (θ in radians).</p>'],
        ['Identities', '<p>sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ. Double angles: sin 2A = 2 sin A cos A; cos 2A = cos²A − sin²A = 1 − 2 sin²A; tan 2A = 2 tan A/(1 − tan²A).</p>'],
        ['R-formula', '<p>a sin θ + b cos θ = R sin(θ + α), where R = √(a² + b²) and tan α = b/a. Its maximum is R. So 3 sin θ + 4 cos θ has maximum 5.</p>'],
        ['General solutions', '<p>sin θ = sin α ⇒ θ = nπ + (−1)ⁿα; cos θ = cos α ⇒ θ = 2nπ ± α; tan θ = tan α ⇒ θ = nπ + α.</p>']
      ],
      quiz: [
        ['120° in radians is…', ['2π/3', '3π/4', 'π/3', '5π/6'], 0, '120 × π/180.'],
        ['cos 2A in terms of sin A is…', ['1 − 2 sin²A', '2 sin²A − 1', '1 + 2 sin²A', '2 sin A cos A'], 0, 'Double angle formula.'],
        ['The maximum of 5 sin θ − 12 cos θ is…', ['13', '17', '7', '5'], 0, '√(25 + 144).'],
        ['1 + tan²θ = ?', ['sec²θ', 'cosec²θ', 'cos²θ', 'cot²θ'], 0, 'Divide sin² + cos² = 1 by cos².']
      ],
      asg: ['Prove that (1 − cos 2θ)/sin 2θ = tan θ.', 'Express 3 cos θ + 4 sin θ in the form R cos(θ − α) and solve 3 cos θ + 4 sin θ = 2 for 0° ≤ θ ≤ 360°.', 'Find the general solution of 2 sin²x − 3 cos x = 0.']
    },
    {
      id: 'lp5', icon: 'region', title: 'Linear programming', sims: [], board: { grid: 'graph' },
      blurb: 'Formulating optimisation problems, graphical solution and the transportation problem.',
      notes: [
        ['Formulation', '<p>Decision variables, constraints from limited resources, non-negativity, and a linear objective function to maximise or minimise.</p>'],
        ['Graphical method', '<p>Plot the constraints, find the feasible region, and evaluate the objective at the corner points, or use an iso-profit line.</p>'],
        ['Transportation problem', '<p>Goods go from sources to destinations at least cost. With two sources and three destinations, let x and y be amounts from the first source to two destinations; every other route is written in terms of x and y, all must be ≥ 0, and the total cost is minimised.</p>']
      ],
      quiz: [
        ['In a transportation problem with 2 sources and 3 destinations, the number of independent variables is…', ['2', '3', '5', '6'], 0, 'The rest follow from supply and demand.'],
        ['An iso-profit line is moved…', ['parallel to itself', 'through the origin only', 'at right angles', 'along the x-axis'], 0, 'All iso-profit lines have the same gradient.'],
        ['If the feasible region is empty, the problem is…', ['unbounded', 'infeasible', 'optimal', 'degenerate'], 1, 'No point satisfies all constraints.']
      ],
      asg: ['Two depots A (40 t) and B (60 t) supply three schools needing 30, 45 and 25 t of maize. Costs per tonne (TSh 000): A→1: 5, A→2: 8, A→3: 6; B→1: 7, B→2: 4, B→3: 9. Formulate and solve for minimum cost.', 'Sketch the feasible region for question 1 in the working area.', 'Explain what happens when the objective function is parallel to one edge of the feasible region.']
    },
    {
      id: 'diff', icon: 'tangent', title: 'Differentiation', sims: [], board: { grid: 'graph', plot: ['x^3-3*x'] },
      blurb: 'Limits, first principles, rules of differentiation, rates of change and stationary points.',
      notes: [
        ['First principles', '<p>f′(x) = lim (h → 0) [f(x + h) − f(x)] / h. For f(x) = x²: [(x + h)² − x²]/h = 2x + h → 2x.</p>'],
        ['Rules', '<ul><li>d/dx (xⁿ) = nxⁿ⁻¹; d/dx (eˣ) = eˣ; d/dx (ln x) = 1/x; d/dx (sin x) = cos x; d/dx (cos x) = −sin x.</li><li>Product: (uv)′ = u′v + uv′. Quotient: (u/v)′ = (u′v − uv′)/v².</li><li>Chain: dy/dx = dy/du × du/dx.</li></ul>'],
        ['Applications', '<p>Stationary points where dy/dx = 0; d²y/dx² &gt; 0 gives a minimum, &lt; 0 a maximum. For y = x³ − 3x: y′ = 3x² − 3 = 0 at x = ±1; maximum (−1, 2), minimum (1, −2). Plot it to check.</p><p>Small changes: δy ≈ (dy/dx) δx. Rates of change: dV/dt = dV/dr × dr/dt.</p>']
      ],
      quiz: [
        ['d/dx (4x³ − 2x) = ?', ['12x² − 2', '12x² − 2x', '4x² − 2', '12x³'], 0, 'Power rule.'],
        ['d/dx (sin 3x) = ?', ['3 cos 3x', 'cos 3x', '−3 cos 3x', '3 sin 3x'], 0, 'Chain rule.'],
        ['d/dx (x eˣ) = ?', ['eˣ(x + 1)', 'x eˣ', 'eˣ', 'eˣ(x − 1)'], 0, 'Product rule.'],
        ['If d²y/dx² < 0 at a stationary point, it is a…', ['minimum', 'maximum', 'point of inflexion', 'root'], 1, 'Curve bends downwards.']
      ],
      asg: ['Differentiate from first principles: f(x) = 1/x.', 'Find dy/dx: (a) y = (2x + 1)⁴ (b) y = x² ln x (c) y = sin x/(1 + cos x).', 'An open box is made from a 24 cm square sheet by cutting equal squares from the corners. Find the size of square that gives the largest volume.']
    },
    {
      id: 'integ', icon: 'integral', title: 'Integration', sims: [], board: { grid: 'graph', plot: ['4-x^2'] },
      blurb: 'Integration as anti-differentiation, techniques, definite integrals, areas and volumes.',
      notes: [
        ['Standard integrals', '<p>∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫1/x dx = ln|x| + C; ∫eᵃˣ dx = eᵃˣ/a + C; ∫sin ax dx = −cos ax/a + C.</p>'],
        ['Techniques', '<p><b>Substitution</b>, <b>integration by parts</b> ∫u dv = uv − ∫v du, and <b>partial fractions</b> for rational functions.</p>'],
        ['Areas and volumes', '<p>Area under y = f(x) from a to b: ∫ₐᵇ f(x) dx. Area under y = 4 − x² between −2 and 2 is [4x − x³/3] = 32/3.</p><p>Volume of revolution about the x-axis: V = π∫ y² dx.</p>']
      ],
      quiz: [
        ['∫ 6x² dx = ?', ['2x³ + C', '12x + C', '6x³ + C', '3x³ + C'], 0, '6x³/3.'],
        ['∫₀¹ eˣ dx = ?', ['e − 1', 'e', '1', 'e + 1'], 0, '[eˣ] from 0 to 1.'],
        ['∫ x cos x dx uses…', ['substitution', 'by parts', 'partial fractions', 'the chain rule'], 1, 'Product of a polynomial and a trig function.'],
        ['∫ 1/(2x) dx = ?', ['½ ln|x| + C', 'ln|2x| + C', '2 ln|x| + C', '1/x² + C'], 0, 'Constant ½ comes out.']
      ],
      asg: ['Find (a) ∫ x(x² + 1)⁵ dx (b) ∫ x eˣ dx (c) ∫ 1/(x² − 1) dx.', 'Find the area enclosed between y = x² and y = 2x + 3.', 'The region under y = √x from x = 0 to x = 4 is rotated about the x-axis. Find the volume generated.']
    }
  ]
});

HL.courses.push({
  id: 'math6', subject: 'math', form: 6, level: 'A', title: 'Advanced Mathematics, Form Six',
  topics: [
    {
      id: 'coordgeo2', icon: 'conic', title: 'Coordinate geometry II', sims: [], board: { grid: 'graph' },
      blurb: 'Conic sections: parabola, ellipse and hyperbola, with parametric forms.',
      notes: [
        ['Conics', '<p>A conic is the locus of a point whose distance from a focus is e times its distance from a directrix. e = 1: parabola; e &lt; 1: ellipse; e &gt; 1: hyperbola.</p>'],
        ['Standard forms', '<ul><li>Parabola y² = 4ax: focus (a, 0), directrix x = −a, parametric (at², 2at).</li><li>Ellipse x²/a² + y²/b² = 1: b² = a²(1 − e²), parametric (a cos θ, b sin θ).</li><li>Hyperbola x²/a² − y²/b² = 1: b² = a²(e² − 1), asymptotes y = ±(b/a)x. Rectangular hyperbola xy = c².</li></ul>'],
        ['Tangents and normals', '<p>Tangent to y² = 4ax at (at², 2at): ty = x + at². Normal: y + tx = 2at + at³.</p>']
      ],
      quiz: [
        ['The focus of y² = 12x is…', ['(3, 0)', '(12, 0)', '(0, 3)', '(4, 0)'], 0, '4a = 12, a = 3.'],
        ['An ellipse has eccentricity…', ['e = 1', 'e > 1', '0 < e < 1', 'e = 0 only'], 2, 'Ellipse: e < 1.'],
        ['Asymptotes of x²/9 − y²/16 = 1 are…', ['y = ±4x/3', 'y = ±3x/4', 'y = ±16x/9', 'y = ±x'], 0, '±(b/a)x.']
      ],
      asg: ['Find the focus, directrix and the equation of the tangent at t = 2 for the parabola y² = 8x.', 'For the ellipse 9x² + 25y² = 225, find a, b, the eccentricity and the foci.', 'Show that the line y = mx + c touches x²/a² − y²/b² = 1 if c² = a²m² − b².']
    },
    {
      id: 'vectors6', icon: 'vector', title: 'Vectors', sims: [], board: { grid: 'graph' },
      blurb: 'Vectors in three dimensions, scalar and vector products, lines and planes.',
      notes: [
        ['Products', '<p><b>Scalar (dot) product:</b> a·b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃. Perpendicular vectors have a·b = 0.</p><p><b>Vector (cross) product:</b> a × b is perpendicular to both, with magnitude |a||b| sin θ (the area of the parallelogram they form).</p>'],
        ['Lines and planes', '<p>Line: r = a + λd. Plane: r·n = d, or ax + by + cz = d with normal (a, b, c). The angle between a line and a plane uses sin θ = |d·n|/(|d||n|).</p>']
      ],
      quiz: [
        ['(2i + 3j − k)·(i − j + 2k) = ?', ['−3', '3', '1', '−1'], 0, '2 − 3 − 2 = −3.'],
        ['If a·b = 0 (non-zero vectors), they are…', ['parallel', 'perpendicular', 'equal', 'opposite'], 1, 'cos θ = 0.'],
        ['|a × b| equals…', ['|a||b| cos θ', '|a||b| sin θ', 'a·b', '|a| + |b|'], 1, 'Magnitude of the cross product.']
      ],
      asg: ['Find the angle between a = 2i − j + 2k and b = i + 2j − 2k.', 'Find the vector equation of the line through A(1, 2, −1) and B(3, −1, 4), and where it meets the plane x + y + z = 6.', 'Find the area of the triangle with vertices P(1, 0, 2), Q(3, 1, 0) and R(0, 2, 1).']
    },
    {
      id: 'hyperbolic', icon: 'func', title: 'Hyperbolic functions', sims: [], board: { grid: 'graph', plot: ['cosh(x)', 'sinh(x)'] },
      blurb: 'Definitions, identities, inverse hyperbolic functions, derivatives and integrals.',
      notes: [
        ['Definitions', '<p>sinh x = (eˣ − e⁻ˣ)/2, cosh x = (eˣ + e⁻ˣ)/2, tanh x = sinh x/cosh x. A hanging chain takes the shape y = a cosh(x/a).</p>'],
        ['Identities (Osborn’s rule)', '<p>cosh²x − sinh²x = 1. From a trigonometric identity, change sin² to −sinh²: 1 − tanh²x = sech²x; cosh 2x = cosh²x + sinh²x.</p>'],
        ['Inverses and calculus', '<p>sinh⁻¹x = ln(x + √(x² + 1)); cosh⁻¹x = ln(x + √(x² − 1)) for x ≥ 1. d/dx sinh x = cosh x; d/dx cosh x = sinh x; ∫ 1/√(x² + a²) dx = sinh⁻¹(x/a) + C.</p>']
      ],
      quiz: [
        ['cosh 0 = ?', ['0', '1', 'e', '½'], 1, '(1 + 1)/2.'],
        ['cosh²x − sinh²x = ?', ['0', '1', '−1', 'cosh 2x'], 1, 'Fundamental identity.'],
        ['d/dx (cosh x) = ?', ['sinh x', '−sinh x', 'cosh x', 'sech²x'], 0, 'No sign change, unlike cos.']
      ],
      asg: ['Prove that sinh 2x = 2 sinh x cosh x from the exponential definitions.', 'Solve 3 cosh x − sinh x = 3, giving answers as natural logarithms.', 'Find ∫ 1/√(x² + 9) dx and evaluate it from 0 to 4.']
    },
    {
      id: 'statistics', icon: 'chart', title: 'Statistics', sims: [], board: { grid: 'graph' },
      blurb: 'Grouped data, measures of central tendency and dispersion, and their interpretation.',
      notes: [
        ['Central tendency', '<p>Mean x̄ = Σfx/Σf. With an assumed mean A and coding d = (x − A)/c: x̄ = A + cΣfd/Σf. Median and quartiles from a cumulative frequency curve or by interpolation; mode from the modal class.</p>'],
        ['Dispersion', '<p>Range, interquartile range, variance s² = Σf(x − x̄)²/Σf = Σfx²/Σf − x̄², standard deviation s = √variance. Coefficient of variation = s/x̄ × 100%.</p>'],
        ['Skewness', '<p>Pearson’s coefficient = (mean − mode)/s. Positive skew: a long tail to the right.</p>']
      ],
      quiz: [
        ['Variance of 2, 4, 6, 8 is…', ['5', '20', '4', '√5'], 0, 'Mean 5; squared deviations 9 + 1 + 1 + 9 = 20; 20/4 = 5.'],
        ['The interquartile range is…', ['Q₃ − Q₁', 'max − min', 'Q₂ − Q₁', 'mean − median'], 0, 'Spread of the middle half.'],
        ['If every value is increased by 10, the standard deviation…', ['increases by 10', 'is unchanged', 'doubles', 'decreases'], 1, 'Spread does not change.']
      ],
      asg: ['Marks of 50 students: 0–19: 4, 20–39: 9, 40–59: 18, 60–79: 14, 80–99: 5. Find the mean and standard deviation using coding.', 'Draw the cumulative frequency curve for question 1 in the working area and estimate the median and interquartile range.', 'Compare the consistency of two classes with means 58 and 62 and standard deviations 12 and 18.']
    },
    {
      id: 'probability6', icon: 'dice', title: 'Probability', sims: [], board: { grid: 'lines' },
      blurb: 'Counting, conditional probability, Bayes’ theorem and probability distributions.',
      notes: [
        ['Counting', '<p>Permutations ⁿPᵣ = n!/(n − r)!; combinations ⁿCᵣ = n!/[r!(n − r)!].</p>'],
        ['Conditional probability', '<p>P(A | B) = P(A ∩ B)/P(B). Independent: P(A ∩ B) = P(A)P(B). Bayes: P(A | B) = P(B | A)P(A)/P(B).</p>'],
        ['Distributions', '<p><b>Binomial</b> B(n, p): P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ, mean np, variance np(1 − p). <b>Poisson</b>: P(X = r) = e⁻ᵐmʳ/r!. <b>Normal</b> N(μ, σ²): standardise with z = (x − μ)/σ.</p><p>Expected value E(X) = Σx P(x).</p>']
      ],
      quiz: [
        ['⁶C₂ = ?', ['15', '30', '12', '36'], 0, '6!/(2!4!) = 15.'],
        ['X ~ B(10, 0.3). E(X) = ?', ['3', '0.3', '2.1', '7'], 0, 'np.'],
        ['P(A) = 0.4, P(B) = 0.5, independent. P(A ∩ B) = ?', ['0.2', '0.9', '0.1', '0.45'], 0, '0.4 × 0.5.']
      ],
      asg: ['In how many ways can a committee of 3 girls and 2 boys be chosen from 7 girls and 5 boys?', 'A test detects a disease 95% of the time and gives a false positive 4% of the time. 2% of people have the disease. Find P(disease | positive).', 'Heights are N(160, 64) in cm. Find the probability that a student chosen at random is taller than 170 cm.']
    },
    {
      id: 'complex', icon: 'complex', title: 'Complex numbers', sims: [], board: { grid: 'graph' },
      blurb: 'Algebra of complex numbers, Argand diagram, polar form, De Moivre’s theorem and loci.',
      notes: [
        ['Algebra', '<p>i² = −1. z = a + bi; conjugate z̄ = a − bi; |z| = √(a² + b²). Divide by multiplying by the conjugate: (3 + 4i)/(1 − 2i) = (3 + 4i)(1 + 2i)/5 = (−5 + 10i)/5 = −1 + 2i.</p>'],
        ['Polar form', '<p>z = r(cos θ + i sin θ) = re^(iθ), with r = |z| and θ = arg z. Multiply: multiply moduli, add arguments.</p>'],
        ['De Moivre’s theorem', '<p>(cos θ + i sin θ)ⁿ = cos nθ + i sin nθ. Use it for powers, roots (the n nth roots are spaced 2π/n apart) and to express cos nθ in powers of cos θ.</p>'],
        ['Loci', '<p>|z − z₁| = r is a circle; |z − z₁| = |z − z₂| is the perpendicular bisector; arg(z − z₁) = α is a half-line.</p>']
      ],
      quiz: [
        ['(2 + 3i)(1 − i) = ?', ['5 + i', '−1 + i', '5 − i', '2 − 3i'], 0, '2 − 2i + 3i − 3i² = 5 + i.'],
        ['|−5 + 12i| = ?', ['13', '7', '17', '√119'], 0, '√(25 + 144).'],
        ['i¹⁰ = ?', ['1', '−1', 'i', '−i'], 1, 'i⁸ = 1, i² = −1.'],
        ['|z − 2| = 3 represents…', ['a line', 'a circle centre 2, radius 3', 'a half-line', 'a parabola'], 1, 'Distance from 2 is 3.']
      ],
      asg: ['Express z = 1 − i√3 in polar form and hence find z⁶.', 'Find the cube roots of 8i and show them on an Argand diagram in the working area.', 'Use De Moivre’s theorem to express cos 3θ in terms of cos θ.']
    },
    {
      id: 'diffeq', icon: 'tangent', title: 'Differential equations', sims: [], board: { grid: 'graph', plot: ['exp(-0.5*x)'] },
      blurb: 'Forming and solving first-order and second-order linear differential equations, with applications.',
      notes: [
        ['First order', '<p><b>Separable:</b> dy/dx = f(x)g(y) ⇒ ∫dy/g(y) = ∫f(x)dx. <b>Linear:</b> dy/dx + P(x)y = Q(x); multiply by the integrating factor e^(∫P dx).</p><p>Growth and decay: dN/dt = kN gives N = N₀e^(kt).</p>'],
        ['Second order, constant coefficients', '<p>a y″ + b y′ + c y = 0: solve the auxiliary equation am² + bm + c = 0.</p><ul><li>Real distinct roots: y = Ae^(m₁x) + Be^(m₂x).</li><li>Equal roots: y = (A + Bx)e^(mx).</li><li>Complex roots p ± qi: y = e^(px)(A cos qx + B sin qx).</li></ul><p>For a non-zero right side, add a particular integral.</p>']
      ],
      quiz: [
        ['The solution of dy/dx = 3y is…', ['y = Ae^(3x)', 'y = 3x + C', 'y = Ae^(x/3)', 'y = 3eˣ'], 0, 'Separable growth.'],
        ['Integrating factor for y′ + 2y/x = x is…', ['x²', 'e^(2x)', '2x', 'ln x'], 0, 'e^(2 ln x) = x².'],
        ['Auxiliary roots ±2i give…', ['A cos 2x + B sin 2x', 'Ae^(2x) + Be^(−2x)', '(A + Bx)e^(2x)', 'Ae^(2ix)'], 0, 'p = 0, q = 2.']
      ],
      asg: ['Solve dy/dx = (1 + y²)/(1 + x²) given y = 1 when x = 0.', 'Solve y″ − 5y′ + 6y = 2eˣ.', 'A body cools from 90 °C to 60 °C in 10 minutes in a room at 20 °C. Using Newton’s law of cooling, find its temperature after a further 10 minutes.']
    },
    {
      id: 'numerical', icon: 'iterate', title: 'Numerical methods', sims: [], board: { grid: 'graph', plot: ['x^3-2*x-5'] },
      blurb: 'Errors, locating roots, iteration, Newton–Raphson, and the trapezoidal and Simpson’s rules.',
      notes: [
        ['Errors', '<p>Absolute error = |true − approximate|; relative error = absolute error ÷ true value; percentage error = relative × 100%.</p>'],
        ['Roots of equations', '<p>If f(a) and f(b) have opposite signs, a root lies between a and b. <b>Newton–Raphson:</b> xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ). For x³ − 2x − 5 = 0 from x₀ = 2: x₁ = 2 − (−1)/10 = 2.1, x₂ ≈ 2.0946.</p>'],
        ['Numerical integration', '<p><b>Trapezoidal rule:</b> ∫ ≈ (h/2)[y₀ + 2(y₁ + … + yₙ₋₁) + yₙ]. <b>Simpson’s rule</b> (n even): (h/3)[y₀ + 4(odd) + 2(even) + yₙ].</p>']
      ],
      quiz: [
        ['f(1) = −2 and f(2) = 3. A root lies…', ['between 1 and 2', 'below 1', 'above 2', 'nowhere'], 0, 'Sign change.'],
        ['Simpson’s rule needs the number of strips to be…', ['odd', 'even', 'prime', 'any'], 1, 'It pairs strips.'],
        ['Newton–Raphson uses…', ['f and f′', 'only f', 'f″', 'the trapezium rule'], 0, 'Tangent line approximation.']
      ],
      asg: ['Show that x³ − 2x − 5 = 0 has a root between 2 and 3 and use Newton–Raphson to find it to 4 decimal places.', 'Use the trapezoidal rule with 6 strips to estimate ∫₀³ √(1 + x²) dx. Repeat with Simpson’s rule and compare.', 'Measured as 4.2 cm (true value 4.25 cm), find the absolute, relative and percentage errors.']
    }
  ]
});
