/* Pius-Lab A-level practicals: projectile motion, simple harmonic motion, charging a capacitor. */
(function () {
  const HL = window.HL;
  const S = HL.sims, d = HL.d, C = HL.C, clamp = HL.clamp, deg = Math.PI / 180;

  /* ---------- projectile motion ---------- */
  S.projectile = {
    title: 'Projectile motion', subject: 'phy',
    aim: 'To investigate how the launch speed and angle affect the time of flight, maximum height and range of a projectile.',
    steps: ['Set the launch speed, or drag the end of the barrel to aim.', 'Press “Launch”. Watch the horizontal velocity stay the same while the vertical velocity changes.', 'Compare the measured range with R = u² sin 2θ ÷ g.', 'Try complementary angles such as 30° and 60°. What do you notice about the range?'],
    init(ui) {
      const c = ui.ctx, GY = 392, X0 = 70, SC = 6.6; let u = 20, th = 45, g = 9.8, flying = null, trails = [];
      const rT = ui.read('Time of flight'), rH = ui.read('Maximum height'), rR = ui.read('Range (measured)'), rRT = ui.read('Range from u² sin 2θ ÷ g');
      const sU = ui.slider('Launch speed u', 5, 30, 1, u, 'm/s', v => { u = v; });
      const sA = ui.slider('Launch angle θ', 10, 85, 1, th, '°', v => { th = v; tip.x = X0 + Math.cos(th * deg) * 52; tip.y = GY - 14 - Math.sin(th * deg) * 52; });
      ui.select('Where?', [['9.8', 'On Earth (g = 9.8 m/s²)'], ['1.6', 'On the Moon (g = 1.6 m/s²)']], v => { g = +v; trails = []; });
      ui.button('Launch', () => { flying = { t: 0, pts: [], u, th, g, maxH: 0 }; ui.say('In flight… the horizontal arrow stays the same length.'); }, 'btn-main');
      ui.button('Clear the paths', () => { trails = []; });
      const tip = ui.thing({ x: X0 + Math.cos(th * deg) * 52, y: GY - 14 - Math.sin(th * deg) * 52, w: 26, h: 26, onMove(o, x, y) { th = clamp(Math.round(Math.atan2(GY - 14 - y, x - X0) / deg), 10, 85); sA.set(th); o.x = X0 + Math.cos(th * deg) * 52; o.y = GY - 14 - Math.sin(th * deg) * 52; } });
      ui.say('Aim the cannon, choose the speed and press “Launch”.');
      ui.loop(dt => {
        d.bg(c, ui.W, ui.H, GY);
        for (let m = 0; m <= 100; m += 10) { const x = X0 + m * SC; if (x > ui.W - 10) break; d.line(c, x, GY, x, GY + 7, C.dim, 1); d.txt(c, m + ' m', x, GY + 18, { size: 10, color: C.dim }); }
        trails.forEach((tr, i) => { c.save(); c.globalAlpha = .45; c.strokeStyle = [C.blue, C.pink, C.green, C.purple, C.chalk][i % 5]; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); tr.pts.forEach((p, j) => j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.restore(); const L = tr.pts[tr.pts.length - 1]; d.txt(c, tr.u + ' m/s, ' + tr.th + '°', L[0], L[1] - 14, { size: 10, color: C.dim }); });
        // cannon
        c.save(); c.translate(X0, GY - 14); c.rotate(-th * deg); c.fillStyle = C.steel; d.rr(c, -6, -9, 60, 18, 6); c.fill(); c.restore();
        d.dot(c, X0, GY - 12, 16, '#6F8891'); d.dot(c, tip.x, tip.y, 6, C.amber);
        d.txt(c, th + '°', X0 + 34, GY - 30, { size: 12, color: C.amber, bold: true });
        if (flying) {
          const f = flying, ux = f.u * Math.cos(f.th * deg), uy = f.u * Math.sin(f.th * deg);
          f.t += dt * 1.6; let x = ux * f.t, y = uy * f.t - .5 * f.g * f.t * f.t; const T = 2 * uy / f.g;
          if (f.t >= T) { f.t = T; x = ux * T; y = 0; }
          f.maxH = Math.max(f.maxH, y); const px = X0 + x * SC, py = GY - 3 - y * SC; f.pts.push([px, py]);
          c.strokeStyle = C.amber; c.lineWidth = 2.5; c.beginPath(); f.pts.forEach((p, j) => j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
          const vy = uy - f.g * f.t, k = 2.2;
          d.arrow(c, px, py, px + ux * k, py, C.blue, 2.5); d.arrow(c, px, py, px, py - vy * k, C.pink, 2.5); d.dot(c, px, py, 8, '#F4F1E8');
          d.txt(c, 'vₓ = ' + ux.toFixed(1), px + ux * k + 6, py - 8, { size: 11, color: C.blue, align: 'left' }); d.txt(c, 'v_y = ' + vy.toFixed(1), px + 10, py - vy * k * .5, { size: 11, color: C.pink, align: 'left' });
          rT(f.t.toFixed(2) + ' s'); rH(f.maxH.toFixed(1) + ' m'); rR(x.toFixed(1) + ' m');
          if (f.t >= T) { trails.push({ pts: f.pts, u: f.u, th: f.th }); if (trails.length > 5) trails.shift(); rRT((f.u * f.u * Math.sin(2 * f.th * deg) / f.g).toFixed(1) + ' m'); ui.say('Landed ' + x.toFixed(1) + ' m away after ' + T.toFixed(2) + ' s. ' + (f.th === 45 ? 'At 45° the range is the greatest for this speed.' : 'Try the complementary angle ' + (90 - f.th) + '°: the range is the same.')); flying = null; }
        }
      });
    }
  };

  /* ---------- simple harmonic motion: mass on a spring ---------- */
  S.shm = {
    title: 'Simple harmonic motion (mass on a spring)', subject: 'phy',
    aim: 'To investigate how the period of a mass–spring system depends on the mass and the spring constant, and to see displacement, velocity and energy change in SHM.',
    steps: ['Drag the mass down and let go.', 'Watch the displacement–time graph trace a sine curve.', 'Compare the measured period with T = 2π√(m ÷ k).', 'Change the mass or the spring and repeat. Turn on damping to see the amplitude die away.'],
    init(ui) {
      const c = ui.ctx, X = 180, TOP = 40, REST = 210, PX = 400; let m = .4, k = 40, damp = 0, x = 0, v = 0, hist = [], t = 0, lastCross = -1, period = 0, prev = 0;
      const rT = ui.read('Period T (measured)'), rTT = ui.read('2π√(m ÷ k)'), rX = ui.read('Displacement'), rE = ui.read('Energy');
      ui.slider('Mass m', .1, 1.5, .05, m, 'kg', val => { m = val; period = 0; });
      ui.slider('Spring constant k', 10, 100, 5, k, 'N/m', val => { k = val; period = 0; });
      ui.select('Damping', [['0', 'None'], ['0.6', 'Light'], ['3', 'Heavy']], val => { damp = +val; });
      ui.button('Stop the mass', () => { x = 0; v = 0; hist = []; });
      const mass = ui.thing({ x: X, y: REST, w: 70, h: 52, lockX: true, clamp: [X, REST - 90, X, REST + 90], onMove(o) { x = (o.y - REST) / PX; v = 0; hist = []; }, onDrop() { ui.say('Oscillating. Watch the graph.'); } });
      ui.say('Drag the mass down a little and let go.');
      ui.loop(dt => {
        d.bg(c, ui.W, ui.H);
        if (!mass.held) { const steps = 8; for (let i = 0; i < steps; i++) { const h = dt / steps, a = -(k / m) * x - (damp / m) * v; v += a * h; x += v * h; t += h; if (prev > 0 && x <= 0 && v < 0) { if (lastCross >= 0) period = t - lastCross; lastCross = t; } prev = x; } mass.y = REST + x * PX; }
        hist.push(x); if (hist.length > 300) hist.shift();
        c.fillStyle = C.steel; c.fillRect(X - 70, TOP - 12, 140, 12);
        const yb = mass.y - 26, coils = 14; c.strokeStyle = C.chalk; c.lineWidth = 2; c.beginPath(); c.moveTo(X, TOP);
        for (let i = 1; i <= coils; i++) { const yy = TOP + (yb - TOP) * i / (coils + 1); c.lineTo(X + (i % 2 ? 16 : -16), yy); } c.lineTo(X, yb); c.stroke();
        c.fillStyle = C.amber; d.rr(c, X - 35, mass.y - 26, 70, 52, 8); c.fill(); d.txt(c, m.toFixed(2) + ' kg', X, mass.y, { size: 13, bold: true, color: '#1B1300' });
        d.line(c, X - 90, REST, X + 90, REST, C.faint, 1, [4, 4]); d.txt(c, 'rest', X - 92, REST, { size: 10, color: C.dim, align: 'right' });
        const a = -(k / m) * x; if (Math.abs(v) > .02) d.arrow(c, X + 50, mass.y, X + 50, mass.y + v * 60, C.blue, 2.5); if (Math.abs(a) > .05) d.arrow(c, X - 50, mass.y, X - 50, mass.y + a * 6, C.pink, 2.5);
        d.txt(c, 'v', X + 62, mass.y, { size: 12, color: C.blue }); d.txt(c, 'a', X - 62, mass.y, { size: 12, color: C.pink });
        // graph
        const gx = 340, gy = 70, gw = 380, gh = 200; c.fillStyle = 'rgba(8,20,40,.55)'; d.rr(c, gx - 20, gy - 20, gw + 40, gh + 50, 10); c.fill();
        d.line(c, gx, gy + gh / 2, gx + gw, gy + gh / 2, C.dim, 1); d.line(c, gx, gy, gx, gy + gh, C.dim, 1);
        c.strokeStyle = C.amber; c.lineWidth = 2; c.beginPath(); hist.forEach((h, i) => { const px = gx + i * gw / 300, py = gy + gh / 2 + clamp(h * PX, -95, 95); i ? c.lineTo(px, py) : c.moveTo(px, py); }); c.stroke();
        d.txt(c, 'Displacement against time', gx + gw / 2, gy + gh + 18, { size: 11, color: C.dim });
        // energy bars
        const KE = .5 * m * v * v, PE = .5 * k * x * x, tot = Math.max(KE + PE, 1e-6), bx = 360, by = 330;
        d.txt(c, 'Kinetic', bx, by, { size: 11, color: C.dim, align: 'left' }); c.fillStyle = C.blue; c.fillRect(bx + 60, by - 7, 280 * KE / tot, 14);
        d.txt(c, 'Potential', bx, by + 24, { size: 11, color: C.dim, align: 'left' }); c.fillStyle = C.green; c.fillRect(bx + 60, by + 17, 280 * PE / tot, 14);
        rTT((2 * Math.PI * Math.sqrt(m / k)).toFixed(2) + ' s'); rT(period ? period.toFixed(2) + ' s' : '–'); rX((x * 100).toFixed(1) + ' cm'); rE((KE + PE).toFixed(3) + ' J');
      });
    }
  };

  /* ---------- charging and discharging a capacitor ---------- */
  S.capacitor = {
    title: 'Charging and discharging a capacitor', subject: 'phy',
    aim: 'To investigate how the voltage across a capacitor changes with time when it charges and discharges through a resistor, and to find the time constant RC.',
    steps: ['Set the resistance R and capacitance C.', 'Click the switch to “Charge”. Watch V rise along the curve.', 'Read the time when V reaches 63% of the supply: this is the time constant RC.', 'Click the switch to “Discharge” and watch V fall to 37% after one time constant.'],
    init(ui) {
      const c = ui.ctx; let R = 10, Cf = 470, E = 6, V = 0, mode = 0, t = 0, pts = [], mark = null;
      const rV = ui.read('Voltage across C'), rI = ui.read('Current'), rQ = ui.read('Charge'), rTau = ui.read('Time constant RC');
      ui.slider('Resistance R', 2, 22, 1, R, 'kΩ', v => { R = v; }); ui.slider('Capacitance C', 100, 1000, 10, Cf, 'μF', v => { Cf = v; }); ui.slider('Supply voltage', 2, 12, 1, E, 'V', v => { E = v; });
      const sw = ui.thing({ x: 230, y: 92, w: 90, h: 50, onClick() { mode = mode === 1 ? -1 : 1; t = 0; pts = []; mark = null; ui.say(mode === 1 ? 'Charging through R…' : 'Discharging through R…'); } });
      ui.button('Reset (empty the capacitor)', () => { mode = 0; V = 0; t = 0; pts = []; mark = null; ui.say('Click the switch to charge.'); });
      ui.say('Click the switch to start charging the capacitor.');
      ui.loop(dt => {
        d.bg(c, ui.W, ui.H); const tau = R * 1e3 * Cf * 1e-6, V0 = pts.length ? pts[0][1] : V;
        if (mode) { t += dt; V = mode === 1 ? E + (V0 - E) * Math.exp(-t / tau) : V0 * Math.exp(-t / tau); if (t < 6 * tau + .5) pts.push([t, V]); if (!mark && t >= tau) mark = [tau, V]; }
        const I = mode === 1 ? (E - V) / (R * 1e3) : mode === -1 ? V / (R * 1e3) : 0;
        // circuit
        const L = 80, Rr = 380, T = 120, B = 330; c.strokeStyle = C.chalk; c.lineWidth = 2.5; c.beginPath(); c.moveTo(L, T); c.lineTo(185, T); c.moveTo(275, T); c.lineTo(Rr, T); c.lineTo(Rr, 190); c.moveTo(Rr, 260); c.lineTo(Rr, B); c.lineTo(L, B); c.lineTo(L, 250); c.moveTo(L, 210); c.lineTo(L, T); c.stroke();
        d.line(c, L - 18, 212, L + 18, 212, C.chalk, 3); d.line(c, L - 10, 248, L + 10, 248, C.chalk, 6); d.txt(c, E + ' V', L - 30, 230, { size: 12, color: C.dim, align: 'right' });
        c.fillStyle = 'rgba(244,241,232,.95)'; c.fillRect(Rr - 14, 190, 28, 70); d.txt(c, 'R', Rr, 225, { size: 14, bold: true, color: '#13233F' }); d.txt(c, R + ' kΩ', Rr - 22, 225, { size: 12, color: C.dim, align: 'right' });
        d.line(c, 210, B - 18, 250, B - 18, C.chalk, 4); d.line(c, 210, B + 18 - 22, 250, B + 18 - 22, C.chalk, 0);
        c.fillStyle = C.bg; c.fillRect(205, B - 14, 50, 28); d.line(c, 208, B - 10, 252, B - 10, C.chalk, 4); d.line(c, 208, B + 10, 252, B + 10, C.chalk, 4);
        c.fillStyle = 'rgba(86,174,255,' + (.15 + .6 * V / 12) + ')'; c.fillRect(210, B - 7, 40, 14); d.txt(c, Cf + ' μF', 230, B + 30, { size: 12, color: C.dim });
        // the two-way switch
        c.fillStyle = mode === 1 ? 'rgba(95,211,154,.25)' : mode === -1 ? 'rgba(255,111,163,.2)' : 'rgba(234,244,242,.08)'; d.rr(c, 185, 72, 90, 40, 10); c.fill();
        d.line(c, 190, T, 270, mode === 0 ? T - 22 : T, C.amber, 4); d.txt(c, mode === 1 ? 'Charge' : mode === -1 ? 'Discharge' : 'Switch', 230, 62, { size: 12, color: C.amber, bold: true });
        if (mode === -1) { d.line(c, 230, T, 230, T, C.dim, 1); d.txt(c, '(battery switched out, C discharges through R)', 230, 150, { size: 10, color: C.dim }); }
        // graph
        const gx = 450, gy = 70, gw = 270, gh = 230, xmax = Math.max(5 * tau, 1), ymax = 12;
        d.graph(c, gx, gy, gw, gh, { xmax: +xmax.toFixed(1), ymax, xl: 'time (s)', yl: 'V across C (V)', pts: pts.map(p => [p[0], p[1]]) });
        if (mark) { const mx = gx + mark[0] / xmax * gw, my = gy + gh - mark[1] / ymax * gh; d.line(c, mx, my, mx, gy + gh, C.pink, 1, [3, 3]); d.dot(c, mx, my, 4, C.pink); d.txt(c, 't = RC', mx, gy + gh - 8, { size: 10, color: C.pink }); }
        rV(V.toFixed(2) + ' V'); rI((I * 1e3).toFixed(3) + ' mA'); rQ((Cf * V).toFixed(0) + ' μC'); rTau(tau.toFixed(2) + ' s');
      });
    }
  };
})();
