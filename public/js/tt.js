/* Pius-Lab timetable engine: the school day, seed data for St. Ursula Mtumba, checks before generating,
   the generator itself, and the analytics. Pure functions with no page code, so they are easy to test. */
(function () {
  const TT = (window.TT = {});
  const uid = p => p + Math.random().toString(36).slice(2, 8);
  TT.uid = uid;

  /* ---------- the school day ---------- */
  // Lessons of `len` minutes from `start`; each break sits after a lesson number.
  TT.defaultDay = () => ({ start: '07:20', len: 40, periods: 9, days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], breaks: [{ after: 4, label: 'Break', mins: 30 }, { after: 8, label: 'Lunch', mins: 50 }] });
  const toMin = s => { const [h, m] = String(s).split(':').map(Number); return h * 60 + m; };
  const fmt = m => { const h = Math.floor(m / 60), mm = m % 60, h12 = ((h + 11) % 12) + 1; return h12 + ':' + String(mm).padStart(2, '0'); };
  TT.fmt = fmt; TT.toMin = toMin;
  // returns the rows of the day: lessons {p, from, to} and breaks {brk, label, from, to}
  TT.rows = day => { const out = []; let t = toMin(day.start); for (let p = 1; p <= day.periods; p++) { out.push({ p, from: t, to: t + day.len }); t += day.len; const b = day.breaks.find(x => x.after === p); if (b) { out.push({ brk: true, label: b.label, from: t, to: t + b.mins }); t += b.mins; } } return out; };
  TT.dayEnd = day => { const r = TT.rows(day); return r[r.length - 1].to; };
  TT.capacity = day => day.periods * day.days.length;
  // a double lesson may not cross a break
  TT.canDouble = (day, p) => p < day.periods && !day.breaks.some(b => b.after === p);

  /* ---------- seed: St. Ursula Mtumba Girls Secondary School ---------- */
  TT.seed = function () {
    const S = (id, name, short, color, practical) => ({ id, name, short, color, practical: !!practical });
    const subjects = [
      S('math', 'Mathematics', 'MATH', '#9A5B0C'), S('phy', 'Physics', 'PHY', '#1F5FBF', 1), S('chem', 'Chemistry', 'CHEM', '#7B3FA0', 1), S('bio', 'Biology', 'BIO', '#1E7F55', 1),
      S('eng', 'English', 'ENG', '#B8325A'), S('kisw', 'Kiswahili', 'KISW', '#C0662B'), S('geo', 'Geography', 'GEO', '#2E7D8C'), S('hist', 'History', 'HIST', '#7A5230'),
      S('civ', 'Civics', 'CIV', '#5B6B8C'), S('htm', 'History of Tanzania and Moral Education', 'HTM', '#8C4A6B'), S('bk', 'Book-keeping', 'B/K', '#3F7A3A'), S('bs', 'Business Studies', 'B/S', '#4D6A2F'),
      S('comm', 'Commerce', 'COMM', '#6B7A2F'), S('bible', 'Bible Knowledge', 'B/K-BIBLE', '#6A4FA0'), S('cs', 'Computer Science', 'COMP', '#2F5F7A', 1),
      S('amath', 'Advanced Mathematics', 'A-MATH', '#9A5B0C'), S('gs', 'General Studies', 'G/S', '#55607A')
    ];
    subjects.find(s => s.id === 'bible').short = 'BIBLE';
    const T = (id, name, short) => ({ id, name, short, maxLoad: 0, unavailable: [], phone: '' });
    const teachers = [
      T('marium', 'Madame Marium', 'MAR'), T('franco', 'Sir Franco', 'FRA'), T('dulle', 'Sir Dulle', 'DUL'), T('yohana', 'Sir Yohana', 'YOH'), T('musa', 'Sir Musa', 'MUS'),
      T('pius', 'Sir Pius Kailembo', 'PIU'), T('oliver', 'Madame Oliver', 'OLI'), T('arpitha', 'Sr. Arpitha', 'ARP'), T('ediger', 'Sir Ediger', 'EDI'), T('gabriel', 'Sir Gabriel', 'GAB'),
      T('frank', 'Sir Frank', 'FRK'), T('eliza', 'Madame Eliza', 'ELI'), T('aisha', 'Madame Aisha', 'AIS'), T('benard', 'Sir Benard', 'BEN'), T('vinola', 'Sr. Vinola', 'VIN'),
      T('consulatha', 'Sr. Consulatha', 'CON'), T('winifrida', 'Sr. Winifrida', 'WIN')
    ];
    teachers.find(t => t.id === 'pius').phone = '0759 615 684';
    const C = (id, name, form) => ({ id, name, short: id.toUpperCase(), form });
    const classes = [C('ia', 'Form IA', 1), C('ib', 'Form IB', 1), C('iia', 'Form IIA', 2), C('iib', 'Form IIB', 2), C('iiia', 'Form IIIA', 3), C('iiib', 'Form IIIB', 3), C('iva', 'Form IVA', 4), C('ivb', 'Form IVB', 4), C('va', 'Form V (PCM)', 5), C('via', 'Form VI (PCM)', 6)];
    classes.find(c => c.id === 'va').short = 'V PCM'; classes.find(c => c.id === 'via').short = 'VI PCM';
    const allocs = [];
    const A = (teacher, subj, list, periods) => list.split(' ').forEach(cls => allocs.push({ id: uid('a'), cls, subj, teacher, periods, doubles: ['phy', 'chem', 'bio'].includes(subj) ? 1 : 0 }));
    // From Mr Kailembo’s list of teacher allocations (periods per week in brackets on the list).
    A('marium', 'htm', 'ia ib', 4); A('marium', 'kisw', 'ia ib iia iib', 4);
    A('franco', 'eng', 'iiia iiib iva ivb', 5); A('franco', 'civ', 'iva ivb', 4);
    A('dulle', 'math', 'ia ib iva ivb', 6);
    A('yohana', 'geo', 'ia ib', 4); A('yohana', 'hist', 'iia iiia iva ivb', 4);
    A('musa', 'bs', 'ia ib iiia iiib', 4); A('musa', 'bk', 'iia', 4); A('musa', 'comm', 'iva', 4);
    A('pius', 'math', 'iia iib iiia iiib', 6);
    A('oliver', 'geo', 'iia iib iiia iiib iva ivb', 4);
    A('arpitha', 'eng', 'ia ib iia iib', 5);
    A('ediger', 'bk', 'ia iiia iva', 4); A('ediger', 'bs', 'iia iib', 4);
    A('gabriel', 'bible', 'iiia iiib iva ivb', 3); A('gabriel', 'htm', 'iiia iiib', 4);
    A('frank', 'bio', 'iib iiib iva ivb', 4);
    A('eliza', 'kisw', 'iiia iiib iva ivb', 4);
    A('aisha', 'chem', 'ib iib', 5); A('aisha', 'bio', 'ib', 4);
    A('benard', 'phy', 'ib iib', 5);
    A('vinola', 'bible', 'ia ib', 3); A('consulatha', 'bible', 'iia iib', 3);
    A('winifrida', 'hist', 'ia', 4);
    // Not yet allocated: Physics for Forms III and IV (the vacancy), HTM for Form II, and Form V–VI subjects.
    A(null, 'phy', 'iiib ivb', 5); A(null, 'htm', 'iia iib', 4);
    A(null, 'phy', 'va via', 8); A(null, 'chem', 'va via', 8); A(null, 'amath', 'va via', 8); A(null, 'gs', 'va via', 4);
    return {
      school: { name: 'St. Ursula Mtumba Girls Secondary School', short: 'St. Ursula Mtumba', term: 'Term One, 2027', termStart: '2027-01-11', weeks: 13 },
      day: TT.defaultDay(), loadMax: 30, loadMin: 12, meId: 'pius',
      subjects, teachers, classes, allocs, timetable: null,
      duty: { perWeek: 2, teachers: teachers.filter(t => !['vinola', 'consulatha', 'winifrida'].includes(t.id)).map(t => t.id), roster: null, log: {} },
      notes: [{ id: uid('n'), text: 'Confirm the Physics teacher for Forms III and IV before generating the final timetable.', done: false, at: Date.now() }, { id: uid('n'), text: 'Collect Form IV practical lists for the mock examinations.', done: false, at: Date.now() }],
      events: [{ id: uid('e'), date: '2027-01-11', title: 'Term One opens' }, { id: uid('e'), date: '2027-03-01', title: 'Mid-term tests begin' }]
    };
  };

  /* ---------- checks before generating ---------- */
  TT.loads = o => { const L = {}; o.teachers.forEach(t => L[t.id] = 0); o.allocs.forEach(a => { if (a.teacher && L[a.teacher] != null) L[a.teacher] += a.periods; }); return L; };
  TT.classTotals = o => { const L = {}; o.classes.forEach(c => L[c.id] = 0); o.allocs.forEach(a => { if (L[a.cls] != null) L[a.cls] += a.periods; }); return L; };
  TT.checks = function (o) {
    const out = [], cap = TT.capacity(o.day), L = TT.loads(o), CT = TT.classTotals(o), name = (list, id) => (list.find(x => x.id === id) || {}).name || id;
    o.classes.forEach(c => { if (!CT[c.id]) out.push({ lvl: 'warn', k: 'class-empty', text: name(o.classes, c.id) + ' has no subjects yet.', go: '#/office/classes/' + c.id }); else if (CT[c.id] > cap) out.push({ lvl: 'error', k: 'class-over', text: name(o.classes, c.id) + ' needs ' + CT[c.id] + ' periods but the week has only ' + cap + '.', go: '#/office/classes/' + c.id }); });
    o.teachers.forEach(t => { const free = cap - t.unavailable.length, max = t.maxLoad || o.loadMax; if (L[t.id] > free) out.push({ lvl: 'error', k: 'teacher-over', text: t.name + ' has ' + L[t.id] + ' periods but is available for only ' + free + '.', go: '#/office/teachers/' + t.id }); else if (L[t.id] > max) out.push({ lvl: 'warn', k: 'teacher-heavy', text: t.name + ' has ' + L[t.id] + ' periods, above the limit of ' + max + '.', go: '#/office/teachers/' + t.id }); else if (L[t.id] && L[t.id] < o.loadMin) out.push({ lvl: 'info', k: 'teacher-light', text: t.name + ' has only ' + L[t.id] + ' periods.', go: '#/office/teachers/' + t.id }); });
    const open = o.allocs.filter(a => !a.teacher);
    if (open.length) out.push({ lvl: 'warn', k: 'no-teacher', text: open.length + ' subject allocation' + (open.length > 1 ? 's have' : ' has') + ' no teacher: ' + [...new Set(open.map(a => name(o.subjects, a.subj) + ' ' + (o.classes.find(c => c.id === a.cls) || {}).short))].slice(0, 8).join(', ') + (open.length > 8 ? '…' : '') + '. They will be timetabled for the class without a teacher.', go: '#/office/mapper' });
    const seen = {}; o.allocs.forEach(a => { const k = a.cls + '/' + a.subj; if (seen[k]) out.push({ lvl: 'warn', k: 'dup', text: name(o.subjects, a.subj) + ' appears twice for ' + name(o.classes, a.cls) + '.', go: '#/office/mapper' }); seen[k] = 1; });
    o.allocs.forEach(a => { if (a.doubles * 2 > a.periods) out.push({ lvl: 'error', k: 'doubles', text: name(o.subjects, a.subj) + ' ' + name(o.classes, a.cls) + ' asks for more double lessons than it has periods.', go: '#/office/mapper' }); });
    return out;
  };

  /* ---------- the generator ---------- */
  // Places every lesson so that no class and no teacher is in two places at once, double lessons never
  // cross a break, and each subject is spread across the week. Runs several randomised attempts with
  // repair moves and keeps the best one.
  TT.generate = function (o, opts) {
    opts = opts || {}; const D = o.day.days.length, P = o.day.periods, budget = opts.ms || 2500, t0 = performance.now();
    const allocs = o.allocs.filter(a => a.periods > 0 && o.classes.some(c => c.id === a.cls));
    const load = TT.loads(o), un = {}; o.teachers.forEach(t => un[t.id] = new Set(t.unavailable));
    const units = []; allocs.forEach(a => { const d = Math.min(a.doubles || 0, Math.floor(a.periods / 2)); for (let i = 0; i < d; i++) units.push({ a, len: 2 }); for (let i = 0; i < a.periods - 2 * d; i++) units.push({ a, len: 1 }); });
    const perDayMax = a => Math.max(1, Math.ceil((a.periods - (a.doubles || 0)) / D));
    const heavy = new Set(['math', 'phy', 'chem', 'amath']);
    let best = null;
    const attempt = () => {
      const cg = {}, tg = {}, place = {}; // class grid, teacher grid: [day][period] = unit index
      o.classes.forEach(c => cg[c.id] = Array.from({ length: D }, () => Array(P).fill(-1)));
      o.teachers.forEach(t => tg[t.id] = Array.from({ length: D }, () => Array(P).fill(-1)));
      const order = units.map((u, i) => i).sort((i, j) => { const A = units[i], B = units[j]; return (B.len - A.len) || ((B.a.teacher ? load[B.a.teacher] : 0) - (A.a.teacher ? load[A.a.teacher] : 0)) || (B.a.periods - A.a.periods) || (Math.random() - .5); });
      const fits = (ui, d, p) => { const u = units[ui], a = u.a; for (let k = 0; k < u.len; k++) { const q = p + k; if (q >= P) return false; if (cg[a.cls][d][q] >= 0) return false; if (a.teacher) { if (tg[a.teacher][d][q] >= 0) return false; if (un[a.teacher] && un[a.teacher].has(d + '-' + (q + 1))) return false; } } if (u.len === 2 && !TT.canDouble(o.day, p + 1)) return false; return true; };
      const sameDay = (ui, d) => { const a = units[ui].a; let n = 0; const row = cg[a.cls][d]; let last = -2; for (let q = 0; q < P; q++) { const v = row[q]; if (v >= 0 && units[v].a === a && v !== last) { n++; last = v; } } return n; };
      const cost = (ui, d, p) => { const u = units[ui], a = u.a; let c = 0; const sd = sameDay(ui, d); if (sd >= perDayMax(a)) c += 60; c += sd * 25;
        if (a.teacher) { const row = tg[a.teacher][d]; const n = row.filter(v => v >= 0).length; c += n * 3; let run = 1; for (let q = p - 1; q >= 0 && row[q] >= 0; q--) run++; for (let q = p + u.len; q < P && row[q] >= 0; q++) run++; run += u.len - 1; if (run > 3) c += (run - 3) * 12; }
        if (heavy.has(a.subj) && p >= 4) c += 4; c += p * .6; // core subjects in the morning, fill from the top
        return c + Math.random() * 3; };
      const put = (ui, d, p) => { const u = units[ui]; for (let k = 0; k < u.len; k++) { cg[u.a.cls][d][p + k] = ui; if (u.a.teacher) tg[u.a.teacher][d][p + k] = ui; } place[ui] = [d, p]; };
      const lift = ui => { const u = units[ui], [d, p] = place[ui]; for (let k = 0; k < u.len; k++) { cg[u.a.cls][d][p + k] = -1; if (u.a.teacher) tg[u.a.teacher][d][p + k] = -1; } delete place[ui]; };
      const bestSlot = (ui, avoid) => { let b = null; for (let d = 0; d < D; d++) for (let p = 0; p < P; p++) { if (avoid && avoid[0] === d && avoid[1] === p) continue; if (!fits(ui, d, p)) continue; const c = cost(ui, d, p); if (!b || c < b[2]) b = [d, p, c]; } return b; };
      const unplaced = [];
      for (const ui of order) {
        let s = bestSlot(ui); if (s) { put(ui, s[0], s[1]); continue; }
        // repair: free a slot by moving one blocking lesson somewhere else
        const u = units[ui], a = u.a; let done = false;
        for (let d = 0; d < D && !done; d++) for (let p = 0; p < P && !done; p++) {
          if (u.len === 2 && !TT.canDouble(o.day, p + 1)) continue; if (p + u.len > P) continue;
          const blockers = new Set(); let blocked = false;
          for (let k = 0; k < u.len; k++) { const q = p + k; const cb = cg[a.cls][d][q]; if (cb >= 0) blockers.add(cb); if (a.teacher) { if (un[a.teacher] && un[a.teacher].has(d + '-' + (q + 1))) blocked = true; const tb = tg[a.teacher][d][q]; if (tb >= 0) blockers.add(tb); } }
          if (blocked || blockers.size !== 1) continue;
          const bi = [...blockers][0], from = place[bi]; lift(bi);
          if (fits(ui, d, p)) { put(ui, d, p); const s2 = bestSlot(bi, from); if (s2) { put(bi, s2[0], s2[1]); done = true; continue; } lift(ui); }
          put(bi, from[0], from[1]);
        }
        if (!done) unplaced.push(ui);
      }
      // score: unplaced first, then clumping of a subject on one day and long runs for teachers
      let score = unplaced.length * 1000;
      Object.values(cg).forEach(rows => rows.forEach(row => { const seen = {}; let last = -2; row.forEach(v => { if (v >= 0 && v !== last) { const id = units[v].a.id; seen[id] = (seen[id] || 0) + 1; } last = v; }); Object.entries(seen).forEach(([id, n]) => { const a = allocs.find(x => x.id === id); if (n > perDayMax(a)) score += (n - perDayMax(a)) * 20; }); }));
      Object.values(tg).forEach(rows => rows.forEach(row => { let run = 0; row.forEach(v => { run = v >= 0 ? run + 1 : 0; if (run > 4) score += 5; }); }));
      return { cg, unplaced, score };
    };
    let tries = 0;
    do { const r = attempt(); tries++; if (!best || r.score < best.score) best = r; } while (performance.now() - t0 < budget && best.score > 0 && tries < (opts.maxTries || 400));
    const grid = {}; Object.entries(best.cg).forEach(([cid, rows]) => grid[cid] = rows.map(row => row.map(v => v >= 0 ? units[v].a.id : null)));
    const doubles = {}; Object.entries(best.cg).forEach(([cid, rows]) => rows.forEach((row, d) => row.forEach((v, p) => { if (v >= 0 && units[v].len === 2 && row[p + 1] === v) doubles[cid + '/' + d + '/' + p] = 1; })));
    const missing = {}; best.unplaced.forEach(ui => { const id = units[ui].a.id; missing[id] = (missing[id] || 0) + units[ui].len; });
    return { grid, doubles, missing, tries, ms: Math.round(performance.now() - t0), at: Date.now() };
  };

  /* ---------- reading a timetable ---------- */
  TT.teacherGrid = (o, tid) => { const D = o.day.days.length, P = o.day.periods, g = Array.from({ length: D }, () => Array(P).fill(null)); if (!o.timetable) return g; const am = {}; o.allocs.forEach(a => am[a.id] = a); Object.entries(o.timetable.grid).forEach(([cid, rows]) => rows.forEach((row, d) => row.forEach((aid, p) => { const a = am[aid]; if (a && a.teacher === tid && d < D && p < P) g[d][p] = { a, cls: cid }; }))); return g; };
  TT.clashes = o => { const out = []; if (!o.timetable) return out; const am = {}; o.allocs.forEach(a => am[a.id] = a); const seen = {}; Object.entries(o.timetable.grid).forEach(([cid, rows]) => rows.forEach((row, d) => row.forEach((aid, p) => { const a = am[aid]; if (!a || !a.teacher) return; const k = a.teacher + '/' + d + '/' + p; if (seen[k] && seen[k] !== cid) out.push({ teacher: a.teacher, d, p, classes: [seen[k], cid] }); seen[k] = cid; }))); return out; };
  // how many periods of each allocation are actually in the grid
  TT.placedCounts = o => { const n = {}; if (!o.timetable) return n; Object.values(o.timetable.grid).forEach(rows => rows.forEach(row => row.forEach(aid => { if (aid) n[aid] = (n[aid] || 0) + 1; }))); return n; };
  TT.analytics = function (o) {
    const D = o.day.days.length, P = o.day.periods, L = TT.loads(o), CT = TT.classTotals(o), cap = TT.capacity(o.day);
    const teachers = o.teachers.map(t => { const g = TT.teacherGrid(o, t.id); const perDay = g.map(r => r.filter(Boolean).length); let maxRun = 0; g.forEach(r => { let run = 0; r.forEach(x => { run = x ? run + 1 : 0; maxRun = Math.max(maxRun, run); }); }); const classes = new Set(o.allocs.filter(a => a.teacher === t.id).map(a => a.cls)); return { t, load: L[t.id], perDay, maxRun, classes: classes.size, subjects: new Set(o.allocs.filter(a => a.teacher === t.id).map(a => a.subj)).size, max: t.maxLoad || o.loadMax }; });
    const classes = o.classes.map(c => ({ c, total: CT[c.id], free: cap - CT[c.id], subjects: o.allocs.filter(a => a.cls === c.id).length, open: o.allocs.filter(a => a.cls === c.id && !a.teacher).reduce((s, a) => s + a.periods, 0) }));
    const subj = o.subjects.map(s => ({ s, periods: o.allocs.filter(a => a.subj === s.id).reduce((x, a) => x + a.periods, 0), classes: o.allocs.filter(a => a.subj === s.id).length, teachers: new Set(o.allocs.filter(a => a.subj === s.id && a.teacher).map(a => a.teacher)).size, open: o.allocs.filter(a => a.subj === s.id && !a.teacher).reduce((x, a) => x + a.periods, 0) })).filter(x => x.periods);
    const loads = teachers.map(x => x.load).filter(Boolean), mean = loads.reduce((a, b) => a + b, 0) / (loads.length || 1), sd = Math.sqrt(loads.reduce((a, b) => a + (b - mean) ** 2, 0) / (loads.length || 1));
    let spread = null; if (o.timetable) { let bad = 0, tot = 0; const am = {}; o.allocs.forEach(a => am[a.id] = a); Object.values(o.timetable.grid).forEach(rows => rows.forEach(row => { const cnt = {}; let last = null; row.forEach(aid => { if (aid && aid !== last) cnt[aid] = (cnt[aid] || 0) + 1; last = aid; }); Object.entries(cnt).forEach(([aid, n]) => { tot++; if (n > 1) bad++; }); })); spread = tot ? 1 - bad / tot : 1; }
    return { teachers, classes, subj, mean, sd, cap, totalPeriods: Object.values(CT).reduce((a, b) => a + b, 0), openPeriods: o.allocs.filter(a => !a.teacher).reduce((s, a) => s + a.periods, 0), spread, clashes: TT.clashes(o).length };
  };

  /* ---------- teacher on duty ---------- */
  // Fair rotation: everyone on the list takes turns, as evenly as the number of weeks allows,
  // and nobody is on duty two weeks running if it can be avoided.
  TT.dutyRoster = function (o) {
    const ids = o.duty.teachers.filter(id => o.teachers.some(t => t.id === id)), n = Math.max(1, Math.min(o.duty.perWeek || 2, ids.length)), weeks = o.school.weeks || 13;
    if (!ids.length) return [];
    const count = {}; ids.forEach(id => count[id] = 0); const out = []; let prev = [];
    const L = TT.loads(o);
    for (let w = 0; w < weeks; w++) {
      const pick = ids.slice().sort((a, b) => (count[a] - count[b]) || ((prev.includes(a) ? 1 : 0) - (prev.includes(b) ? 1 : 0)) || (L[a] - L[b]) || a.localeCompare(b)).slice(0, n);
      pick.forEach(id => count[id]++); out.push(pick); prev = pick;
    }
    return out;
  };
  TT.weekStart = (o, w) => { const s = new Date(o.school.termStart + 'T00:00:00'); const dow = (s.getDay() + 6) % 7; s.setDate(s.getDate() - dow + w * 7); return s; };
  TT.currentWeek = o => { const s = TT.weekStart(o, 0), now = new Date(); const w = Math.floor((now - s) / (7 * 864e5)); return w; };
})();
