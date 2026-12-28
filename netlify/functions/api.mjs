/* Pius-Lab API. One Netlify Function at /api/* with data in a Netlify Blobs store called "pius-lab".
   Covers: sign-in, account requests, student progress, assignments and marking, tuition requests,
   live online classes (BigBlueButton, or Jitsi Meet until a BigBlueButton server is set),
   and the Academic Office document (teachers, classes, subjects, timetable, duty roster, notes). */
import crypto from 'node:crypto';

// Pius Kailembo signs in with his phone number. The starting password is stored only as a salted scrypt hash;
// after he changes it in Settings, the new hash lives in the data store instead.
const ADMIN_ID = '0759615684';
const ADMIN_NAME = 'Pius Kailembo';
const ADMIN_SEED = { salt: '0457d3471bfd9949fcd9ba372c490d1f', hash: 'dd99fc4f43edaa2bb61eb784d6ee9837bad36b97a686b25eaec18821d1916b13' };
const SCOPES = ['phy1', 'phy2', 'phy3', 'phy4', 'phy5', 'phy6', 'math1', 'math2', 'math3', 'math4', 'math5', 'math6'];
const DAY = 864e5, MIN = 6e4;

/* ---------- storage ---------- */
let storeCache;
async function db() {
  if (globalThis.__PIUS_LAB_STORE__) return globalThis.__PIUS_LAB_STORE__; // local testing
  if (!storeCache) { const { getStore } = await import('@netlify/blobs'); storeCache = getStore({ name: 'pius-lab', consistency: 'strong' }); }
  return storeCache;
}
const getJ = async k => (await db()).get(k, { type: 'json' });
const setJ = async (k, v) => (await db()).setJSON(k, v);
const del = async k => (await db()).delete(k);
const keys = async prefix => ((await (await db()).list({ prefix })).blobs || []).map(b => b.key);
const all = async prefix => (await Promise.all((await keys(prefix)).map(getJ))).filter(Boolean);

/* ---------- helpers ---------- */
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const fail = (message, status = 400) => json({ error: message }, status);
const text = (s, n) => String(s || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ').trim().slice(0, n);
const oneLine = (s, n) => text(s, n).replace(/\s+/g, ' ');
const okEmail = e => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(e);
// An account is identified by an email address or a Tanzanian phone number (stored as 0XXXXXXXXX).
function cleanId(v) {
  const s = String(v || '').trim().toLowerCase();
  if (s.includes('@')) return okEmail(s) ? s : '';
  let d = s.replace(/[^\d]/g, '');
  if (d.startsWith('255') && d.length === 12) d = '0' + d.slice(3);
  if (d.length === 9 && /^[67]/.test(d)) d = '0' + d;
  return /^0[67]\d{8}$/.test(d) ? d : '';
}
const cleanScopes = a => [...new Set((Array.isArray(a) ? a : []).filter(s => SCOPES.includes(s)))];
const hashPw = (pw, salt) => crypto.scryptSync(String(pw), salt, 32).toString('hex');
const samePw = (pw, rec) => { const a = Buffer.from(hashPw(pw, rec.salt), 'hex'), b = Buffer.from(rec.hash, 'hex'); return a.length === b.length && crypto.timingSafeEqual(a, b); };
const newPw = pw => { const salt = crypto.randomBytes(16).toString('hex'); return { salt, hash: hashPw(pw, salt) }; };
const b64 = s => Buffer.from(s).toString('base64url');
const rid = (n = 8) => crypto.randomBytes(n).toString('hex');
const enc = encodeURIComponent;

async function secret() {
  if (process.env.PIUS_LAB_SECRET) return process.env.PIUS_LAB_SECRET;
  let s = await getJ('config/secret');
  if (!s) { s = { v: crypto.randomBytes(32).toString('hex') }; await setJ('config/secret', s); }
  return s.v;
}
async function sign(payload) { const body = b64(JSON.stringify(payload)); const mac = crypto.createHmac('sha256', await secret()).update(body).digest('base64url'); return body + '.' + mac; }
async function verify(token) {
  const [body, mac] = String(token || '').split('.'); if (!body || !mac) return null;
  const good = crypto.createHmac('sha256', await secret()).update(body).digest('base64url');
  if (good.length !== mac.length || !crypto.timingSafeEqual(Buffer.from(good), Buffer.from(mac))) return null;
  try { const p = JSON.parse(Buffer.from(body, 'base64url').toString()); return p.x > Date.now() ? p : null; } catch { return null; }
}

async function getUser(id) {
  const u = await getJ('user/' + id);
  if (u) return u;
  if (id === ADMIN_ID) return { id, name: ADMIN_NAME, role: 'admin', scopes: SCOPES, ...ADMIN_SEED, v: 1, createdAt: 0 };
  return null;
}
const pub = u => ({ id: u.id, name: u.name, role: u.role, scopes: u.role === 'admin' ? SCOPES : u.scopes, school: u.school || '' });
async function auth(req) {
  const p = await verify((req.headers.get('authorization') || '').replace(/^Bearer\s+/i, ''));
  if (!p) return null;
  const u = await getUser(p.e);
  if (!u || u.v !== p.v) return null; // deleted, or password changed since this sign-in
  return u;
}
const emptyProg = () => ({ done: {}, quiz: {}, events: [], last: 0 });
const getProg = async id => (await getJ('prog/' + id)) || emptyProg();
const sees = (u, scope) => u.role === 'admin' || (u.scopes || []).includes(scope);

/* ---------- live classes ---------- */
// BigBlueButton is used when a server URL and shared secret are set (environment variables BBB_URL and
// BBB_SECRET, or Settings in the app). Without them, classes open in a Jitsi Meet room so they still work.
async function bbbConf() {
  if (process.env.BBB_URL && process.env.BBB_SECRET) return { url: process.env.BBB_URL, secret: process.env.BBB_SECRET, from: 'env' };
  const c = await getJ('config/bbb'); return c && c.url && c.secret ? { ...c, from: 'settings' } : null;
}
const bbbBase = u => { let b = String(u).trim(); if (!/\/api\/?$/.test(b)) b = b.replace(/\/+$/, '') + (/\/bigbluebutton$/.test(b.replace(/\/+$/, '')) ? '/api' : '/bigbluebutton/api'); return b.replace(/\/+$/, '') + '/'; };
const bbbUrl = (conf, call, params) => { const q = Object.entries(params).map(([k, v]) => k + '=' + enc(v)).join('&'); const sum = crypto.createHash('sha1').update(call + q + conf.secret).digest('hex'); return bbbBase(conf.url) + call + '?' + q + (q ? '&' : '') + 'checksum=' + sum; };
const classOpen = c => Date.now() >= c.start - 15 * MIN && Date.now() <= c.start + (c.mins + 30) * MIN;
const visibleClass = (u, c) => u.role === 'admin' || (c.only && c.only.length ? c.only.includes(u.id) : sees(u, c.scope));

/* ---------- routes ---------- */
async function route(req, path, url) {
  const m = req.method;
  const body = m === 'POST' || m === 'PATCH' || m === 'PUT' ? await req.json().catch(() => ({})) : {};
  const seg = path.split('/');

  if (path === 'request' && m === 'POST') {
    const id = cleanId(body.id), name = oneLine(body.name, 80), scopes = cleanScopes(body.scopes);
    if (name.length < 2) return fail('Enter your full name.');
    if (!id) return fail('Enter a valid email address or phone number.');
    if (!scopes.length) return fail('Choose at least one subject and form.');
    if (id === ADMIN_ID || await getJ('user/' + id)) return fail('This email or phone number already has an account. Sign in instead, or ask Mr Kailembo to reset your password.');
    const existing = await getJ('req/' + id);
    await setJ('req/' + id, { id, name, scopes, school: oneLine(body.school, 100), note: text(body.note, 500), at: existing ? existing.at : Date.now(), updated: existing ? Date.now() : 0 });
    return json({ ok: true, updated: !!existing });
  }

  if (path === 'login' && m === 'POST') {
    const id = cleanId(body.id), lockKey = 'lock/' + (id || 'x');
    if (!id) return fail('Enter your email address or phone number.', 401);
    const lock = (await getJ(lockKey)) || { n: 0, until: 0 };
    if (lock.until > Date.now()) return fail('Too many wrong attempts. Wait ' + Math.ceil((lock.until - Date.now()) / MIN) + ' minutes and try again.', 429);
    const u = await getUser(id);
    if (!u || !samePw(body.password || '', u)) {
      lock.n += 1; if (lock.n >= 5) { lock.until = Date.now() + 10 * MIN; lock.n = 0; } await setJ(lockKey, lock);
      if (!u && await getJ('req/' + id)) return fail('Your account request has not been accepted yet. Mr Kailembo will give you your password when it is.', 401);
      return fail('That sign-in and password do not match. Check for typing mistakes and try again.', 401);
    }
    if (lock.n) await del(lockKey);
    const token = await sign({ e: u.id, v: u.v, x: Date.now() + (body.remember ? 30 : 1) * DAY });
    return json({ token, user: pub(u) });
  }

  const me = await auth(req);
  if (!me) return fail('Your session has ended. Please sign in again.', 401);
  const admin = me.role === 'admin';

  if (path === 'me' && m === 'GET') return json({ user: pub(me) });

  if (path === 'progress' && m === 'GET') { const p = await getProg(me.id); return json({ done: p.done, quiz: p.quiz }); }
  if (path === 'progress' && m === 'POST') {
    if (admin) return json({ ok: true });
    const k = text(body.key, 60); if (!/^[a-z0-9]+\/[a-z0-9]+$/.test(k)) return fail('Bad chapter.');
    const p = await getProg(me.id), now = Date.now();
    if (body.type === 'lesson') { if (body.done) p.done[k] = now; else delete p.done[k]; p.events.push({ t: 'lesson', k, done: !!body.done, at: now }); }
    else if (body.type === 'quiz') {
      const s = Math.max(0, Math.min(50, body.s | 0)), n = Math.max(1, Math.min(50, body.n | 0)), q = p.quiz[k] || { best: 0, n, tries: 0, sum: 0, last: 0 };
      q.tries += 1; q.sum += s / n; q.n = n; q.best = Math.max(q.best, s); q.last = s; q.at = now; p.quiz[k] = q; p.events.push({ t: 'quiz', k, s, n, at: now });
    } else return fail('Unknown progress type.');
    p.events = p.events.slice(-200); p.last = now; await setJ('prog/' + me.id, p);
    return json({ ok: true });
  }

  if (path === 'password' && m === 'POST') {
    if (!samePw(body.current || '', me)) return fail('Your current password is not correct.');
    if (String(body.next || '').length < 6) return fail('The new password must have at least 6 characters.');
    const u = { ...me, ...newPw(body.next), v: (me.v || 1) + 1 }; await setJ('user/' + me.id, u);
    return json({ token: await sign({ e: u.id, v: u.v, x: Date.now() + 30 * DAY }), user: pub(u) });
  }

  /* ----- assignments (students and teacher) ----- */
  // Every chapter has a built-in assignment (id "ch-<course>-<chapter>") from the lesson files.
  // Mr Kailembo can also set his own (id "a-<random>") for any form, with a due date and marks.
  if (path === 'assignments' && m === 'GET') {
    const list = (await all('asg/')).filter(a => sees(me, a.scope)).sort((a, b) => (a.due || 9e15) - (b.due || 9e15));
    const mine = admin ? [] : (await all('sub/')).filter(s => s.by === me.id).map(({ image, ...s }) => ({ ...s, hasImage: !!image }));
    return json({ assignments: list, submissions: mine });
  }
  if (seg[0] === 'assignments' && seg[1] && seg[2] === 'submission' && m === 'GET') {
    const s = await getJ('sub/' + seg[1] + '/' + me.id); return json({ submission: s || null });
  }
  if (seg[0] === 'assignments' && seg[1] && seg[2] === 'submit' && m === 'POST') {
    if (admin) return fail('Students submit assignments. Use “Mark” to see their work.');
    const aid = seg[1]; let scope, title, outOf = 0;
    if (/^ch-[a-z0-9]+-[a-z0-9]+$/.test(aid)) { scope = aid.split('-')[1]; title = oneLine(body.title, 140) || aid; }
    else { const a = await getJ('asg/' + aid); if (!a) return fail('That assignment no longer exists.', 404); scope = a.scope; title = a.title; outOf = a.marks || 0; if (a.due && a.lock && Date.now() > a.due) return fail('The deadline for this assignment has passed.'); }
    if (!sees(me, scope)) return fail('This assignment is not in your courses.', 403);
    const prev = await getJ('sub/' + aid + '/' + me.id);
    if (prev && prev.marked) return fail('This assignment has already been marked, so it cannot be changed.');
    const answer = text(body.text, 8000), image = String(body.image || '');
    if (image && (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(image) || image.length > 1_400_000)) return fail('The picture is too large or not an image. Try a smaller photo, or clear part of the whiteboard.');
    if (!answer && !image) return fail('Write your answer, or add your working from the whiteboard or a photo, before you submit.');
    const s = { aid, title, scope, by: me.id, name: me.name, text: answer, image, at: Date.now(), updated: prev ? Date.now() : 0, outOf, marked: false };
    await setJ('sub/' + aid + '/' + me.id, s);
    return json({ ok: true, resubmitted: !!prev });
  }

  /* ----- tuition requests ----- */
  if (path === 'tuition' && m === 'GET') return json({ tuition: (await all('tut/')).filter(t => t.by === me.id).sort((a, b) => b.at - a.at) });
  if (path === 'tuition' && m === 'POST') {
    if (admin) return fail('Students send tuition requests.');
    const scope = cleanScopes([body.scope])[0]; if (!scope) return fail('Choose the subject and form.');
    const t = { id: rid(6), by: me.id, name: me.name, scope, topic: oneLine(body.topic, 160), mode: body.mode === 'online' ? 'online' : 'in person', kind: body.kind === 'group' ? 'group' : 'one-to-one', times: oneLine(body.times, 200), note: text(body.note, 600), status: 'new', at: Date.now() };
    if (!t.topic) return fail('Say which topic you want help with.');
    await setJ('tut/' + t.id, t); return json({ ok: true, tuition: t });
  }

  /* ----- live classes ----- */
  if (path === 'classes' && m === 'GET') {
    const list = (await all('live/')).filter(c => visibleClass(me, c) && c.start + (c.mins + 60) * MIN > Date.now() - (admin ? 14 * DAY : 0)).sort((a, b) => a.start - b.start);
    const conf = await bbbConf();
    return json({ classes: list.map(({ room, ...c }) => ({ ...c, open: classOpen(c) })), provider: conf ? 'BigBlueButton' : 'Jitsi Meet' });
  }
  if (seg[0] === 'classes' && seg[1] && seg[2] === 'join' && m === 'POST') {
    const c = await getJ('live/' + seg[1]);
    if (!c || !visibleClass(me, c)) return fail('That class no longer exists.', 404);
    if (!admin && !classOpen(c)) return fail(Date.now() < c.start ? 'This class opens 15 minutes before it starts.' : 'This class has ended.');
    const conf = await bbbConf();
    if (conf) {
      const meetingID = 'pius-lab-' + c.id, modPW = c.room.slice(0, 12), attPW = c.room.slice(12, 24);
      try {
        const r = await fetch(bbbUrl(conf, 'create', { name: c.title, meetingID, attendeePW: attPW, moderatorPW: modPW, record: 'false', welcome: 'Welcome to ' + c.title + ' on Pius-Lab.', duration: String(c.mins + 30) }));
        const x = await r.text(); if (!/<returncode>SUCCESS<\/returncode>/.test(x)) throw new Error(x.match(/<message>(.*?)<\/message>/)?.[1] || 'create failed');
      } catch (e) { return fail('The BigBlueButton server did not answer (' + oneLine(e.message, 120) + '). Check the server address and secret in Settings.', 502); }
      return json({ url: bbbUrl(conf, 'join', { fullName: me.name, meetingID, password: admin ? modPW : attPW, redirect: 'true' }), provider: 'BigBlueButton' });
    }
    return json({ url: 'https://meet.jit.si/PiusLab-' + c.room.slice(0, 20) + '#userInfo.displayName=' + enc('"' + me.name + '"') + '&config.prejoinPageEnabled=false', provider: 'Jitsi Meet' });
  }

  /* ----- Mr Kailembo only ----- */
  if (!path.startsWith('admin/')) return fail('Not found.', 404);
  if (!admin) return fail('Only Mr Kailembo can do this.', 403);

  if (path === 'admin/requests' && m === 'GET') return json({ requests: (await all('req/')).sort((a, b) => b.at - a.at) });
  if (seg[1] === 'requests' && seg[2]) {
    const id = decodeURIComponent(seg[2]), r = await getJ('req/' + id);
    if (!r) return fail('That request no longer exists.', 404);
    if (m === 'DELETE') { await del('req/' + id); return json({ ok: true }); }
    if (seg[3] === 'accept' && m === 'POST') {
      const pw = String(body.password || ''); if (pw.length < 6) return fail('The password must have at least 6 characters.');
      const scopes = cleanScopes(body.scopes); if (!scopes.length) return fail('Give the student at least one subject and form.');
      if (await getJ('user/' + r.id)) return fail('This sign-in already has an account.');
      const u = { id: r.id, name: oneLine(body.name, 80) || r.name, role: 'student', scopes, school: r.school, ...newPw(pw), v: 1, createdAt: Date.now() };
      await setJ('user/' + r.id, u); await del('req/' + id);
      return json({ ok: true, user: pub(u) });
    }
  }

  if (path === 'admin/users' && m === 'GET') {
    const us = (await all('user/')).filter(u => u.role === 'student');
    const subs = await all('sub/');
    const out = await Promise.all(us.map(async u => { const p = await getProg(u.id); const ms = subs.filter(s => s.by === u.id); return { id: u.id, name: u.name, school: u.school || '', scopes: u.scopes, createdAt: u.createdAt, last: p.last, done: p.done, quiz: p.quiz, subs: ms.length, marked: ms.filter(s => s.marked).length, markAvg: ms.filter(s => s.marked && s.outOf).reduce((a, s, _, arr) => a + s.score / s.outOf / arr.length, 0) || null }; }));
    return json({ users: out.sort((a, b) => a.name.localeCompare(b.name)) });
  }
  if (path === 'admin/users' && m === 'POST') {
    const id = cleanId(body.id), name = oneLine(body.name, 80), scopes = cleanScopes(body.scopes), pw = String(body.password || '');
    if (name.length < 2 || !id) return fail('Enter the student’s full name and a valid email address or phone number.');
    if (!scopes.length) return fail('Give the student at least one subject and form.');
    if (pw.length < 6) return fail('The password must have at least 6 characters.');
    if (id === ADMIN_ID || await getJ('user/' + id)) return fail('This sign-in already has an account.');
    await setJ('user/' + id, { id, name, role: 'student', scopes, school: oneLine(body.school, 100), ...newPw(pw), v: 1, createdAt: Date.now() }); await del('req/' + id);
    return json({ ok: true, id });
  }
  if (seg[1] === 'users' && seg[2]) {
    const id = decodeURIComponent(seg[2]), u = await getJ('user/' + id);
    if (!u || u.role !== 'student') return fail('That student no longer exists.', 404);
    if (m === 'DELETE') { await del('user/' + id); await del('prog/' + id); for (const k of (await keys('sub/')).filter(k => k.endsWith('/' + id))) await del(k); return json({ ok: true }); }
    if (m === 'PATCH') {
      if (body.scopes) { const s = cleanScopes(body.scopes); if (!s.length) return fail('Give the student at least one subject and form.'); u.scopes = s; }
      if (body.name) u.name = oneLine(body.name, 80);
      if (body.password) { if (String(body.password).length < 6) return fail('The password must have at least 6 characters.'); Object.assign(u, newPw(body.password)); u.v = (u.v || 1) + 1; }
      await setJ('user/' + id, u); return json({ ok: true });
    }
  }

  if (path === 'admin/stats' && m === 'GET') {
    const us = (await all('user/')).filter(u => u.role === 'student');
    const reqs = (await keys('req/')).length, now = Date.now(), ch = {}, recent = [];
    let attempts = 0, week = 0, sum = 0, active = 0, lessons = 0;
    for (const u of us) {
      const p = await getProg(u.id);
      if (p.last > now - 7 * DAY) active++;
      lessons += Object.keys(p.done).length;
      for (const [k, q] of Object.entries(p.quiz)) { const c = ch[k] || (ch[k] = { tries: 0, sum: 0, students: 0 }); c.tries += q.tries; c.sum += q.sum; c.students++; attempts += q.tries; sum += q.sum; }
      for (const ev of p.events) { if (ev.t === 'quiz' && ev.at > now - 7 * DAY) week++; recent.push({ ...ev, name: u.name }); }
    }
    const subs = await all('sub/'), tut = await all('tut/'), live = await all('live/');
    subs.forEach(s => recent.push({ t: 'sub', k: s.aid, title: s.title, name: s.name, at: s.updated || s.at }));
    recent.sort((a, b) => b.at - a.at);
    const next = live.filter(c => c.start + c.mins * MIN > now).sort((a, b) => a.start - b.start)[0] || null;
    return json({ students: us.length, requests: reqs, active, lessons, attempts, week, avg: attempts ? sum / attempts : null, chapters: ch, recent: recent.slice(0, 14), toMark: subs.filter(s => !s.marked).length, tuitionNew: tut.filter(t => t.status === 'new').length, nextClass: next && (({ room, ...c }) => c)(next) });
  }

  /* assignments the teacher sets */
  if (path === 'admin/assignments' && m === 'POST') {
    const scope = cleanScopes([body.scope])[0], title = oneLine(body.title, 140);
    if (!scope) return fail('Choose the subject and form.'); if (title.length < 3) return fail('Give the assignment a title.');
    const a = { id: body.id && /^a-[a-f0-9]+$/.test(body.id) ? body.id : 'a-' + rid(5), scope, topic: oneLine(body.topic, 60), title, instructions: text(body.instructions, 6000), marks: Math.max(0, Math.min(500, body.marks | 0)), due: +body.due || 0, lock: !!body.lock, createdAt: Date.now() };
    const old = await getJ('asg/' + a.id); if (old) a.createdAt = old.createdAt;
    await setJ('asg/' + a.id, a); return json({ ok: true, assignment: a });
  }
  if (seg[1] === 'assignments' && seg[2] && m === 'DELETE') {
    await del('asg/' + seg[2]); for (const k of await keys('sub/' + seg[2] + '/')) await del(k); return json({ ok: true });
  }
  if (path === 'admin/submissions' && m === 'GET') {
    return json({ submissions: (await all('sub/')).map(({ image, ...s }) => ({ ...s, hasImage: !!image })).sort((a, b) => (a.marked - b.marked) || (b.updated || b.at) - (a.updated || a.at)) });
  }
  if (seg[1] === 'submissions' && seg[2] && seg[3]) {
    const k = 'sub/' + seg[2] + '/' + decodeURIComponent(seg[3]), s = await getJ(k);
    if (!s) return fail('That submission no longer exists.', 404);
    if (m === 'GET') return json({ submission: s });
    if (m === 'POST' && seg[4] === 'mark') {
      const outOf = Math.max(1, Math.min(500, body.outOf | 0)), score = Math.max(0, Math.min(outOf, +body.score || 0));
      Object.assign(s, { marked: true, score, outOf, feedback: text(body.feedback, 3000), markedAt: Date.now() }); await setJ(k, s); return json({ ok: true });
    }
    if (m === 'POST' && seg[4] === 'return') { Object.assign(s, { marked: false, score: undefined, feedback: text(body.feedback, 3000) }); await setJ(k, s); return json({ ok: true }); }
  }

  /* tuition */
  if (path === 'admin/tuition' && m === 'GET') return json({ tuition: (await all('tut/')).sort((a, b) => (a.status === 'new' ? 0 : 1) - (b.status === 'new' ? 0 : 1) || b.at - a.at) });
  if (seg[1] === 'tuition' && seg[2]) {
    const t = await getJ('tut/' + seg[2]); if (!t) return fail('That request no longer exists.', 404);
    if (m === 'DELETE') { await del('tut/' + t.id); return json({ ok: true }); }
    if (m === 'PATCH') {
      if (['accepted', 'declined', 'done', 'new'].includes(body.status)) t.status = body.status;
      if (body.when !== undefined) t.when = +body.when || 0;
      if (body.reply !== undefined) t.reply = text(body.reply, 600);
      if (body.mins) t.mins = Math.max(20, Math.min(240, body.mins | 0));
      if (t.status === 'accepted' && t.mode === 'online' && t.when && body.makeClass) {
        const c = { id: rid(5), title: 'Tuition: ' + t.topic, scope: t.scope, start: t.when, mins: t.mins || 60, only: [t.by], room: rid(16), by: 'tuition', createdAt: Date.now() };
        await setJ('live/' + c.id, c); t.classId = c.id;
      }
      await setJ('tut/' + t.id, t); return json({ ok: true, tuition: t });
    }
  }

  /* live classes */
  if (path === 'admin/classes' && m === 'POST') {
    const scope = cleanScopes([body.scope])[0], title = oneLine(body.title, 140), start = +body.start, mins = Math.max(15, Math.min(300, body.mins | 0));
    if (!scope) return fail('Choose the subject and form.'); if (title.length < 3) return fail('Give the class a title.'); if (!start) return fail('Choose the date and time.');
    const c = { id: rid(5), title, scope, start, mins, note: text(body.note, 500), only: [], room: rid(16), createdAt: Date.now() };
    await setJ('live/' + c.id, c); const { room, ...out } = c; return json({ ok: true, class: out });
  }
  if (seg[1] === 'classes' && seg[2] && m === 'DELETE') { await del('live/' + seg[2]); return json({ ok: true }); }
  if (path === 'admin/bbb' && m === 'GET') { const c = await bbbConf(); return json({ set: !!c, url: c ? c.url : '', from: c ? c.from : '' }); }
  if (path === 'admin/bbb' && m === 'POST') {
    if (body.clear) { await del('config/bbb'); return json({ ok: true, set: false }); }
    const u = String(body.url || '').trim(), s = String(body.secret || '').trim();
    if (!/^https:\/\/[^\s]+$/.test(u) || s.length < 8) return fail('Enter the server address (starting https://) and its shared secret.');
    try { const r = await fetch(bbbUrl({ url: u, secret: s }, 'getMeetings', {})); const x = await r.text(); if (!/<returncode>SUCCESS<\/returncode>/.test(x)) throw new Error(x.match(/<message>(.*?)<\/message>/)?.[1] || 'the server refused the secret'); }
    catch (e) { return fail('Could not connect to BigBlueButton: ' + oneLine(e.message, 140) + '.'); }
    await setJ('config/bbb', { url: u, secret: s }); return json({ ok: true, set: true });
  }

  /* the Academic Office document */
  if (path === 'admin/office' && m === 'GET') { const o = await getJ('office/state'); return json({ office: o ? o.state : null, rev: o ? o.rev : 0 }); }
  if (path === 'admin/office' && m === 'PUT') {
    const cur = await getJ('office/state'), rev = cur ? cur.rev : 0;
    if ((body.rev | 0) !== rev) return json({ error: 'The Academic Office was changed in another window. Reload to get the latest version.', rev }, 409);
    const s = JSON.stringify(body.state || {}); if (s.length > 3_000_000) return fail('The Academic Office data is too large to save.');
    await setJ('office/state', { state: body.state, rev: rev + 1, at: Date.now() }); return json({ ok: true, rev: rev + 1 });
  }

  return fail('Not found.', 404);
}

export default async (req) => {
  const url = new URL(req.url), path = url.pathname.replace(/^\/api\/?/, '').replace(/\/+$/, '');
  try { return await route(req, path, url); }
  catch (e) { console.error(e); return fail('Something went wrong on the server. Try again in a moment.', 500); }
};

export const config = { path: '/api/*' };
