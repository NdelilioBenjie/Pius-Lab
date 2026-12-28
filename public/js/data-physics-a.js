/* Pius-Lab lesson content: Physics, Form Five and Form Six (TIE textbook chapter order). */
window.HL = window.HL || {};
HL.courses = HL.courses || [];
HL.courses.push({
  id: 'phy5', subject: 'phy', form: 5, level: 'A', title: 'Physics, Form Five',
  topics: [
    {
      id: 'measure5', icon: 'ruler', title: 'Measurement', sims: ['caliper', 'pendulum'],
      blurb: 'Dimensional analysis, uncertainties and how errors combine.',
      notes: [
        ['Dimensions', '<p>Base dimensions: mass [M], length [L], time [T], current [I], temperature [θ]. Velocity has dimensions [LT⁻¹], force [MLT⁻²], energy [ML²T⁻²].</p><p>Uses: check that an equation is homogeneous, convert units, and derive the form of a relationship.</p>'],
        ['Deriving a relationship', '<p>Suppose the period T of a pendulum depends on mass m, length l and g: T = k mᵃ lᵇ gᶜ. Then [T] = [M]ᵃ[L]ᵇ[LT⁻²]ᶜ. Matching powers: a = 0, b + c = 0, −2c = 1, so c = −½, b = ½ and <b>T = k√(l/g)</b> (experiment gives k = 2π).</p>'],
        ['Uncertainties', '<p>Absolute uncertainty Δx; fractional Δx/x; percentage Δx/x × 100%.</p><ul><li>Adding or subtracting: add absolute uncertainties.</li><li>Multiplying or dividing: add fractional uncertainties.</li><li>Powers: multiply the fractional uncertainty by the power.</li></ul><p>For g = 4π²l/T²: Δg/g = Δl/l + 2ΔT/T.</p>'],
        ['Systematic and random errors', '<p>Random errors scatter readings and are reduced by repeating and averaging. Systematic errors (zero error, parallax, a slow clock) shift every reading the same way and are reduced by better technique and calibration.</p>']
      ],
      quiz: [
        ['The dimensions of pressure are…', ['ML⁻¹T⁻²', 'MLT⁻²', 'ML²T⁻²', 'ML⁻²T⁻²'], 0, 'Force ÷ area: MLT⁻² ÷ L².'],
        ['l = 50.0 ± 0.1 cm and T = 1.42 ± 0.01 s. The percentage uncertainty in g = 4π²l/T² is about…', ['1.6%', '0.9%', '0.7%', '2.4%'], 0, '0.2% + 2 × 0.70% ≈ 1.6%.'],
        ['Which equation is dimensionally consistent?', ['v² = u² + 2as', 'v = u + as', 's = ut + at', 'v = u + a/t'], 0, 'Each term has dimensions L²T⁻².'],
        ['A zero error on a micrometer screw gauge is a…', ['random error', 'systematic error', 'parallax error', 'reading error that averages out'], 1, 'It shifts every reading equally.']
      ],
      asg: ['Use dimensional analysis to find how the speed v of a wave on a string depends on tension F and mass per unit length μ.', 'The radius of a wire is 0.25 ± 0.01 mm and its length 1.000 ± 0.002 m. Find the percentage uncertainty in its volume.', 'Use the pendulum practical to take five readings of T for one length. Find the mean, the uncertainty, and g with its uncertainty.']
    },
    {
      id: 'methods', icon: 'search', title: 'Methods of investigation in physics', sims: ['pendulum', 'hooke'],
      blurb: 'The scientific method, reporting results, ICT in physics and research projects.',
      notes: [
        ['Planning an investigation', '<p>State the aim and hypothesis; identify the <b>independent</b>, <b>dependent</b> and <b>controlled</b> variables; choose apparatus and range; consider safety.</p>'],
        ['Analysing data', '<p>Linearise relationships to get a straight line: for T = 2π√(l/g), plot T² against l; the gradient is 4π²/g. Use log graphs for power laws: if y = kxⁿ, log y = n log x + log k.</p>'],
        ['Reporting', '<p>A report has: title, aim, apparatus, method, results (tables with units and uncertainties), graphs, analysis, conclusion, and evaluation of errors. ICT tools: data loggers, spreadsheets, simulations (like those in Pius-Lab), and presentation software.</p>']
      ],
      quiz: [
        ['In investigating how extension depends on load, the load is the…', ['dependent variable', 'independent variable', 'control variable', 'constant'], 1, 'You choose and change it.'],
        ['To find n in y = kxⁿ from a graph, plot…', ['y against x', 'log y against log x', 'y against 1/x', 'x against y²'], 1, 'The gradient is n.'],
        ['T² against l for a pendulum gives gradient…', ['4π²/g', 'g/4π²', '2π/g', '√g'], 0, 'T² = (4π²/g)l.']
      ],
      asg: ['Plan an investigation into how the period of a mass on a spring depends on the mass. List variables, apparatus, method and the graph you would plot.', 'Use the Hooke’s law practical to collect six load–extension readings, plot them in the working area and find the spring constant.', 'Write a one-page research proposal on a physics problem in your community (for example, solar water heating).']
    },
    {
      id: 'motion2d', icon: 'projectile', title: 'Motion in two dimensions', sims: ['projectile', 'vectors'],
      blurb: 'Equilibrium of forces, collisions, projectiles, circular motion and gravitation.',
      notes: [
        ['Equilibrium and collisions', '<p>A body is in equilibrium when the vector sum of forces is zero (and the sum of moments is zero). Momentum is conserved in every collision; kinetic energy is conserved only in <b>elastic</b> collisions. Coefficient of restitution e = relative speed of separation ÷ relative speed of approach.</p>'],
        ['Projectiles', '<p>Horizontal velocity u cos θ is constant; vertical motion has acceleration −g.</p><ul><li>Time of flight T = 2u sin θ / g</li><li>Maximum height H = u² sin²θ / 2g</li><li>Range R = u² sin 2θ / g, greatest at θ = 45°</li></ul><p>Try it in the practical: change the speed and angle and watch the path.</p>'],
        ['Circular motion', '<p>Angular velocity ω = v/r; centripetal acceleration a = v²/r = ω²r, directed towards the centre; centripetal force F = mv²/r. On a banked track with no friction, tan θ = v²/(rg).</p>'],
        ['Gravitation', '<p>F = Gm₁m₂/r². g = GM/R² at the Earth’s surface. Orbital speed v = √(GM/r); escape speed v = √(2GM/R) ≈ 11.2 km/s for the Earth. Kepler’s third law: T² ∝ r³.</p>']
      ],
      quiz: [
        ['A ball is projected at 20 m/s at 30° (g = 10 m/s²). Its time of flight is…', ['2 s', '4 s', '1 s', '3.5 s'], 0, '2 × 20 × 0.5 / 10.'],
        ['The range is greatest at an angle of…', ['30°', '45°', '60°', '90°'], 1, 'sin 2θ is greatest at θ = 45°.'],
        ['A 0.5 kg mass moves at 4 m/s in a circle of radius 2 m. The centripetal force is…', ['4 N', '2 N', '8 N', '1 N'], 0, '0.5 × 16 / 2.'],
        ['In an elastic collision…', ['only momentum is conserved', 'only kinetic energy is conserved', 'both momentum and kinetic energy are conserved', 'neither is conserved'], 2, 'Elastic means no kinetic energy is lost.']
      ],
      asg: ['A stone is thrown at 25 m/s at 40° above the horizontal from a cliff 30 m high. Find where it lands and its velocity just before impact.', 'A 2 kg ball moving at 6 m/s hits a stationary 4 kg ball. If e = 0.5, find their velocities after the collision and the kinetic energy lost.', 'Derive the expression for the period of a satellite in a circular orbit, and calculate the height of a geostationary satellite.']
    },
    {
      id: 'rotation', icon: 'rotate', title: 'Rotation of rigid bodies', sims: ['shm'],
      blurb: 'Centre of mass, moment of inertia, axis theorems, torque and angular momentum.',
      notes: [
        ['Moment of inertia', '<p>I = Σmr². Common results: thin rod about its centre ML²/12, about one end ML²/3; disc about its axis MR²/2; ring MR²; solid sphere 2MR²/5. Radius of gyration k: I = Mk².</p>'],
        ['Axis theorems', '<p><b>Parallel axes:</b> I = I_cm + Md². <b>Perpendicular axes</b> (plane lamina): I_z = I_x + I_y.</p>'],
        ['Torque and energy', '<p>τ = Iα (the rotational form of F = ma). Rotational kinetic energy = ½Iω². A body rolling without slipping has total KE = ½mv² + ½Iω².</p>'],
        ['Angular momentum', '<p>L = Iω, conserved when no external torque acts. A spinning dancer pulling in her arms reduces I and spins faster.</p>']
      ],
      quiz: [
        ['Moment of inertia of a rod about one end…', ['ML²/12', 'ML²/3', 'ML²', 'ML²/2'], 1, 'Parallel axes: ML²/12 + M(L/2)².'],
        ['The rotational form of Newton’s second law is…', ['τ = Iα', 'τ = mω', 'L = Iα', 'F = Iω'], 0, 'Torque = moment of inertia × angular acceleration.'],
        ['If a skater halves her moment of inertia, her angular speed…', ['halves', 'doubles', 'is unchanged', 'quadruples'], 1, 'Iω constant.']
      ],
      asg: ['A flywheel of moment of inertia 0.8 kg m² is accelerated from rest to 300 rev/min in 5 s. Find the torque and the work done.', 'A solid cylinder rolls down a 30° slope 2 m long from rest. Find its speed at the bottom.', 'Use the perpendicular axes theorem to find the moment of inertia of a disc about a diameter.']
    },
    {
      id: 'fluids', icon: 'drop', title: 'Fluid mechanics', sims: ['float', 'pressure'],
      blurb: 'Surface tension, Bernoulli’s principle, viscosity and turbulent flow.',
      notes: [
        ['Surface tension', '<p>Surface tension γ is the force per unit length in a liquid surface (N/m), or the surface energy per unit area. Capillary rise h = 2γ cos θ / (ρgr). Excess pressure inside a drop 2γ/r, inside a soap bubble 4γ/r.</p>'],
        ['Fluid flow', '<p>Continuity: A₁v₁ = A₂v₂ (incompressible fluid). Bernoulli: P + ½ρv² + ρgh = constant along a streamline. Applications: aerofoil lift, Venturi meter, spray guns, Bunsen burner air intake.</p>'],
        ['Viscosity', '<p>Newton’s law of viscosity F = ηA(dv/dy). Stokes’ law: F = 6πηrv. A falling sphere reaches terminal velocity v = 2r²(ρ − σ)g / 9η. Reynolds number R = ρvd/η; flow becomes turbulent when R exceeds about 2 000 in a pipe.</p>']
      ],
      quiz: [
        ['Water flows from a 4 cm² pipe at 2 m/s into a 1 cm² pipe. Its new speed is…', ['8 m/s', '0.5 m/s', '4 m/s', '2 m/s'], 0, 'A₁v₁ = A₂v₂.'],
        ['The excess pressure inside a soap bubble is…', ['2γ/r', '4γ/r', 'γ/r', '8γ/r'], 1, 'Two surfaces.'],
        ['Terminal velocity in Stokes’ law is proportional to…', ['r', 'r²', '1/r', 'r³'], 1, 'v = 2r²(ρ − σ)g/9η.']
      ],
      asg: ['A capillary tube of radius 0.4 mm is dipped in water (γ = 0.072 N/m, θ = 0°). Find the height the water rises.', 'Explain, using Bernoulli’s principle, why the roof of a house can be lifted off in a strong wind.', 'A steel ball of radius 1 mm falls through glycerine (η = 1.5 Pa s). Find its terminal velocity (ρ_steel = 7 800 kg/m³, ρ_glycerine = 1 260 kg/m³).']
    },
    {
      id: 'thermal5', icon: 'thermo', title: 'Thermal properties of matter', sims: ['expansion', 'specificheat', 'heatflow'],
      blurb: 'Kinetic theory, gas laws, elasticity, thermometry, heat transfer and the first law of thermodynamics.',
      notes: [
        ['Kinetic theory of gases', '<p>pV = ⅓Nmc̄² and pV = nRT give the mean kinetic energy of a molecule ½mc̄² = (3/2)kT. Temperature measures average molecular kinetic energy.</p>'],
        ['Elasticity', '<p>Young’s modulus E = stress/strain = (F/A)/(e/L). Energy stored in a stretched wire = ½Fe. Hooke’s law holds up to the limit of proportionality.</p>'],
        ['Heat transfer', '<p>Conduction: Q/t = kA(θ₁ − θ₂)/l. Radiation: Stefan’s law P = σAT⁴. Wien’s law λ_max T = constant.</p>'],
        ['First law of thermodynamics', '<p>ΔU = Q − W (heat supplied minus work done by the gas). Isothermal: ΔU = 0. Adiabatic: Q = 0, pV^γ = constant. Cp − Cv = R for an ideal gas.</p>']
      ],
      quiz: [
        ['If the absolute temperature of a gas doubles, the r.m.s. speed of its molecules…', ['doubles', 'increases by √2', 'quadruples', 'is unchanged'], 1, 'c_rms ∝ √T.'],
        ['In an adiabatic change…', ['Q = 0', 'ΔU = 0', 'W = 0', 'T is constant'], 0, 'No heat exchange.'],
        ['If T doubles, the power radiated by a black body…', ['doubles', 'increases 4 times', 'increases 16 times', 'increases 8 times'], 2, 'P ∝ T⁴.']
      ],
      asg: ['A steel wire 2 m long and 0.5 mm in diameter stretches 1.2 mm under a 50 N load. Find Young’s modulus and the energy stored.', 'Calculate the r.m.s. speed of oxygen molecules at 27 °C (M = 0.032 kg/mol).', 'A gas expands at constant pressure 1.0 × 10⁵ Pa from 2.0 L to 5.0 L while absorbing 800 J. Find the work done and the change in internal energy.']
    },
    {
      id: 'vibrations', icon: 'wave', title: 'Vibrations and waves', sims: ['shm', 'waves', 'refract', 'lens'],
      blurb: 'Simple harmonic motion, wave motion, sound, electromagnetic waves, physical optics and the Doppler effect.',
      notes: [
        ['Simple harmonic motion', '<p>a = −ω²x. x = A sin ωt; v = ω√(A² − x²); maximum speed ωA; maximum acceleration ω²A. Spring–mass: T = 2π√(m/k); simple pendulum: T = 2π√(l/g). Energy swaps between kinetic and potential: total ½kA².</p>'],
        ['Waves and sound', '<p>v = fλ. Superposition gives interference and stationary waves (nodes λ/2 apart). Strings: f₀ = (1/2L)√(T/μ). Closed pipe: f₀ = v/4L (odd harmonics only); open pipe: f₀ = v/2L. Beats: f_beat = |f₁ − f₂|.</p>'],
        ['Physical optics', '<p>Young’s double slit: fringe spacing y = λD/d. Diffraction grating: d sin θ = nλ. Polarisation shows that light is a transverse wave.</p>'],
        ['Doppler effect', '<p>For sound: f′ = f (v ± u_o)/(v ∓ u_s). The pitch rises as source and observer approach. Light from receding galaxies is red-shifted.</p>']
      ],
      quiz: [
        ['In SHM, the acceleration is…', ['constant', 'proportional to displacement and opposite in direction', 'greatest at the centre', 'zero at the extremes'], 1, 'a = −ω²x.'],
        ['A closed pipe 0.25 m long (v = 340 m/s) has fundamental frequency…', ['340 Hz', '680 Hz', '170 Hz', '1 360 Hz'], 0, 'v/4L.'],
        ['Fringe spacing in Young’s experiment increases if…', ['d increases', 'D increases', 'λ decreases', 'the slits are brighter'], 1, 'y = λD/d.'],
        ['Two tuning forks of 256 Hz and 260 Hz produce beats of…', ['4 Hz', '258 Hz', '2 Hz', '516 Hz'], 0, 'Difference of frequencies.']
      ],
      asg: ['A 0.2 kg mass on a spring (k = 80 N/m) is pulled 5 cm and released. Find the period, maximum speed and maximum acceleration. Check with the SHM practical.', 'A string 0.8 m long under 64 N tension has mass per unit length 4 g/m. Find the frequencies of the first three harmonics.', 'An ambulance siren of 700 Hz approaches at 30 m/s. What frequency does a stationary pupil hear? (v = 340 m/s)']
    },
    {
      id: 'electrostatics', icon: 'bolt', title: 'Electrostatics', sims: ['electroscope', 'capacitor'],
      blurb: 'Electric field, electric potential and capacitors.',
      notes: [
        ['Electric field', '<p>Coulomb’s law F = Qq/(4πε₀r²). Field strength E = F/q (N/C); for a point charge E = Q/(4πε₀r²). Between parallel plates E = V/d (uniform). Gauss’s law: total flux through a closed surface = Q/ε₀.</p>'],
        ['Electric potential', '<p>V = Q/(4πε₀r). Work to move q through V: W = qV. E = −dV/dr. Equipotentials are perpendicular to field lines.</p>'],
        ['Capacitors', '<p>C = Q/V. Parallel-plate: C = ε₀ε_rA/d. Series: 1/C = 1/C₁ + 1/C₂; parallel: C = C₁ + C₂. Energy stored ½CV². Charging through R: V = V₀(1 − e^(−t/RC)); time constant RC. Watch it in the capacitor practical.</p>']
      ],
      quiz: [
        ['Field between plates 2 mm apart at 100 V is…', ['5 × 10⁴ V/m', '200 V/m', '5 × 10³ V/m', '50 V/m'], 0, '100 / 0.002.'],
        ['Two 6 μF capacitors in series give…', ['12 μF', '3 μF', '6 μF', '36 μF'], 1, 'Half of one.'],
        ['Energy stored in 10 μF at 20 V…', ['2 mJ', '200 μJ', '4 mJ', '20 mJ'], 0, '½ × 10⁻⁵ × 400.'],
        ['After one time constant a charging capacitor reaches about…', ['37%', '63%', '50%', '100%'], 1, '1 − e⁻¹ ≈ 0.63.']
      ],
      asg: ['Two charges +4 μC and −2 μC are 30 cm apart. Find the point on the line joining them where the field is zero.', 'A 47 μF capacitor charges through a 100 kΩ resistor from a 9 V supply. Find the time constant and the voltage after 10 s. Compare with the practical.', 'Derive an expression for the energy stored in a capacitor using a graph of V against Q.']
    }
  ]
});

HL.courses.push({
  id: 'phy6', subject: 'phy', form: 6, level: 'A', title: 'Physics, Form Six',
  topics: [
    {
      id: 'current6', icon: 'bulb', title: 'Current electricity', sims: ['circuit', 'capacitor'],
      blurb: 'Conduction, resistivity, Kirchhoff’s laws, the Wheatstone bridge, potentiometer and meters.',
      notes: [
        ['Conduction', '<p>I = nAve (drift velocity v). Resistivity ρ: R = ρl/A. Conductance G = 1/R (siemens). Resistance of metals rises with temperature; that of semiconductors falls.</p>'],
        ['Kirchhoff’s laws', '<p>First law (charge): the sum of currents into a junction equals the sum out. Second law (energy): around any closed loop, Σ e.m.f. = Σ IR. Internal resistance: E = V + Ir.</p>'],
        ['Bridges and potentiometers', '<p>Wheatstone bridge balanced when P/Q = R/S. Metre bridge: R/S = l/(100 − l). The potentiometer compares e.m.f.s without drawing current: E₁/E₂ = l₁/l₂.</p>'],
        ['Meters', '<p>Convert a galvanometer to an ammeter with a small <b>shunt</b> in parallel, and to a voltmeter with a large <b>multiplier</b> in series.</p>']
      ],
      quiz: [
        ['A wire’s length is doubled and its area halved. Its resistance becomes…', ['the same', '2 times', '4 times', 'half'], 2, 'R ∝ l/A.'],
        ['Kirchhoff’s first law expresses conservation of…', ['energy', 'charge', 'momentum', 'mass'], 1, 'Current in = current out.'],
        ['A cell of e.m.f. 3 V and internal resistance 1 Ω drives 0.5 A. The terminal voltage is…', ['2.5 V', '3.5 V', '3 V', '1.5 V'], 0, '3 − 0.5 × 1.'],
        ['A galvanometer becomes an ammeter with…', ['a high resistance in series', 'a low resistance in parallel', 'a capacitor', 'a diode'], 1, 'A shunt.']
      ],
      asg: ['Use Kirchhoff’s laws to find the current in each branch of a circuit with cells of 6 V and 4 V (internal resistances 1 Ω and 2 Ω) in parallel across a 5 Ω resistor.', 'A metre bridge balances at 40 cm with a 10 Ω standard. Find the unknown resistance and its resistivity if it is a 1.5 m wire of diameter 0.4 mm.', 'A galvanometer of 50 Ω gives full deflection at 2 mA. Show how to convert it to read up to 5 A and up to 10 V.']
    },
    {
      id: 'electromag6', icon: 'coil', title: 'Electromagnetism', sims: ['induction', 'magnet'],
      blurb: 'Magnetic fields of currents, forces on conductors and charges, induction and alternating current.',
      notes: [
        ['Fields and forces', '<p>Force on a conductor F = BIl sin θ; on a moving charge F = qvB sin θ. A charge in a uniform field moves in a circle of radius r = mv/(qB). Long straight wire: B = μ₀I/(2πr); solenoid: B = μ₀nI. Biot–Savart and Ampère’s laws give these results.</p>'],
        ['Electromagnetic induction', '<p>Faraday: e.m.f. = −dΦ/dt (Lenz’s law gives the minus sign: the induced current opposes the change). Moving rod: e = Blv. Self-inductance L: e = −L dI/dt; energy stored ½LI².</p>'],
        ['Alternating current', '<p>V = V₀ sin ωt; V_rms = V₀/√2. Reactance: X_L = ωL, X_C = 1/(ωC). Impedance Z = √(R² + (X_L − X_C)²). Resonance at f = 1/(2π√(LC)). Transformer: Vs/Vp = Ns/Np.</p>']
      ],
      quiz: [
        ['A 0.2 m rod moves at 5 m/s across a 0.4 T field. The e.m.f. is…', ['0.4 V', '4 V', '0.04 V', '10 V'], 0, 'Blv.'],
        ['Lenz’s law is a consequence of conservation of…', ['charge', 'energy', 'momentum', 'flux'], 1, 'Otherwise energy would be created.'],
        ['Peak voltage 325 V gives r.m.s. about…', ['230 V', '460 V', '163 V', '325 V'], 0, '325/√2.'],
        ['At resonance in an LCR circuit…', ['X_L = X_C', 'R = 0', 'Z is greatest', 'current is zero'], 0, 'Reactances cancel.']
      ],
      asg: ['An electron enters a 2 mT field at right angles with speed 3 × 10⁷ m/s. Find the radius of its path.', 'A coil of 200 turns and area 50 cm² rotates at 50 rev/s in a 0.1 T field. Find the peak e.m.f.', 'An LCR series circuit has R = 20 Ω, L = 0.1 H, C = 10 μF. Find the resonant frequency and the current at resonance from a 12 V r.m.s. supply.']
    },
    {
      id: 'electronics6', icon: 'chip', title: 'Electronics', sims: ['diode', 'bridge'],
      blurb: 'Semiconductors, diodes, rectification, transistors, amplifiers and logic gates.',
      notes: [
        ['Semiconductors and diodes', '<p>Doping silicon with group V gives n-type (extra electrons); group III gives p-type (holes). A p–n junction conducts in forward bias (above about 0.7 V for silicon) and blocks in reverse bias. Zener diodes hold a constant voltage in reverse breakdown.</p>'],
        ['Rectification', '<p>A single diode gives half-wave rectification; a bridge of four diodes gives full-wave. A smoothing capacitor reduces ripple.</p>'],
        ['Transistors', '<p>In an n–p–n transistor, I_E = I_B + I_C and current gain β = I_C/I_B. Used as a switch (cut-off or saturation) or as an amplifier (biased in the active region).</p>'],
        ['Operational amplifiers and logic', '<p>Inverting amplifier gain = −R_f/R_in; non-inverting gain = 1 + R_f/R_in. Logic gates AND, OR, NOT, NAND, NOR; NAND and NOR are universal gates.</p>']
      ],
      quiz: [
        ['Silicon doped with phosphorus is…', ['p-type', 'n-type', 'intrinsic', 'an insulator'], 1, 'Phosphorus has five valence electrons.'],
        ['A full-wave bridge rectifier uses…', ['1 diode', '2 diodes', '4 diodes', '6 diodes'], 2, 'Bridge of four.'],
        ['I_B = 20 μA and β = 150. I_C = ?', ['3 mA', '150 μA', '7.5 mA', '0.13 μA'], 0, '150 × 20 μA.'],
        ['Inverting amplifier with R_f = 100 kΩ, R_in = 10 kΩ has gain…', ['−10', '10', '11', '−11'], 0, '−R_f/R_in.']
      ],
      asg: ['Draw a full-wave bridge rectifier with a smoothing capacitor in the working area and sketch the output waveform with and without the capacitor.', 'Design a non-inverting amplifier with a gain of 21. Calculate the output for a 0.2 V input.', 'Show how to make an OR gate using only NAND gates, with a truth table.']
    },
    {
      id: 'atom6', icon: 'atom', title: 'Physics of the atom', sims: ['crt', 'decay'],
      blurb: 'Electrons, the photoelectric effect, atomic models, X-rays and the nucleus.',
      notes: [
        ['The electron', '<p>Thomson measured e/m; Millikan’s oil drop experiment showed charge is quantised in units of e = 1.6 × 10⁻¹⁹ C.</p>'],
        ['Photoelectric effect', '<p>Light comes in photons of energy E = hf. Einstein: hf = φ + ½mv²_max. Below the threshold frequency f₀ = φ/h no electrons are emitted, however bright the light. Stopping potential: eV_s = ½mv²_max.</p>'],
        ['Atomic structure', '<p>Rutherford’s scattering showed a small dense nucleus. Bohr: electron energy levels Eₙ = −13.6/n² eV for hydrogen; a photon of energy E₂ − E₁ = hf is emitted in a transition. De Broglie wavelength λ = h/p.</p>'],
        ['Nucleus and X-rays', '<p>Binding energy = Δm c² (1 u = 931.5 MeV). Decay law N = N₀e^(−λt), half-life T½ = ln 2/λ. X-rays come from fast electrons hitting a target; shortest wavelength λ_min = hc/(eV).</p>']
      ],
      quiz: [
        ['Energy of a photon of frequency 5 × 10¹⁴ Hz (h = 6.6 × 10⁻³⁴ J s)…', ['3.3 × 10⁻¹⁹ J', '1.3 × 10⁻⁴⁸ J', '7.6 × 10⁻²⁰ J', '3.3 × 10⁻²⁰ J'], 0, 'hf.'],
        ['Increasing the intensity of light above f₀ increases…', ['the maximum KE', 'the number of electrons emitted', 'the threshold frequency', 'the work function'], 1, 'More photons, more electrons.'],
        ['Hydrogen n = 2 energy level is…', ['−3.4 eV', '−13.6 eV', '−6.8 eV', '−1.5 eV'], 0, '−13.6/4.'],
        ['After three half-lives, the fraction remaining is…', ['⅛', '⅓', '¼', '⅙'], 0, '(½)³.']
      ],
      asg: ['Sodium has work function 2.3 eV. Find its threshold wavelength and the stopping potential for 400 nm light.', 'Calculate the wavelength of the photon emitted when a hydrogen electron falls from n = 3 to n = 2. Which colour is it?', 'A sample has activity 800 Bq, falling to 200 Bq in 12 hours. Find the half-life and the decay constant.']
    },
    {
      id: 'energy6', icon: 'sun', title: 'Energy sources', sims: [],
      blurb: 'Solar, wind, hydro, geothermal, nuclear and fossil energy, with Tanzanian examples.',
      notes: [
        ['Energy from the Sun', '<p>Solar radiation reaching the Earth is about 1.4 kW/m² above the atmosphere (the solar constant). Solar thermal collectors heat water; photovoltaic cells convert light directly to electricity (efficiency about 15–22%).</p>'],
        ['Water and wind', '<p>Hydroelectric power P = ηρgQh (Q = flow rate). Tanzania’s Julius Nyerere Hydropower Station on the Rufiji River is designed for 2 115 MW. Wind power P = ½ηρAv³: doubling the wind speed gives eight times the power.</p>'],
        ['Geothermal, nuclear and fossil', '<p>Geothermal heat from the Rift Valley (for example, Ngozi in Mbeya). Nuclear fission releases energy from mass defect; fusion powers the Sun. Fossil fuels and natural gas (Songo Songo, Mnazi Bay) release CO₂, so efficiency and renewables matter.</p>']
      ],
      quiz: [
        ['If the wind speed doubles, the power of a wind turbine…', ['doubles', 'quadruples', 'increases 8 times', 'halves'], 2, 'P ∝ v³.'],
        ['Which source is non-renewable?', ['Solar', 'Natural gas', 'Wind', 'Hydro'], 1, 'Gas reserves are finite.'],
        ['A dam with head 100 m and flow 50 m³/s at 90% efficiency gives about…', ['44 MW', '4.4 MW', '450 MW', '49 MW'], 0, '0.9 × 1000 × 9.8 × 50 × 100 ≈ 44 MW.']
      ],
      asg: ['Calculate the area of solar panels (efficiency 18%, average sunshine 5 kWh/m² per day) needed to supply a school using 60 kWh per day.', 'Compare hydro, solar and geothermal power for Tanzania in a table: cost, reliability, environmental effects.', 'Explain the energy changes in a nuclear power station and why fusion is harder to achieve than fission.']
    },
    {
      id: 'medical', icon: 'heart', title: 'Introduction to medical physics', sims: [],
      blurb: 'X-rays and CT, ultrasound, radioisotopes, MRI basics and radiation safety.',
      notes: [
        ['X-rays and CT', '<p>X-rays are absorbed more by bone than soft tissue: I = I₀e^(−μx). The half-value thickness x½ = ln 2/μ. CT scans combine many X-ray images into slices.</p>'],
        ['Ultrasound', '<p>Frequencies 1–15 MHz. Echoes from boundaries between tissues of different acoustic impedance Z = ρc. A gel removes air so the waves enter the body. Doppler ultrasound measures blood flow.</p>'],
        ['Radioisotopes and safety', '<p>Tracers such as technetium-99m (half-life 6 h, gamma emitter) image organs; cobalt-60 and linear accelerators treat cancer. Protect yourself by <b>time</b>, <b>distance</b> and <b>shielding</b>; dose is measured in sieverts (Sv).</p>']
      ],
      quiz: [
        ['Why is gel used in ultrasound scans?', ['To cool the skin', 'To remove air and allow transmission', 'To absorb X-rays', 'To make images coloured'], 1, 'Air reflects almost all ultrasound.'],
        ['Technetium-99m is useful because it…', ['emits alpha particles', 'has a short half-life and emits gamma rays', 'is stable', 'has a half-life of 50 years'], 1, 'Low dose, easily detected.'],
        ['Which does NOT reduce radiation dose?', ['Less time', 'More distance', 'Shielding', 'Higher activity source'], 3, 'Higher activity increases dose.']
      ],
      asg: ['A 2 cm thickness of tissue halves an X-ray beam. What fraction passes through 7 cm?', 'Explain how an ultrasound image of a baby is formed, including why reflections occur.', 'Write a short safety guide for a hospital radiography room using time, distance and shielding.']
    }
  ]
});
