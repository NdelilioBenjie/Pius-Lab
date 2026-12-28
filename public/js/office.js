/* Pius-Lab Academic Office: Mr Kailembo's personal space as Academic Master.
   Subject mapper, timetable generator and views, teachers, classes, analytics, teacher on duty and the school day.
   Everything is one document on the server (admin/office); TT (tt.js) does the timetable work. */
window.Office = function (PL) {
  const TT = window.TT, $ = s => document.querySelector(s), esc = PL.esc, icon = PL.icon;
  let O = null, rev = 0, saving = null, saveErr = '';

  /* ---------- load and save ---------- */
  async function load() {
    if (O) return O;
    const d = await PL.api('admin/office'); rev = d.rev;
    if (d.office) O = d.office; else { O = TT.seed(); await saveNow(); }
    O.day = O.day || TT.defaultDay(); O.duty = O.duty || { perWeek: 2, teachers: [], roster: null, log: {} }; O.notes = O.notes || []; O.events = O.events || [];
    return O;
  }
  async function saveNow() {
    try { const r = await PL.api('admin/office', 'PUT', { state: O, rev }); rev = r.rev; saveErr = ''; }
    catch (e) { saveErr = e.status === 409 ? e.message : 'Not saved: ' + e.message; }
    const s = $('#saveState'); if (s) { s.textContent = saveErr || 'Saved'; s.className = 'save-state' + (saveErr ? ' bad' : ''); }
  }
  function save() { const s = $('#saveState'); if (s) { s.textContent = 'Saving…'; s.className = 'save-state'; } clearTimeout(saving); saving = setTimeout(saveNow, 450); }
  // Changing teachers, classes or allocations makes a generated timetable out of date; it stays visible but is flagged.
  const touched = () => { if (O.timetable) O.timetable.stale = true; save(); };

  /* ---------- small helpers ---------- */
  const T = id => O.teachers.find(t => t.id === id), Cl = id => O.classes.find(c => c.id === id), Sj = id => O.subjects.find(s => s.id === id), Al = id => O.allocs.find(a => a.id === id);
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
  const mins = n => n * O.day.len;
  const periodsLabel = n => n + ' × ' + O.day.len + ' min = ' + mins(n) + ' min';
  const chipSub = s => '<span class="sj" style="--sj:' + (s ? s.color : '#888') + '">' + esc(s ? s.short : '?') + '</span>';
  const head = (title, lead, actions) => '<div class="o-head"><div><h1 class="h-page">' + title + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '') + '</div><div class="o-actions">' + (actions || '') + '<span id="saveState" class="save-state' + (saveErr ? ' bad' : '') + '">' + (saveErr || 'Saved') + '</span></div></div>';
  const page = (k, html) => { PL.frame(html, k); };
  const modal = (title, body, onOpen) => {
    let d = $('#omodal'); if (d) d.remove();
    d = document.createElement('dialog'); d.id = 'omodal'; d.className = 'omodal'; d.innerHTML = '<form method="dialog" class="om-x"><button class="btn btn-ghost" aria-label="Close">Close</button></form><h2>' + title + '</h2><div class="om-body">' + body + '</div>';
    document.body.append(d); d.showModal(); d.addEventListener('close', () => d.remove()); if (onOpen) onOpen(d); return d;
  };
  const dayNames = () => O.day.days;
  const nowInfo = () => { const n = new Date(), dIdx = (n.getDay() + 6) % 7, m = n.getHours() * 60 + n.getMinutes(); const rows = TT.rows(O.day); const cur = rows.find(r => m >= r.from && m < r.to) || null; const nxt = rows.find(r => r.from > m && !r.brk) || null; return { dIdx, m, cur, nxt }; };
  const teacherLoads = () => TT.loads(O);
  const sortTeachers = list => list.slice().sort((a, b) => a.name.replace(/^(Sir|Madame|Sr\.|Mr|Mrs|Ms|Dr)\s+/i, '').localeCompare(b.name.replace(/^(Sir|Madame|Sr\.|Mr|Mrs|Ms|Dr)\s+/i, '')));
  const lvl = c => c.form >= 5 ? 'A' : 'O';

  /* ---------- the timetable grid (shared by class, teacher and master views) ---------- */
  // rows = days; columns = lessons with the breaks between them
  function gridTable(cellFor, opts) {
    opts = opts || {}; const rows = TT.rows(O.day);
    let h = '<div class="tt-wrap"><table class="tt' + (opts.compact ? ' compact' : '') + '"><thead><tr><th class="tt-day"></th>' + rows.map(r => r.brk ? '<th class="tt-brk" aria-label="' + esc(r.label) + '"><span>' + esc(r.label) + '</span></th>' : '<th><b>' + r.p + '</b><small>' + TT.fmt(r.from) + '–' + TT.fmt(r.to) + '</small></th>').join('') + '</tr></thead><tbody>';
    dayNames().forEach((dn, d) => {
      h += '<tr' + (opts.today === d ? ' class="today"' : '') + '><th class="tt-day">' + esc(opts.short ? dn.slice(0, 3) : dn) + '</th>';
      let skip = 0;
      rows.forEach(r => {
        if (r.brk) { h += '<td class="tt-brk"></td>'; return; }
        if (skip) { skip--; return; }
        const c = cellFor(d, r.p - 1); if (!c) { h += '<td class="tt-free"' + (opts.dataCell ? ' data-d="' + d + '" data-p="' + (r.p - 1) + '"' : '') + '>' + (opts.freeText || '') + '</td>'; return; }
        const span = c.span || 1; if (span > 1) skip = span - 1;
        h += '<td class="tt-cell' + (c.cls ? ' ' + c.cls : '') + '"' + (span > 1 ? ' colspan="' + span + '"' : '') + (opts.dataCell ? ' data-d="' + d + '" data-p="' + (r.p - 1) + '"' : '') + ' style="--sj:' + (c.color || '#999') + '"' + (c.title ? ' title="' + esc(c.title) + '"' : '') + '>' + c.html + '</td>';
      });
      h += '</tr>';
    });
    return h + '</tbody></table></div>';
  }
  // in a class row a double lesson is two neighbouring periods of the same allocation (not across a break)
  const isDoubleStart = (row, p) => row[p] && row[p + 1] === row[p] && TT.canDouble(O.day, p + 1) && !(p > 0 && row[p - 1] === row[p] && TT.canDouble(O.day, p));
  function classCells(cid) {
    const g = O.timetable && O.timetable.grid[cid]; if (!g) return () => null;
    return (d, p) => { const row = g[d]; if (!row) return null; const aid = row[p]; if (!aid) return null; if (p > 0 && row[p - 1] === aid && TT.canDouble(O.day, p) && !(p > 1 && row[p - 2] === aid && TT.canDouble(O.day, p - 1) && isDoubleStart(row, p - 2))) { /* second half of a double: handled by colspan */ }
      const a = Al(aid); if (!a) return null; const s = Sj(a.subj), t = T(a.teacher), dbl = isDoubleStart(row, p);
      return { span: dbl ? 2 : 1, color: s && s.color, cls: !a.teacher ? 'open' : '', title: (s ? s.name : '') + (t ? ' · ' + t.name : ' · no teacher yet'), html: '<b>' + esc(s ? s.short : '?') + '</b><small>' + (t ? esc(t.short) : 'No teacher') + (dbl ? ' · double' : '') + '</small>' }; };
  }
  function teacherCells(tid) {
    const g = TT.teacherGrid(O, tid);
    return (d, p) => { const x = g[d][p]; if (!x) return null; const s = Sj(x.a.subj), c = Cl(x.cls), next = g[d][p + 1], prev = g[d][p - 1]; const dbl = next && next.a.id === x.a.id && TT.canDouble(O.day, p + 1) && !(prev && prev.a.id === x.a.id && TT.canDouble(O.day, p));
      return { span: dbl ? 2 : 1, color: s && s.color, title: (s ? s.name : '') + ' · ' + (c ? c.name : ''), html: '<b>' + esc(c ? c.short : '?') + '</b><small>' + esc(s ? s.short : '') + (dbl ? ' · double' : '') + '</small>' }; };
  }
  // the classes row of a teacher timetable: skip second halves of doubles
  function fixSkips(html) { return html; }

  /* ---------- Today: the Academic Master's personal space ---------- */
  async function today() {
    page('o-home', '<p class="muted">Loading…</p>'); await load();
    const me = T(O.meId), n = nowInfo(), dn = dayNames()[n.dIdx], weekday = n.dIdx < dayNames().length;
    const myG = me ? TT.teacherGrid(O, me.id) : null, rows = TT.rows(O.day);
    const myToday = weekday && myG && O.timetable ? rows.filter(r => !r.brk).map(r => ({ r, x: myG[n.dIdx][r.p - 1] })) : [];
    const checks = TT.checks(O), errs = checks.filter(c => c.lvl === 'error').length, warns = checks.filter(c => c.lvl === 'warn').length;
    const roster = O.duty.roster || TT.dutyRoster(O), w = TT.currentWeek(O), duty = roster[Math.max(0, Math.min(roster.length - 1, w))] || [], b = PL.badges();
    const hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 16 ? 'Good afternoon' : 'Good evening';
    const strip = myToday.length ? '<ol class="today-strip">' + myToday.map(({ r, x }) => { const s = x && Sj(x.a.subj), c = x && Cl(x.cls), live = n.cur && n.cur.p === r.p, next = !live && n.nxt && n.nxt.p === r.p; return '<li class="' + (x ? 'busy' : 'free') + (live ? ' now' : '') + (next ? ' next' : '') + (n.m >= r.to ? ' past' : '') + '" style="--sj:' + (s ? s.color : 'transparent') + '"><span class="ts-time">' + TT.fmt(r.from) + '</span><span class="ts-p">Lesson ' + r.p + '</span>' + (x ? '<b>' + esc(c.short) + '</b><small>' + esc(s.name) + '</small>' : '<b class="free-t">Free</b>') + (live ? '<em>Now</em>' : next ? '<em>Next</em>' : '') + '</li>'; }).join('') + '</ol>' : '<p class="empty">' + (weekday ? (O.timetable ? 'You have no lessons on the timetable today.' : 'Generate the timetable to see your lessons here.') : 'It is the weekend. Your lessons for Monday appear here on Monday morning.') + '</p>';
    const notes = O.notes.slice().sort((a, b2) => a.done - b2.done || b2.at - a.at);
    const ev = O.events.slice().sort((a, b2) => a.date.localeCompare(b2.date));
    page('o-home', head(greet + ', Mr Kailembo.', new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' · ' + esc(O.school.name) + ' · ' + esc(O.school.term)) +
      '<section class="panel today-panel"><div class="panel-top"><h2>Your lessons today' + (weekday ? ' · ' + esc(dn) : '') + '</h2>' + (me ? '<a class="small-link" href="#/office/teachers/' + me.id + '">Your full timetable</a>' : '') + '</div>' + strip + '</section>' +
      '<div class="o-grid3">' +
      '<a class="o-card" href="#/office/timetable"><span class="o-card-ic">' + icon('table') + '</span><h3>Timetable</h3><p>' + (O.timetable ? (O.timetable.stale ? '<b class="warn-t">Out of date.</b> Allocations changed since ' + PL.when(O.timetable.at) + '. Generate it again.' : 'Generated ' + PL.when(O.timetable.at) + ', no clashes.') : 'Not generated yet.') + '</p><p class="o-card-k">' + (errs ? '<span class="chip low">' + errs + ' to fix</span>' : '') + (warns ? '<span class="chip">' + warns + ' to check</span>' : '') + (!errs && !warns ? '<span class="chip ok">Ready to generate</span>' : '') + '</p></a>' +
      '<a class="o-card" href="#/office/duty"><span class="o-card-ic">' + icon('shield') + '</span><h3>Teachers on duty' + (w >= 0 && w < roster.length ? ' · week ' + (w + 1) : '') + '</h3><p>' + (duty.length ? duty.map(id => esc((T(id) || {}).name || id)).join(' and ') : 'Set up the duty roster.') + '</p><p class="o-card-k"><span class="chip">' + O.duty.perWeek + ' per week</span></p></a>' +
      '<a class="o-card" href="#/dash"><span class="o-card-ic">' + icon('board') + '</span><h3>Your teaching</h3><p>' + [(b.toMark ? b.toMark + ' to mark' : ''), (b.tuitionNew ? b.tuitionNew + ' tuition request' + (b.tuitionNew > 1 ? 's' : '') : ''), (b.requests ? b.requests + ' account request' + (b.requests > 1 ? 's' : '') : '')].filter(Boolean).join(' · ') + ([b.toMark, b.tuitionNew, b.requests].some(Boolean) ? '' : 'Nothing waiting for you.') + '</p><p class="o-card-k"><span class="chip">Pius-Lab students</span></p></a></div>' +
      '<div class="dash-cols"><section class="panel"><div class="panel-top"><h2>To do</h2></div><form id="nf" class="inline-add"><input name="t" maxlength="300" placeholder="Add a task, for example: Call the Form IV parents’ meeting"><button class="btn btn-main">Add</button></form><ul class="todo">' + notes.map(x => '<li class="' + (x.done ? 'done' : '') + '"><label class="check"><input type="checkbox" data-n="' + x.id + '"' + (x.done ? ' checked' : '') + '> <span>' + esc(x.text) + '</span></label><button class="linkish rm" data-rm="' + x.id + '" aria-label="Delete task">Delete</button></li>').join('') + '</ul></section>' +
      '<section class="panel"><div class="panel-top"><h2>Important dates</h2></div><form id="ef" class="inline-add"><input name="d" type="date" required><input name="t" maxlength="140" placeholder="What happens"><button class="btn btn-main">Add</button></form><ul class="dates">' + ev.map(e => { const dd = new Date(e.date + 'T00:00:00'), past = dd < new Date(new Date().toDateString()); return '<li class="' + (past ? 'past' : '') + '"><b>' + dd.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + '</b><span>' + esc(e.title) + '</span><button class="linkish rm" data-ev="' + e.id + '" aria-label="Delete date">Delete</button></li>'; }).join('') + '</ul></section></div>');
    $('#nf').onsubmit = e => { e.preventDefault(); const v = e.target.t.value.trim(); if (!v) return; O.notes.push({ id: TT.uid('n'), text: v, done: false, at: Date.now() }); save(); today(); };
    $('#ef').onsubmit = e => { e.preventDefault(); const d = e.target.d.value, v = e.target.t.value.trim(); if (!d || !v) return; O.events.push({ id: TT.uid('e'), date: d, title: v }); save(); today(); };
    document.querySelectorAll('[data-n]').forEach(cb => cb.onchange = () => { const x = O.notes.find(n2 => n2.id === cb.dataset.n); x.done = cb.checked; save(); cb.closest('li').classList.toggle('done', cb.checked); });
    document.querySelectorAll('[data-rm]').forEach(bt => bt.onclick = () => { O.notes = O.notes.filter(n2 => n2.id !== bt.dataset.rm); save(); today(); });
    document.querySelectorAll('[data-ev]').forEach(bt => bt.onclick = () => { O.events = O.events.filter(n2 => n2.id !== bt.dataset.ev); save(); today(); });
  }

  /* ---------- Subject mapper: which teacher teaches which subject in which class ---------- */
  async function mapper() {
    page('o-map', '<p class="muted">Loading…</p>'); await load();
    const L = teacherLoads(), CT = TT.classTotals(O), cap = TT.capacity(O.day);
    const classes = O.classes.slice().sort((a, b) => a.form - b.form || a.short.localeCompare(b.short));
    const used = O.subjects.filter(s => O.allocs.some(a => a.subj === s.id));
    const unused = O.subjects.filter(s => !used.includes(s));
    const cell = (s, c) => { const a = O.allocs.find(x => x.subj === s.id && x.cls === c.id); if (!a) return '<td class="mp-empty"><button class="mp-add" data-s="' + s.id + '" data-c="' + c.id + '" aria-label="Add ' + esc(s.name) + ' to ' + esc(c.name) + '">+</button></td>'; const t = T(a.teacher); return '<td class="mp-cell' + (t ? '' : ' open') + '"><button class="mp-edit" data-a="' + a.id + '" title="' + esc(s.name + ', ' + c.name + ': ' + (t ? t.name : 'no teacher yet') + ', ' + periodsLabel(a.periods)) + '"><b>' + (t ? esc(t.short) : 'None') + '</b><small>' + a.periods + (a.doubles ? ' · ' + a.doubles + 'D' : '') + '</small></button></td>'; };
    page('o-map', head('Subject mapper', 'Each square is one subject in one class: the teacher and the periods a week. Click a square to change the teacher, choose 160 or 200 minutes a week, or remove the subject. Click + to add a subject to a class.', '<button class="btn btn-line" id="addSub">Add a subject</button>') +
      '<div class="mp-legend"><span><b>PIU</b> teacher code</span><span><b>5</b> periods a week (5 × ' + O.day.len + ' = ' + mins(5) + ' min)</span><span><b>1D</b> one double lesson</span><span class="mp-open-k">No teacher yet</span></div>' +
      '<div class="tt-wrap"><table class="mapper"><thead><tr><th>Subject</th>' + classes.map(c => '<th class="' + (lvl(c) === 'A' ? 'alv' : '') + '"><a href="#/office/classes/' + c.id + '">' + esc(c.short) + '</a></th>').join('') + '<th>Total</th></tr></thead><tbody>' +
      used.map(s => '<tr><th>' + chipSub(s) + ' <span class="mp-sn">' + esc(s.name) + '</span></th>' + classes.map(c => cell(s, c)).join('') + '<td class="mp-tot">' + O.allocs.filter(a => a.subj === s.id).reduce((x, a) => x + a.periods, 0) + '</td></tr>').join('') +
      '<tr class="mp-sum"><th>Periods a week</th>' + classes.map(c => '<td class="' + (CT[c.id] > cap ? 'over' : '') + '"><b>' + CT[c.id] + '</b><small>of ' + cap + '</small></td>').join('') + '<td></td></tr></tbody></table></div>' +
      (unused.length ? '<p class="muted mp-unused">Subjects not yet in any class: ' + unused.map(s => '<button class="linkish mp-start" data-s="' + s.id + '">' + esc(s.name) + '</button>').join(', ') + '. Click one to add it to a class.</p>' : '') +
      '<section class="panel"><h2>Teacher loads</h2><p class="muted">Periods a week from the mapper. The limit is ' + O.loadMax + ' periods (' + mins(O.loadMax) / 60 + ' hours); change it under School day.</p>' + loadBars(L) + '</section>');
    document.querySelectorAll('.mp-edit').forEach(b => b.onclick = () => editAlloc(Al(b.dataset.a)));
    document.querySelectorAll('.mp-add').forEach(b => b.onclick = () => editAlloc({ id: null, cls: b.dataset.c, subj: b.dataset.s, teacher: null, periods: 4, doubles: 0 }));
    document.querySelectorAll('.mp-start').forEach(b => b.onclick = () => editAlloc({ id: null, cls: classes[0].id, subj: b.dataset.s, teacher: null, periods: 4, doubles: 0 }, true));
    $('#addSub').onclick = () => editSubject(null, mapper);
  }
  function loadBars(L) {
    const max = Math.max(O.loadMax + 6, ...Object.values(L));
    return '<ol class="load-bars">' + sortTeachers(O.teachers).sort((a, b) => L[b.id] - L[a.id]).map(t => { const v = L[t.id], lim = t.maxLoad || O.loadMax, st = v > lim ? 'over' : v < O.loadMin ? 'low' : 'ok'; return '<li><a href="#/office/teachers/' + t.id + '">' + esc(t.name) + '</a><span class="lb-t"><span class="lb-f ' + st + '" style="width:' + (v / max * 100) + '%"></span><span class="lb-lim" style="left:' + (lim / max * 100) + '%" title="Limit ' + lim + '"></span></span><b class="' + st + '">' + v + '</b></li>'; }).join('') + '</ol>';
  }
  function editAlloc(a, pickClass) {
    const isNew = !a.id, s = Sj(a.subj), c = Cl(a.cls), L = teacherLoads();
    const opts = sortTeachers(O.teachers).map(t => '<option value="' + t.id + '"' + (t.id === a.teacher ? ' selected' : '') + '>' + esc(t.name) + ' (' + L[t.id] + ' periods now)</option>').join('');
    const pv = [4, 5, 6].includes(a.periods) ? a.periods : 'x';
    modal((isNew ? 'Add ' : '') + esc(s.name) + (pickClass ? '' : ' · ' + esc(c.name)),
      '<form id="aform" novalidate>' + (pickClass ? '<label>Class<select name="cls">' + O.classes.map(x => '<option value="' + x.id + '">' + esc(x.name) + '</option>').join('') + '</select></label>' : '') +
      '<label>Teacher<select name="teacher"><option value="">No teacher yet</option>' + opts + '</select></label>' +
      '<fieldset class="per"><legend>Time a week</legend>' + [[4, ''], [5, ''], [6, '']].map(([n]) => '<label class="per-o"><input type="radio" name="per" value="' + n + '"' + (pv === n ? ' checked' : '') + '><span><b>' + mins(n) + ' min</b><small>' + n + ' periods</small></span></label>').join('') + '<label class="per-o"><input type="radio" name="per" value="x"' + (pv === 'x' ? ' checked' : '') + '><span><b>Other</b><small><input name="custom" type="number" min="1" max="20" value="' + a.periods + '" aria-label="Periods a week"> periods</small></span></label></fieldset>' +
      '<label>Double lessons a week<select name="doubles">' + [0, 1, 2, 3].map(n => '<option value="' + n + '"' + (n === (a.doubles || 0) ? ' selected' : '') + '>' + (n ? n + ' double' + (n > 1 ? 's' : '') + ' (' + n * 2 + ' periods together)' : 'None') + '</option>').join('') + '</select></label><p class="muted">Doubles suit practical subjects. They never cross the break or lunch.</p>' +
      '<p class="err" id="ae"></p><div class="row-act"><button class="btn btn-main">' + (isNew ? 'Add to the class' : 'Save') + '</button>' + (isNew ? '' : '<button type="button" class="btn btn-ghost" id="arm">Remove from ' + esc(c.short) + '</button>') + '</div></form>',
      d => {
        const f = d.querySelector('#aform');
        f.custom.onfocus = () => { f.querySelector('input[name=per][value=x]').checked = true; };
        f.onsubmit = e => { e.preventDefault(); const per = f.per.value === 'x' ? +f.custom.value : +f.per.value, dbl = +f.doubles.value, cls = pickClass ? f.cls.value : a.cls;
          if (!per || per < 1) { d.querySelector('#ae').textContent = 'Choose the time a week.'; return; } if (dbl * 2 > per) { d.querySelector('#ae').textContent = 'There are more double periods than periods a week.'; return; }
          if (isNew && O.allocs.some(x => x.cls === cls && x.subj === a.subj)) { d.querySelector('#ae').textContent = esc(s.name) + ' is already in that class.'; return; }
          const target = isNew ? { id: TT.uid('a'), cls, subj: a.subj } : a; Object.assign(target, { teacher: f.teacher.value || null, periods: per, doubles: dbl }); if (isNew) O.allocs.push(target);
          touched(); d.close(); route(cur); };
        const rm = d.querySelector('#arm'); if (rm) PL.confirmBtn(rm, 'Press again to remove', () => { O.allocs = O.allocs.filter(x => x !== a); touched(); d.close(); route(cur); });
      });
  }
  function editSubject(s, back) {
    const isNew = !s; s = s || { id: '', name: '', short: '', color: '#1F5FBF', practical: false };
    modal(isNew ? 'Add a subject' : 'Edit ' + esc(s.name), '<form id="sform" novalidate><label>Name<input name="name" maxlength="60" value="' + esc(s.name) + '" placeholder="For example: Computer Science"></label><div class="two"><label>Short code<input name="short" maxlength="8" value="' + esc(s.short) + '" placeholder="COMP"></label><label>Colour<input name="color" type="color" value="' + esc(s.color) + '"></label></div><label class="check"><input type="checkbox" name="practical"' + (s.practical ? ' checked' : '') + '> Practical subject (gets a double lesson by default)</label><p class="err" id="se"></p><div class="row-act"><button class="btn btn-main">' + (isNew ? 'Add the subject' : 'Save') + '</button>' + (isNew ? '' : '<button type="button" class="btn btn-ghost" id="srm">Delete the subject</button>') + '</div></form>', d => {
      const f = d.querySelector('#sform');
      f.onsubmit = e => { e.preventDefault(); const name = f.name.value.trim(), short = f.short.value.trim().toUpperCase(); if (name.length < 2 || !short) { d.querySelector('#se').textContent = 'Give the subject a name and a short code.'; return; } if (isNew) O.subjects.push({ id: TT.uid('s'), name, short, color: f.color.value, practical: f.practical.checked }); else Object.assign(s, { name, short, color: f.color.value, practical: f.practical.checked }); save(); d.close(); back(); };
      const rm = d.querySelector('#srm'); if (rm) PL.confirmBtn(rm, 'Press again: remove it from every class', () => { O.subjects = O.subjects.filter(x => x !== s); O.allocs = O.allocs.filter(a => a.subj !== s.id); touched(); d.close(); back(); });
    });
  }

  /* ---------- Timetable: checks, generate, views, swaps ---------- */
  let view = { mode: 'class', id: null }, swapFrom = null;
  async function timetable(args) {
    page('o-tt', '<p class="muted">Loading…</p>'); await load();
    if (args[0]) view = { mode: args[0], id: args[1] || null };
    const checks = TT.checks(O), errs = checks.filter(c => c.lvl === 'error'), tt = O.timetable;
    const classes = O.classes.slice().sort((a, b) => a.form - b.form || a.short.localeCompare(b.short)), teachers = sortTeachers(O.teachers);
    if (view.mode === 'class' && !Cl(view.id)) view.id = classes[0] && classes[0].id;
    if (view.mode === 'teacher' && !T(view.id)) view.id = O.meId && T(O.meId) ? O.meId : teachers[0] && teachers[0].id;
    const missing = tt ? Object.entries(tt.missing || {}) : [];
    const checkList = '<ul class="checks">' + (checks.length ? checks.map(c => '<li class="ck-' + c.lvl + '"><span class="ck-dot" aria-hidden="true"></span><span>' + esc(c.text) + '</span>' + (c.go ? '<a class="small-link" href="' + c.go + '">' + (c.lvl === 'info' ? 'Open' : 'Fix') + '</a>' : '') + '</li>').join('') : '<li class="ck-ok"><span class="ck-dot"></span><span>Everything is in place. Every class fits in the week and every teacher can teach their periods.</span></li>') + '</ul>';
    const status = tt ? '<p class="tt-status">' + (tt.stale ? '<b class="warn-t">This timetable is out of date</b>: subjects or teachers changed after it was generated. ' : '<b>Generated</b> ' + PL.when(tt.at) + ' in ' + (tt.ms < 1000 ? 'under a second' : (tt.ms / 1000).toFixed(1) + ' seconds') + '. ') + (missing.length ? '<b class="warn-t">' + missing.reduce((a, b) => a + b[1], 0) + ' periods could not be placed.</b>' : 'Every period placed, no clashes.') + '</p>' : '';
    const viewBar = tt ? '<div class="tt-bar no-print"><div class="seg" role="tablist">' + [['class', 'Class'], ['teacher', 'Teacher'], ['master', 'Whole school'], ['free', 'Free teachers']].map(m => '<a role="tab" href="#/office/timetable/' + m[0] + '" aria-selected="' + (view.mode === m[0]) + '">' + m[1] + '</a>').join('') + '</div>' +
      (view.mode === 'class' ? '<select id="vsel" aria-label="Class">' + classes.map(c => '<option value="' + c.id + '"' + (c.id === view.id ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('') + '</select>' : view.mode === 'teacher' ? '<select id="vsel" aria-label="Teacher">' + teachers.map(t => '<option value="' + t.id + '"' + (t.id === view.id ? ' selected' : '') + '>' + esc(t.name) + '</option>').join('') + '</select>' : '') +
      '<button class="btn btn-ghost" id="pr">Print</button><button class="btn btn-ghost" id="csv">Download (CSV)</button></div>' : '';
    let body = '';
    if (tt) {
      if (view.mode === 'class') { const c = Cl(view.id); body = '<h2 class="h-sec print-title">' + esc(c.name) + ' <small class="lv">' + esc(O.school.short) + ' · ' + esc(O.school.term) + '</small></h2><p class="muted no-print">To move a lesson, click it, then click the square to swap it with. Pius-Lab checks that no teacher ends up in two places.</p>' + gridTable(classCells(c.id), { dataCell: true, freeText: '<span class="study">Study</span>', today: nowInfo().dIdx }) + legend(O.allocs.filter(a => a.cls === c.id)); }
      else if (view.mode === 'teacher') { const t = T(view.id), L = teacherLoads()[t.id]; body = '<h2 class="h-sec print-title">' + esc(t.name) + ' <small class="lv">' + L + ' periods a week · ' + esc(O.school.short) + '</small></h2>' + gridTable(teacherCells(t.id), { today: nowInfo().dIdx }); }
      else if (view.mode === 'master') body = master();
      else body = freeView();
    } else body = '<p class="empty">No timetable yet. Fix anything marked red above, then press “Generate the timetable”.</p>';
    page('o-tt', head('Timetable', 'The school day runs ' + TT.fmt(TT.toMin(O.day.start)) + ' to ' + TT.fmt(TT.dayEnd(O.day)) + ': ' + O.day.periods + ' lessons of ' + O.day.len + ' minutes, ' + O.day.breaks.map(b => b.label.toLowerCase() + ' ' + b.mins + ' min').join(' and ') + '. That is ' + TT.capacity(O.day) + ' periods a week for each class.', '<button class="btn btn-amber" id="gen">' + (tt ? 'Generate again' : 'Generate the timetable') + '</button>') +
      '<section class="panel no-print"><div class="panel-top"><h2>Before you generate</h2><a class="small-link" href="#/office/analytics">Load balance and analytics</a></div>' + checkList + status + (missing.length ? '<p class="muted">Not placed: ' + missing.map(([id, n]) => { const a = Al(id); return a ? esc(Sj(a.subj).short + ' ' + Cl(a.cls).short) + ' (' + n + ')' : ''; }).join(', ') + '. Reduce the periods, free the teacher, or generate again.</p>' : '') + '</section>' + viewBar + '<div id="ttv">' + body + '</div>');
    $('#gen').onclick = () => {
      if (errs.length) { const b = $('#gen'); b.textContent = 'Fix the red items first'; setTimeout(() => { if (b.isConnected) b.textContent = tt ? 'Generate again' : 'Generate the timetable'; }, 2500); return; }
      const b = $('#gen'); PL.busy(b, true, 'Generating…');
      setTimeout(() => { const r = TT.generate(O, { ms: 2500 }); O.timetable = r; save(); timetable([]); }, 40);
    };
    const vs = $('#vsel'); if (vs) vs.onchange = () => { location.hash = '#/office/timetable/' + view.mode + '/' + vs.value; };
    const pr = $('#pr'); if (pr) pr.onclick = () => window.print();
    const cs = $('#csv'); if (cs) cs.onclick = () => exportCsv();
    if (tt && view.mode === 'class') wireSwaps(view.id);
  }
  function legend(allocs) { return '<div class="tt-legend">' + allocs.map(a => { const s = Sj(a.subj), t = T(a.teacher); return '<span style="--sj:' + s.color + '"><b>' + esc(s.short) + '</b> ' + esc(s.name) + ' · ' + (t ? esc(t.name) : '<em>no teacher yet</em>') + ' · ' + a.periods + '</span>'; }).join('') + '</div>'; }
  function master() {
    const rows = TT.rows(O.day), classes = O.classes.slice().sort((a, b) => a.form - b.form || a.short.localeCompare(b.short));
    return dayNames().map((dn, d) => '<h2 class="h-sec">' + esc(dn) + '</h2><div class="tt-wrap"><table class="tt compact master"><thead><tr><th class="tt-day">Class</th>' + rows.map(r => r.brk ? '<th class="tt-brk"><span>' + esc(r.label) + '</span></th>' : '<th><b>' + r.p + '</b><small>' + TT.fmt(r.from) + '</small></th>').join('') + '</tr></thead><tbody>' +
      classes.map(c => { const g = O.timetable.grid[c.id]; let h = '<tr><th class="tt-day">' + esc(c.short) + '</th>'; rows.forEach(r => { if (r.brk) { h += '<td class="tt-brk"></td>'; return; } const a = g && Al(g[d][r.p - 1]); if (!a) { h += '<td class="tt-free"></td>'; return; } const s = Sj(a.subj), t = T(a.teacher); h += '<td class="tt-cell' + (a.teacher ? '' : ' open') + '" style="--sj:' + s.color + '"><b>' + esc(s.short) + '</b><small>' + (t ? esc(t.short) : '—') + '</small></td>'; }); return h + '</tr>'; }).join('') + '</tbody></table></div>').join('');
  }
  function freeView() {
    const rows = TT.rows(O.day).filter(r => !r.brk), grids = {}; O.teachers.forEach(t => grids[t.id] = TT.teacherGrid(O, t.id));
    return '<p class="muted">Teachers with no lesson in each period: useful for covering an absent teacher.</p>' + gridTable((d, p) => { const free = sortTeachers(O.teachers).filter(t => !grids[t.id][d][p] && !t.unavailable.includes(d + '-' + (p + 1))); return { color: '#55607A', cls: 'freecell', html: '<small>' + free.map(t => esc(t.short)).join(' ') + '</small>' }; }, { compact: true });
  }
  function wireSwaps(cid) {
    const g = O.timetable.grid[cid];
    document.querySelectorAll('#ttv td[data-d]').forEach(td => td.onclick = () => {
      const d = +td.dataset.d, p = +td.dataset.p;
      if (!swapFrom) { swapFrom = { d, p, td }; td.classList.add('picked'); return; }
      const A = swapFrom; swapFrom = null; A.td.classList.remove('picked'); if (A.d === d && A.p === p) return;
      // move whole double lessons together
      const span = (dd, pp) => { const row = g[dd], v = row[pp]; if (!v) return [pp]; if (row[pp + 1] === v && TT.canDouble(O.day, pp + 1)) return [pp, pp + 1]; if (pp > 0 && row[pp - 1] === v && TT.canDouble(O.day, pp)) return [pp - 1, pp]; return [pp]; };
      const s1 = span(A.d, A.p), s2 = span(d, p);
      if (s1.length !== s2.length) { flash('A double lesson can only swap with another double lesson, or two free periods next to each other in the same half of the day.'); if (s1.length === 2 && s2.length === 1) { const p2 = [s2[0], s2[0] + 1]; if (s2[0] + 1 < O.day.periods && TT.canDouble(O.day, s2[0] + 1) && !g[d][p2[1]] && !g[d][p2[0]]) return doSwap(cid, A.d, s1, d, p2); } return; }
      doSwap(cid, A.d, s1, d, s2);
    });
  }
  function doSwap(cid, d1, P1, d2, P2) {
    const g = O.timetable.grid[cid], v1 = P1.map(p => g[d1][p]), v2 = P2.map(p => g[d2][p]);
    // would a teacher be in two places?
    const busy = (aid, d, p) => { const a = Al(aid); if (!a || !a.teacher) return null; for (const [oc, rows] of Object.entries(O.timetable.grid)) { if (oc === cid) continue; const b = Al(rows[d][p]); if (b && b.teacher === a.teacher) return Cl(oc).short; } const t = T(a.teacher); if (t && t.unavailable.includes(d + '-' + (p + 1))) return 'unavailable'; return null; };
    for (let i = 0; i < P2.length; i++) { const c1 = v1[i] && busy(v1[i], d2, P2[i]); if (c1) return flash(T(Al(v1[i]).teacher).name + (c1 === 'unavailable' ? ' is not available then.' : ' is teaching ' + c1 + ' then.')); const c2 = v2[i] && busy(v2[i], d1, P1[i]); if (c2) return flash(T(Al(v2[i]).teacher).name + (c2 === 'unavailable' ? ' is not available then.' : ' is teaching ' + c2 + ' then.')); }
    P1.forEach((p, i) => g[d1][p] = v2[i] || null); P2.forEach((p, i) => g[d2][p] = v1[i] || null);
    save(); timetable([]);
  }
  function flash(msg) { let f = $('#flash'); if (!f) { f = document.createElement('p'); f.id = 'flash'; f.className = 'flash'; f.setAttribute('role', 'alert'); document.body.append(f); } f.textContent = msg; f.classList.add('on'); clearTimeout(f._t); f._t = setTimeout(() => f.classList.remove('on'), 4200); }
  function exportCsv() {
    const rows = TT.rows(O.day).filter(r => !r.brk), out = [['Class', 'Day'].concat(rows.map(r => 'Lesson ' + r.p + ' (' + TT.fmt(r.from) + ')'))];
    O.classes.forEach(c => { const g = O.timetable.grid[c.id]; if (!g) return; dayNames().forEach((dn, d) => out.push([c.name, dn].concat(rows.map(r => { const a = Al(g[d][r.p - 1]); return a ? Sj(a.subj).short + (a.teacher ? ' (' + T(a.teacher).short + ')' : '') : ''; })))); });
    PL.downloadCsv('timetable-' + O.school.short.replace(/\W+/g, '-').toLowerCase() + '.csv', out);
  }

  /* ---------- Teachers ---------- */
  async function teachers(args) {
    page('o-teach', '<p class="muted">Loading…</p>'); await load();
    if (args[0]) return teacherOne(args[0]);
    const A = TT.analytics(O);
    page('o-teach', head('Teachers', O.teachers.length + ' teachers. Open a teacher to see their personal timetable, change their subjects, or mark the periods they are not available.', '<button class="btn btn-line" id="addT">Add a teacher</button>') +
      '<div class="table-wrap"><table class="ptab tlist"><thead><tr><th>Teacher</th><th>Code</th><th>Subjects and classes</th><th>Periods a week</th><th>Most lessons in a row</th><th></th></tr></thead><tbody>' +
      sortTeachers(O.teachers).map(t => { const x = A.teachers.find(y => y.t === t), al = O.allocs.filter(a => a.teacher === t.id), st = x.load > x.max ? 'over' : x.load < O.loadMin ? 'low' : 'ok'; const bySub = {}; al.forEach(a => (bySub[a.subj] = bySub[a.subj] || []).push(Cl(a.cls).short)); return '<tr><td><a href="#/office/teachers/' + t.id + '"><b>' + esc(t.name) + '</b></a>' + (t.id === O.meId ? ' <span class="chip">You</span>' : '') + '</td><td>' + esc(t.short) + '</td><td>' + (Object.entries(bySub).map(([s, cl]) => chipSub(Sj(s)) + ' ' + cl.join(', ')).join('<br>') || '<span class="muted">No subjects yet</span>') + '</td><td><span class="load ' + st + '">' + x.load + '</span> <small class="muted">' + Math.round(mins(x.load) / 6) / 10 + ' h</small></td><td>' + (O.timetable ? x.maxRun : '–') + '</td><td><a class="btn btn-ghost" href="#/office/teachers/' + t.id + '">Open</a></td></tr>'; }).join('') + '</tbody></table></div>');
    $('#addT').onclick = () => editTeacher(null);
  }
  function teacherOne(id) {
    const t = T(id); if (!t) { location.hash = '#/office/teachers'; return; }
    const L = teacherLoads()[t.id], al = O.allocs.filter(a => a.teacher === t.id), g = TT.teacherGrid(O, t.id), perDay = g.map(r => r.filter(Boolean).length);
    page('o-teach', '<p class="crumb"><a href="#/office/teachers">Teachers</a></p>' + head(esc(t.name), (t.phone ? esc(t.phone) + ' · ' : '') + L + ' periods a week (' + Math.round(mins(L) / 6) / 10 + ' hours) · limit ' + (t.maxLoad || O.loadMax), '<button class="btn btn-line" id="edT">Edit details</button><button class="btn btn-ghost" id="prT">Print timetable</button>') +
      '<section class="panel"><h2 class="print-title">Personal timetable</h2>' + (O.timetable ? gridTable(teacherCells(t.id), { today: nowInfo().dIdx }) + '<div class="per-day">' + dayNames().map((dn, d) => '<span><b>' + perDay[d] + '</b> ' + esc(dn.slice(0, 3)) + '</span>').join('') + '</div>' : '<p class="empty">Generate the timetable to see ' + esc(t.name) + '’s personal timetable.</p>') + '</section>' +
      '<div class="dash-cols no-print"><section class="panel"><h2>Subjects and classes</h2>' + (al.length ? '<table class="ptab"><thead><tr><th>Subject</th><th>Class</th><th>Time a week</th><th></th></tr></thead><tbody>' + al.map(a => '<tr><td>' + chipSub(Sj(a.subj)) + ' ' + esc(Sj(a.subj).name) + '</td><td>' + esc(Cl(a.cls).name) + '</td><td>' + periodsLabel(a.periods) + (a.doubles ? ', ' + a.doubles + ' double' : '') + '</td><td><button class="btn btn-ghost ea" data-a="' + a.id + '">Change</button></td></tr>').join('') + '</tbody></table>' : '<p class="empty">No subjects yet. Use the subject mapper to give ' + esc(t.name) + ' a class.</p>') + '<p class="row-act"><a class="btn btn-line" href="#/office/mapper">Open the subject mapper</a></p></section>' +
      '<section class="panel"><h2>When ' + esc(t.name.split(' ').slice(-1)[0]) + ' is not available</h2><p class="muted">Tick the periods this teacher cannot teach (for example, part-time days). The generator keeps them free.</p><div class="avail"><table><thead><tr><th></th>' + TT.rows(O.day).filter(r => !r.brk).map(r => '<th>' + r.p + '</th>').join('') + '</tr></thead><tbody>' + dayNames().map((dn, d) => '<tr><th>' + esc(dn.slice(0, 3)) + '</th>' + TT.rows(O.day).filter(r => !r.brk).map(r => { const k = d + '-' + r.p; return '<td><label class="av"><input type="checkbox" data-k="' + k + '"' + (t.unavailable.includes(k) ? ' checked' : '') + ' aria-label="' + esc(dn) + ' lesson ' + r.p + ' not available"><span></span></label></td>'; }).join('') + '</tr>').join('') + '</tbody></table></div></section></div>');
    $('#edT').onclick = () => editTeacher(t); $('#prT').onclick = () => window.print();
    document.querySelectorAll('.ea').forEach(b => b.onclick = () => editAlloc(Al(b.dataset.a)));
    document.querySelectorAll('[data-k]').forEach(cb => cb.onchange = () => { const k = cb.dataset.k; t.unavailable = t.unavailable.filter(x => x !== k); if (cb.checked) t.unavailable.push(k); touched(); });
  }
  function editTeacher(t) {
    const isNew = !t; t = t || { name: '', short: '', phone: '', maxLoad: 0, unavailable: [] };
    modal(isNew ? 'Add a teacher' : 'Edit ' + esc(t.name), '<form id="tform" novalidate><label>Name as on the timetable<input name="name" maxlength="60" value="' + esc(t.name) + '" placeholder="For example: Madame Neema"></label><div class="two"><label>Code<input name="short" maxlength="5" value="' + esc(t.short) + '" placeholder="NEE"></label><label>Phone <span class="opt-l">(optional)</span><input name="phone" maxlength="20" value="' + esc(t.phone || '') + '"></label></div><label>Most periods a week <span class="opt-l">(blank uses the school limit of ' + O.loadMax + ')</span><input name="max" type="number" min="1" max="45" value="' + (t.maxLoad || '') + '"></label><p class="err" id="te"></p><div class="row-act"><button class="btn btn-main">' + (isNew ? 'Add the teacher' : 'Save') + '</button>' + (isNew ? '' : '<button type="button" class="btn btn-ghost" id="trm">Remove the teacher</button>') + '</div></form>', d => {
      const f = d.querySelector('#tform');
      f.name.oninput = () => { if (isNew && !f.short.dataset.touched) f.short.value = f.name.value.replace(/^(Sir|Madame|Sr\.|Mr|Mrs|Ms|Dr)\.?\s+/i, '').slice(0, 3).toUpperCase(); }; f.short.oninput = () => { f.short.dataset.touched = 1; };
      f.onsubmit = e => { e.preventDefault(); const name = f.name.value.trim(), short = f.short.value.trim().toUpperCase(); if (name.length < 3 || !short) { d.querySelector('#te').textContent = 'Enter the name and a short code.'; return; } if (O.teachers.some(x => x !== t && x.short === short)) { d.querySelector('#te').textContent = 'Another teacher already uses the code ' + short + '.'; return; }
        Object.assign(t, { name, short, phone: f.phone.value.trim(), maxLoad: +f.max.value || 0 }); if (isNew) { t.id = TT.uid('t'); O.teachers.push(t); } touched(); d.close(); location.hash = '#/office/teachers/' + t.id; route(cur); };
      const rm = d.querySelector('#trm'); if (rm) PL.confirmBtn(rm, 'Press again: their subjects will have no teacher', () => { O.allocs.forEach(a => { if (a.teacher === t.id) a.teacher = null; }); O.teachers = O.teachers.filter(x => x !== t); O.duty.teachers = O.duty.teachers.filter(x => x !== t.id); touched(); d.close(); location.hash = '#/office/teachers'; });
    });
  }

  /* ---------- Classes ---------- */
  async function classesPage(args) {
    page('o-cls', '<p class="muted">Loading…</p>'); await load();
    const cap = TT.capacity(O.day), CT = TT.classTotals(O);
    if (args[0]) {
      const c = Cl(args[0]); if (!c) { location.hash = '#/office/classes'; return; }
      const al = O.allocs.filter(a => a.cls === c.id).sort((a, b) => Sj(a.subj).name.localeCompare(Sj(b.subj).name)), missing = O.subjects.filter(s => !al.some(a => a.subj === s.id));
      page('o-cls', '<p class="crumb"><a href="#/office/classes">Classes</a></p>' + head(esc(c.name), (c.form >= 5 ? 'A level' : 'O level') + ' · Form ' + ROMAN[c.form] + ' · ' + CT[c.id] + ' of ' + cap + ' periods used, ' + (cap - CT[c.id]) + ' left for study periods', '<button class="btn btn-line" id="edC">Edit class</button>') +
        '<section class="panel"><div class="panel-top"><h2>Subjects</h2><span class="fill"><span class="fill-f' + (CT[c.id] > cap ? ' over' : '') + '" style="width:' + Math.min(100, CT[c.id] / cap * 100) + '%"></span></span></div><table class="ptab"><thead><tr><th>Subject</th><th>Teacher</th><th>Time a week</th><th>Doubles</th><th></th></tr></thead><tbody>' +
        al.map(a => '<tr><td>' + chipSub(Sj(a.subj)) + ' ' + esc(Sj(a.subj).name) + '</td><td><select class="tsel" data-a="' + a.id + '" aria-label="Teacher for ' + esc(Sj(a.subj).name) + '"><option value="">No teacher yet</option>' + sortTeachers(O.teachers).map(t => '<option value="' + t.id + '"' + (t.id === a.teacher ? ' selected' : '') + '>' + esc(t.name) + '</option>').join('') + '</select></td><td><select class="psel" data-a="' + a.id + '" aria-label="Time a week">' + [3, 4, 5, 6, 7, 8].concat([3, 4, 5, 6, 7, 8].includes(a.periods) ? [] : [a.periods]).map(n => '<option value="' + n + '"' + (n === a.periods ? ' selected' : '') + '>' + mins(n) + ' min (' + n + ')</option>').join('') + '</select></td><td><select class="dsel" data-a="' + a.id + '" aria-label="Doubles">' + [0, 1, 2, 3].map(n => '<option value="' + n + '"' + (n === (a.doubles || 0) ? ' selected' : '') + '>' + (n || 'None') + '</option>').join('') + '</select></td><td><button class="btn btn-ghost rmA" data-a="' + a.id + '">Remove</button></td></tr>').join('') + '</tbody></table>' +
        (missing.length ? '<form id="addA" class="inline-add"><select name="s" aria-label="Subject to add">' + missing.map(s => '<option value="' + s.id + '">' + esc(s.name) + '</option>').join('') + '</select><button class="btn btn-main">Add subject</button></form>' : '') + '</section>' +
        '<section class="panel"><h2 class="print-title">Class timetable</h2>' + (O.timetable && O.timetable.grid[c.id] ? gridTable(classCells(c.id), { freeText: '<span class="study">Study</span>', today: nowInfo().dIdx }) : '<p class="empty">Generate the timetable to see it here.</p>') + '</section>');
      document.querySelectorAll('.tsel').forEach(s => s.onchange = () => { Al(s.dataset.a).teacher = s.value || null; touched(); });
      document.querySelectorAll('.psel').forEach(s => s.onchange = () => { const a = Al(s.dataset.a); a.periods = +s.value; if (a.doubles * 2 > a.periods) a.doubles = Math.floor(a.periods / 2); touched(); classesPage(args); });
      document.querySelectorAll('.dsel').forEach(s => s.onchange = () => { const a = Al(s.dataset.a); a.doubles = Math.min(+s.value, Math.floor(a.periods / 2)); touched(); classesPage(args); });
      document.querySelectorAll('.rmA').forEach(b => PL.confirmBtn(b, 'Press again', () => { O.allocs = O.allocs.filter(a => a.id !== b.dataset.a); touched(); classesPage(args); }));
      const fa = $('#addA'); if (fa) fa.onsubmit = e => { e.preventDefault(); const s = Sj(fa.s.value); O.allocs.push({ id: TT.uid('a'), cls: c.id, subj: s.id, teacher: null, periods: 4, doubles: s.practical ? 1 : 0 }); touched(); classesPage(args); };
      $('#edC').onclick = () => editClass(c);
      return;
    }
    const classes = O.classes.slice().sort((a, b) => a.form - b.form || a.short.localeCompare(b.short));
    page('o-cls', head('Classes', O.classes.length + ' classes. Each class has ' + cap + ' periods a week; periods without a subject become study periods.', '<button class="btn btn-line" id="addC">Add a class</button>') +
      ['O', 'A'].map(L => { const list = classes.filter(c => lvl(c) === L); return list.length ? '<h2 class="h-sec">' + (L === 'O' ? 'O level' : 'A level') + '</h2><div class="cls-grid">' + list.map(c => { const al = O.allocs.filter(a => a.cls === c.id), open = al.filter(a => !a.teacher).length; return '<a class="cls-card" href="#/office/classes/' + c.id + '"><span class="cls-n">' + esc(c.short) + '</span><strong>' + esc(c.name) + '</strong><span class="fill"><span class="fill-f' + (CT[c.id] > cap ? ' over' : '') + '" style="width:' + Math.min(100, CT[c.id] / cap * 100) + '%"></span></span><small>' + CT[c.id] + ' of ' + cap + ' periods · ' + al.length + ' subjects' + (open ? ' · <b class="warn-t">' + open + ' without a teacher</b>' : '') + '</small></a>'; }).join('') + '</div>' : ''; }).join(''));
    $('#addC').onclick = () => editClass(null);
  }
  function editClass(c) {
    const isNew = !c; c = c || { name: '', short: '', form: 1 };
    modal(isNew ? 'Add a class' : 'Edit ' + esc(c.name), '<form id="cform" novalidate><label>Form<select name="form">' + [1, 2, 3, 4, 5, 6].map(f => '<option value="' + f + '"' + (f === c.form ? ' selected' : '') + '>Form ' + ROMAN[f] + (f >= 5 ? ' (A level)' : '') + '</option>').join('') + '</select></label><div class="two"><label>Name<input name="name" maxlength="40" value="' + esc(c.name) + '" placeholder="Form IC"></label><label>Short name<input name="short" maxlength="10" value="' + esc(c.short) + '" placeholder="IC"></label></div>' + (isNew ? '<label class="check"><input type="checkbox" name="copy" checked> Copy the subjects (without teachers) from another class in the same form</label>' : '') + '<p class="err" id="ce"></p><div class="row-act"><button class="btn btn-main">' + (isNew ? 'Add the class' : 'Save') + '</button>' + (isNew ? '' : '<button type="button" class="btn btn-ghost" id="crm">Delete the class</button>') + '</div></form>', d => {
      const f = d.querySelector('#cform');
      f.onsubmit = e => { e.preventDefault(); const name = f.name.value.trim(), short = f.short.value.trim().toUpperCase(), form = +f.form.value; if (!name || !short) { d.querySelector('#ce').textContent = 'Enter the name and short name.'; return; }
        if (isNew) { const id = TT.uid('c'); O.classes.push({ id, name, short, form }); if (f.copy && f.copy.checked) { const src = O.classes.find(x => x.form === form && x.id !== id); if (src) O.allocs.filter(a => a.cls === src.id).forEach(a => O.allocs.push({ id: TT.uid('a'), cls: id, subj: a.subj, teacher: null, periods: a.periods, doubles: a.doubles })); } touched(); d.close(); location.hash = '#/office/classes/' + id; return; }
        Object.assign(c, { name, short, form }); touched(); d.close(); route(cur); };
      const rm = d.querySelector('#crm'); if (rm) PL.confirmBtn(rm, 'Press again: delete the class and its subjects', () => { O.classes = O.classes.filter(x => x !== c); O.allocs = O.allocs.filter(a => a.cls !== c.id); if (O.timetable) delete O.timetable.grid[c.id]; touched(); d.close(); location.hash = '#/office/classes'; });
    });
  }

  /* ---------- Analytics ---------- */
  async function analytics() {
    page('o-ana', '<p class="muted">Loading…</p>'); await load();
    const A = TT.analytics(O), L = teacherLoads(), active = A.teachers.filter(x => x.load);
    const kpi = (v, l, cls) => '<div class="tile' + (cls ? ' ' + cls : '') + '"><b>' + v + '</b><span>' + l + '</span></div>';
    const maxSub = Math.max(...A.subj.map(x => x.periods), 1);
    const heat = O.timetable ? '<section class="panel"><h2>Lessons per day for each teacher</h2><p class="muted">Darker squares are busier days. A balanced week has no very dark or very light days.</p><div class="table-wrap"><table class="heat"><thead><tr><th>Teacher</th>' + dayNames().map(d => '<th>' + esc(d.slice(0, 3)) + '</th>').join('') + '<th>Most in a row</th></tr></thead><tbody>' + active.sort((a, b) => b.load - a.load).map(x => '<tr><th>' + esc(x.t.name) + '</th>' + x.perDay.map(n => '<td style="--h:' + (n / O.day.periods) + '"><span>' + n + '</span></td>').join('') + '<td class="' + (x.maxRun > 4 ? 'warn-t' : '') + '">' + x.maxRun + '</td></tr>').join('') + '</tbody></table></div></section>' : '';
    page('o-ana', head('Analytics', 'The load balance across teachers and classes, the subjects that still need teachers, and how well the timetable spreads each subject across the week.') +
      '<div class="tiles">' + kpi(O.teachers.length, 'Teachers') + kpi(O.classes.length, 'Classes') + kpi(A.totalPeriods, 'Periods a week to teach') + kpi(A.openPeriods, 'Periods with no teacher', A.openPeriods ? 'hot' : '') + kpi(A.mean.toFixed(1), 'Average teacher load') + kpi('±' + A.sd.toFixed(1), 'Spread of loads (lower is fairer)') + kpi(A.spread == null ? '–' : Math.round(A.spread * 100) + '%', 'Subjects once a day at most') + kpi(A.clashes, 'Clashes', A.clashes ? 'hot' : '') + '</div>' +
      '<div class="dash-cols"><section class="panel"><h2>Teacher load</h2><p class="muted">Periods a week. The line marks each teacher’s limit; red is over the limit, grey is under ' + O.loadMin + '.</p>' + loadBars(L) + '</section>' +
      '<section class="panel"><h2>Class periods</h2><p class="muted">Periods used out of ' + A.cap + ' a week. The rest are study periods.</p><ol class="load-bars">' + A.classes.map(x => '<li><a href="#/office/classes/' + x.c.id + '">' + esc(x.c.short) + '</a><span class="lb-t"><span class="lb-f ' + (x.total > A.cap ? 'over' : 'ok') + '" style="width:' + Math.min(100, x.total / A.cap * 100) + '%"></span>' + (x.open ? '<span class="lb-open" style="width:' + (x.open / A.cap * 100) + '%"></span>' : '') + '</span><b>' + x.total + '</b></li>').join('') + '</ol><p class="muted"><span class="key-open"></span> part with no teacher yet</p></section></div>' +
      '<section class="panel"><h2>Subjects</h2><div class="table-wrap"><table class="ptab"><thead><tr><th>Subject</th><th>Classes</th><th>Teachers</th><th>Periods a week</th><th></th><th>No teacher</th></tr></thead><tbody>' + A.subj.sort((a, b) => b.periods - a.periods).map(x => '<tr><td>' + chipSub(x.s) + ' ' + esc(x.s.name) + '</td><td>' + x.classes + '</td><td>' + x.teachers + '</td><td>' + x.periods + '</td><td class="sbar"><span style="width:' + (x.periods / maxSub * 100) + '%;background:' + x.s.color + '"></span></td><td>' + (x.open ? '<span class="chip low">' + x.open + ' periods</span>' : '') + '</td></tr>').join('') + '</tbody></table></div></section>' + heat);
  }

  /* ---------- Teacher on duty ---------- */
  async function duty() {
    page('o-duty', '<p class="muted">Loading…</p>'); await load();
    if (!O.duty.roster) O.duty.roster = TT.dutyRoster(O);
    const R = O.duty.roster, w = TT.currentWeek(O), counts = {}; R.forEach(ws => ws.forEach(id => counts[id] = (counts[id] || 0) + 1));
    const list = sortTeachers(O.teachers);
    page('o-duty', head('Teacher on duty', esc(O.school.term) + ', ' + R.length + ' weeks from ' + new Date(O.school.termStart + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + '. ' + O.duty.perWeek + ' teachers on duty each week.', '<button class="btn btn-ghost" id="prD">Print the roster</button>') +
      '<div class="dash-cols"><section class="panel"><h2>Roster</h2><div class="table-wrap"><table class="ptab duty"><thead><tr><th>Week</th><th>Dates</th><th>On duty</th><th class="no-print">Duty report</th></tr></thead><tbody>' +
      R.map((ws, i) => { const s = TT.weekStart(O, i), e = new Date(s); e.setDate(e.getDate() + 4); return '<tr class="' + (i === w ? 'now' : i < w ? 'past' : '') + '"><td><b>' + (i + 1) + '</b>' + (i === w ? ' <span class="chip ok">This week</span>' : '') + '</td><td>' + s.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ' – ' + e.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + '</td><td>' + ws.map((id, k) => '<select class="dsel2" data-w="' + i + '" data-k="' + k + '" aria-label="Teacher on duty, week ' + (i + 1) + '">' + list.map(t => '<option value="' + t.id + '"' + (t.id === id ? ' selected' : '') + '>' + esc(t.name) + '</option>').join('') + '</select><span class="print-only">' + esc((T(id) || {}).name || '') + '</span>').join(' ') + '</td><td class="no-print"><button class="linkish dlog" data-w="' + i + '">' + (O.duty.log[i] ? 'Open report' : 'Write report') + '</button></td></tr>'; }).join('') + '</tbody></table></div></section>' +
      '<section class="panel no-print"><h2>Set up the rotation</h2><form id="dform" novalidate><div class="two"><label>Teachers each week<select name="per">' + [1, 2, 3, 4].map(n => '<option' + (n === O.duty.perWeek ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label><label>Weeks in the term<input name="weeks" type="number" min="1" max="20" value="' + (O.school.weeks || 13) + '"></label></div><label>Term starts<input name="start" type="date" value="' + esc(O.school.termStart) + '"></label><fieldset class="duty-who"><legend>Who takes turns</legend>' + list.map(t => '<label class="check"><input type="checkbox" name="who" value="' + t.id + '"' + (O.duty.teachers.includes(t.id) ? ' checked' : '') + '> ' + esc(t.name) + ' <small class="muted">' + (counts[t.id] || 0) + '×</small></label>').join('') + '</fieldset><p class="muted">Everyone ticked takes turns as evenly as the weeks allow, and nobody is on duty two weeks running when it can be avoided.</p><div class="row-act"><button class="btn btn-main">Make the roster</button></div></form></section></div>');
    $('#prD').onclick = () => window.print();
    document.querySelectorAll('.dsel2').forEach(s => s.onchange = () => { O.duty.roster[+s.dataset.w][+s.dataset.k] = s.value; save(); });
    document.querySelectorAll('.dlog').forEach(b => b.onclick = () => { const i = +b.dataset.w; modal('Duty report · week ' + (i + 1), '<p class="muted">On duty: ' + R[i].map(id => esc((T(id) || {}).name || id)).join(', ') + '</p><form id="lform"><label>What happened this week<textarea name="t" rows="8" maxlength="4000" placeholder="Attendance, discipline, cleanliness, meals, visitors, anything to follow up.">' + esc(O.duty.log[i] || '') + '</textarea></label><div class="row-act"><button class="btn btn-main">Save the report</button></div></form>', d => { d.querySelector('#lform').onsubmit = e => { e.preventDefault(); O.duty.log[i] = e.target.t.value.trim(); save(); d.close(); duty(); }; }); });
    $('#dform').onsubmit = e => { e.preventDefault(); const f = e.target; O.duty.perWeek = +f.per.value; O.school.weeks = +f.weeks.value || 13; O.school.termStart = f.start.value || O.school.termStart; O.duty.teachers = [...f.querySelectorAll('input[name=who]:checked')].map(x => x.value); O.duty.roster = TT.dutyRoster(O); save(); duty(); };
  }

  /* ---------- School day and setup ---------- */
  async function setup() {
    page('o-set', '<p class="muted">Loading…</p>'); await load();
    const D = O.day;
    page('o-set', head('School day', 'The shape of the day decides how many periods each class has. Change it here; the timetable must then be generated again.') +
      '<div class="dash-cols"><section class="panel"><h2>The day</h2><form id="dayf" novalidate><div class="two"><label>School starts<input name="start" type="time" value="' + D.start + '"></label><label>Lesson length (minutes)<input name="len" type="number" min="20" max="90" value="' + D.len + '"></label></div><label>Lessons a day<input name="periods" type="number" min="4" max="12" value="' + D.periods + '"></label>' +
      D.breaks.map((b, i) => '<fieldset class="brk"><legend>' + esc(b.label) + '</legend><div class="three"><label>Name<input name="bl' + i + '" value="' + esc(b.label) + '" maxlength="20"></label><label>After lesson<input name="ba' + i + '" type="number" min="1" max="11" value="' + b.after + '"></label><label>Minutes<input name="bm' + i + '" type="number" min="5" max="90" value="' + b.mins + '"></label></div></fieldset>').join('') +
      '<p class="err" id="dye"></p><div class="row-act"><button class="btn btn-main">Save the day</button></div></form></section>' +
      '<section class="panel"><h2>How the day looks</h2><ol class="day-preview">' + TT.rows(D).map(r => '<li class="' + (r.brk ? 'brk' : '') + '"><span>' + TT.fmt(r.from) + ' – ' + TT.fmt(r.to) + '</span><b>' + (r.brk ? esc(r.label) : 'Lesson ' + r.p) + '</b></li>').join('') + '</ol><p class="muted">' + D.periods + ' lessons × ' + D.days.length + ' days = <b>' + TT.capacity(D) + ' periods a week</b>. 160 minutes is ' + 160 / D.len + ' periods; 200 minutes is ' + 200 / D.len + '.</p></section></div>' +
      '<div class="dash-cols"><section class="panel"><h2>School and term</h2><form id="schf" novalidate><label>School name<input name="name" value="' + esc(O.school.name) + '" maxlength="100"></label><div class="two"><label>Short name<input name="short" value="' + esc(O.school.short) + '" maxlength="40"></label><label>Term<input name="term" value="' + esc(O.school.term) + '" maxlength="40"></label></div><div class="two"><label>Teacher load limit (periods)<input name="max" type="number" min="5" max="45" value="' + O.loadMax + '"></label><label>Light load below<input name="min" type="number" min="0" max="40" value="' + O.loadMin + '"></label></div><label>You are on the timetable as<select name="me">' + sortTeachers(O.teachers).map(t => '<option value="' + t.id + '"' + (t.id === O.meId ? ' selected' : '') + '>' + esc(t.name) + '</option>').join('') + '</select></label><div class="row-act"><button class="btn btn-main">Save</button></div></form></section>' +
      '<section class="panel"><h2>Subjects</h2><ul class="subj-list">' + O.subjects.map(s => '<li>' + chipSub(s) + ' <span>' + esc(s.name) + (s.practical ? ' <small class="muted">practical</small>' : '') + '</span><button class="linkish es" data-s="' + s.id + '">Edit</button></li>').join('') + '</ul><p class="row-act"><button class="btn btn-line" id="addS">Add a subject</button></p></section></div>' +
      '<section class="panel"><h2>Back up and restore</h2><p class="muted">Download everything in the Academic Office as one file, or bring back a file you downloaded before. Starting again restores the St. Ursula Mtumba list you began with.</p><div class="row-act"><button class="btn btn-line" id="exp">Download a backup</button><label class="btn btn-line file-btn">Restore from a backup<input type="file" id="imp" accept="application/json,.json" hidden></label><button class="btn btn-ghost" id="rst">Start again</button></div><p class="err" id="bke"></p></section>');
    $('#dayf').onsubmit = e => { e.preventDefault(); const f = e.target, per = +f.periods.value, len = +f.len.value; const br = O.day.breaks.map((b, i) => ({ label: f['bl' + i].value.trim() || b.label, after: +f['ba' + i].value, mins: +f['bm' + i].value })); if (br.some(b => b.after >= per)) { $('#dye').textContent = 'A break must come before the last lesson.'; return; } Object.assign(O.day, { start: f.start.value, len, periods: per, breaks: br }); O.teachers.forEach(t => t.unavailable = t.unavailable.filter(k => +k.split('-')[1] <= per)); O.timetable = null; save(); setup(); };
    $('#schf').onsubmit = e => { e.preventDefault(); const f = e.target; Object.assign(O.school, { name: f.name.value.trim() || O.school.name, short: f.short.value.trim() || O.school.short, term: f.term.value.trim() }); O.loadMax = +f.max.value || 30; O.loadMin = +f.min.value || 0; O.meId = f.me.value; save(); setup(); };
    document.querySelectorAll('.es').forEach(b => b.onclick = () => editSubject(Sj(b.dataset.s), setup)); $('#addS').onclick = () => editSubject(null, setup);
    $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(O, null, 1)], { type: 'application/json' })); a.download = 'academic-office-backup-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.append(a); a.click(); a.remove(); };
    $('#imp').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const x = JSON.parse(await f.text()); if (!x.teachers || !x.classes || !x.allocs || !x.day) throw new Error(); O = x; save(); setup(); } catch (er) { $('#bke').textContent = 'That file is not an Academic Office backup.'; } };
    PL.confirmBtn($('#rst'), 'Press again: replace everything with the starting list', () => { O = TT.seed(); save(); setup(); });
  }

  /* ---------- routing ---------- */
  let cur = [];
  function route(p) {
    cur = p || [];
    const [k, ...rest] = cur;
    if (k === 'mapper') return mapper();
    if (k === 'timetable') return timetable(rest);
    if (k === 'teachers') return teachers(rest);
    if (k === 'classes') return classesPage(rest);
    if (k === 'analytics') return analytics();
    if (k === 'duty') return duty();
    if (k === 'setup') return setup();
    return today();
  }
  const safe = fn => async (...a) => { try { await fn(...a); } catch (e) { if (e.message !== 'signed-out') { const m = document.getElementById('main'); if (m) m.innerHTML = '<p class="err">' + esc(e.message) + '</p><button class="btn btn-ghost" onclick="location.reload()">Try again</button>'; } } };
  return { route: safe(route) };
};
