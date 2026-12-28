/* Pius-Lab app shell: sign-in, routing, lessons, practicals, working area, quizzes, assignments,
   live classes, tuition, progress, and Mr Kailembo's teaching dashboard. The Academic Office lives in office.js. */
(function () {
  const HL = window.HL, $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  const APP = 'Pius-Lab', TEACHER = 'Mr Kailembo', SKEY = 'pius-lab.session';

  /* ---------- session and server ---------- */
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const sess = {
    get() { try { return JSON.parse(localStorage.getItem(SKEY) || sessionStorage.getItem(SKEY)); } catch (e) { return null; } },
    set(v, remember) { try { this.del(); (remember ? localStorage : sessionStorage).setItem(SKEY, JSON.stringify(v)); } catch (e) { } },
    del() { try { localStorage.removeItem(SKEY); sessionStorage.removeItem(SKEY); } catch (e) { } }
  };
  let session = sess.get(); if (session && !session.token) { sess.del(); session = null; }
  let user = session && session.user, prog = { done: {}, quiz: {} }, badges = {};
  const isAdmin = () => !!user && user.role === 'admin';
  const progKey = () => 'pius-lab.progress.' + (user ? user.id : '');
  const save = () => store.set(progKey(), prog);
  async function api(path, method, body) {
    let r;
    try { r = await fetch('/api/' + path, { method: method || 'GET', headers: Object.assign({ 'content-type': 'application/json' }, session ? { authorization: 'Bearer ' + session.token } : {}), body: body ? JSON.stringify(body) : undefined }); }
    catch (e) { throw new Error('Could not reach ' + APP + '. Check your internet connection and try again.'); }
    let d = {}; try { d = await r.json(); } catch (e) { }
    if (r.status === 401 && session && path !== 'login' && path !== 'password') { signOut(d.error || 'Your session has ended. Please sign in again.'); throw new Error('signed-out'); }
    if (!r.ok) { const e = new Error(d.error || 'Something went wrong. Try again in a moment.'); e.status = r.status; e.data = d; throw e; }
    return d;
  }
  const record = ev => { if (user && !isAdmin()) api('progress', 'POST', ev).catch(() => { }); };
  function signOut(msg) { session = null; user = null; prog = { done: {}, quiz: {} }; sess.del(); if (location.hash) history.replaceState(null, '', location.pathname); showLogin(msg); }

  /* ---------- icons ---------- */
  const IC = {
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9"/>', atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
    magnet: '<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4zM6 8h4M14 8h4"/>', pendulum: '<path d="M4 4h16M12 4L7.6 15.6"/><circle cx="7" cy="18" r="2.5"/>', bulb: '<path d="M9 17h6M10 20.5h4M8.5 14a6 6 0 1 1 7 0c-.6.6-.9 1.3-.9 2H9.4c0-.7-.3-1.4-.9-2z"/>',
    lens: '<path d="M12 3c3 3 3 15 0 18c-3-3-3-15 0-18zM2 12h20"/>', ruler: '<path d="M3 15L15 3l6 6L9 21zM7.5 13.5l2 2M10.5 10.5l2 2M13.5 7.5l2 2"/>', drop: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
    boat: '<path d="M3 14h18l-3 5H6zM12 14V4l6 7h-6"/>', gauge: '<path d="M4 17a8 8 0 1 1 16 0M12 17l4-6M3 20h18"/>', trolley: '<path d="M3 8h18v7H3z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    bolt: '<path d="M13 2L5 13h6l-1 9 8-12h-6z"/>', eye: '<path d="M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>', vector: '<path d="M4 20L18 6M18 6h-7M18 6v7M4 20h12"/>',
    friction: '<path d="M3 18h18M6 18v-6h9v6M15 15h6M18 12l3 3-3 3"/>', thermo: '<path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0zM12 9v8"/>', wave: '<path d="M2 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/>',
    coil: '<path d="M3 12h3M18 12h3M6 12c0-4 2-4 2 0s2 4 2 0 2-4 2 0 2 4 2 0 2-4 2 0"/>', radio: '<circle cx="12" cy="12" r="2"/><path d="M12 10L8 3h8zM10.3 13l-7 4 4 6.5zM13.7 13l7 4-4 6.5z"/>', chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    planet: '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="3" transform="rotate(-20 12 12)"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', scale: '<path d="M12 4v16M5 20h14M4 8h16M4 8l-2 6h4zM20 8l-2 6h4z"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', search: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>', sigma: '<path d="M18 5H6l6 7-6 7h12"/>', hash: '<path d="M5 9h15M4 15h15M10 3L8 21M16 3l-2 18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', ratio: '<circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M19 5L5 19"/>', xy: '<path d="M4 6l6 8M10 6l-6 8M14 6l3 4 3-4M17 10v6"/>',
    graph: '<path d="M4 4v16h16"/><path d="M6 17C9 15 10 7 13 7s4 6 7 6"/>', speed: '<path d="M4 17a8 8 0 1 1 16 0M12 17l5-5"/>', triangle: '<path d="M12 4l9 16H3z"/>', similar: '<path d="M3 20l5-9 5 9zM12 20l4.5-8 4.5 8"/>',
    power: '<path d="M5 19l6-12 6 12M17 4h3l-3 4h3"/>', log: '<path d="M4 6v12M8 14a3 3 0 1 0 6 0 3 3 0 1 0-6 0M20 12a3 3 0 1 0 0 4v2a2 2 0 0 1-3 1"/>', venn: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
    angle: '<path d="M4 20h16M4 20L16 6M9 20a6 6 0 0 0-1.6-4"/>', arrows: '<path d="M4 7h12M13 4l3 3-3 3M20 17H8M11 14l-3 3 3 3"/>', func: '<path d="M14 4c-3 0-3 2-4 6s-1 10-4 10M7 10h8"/>', region: '<path d="M4 4v16h16M4 16l10-10M8 20l12-8"/><path d="M4 16l4 4 6-6-4-4z" fill="currentColor" fill-opacity=".18"/>',
    sequence: '<circle cx="5" cy="17" r="1.5"/><circle cx="10" cy="13" r="1.5"/><circle cx="15" cy="9" r="1.5"/><circle cx="20" cy="5" r="1.5"/>', circle: '<circle cx="12" cy="12" r="8"/><path d="M12 12l6-5M4.5 15h15"/>', area: '<path d="M4 6h16v12H4zM4 12h16M12 6v12"/>',
    cube: '<path d="M12 3l8 4v10l-8 4-8-4V7zM12 21V11M4 7l8 4 8-4"/>', dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
    matrix: '<path d="M7 4H4v16h3M17 4h3v16h-3M9 9h2M13 9h2M9 15h2M13 15h2"/>', logic: '<path d="M4 6h6a6 6 0 0 1 0 12H4zM16 12h4"/>', tangent: '<path d="M3 18c4-2 6-10 9-10s4 5 9 7M4 4l16 10"/>', integral: '<path d="M15 4c-2-1-4 0-4 3v10c0 3-2 4-4 3"/><path d="M15 12h5" />',
    conic: '<path d="M4 20C8 4 16 4 20 20M2 12h20"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>', complex: '<path d="M4 20V4M4 20h16M4 20l11-11"/><circle cx="15" cy="9" r="1.5"/>', iterate: '<path d="M4 12a8 8 0 1 0 3-6M4 4v4h4"/>',
    projectile: '<path d="M3 19c4-12 10-12 18 0M3 19h18"/><circle cx="12" cy="8" r="1.5"/>', rotate: '<path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>', board: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20l2-4M16 20l-2-4M7 12c2-3 3-3 4-1s3 1 4-2"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>', calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 4a3.5 3.5 0 0 1 0 7M18 14c2 .6 3 2.6 3 6"/>',
    check: '<path d="M4 12l5 5L20 6"/>', table: '<path d="M3 5h18v14H3zM3 10h18M3 15h18M9 5v14M15 5v14"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4"/>', spring: '<path d="M12 2v3l-4 1.5 8 2-8 2 8 2-8 2 4 1.5v1M9 18h6v4H9z"/>'
  };
  const icon = n => '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || IC.graph) + '</svg>';

  /* ---------- helpers ---------- */
  const extra = (c, t) => (HL.extra || {})[c.id + '/' + t.id];
  const asgOf = (c, t) => t.asg || (extra(c, t) || {}).asg || [];
  const courses = () => !user || isAdmin() ? HL.courses : HL.courses.filter(c => (user.scopes || []).includes(c.id)), course = id => courses().find(c => c.id === id);
  const key = (c, t) => c.id + '/' + t.id, best = (c, t) => prog.quiz[key(c, t)];
  const subjName = s => (s === 'phy' ? 'Physics' : 'Mathematics');
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
  const formName = n => ['One', 'Two', 'Three', 'Four', 'Five', 'Six'][n - 1];
  const level = f => f >= 5 ? 'A level' : 'O level';
  const scopeLabel = id => { const c = HL.courses.find(x => x.id === id); return c ? (c.subject === 'phy' ? 'Physics' : 'Mathematics') + ' Form ' + ROMAN[c.form] : id; };
  const courseShort = c => (c.subject === 'phy' ? 'Physics' : c.form >= 5 ? 'Advanced Maths' : 'Basic Maths') + ' F' + c.form;
  const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const day = ms => ms ? new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '–';
  const when = ms => ms ? new Date(ms).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }) : '–';
  const ago = ms => { if (!ms) return 'Never'; const m = (Date.now() - ms) / 60000; return m < 1 ? 'Just now' : m < 60 ? Math.round(m) + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : m < 2880 ? 'Yesterday' : Math.round(m / 1440) + ' days ago'; };
  const pct = x => x == null ? '–' : Math.round(x * 100) + '%';
  const genPw = () => { const a = 'abcdefghjkmnpqrstuvwxyz23456789', r = new Uint32Array(8); crypto.getRandomValues(r); return [...r].map(v => a[v % a.length]).join(''); };
  const busy = (btn, on, label) => { if (!btn) return; if (!btn.dataset.label) btn.dataset.label = btn.textContent; btn.disabled = on; btn.textContent = on ? label : btn.dataset.label; };
  const confirmBtn = (btn, label, fn) => { btn.onclick = () => { if (btn.dataset.armed) return fn(); btn.dataset.armed = 1; const old = btn.textContent; btn.textContent = label; btn.classList.add('danger'); setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.textContent = old; btn.classList.remove('danger'); } }, 4000); }; };
  const copyBtn = (btn, text) => { btn.onclick = async () => { try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; } catch (e) { btn.textContent = 'Select the text and copy it'; } }; };
  const showId = id => /^0\d{9}$/.test(id) ? id.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3') : id;
  let stopSim = null, stopBoard = null;
  const halt = () => { if (stopSim) { stopSim(); stopSim = null; } if (stopBoard) { stopBoard(); stopBoard = null; } };

  /* ---------- brand ---------- */
  const LOGO = '<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true"><rect x="1" y="1" width="62" height="62" rx="15" fill="var(--logo-tile)" stroke="var(--logo-edge)" stroke-width="2"/><path d="M12 50V14M12 50h40" fill="none" stroke="var(--logo-glass)" stroke-width="2.6" stroke-linecap="round" opacity=".55"/><path d="M14 44C22 44 24 20 32 20s10 24 18 24" fill="none" stroke="#E0AE45" stroke-width="4.2" stroke-linecap="round"/><path d="M32 12v22" stroke="var(--logo-glass)" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="38" r="5" fill="#5B8FE0"/></svg>';
  const brand = '<span class="brand-t">Pius<b>-Lab</b></span>';
  const chalk = '<svg class="chalk-art" viewBox="0 0 560 320" aria-hidden="true"><g fill="none" stroke="#EEF1F7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2">' +
    '<path d="M40 270V30M40 270h290" opacity=".75"/><path d="M34 40l6-10 6 10M320 264l10 6-10 6" opacity=".75"/>' +
    '<path class="curve" d="M60 250C110 250 130 60 185 60s75 190 125 190" stroke="#E0AE45" stroke-width="3.4"/>' +
    '<path d="M185 60v210" stroke-dasharray="4 7" opacity=".45"/><text x="196" y="56" fill="#EEF1F7" stroke="none" font-family="Source Serif 4, Georgia, serif" font-style="italic" font-size="20">y = 4 − x²</text>' +
    '<path d="M380 30h150" stroke-width="3"/><g class="pend"><path d="M455 30l-42 150" opacity=".9"/><circle cx="410" cy="190" r="14" fill="#5B8FE0" stroke="none"/></g>' +
    '<path d="M455 30v170" stroke-dasharray="4 7" opacity=".45"/><path d="M455 70a40 40 0 0 1-11 0" opacity=".6"/>' +
    '<text x="372" y="250" fill="#EEF1F7" stroke="none" font-family="Source Serif 4, Georgia, serif" font-style="italic" font-size="22">T = 2π√(l ⁄ g)</text>' +
    '<text x="60" y="305" fill="rgba(238,241,247,.55)" stroke="none" font-family="Source Sans 3, system-ui" font-size="14">∫ f(x) dx · F = ma · a² + b² = c² · v = fλ</text></g></svg>';

  /* ---------- the teacher (landing page) ---------- */
  const BIO = '<section class="bio" aria-labelledby="bio-h"><div class="bio-card"><div class="bio-face" aria-hidden="true">PK</div><div class="bio-text"><h2 id="bio-h">Meet your teacher</h2><p class="bio-name">Pius Kailembo</p><p class="bio-role">Academic Master, St. Ursula Mtumba Girls Secondary School, Dodoma</p>' +
    '<p>My name is Pius Kailembo. I teach Mathematics and Physics, and I serve as Academic Master at St. Ursula Mtumba Girls Secondary School in Dodoma. Pius-Lab is my classroom online: lessons that follow the Tanzania Institute of Education textbooks from Form One to Form Six, practicals you run with your own hands, a working area to write out your solutions, assignments I mark myself, and live classes you can join from home.</p>' +
    '<p>I believe every student can master Mathematics and Physics with clear explanations, steady practice and honest feedback. Ask for an account, choose your subjects and forms, and let us work through them together.</p>' +
    '<p class="bio-mail"><a href="tel:+255759615684">0759 615 684</a></p></div></div></section>';
  const FEATURES = '<section class="feat" aria-label="What Pius-Lab offers"><div class="feat-grid">' +
    [['book', 'Every chapter, Form One to Six', 'O-level Physics and Basic Mathematics, A-level Physics and Advanced Mathematics, in the order of the TIE textbooks.'], ['flask', 'Practicals you can touch', 'Swing a pendulum, launch a projectile, charge a capacitor: drag, click and measure on the screen.'], ['board', 'A working area for maths', 'Write with a pen, a finger or a mouse on lined, dotted or graph paper, and plot any function.'], ['pen', 'Quizzes and assignments', 'Quizzes mark themselves at once. Assignments are marked by Mr Kailembo, with feedback.'], ['video', 'Live classes and tuition', 'Join online classes from home, or request one-to-one or group tuition on a topic.']].map(f => '<div class="feat-i"><span class="feat-ic">' + icon(f[0] === 'book' ? 'sigma' : f[0]) + '</span><h3>' + f[1] + '</h3><p>' + f[2] + '</p></div>').join('') + '</div></section>';

  /* ---------- sign-in and account request ---------- */
  const SCOPE_ROWS = [['phy', 'Physics'], ['math', 'Mathematics']];
  const scopeText = list => SCOPE_ROWS.map(r => { const f = (list || []).filter(x => x.startsWith(r[0])).map(x => ROMAN[+x.slice(-1)]); return f.length ? r[1] + ' ' + f.join(', ') : ''; }).filter(Boolean).join('; ') || 'None';
  const scopePicker = (name, chosen) => '<div class="scope-grid"><span></span><span class="scope-lv">O level</span><span class="scope-lv a">A level</span>' + SCOPE_ROWS.map(r => '<span class="scope-sub">' + r[1] + '</span><span class="scope-row">' + [1, 2, 3, 4].map(f => pill(name, r[0] + f, 'F' + ROMAN[f], chosen)).join('') + '</span><span class="scope-row a">' + [5, 6].map(f => pill(name, r[0] + f, 'F' + ROMAN[f], chosen)).join('') + '</span>').join('') + '</div>';
  const pill = (name, id, label, chosen) => '<label class="pill-check"><input type="checkbox" name="' + name + '" value="' + id + '"' + ((chosen || []).includes(id) ? ' checked' : '') + '><span>' + label + '</span></label>';
  const picked = (root, name) => [...root.querySelectorAll('input[name="' + name + '"]:checked')].map(i => i.value);
  const scopeSelect = (name, val, only) => '<select name="' + name + '">' + HL.courses.filter(c => !only || only.includes(c.id)).sort((a, b) => a.subject.localeCompare(b.subject) * -1 || a.form - b.form).map(c => '<option value="' + c.id + '"' + (c.id === val ? ' selected' : '') + '>' + esc(c.title) + '</option>').join('') + '</select>';

  function showLogin(msg) {
    halt(); document.body.className = 'is-login';
    $('#app').innerHTML = '<main class="login"><section class="login-art"><div class="login-words"><p class="wordmark">' + LOGO + brand + '</p><h1>Mathematics and Physics, worked out together.</h1><p>Lessons, practicals, a working area, quizzes, assignments and live classes for Form One to Form Six.</p></div>' + chalk + '</section>' +
      '<section class="login-form"><div class="login-card">' +
      '<form id="lf" novalidate><h2>Sign in</h2><p class="muted">Use the email address or phone number and the password ' + TEACHER + ' gave you.</p>' +
      '<label for="em">Email or phone number</label><input id="em" type="text" inputmode="email" autocomplete="username" required placeholder="you@example.com or 07XX XXX XXX">' +
      '<label for="pw">Password</label><div class="pw"><input id="pw" type="password" autocomplete="current-password" required><button type="button" id="pwt" class="btn btn-ghost">Show</button></div>' +
      '<label class="check"><input id="rm" type="checkbox" checked> Keep me signed in on this device</label>' +
      '<p id="le" class="err" role="alert">' + esc(msg || '') + '</p><button class="btn btn-main btn-wide" type="submit">Sign in</button>' +
      '<p class="switch">New to Pius-Lab? <button type="button" class="linkish" id="toReq">Request an account</button></p></form>' +
      '<form id="rf" novalidate hidden><h2>Request an account</h2><p class="muted">Tell ' + TEACHER + ' who you are and what you want to study. When he accepts your request, he will give you your password.</p>' +
      '<label for="rn">Full name</label><input id="rn" autocomplete="name" required maxlength="80">' +
      '<label for="re">Email or phone number</label><input id="re" autocomplete="email" required placeholder="you@example.com or 07XX XXX XXX">' +
      '<label for="rs">School <span class="opt-l">(optional)</span></label><input id="rs" autocomplete="organization" maxlength="100">' +
      '<fieldset class="scopes"><legend>What do you want to study?</legend>' + scopePicker('rq') + '</fieldset>' +
      '<label for="rmsg">Message to ' + TEACHER + ' <span class="opt-l">(optional)</span></label><textarea id="rmsg" rows="3" maxlength="500"></textarea>' +
      '<p id="rerr" class="err" role="alert"></p><button class="btn btn-main btn-wide" type="submit" id="rsend">Send request</button>' +
      '<p class="switch">Already have an account? <button type="button" class="linkish" id="toLogin">Sign in</button></p></form>' +
      '</div></section></main>' + FEATURES + BIO + '<footer class="foot">Pius-Lab follows the chapter order of the Tanzania Institute of Education textbooks for Physics and Mathematics, Form One to Form Six.</footer>';
    const show = which => { $('#lf').hidden = which !== 'lf'; $('#rf').hidden = which !== 'rf'; $(which === 'lf' ? '#em' : '#rn').focus(); };
    $('#toReq').onclick = () => show('rf'); $('#toLogin').onclick = () => show('lf');
    $('#pwt').onclick = () => { const p = $('#pw'); p.type = p.type === 'password' ? 'text' : 'password'; $('#pwt').textContent = p.type === 'password' ? 'Show' : 'Hide'; };
    $('#lf').onsubmit = async e => {
      e.preventDefault(); const id = $('#em').value.trim(), pw = $('#pw').value, btn = $('#lf button[type=submit]');
      if (!id || !pw) { $('#le').textContent = 'Enter your email or phone number and your password.'; return; }
      busy(btn, true, 'Signing in…'); $('#le').textContent = '';
      try { const d = await api('login', 'POST', { id, password: pw, remember: $('#rm').checked }); session = { token: d.token, user: d.user }; sess.set(session, $('#rm').checked); user = d.user; boot(); }
      catch (err) { $('#le').textContent = err.message; busy(btn, false); }
    };
    $('#rf').onsubmit = async e => {
      e.preventDefault(); const f = $('#rf'), btn = $('#rsend'), body = { name: $('#rn').value.trim(), id: $('#re').value.trim(), school: $('#rs').value.trim(), note: $('#rmsg').value.trim(), scopes: picked(f, 'rq') };
      if (body.name.length < 2) { $('#rerr').textContent = 'Enter your full name.'; return; }
      if (!body.id) { $('#rerr').textContent = 'Enter your email address or phone number.'; return; }
      if (!body.scopes.length) { $('#rerr').textContent = 'Choose at least one subject and form.'; return; }
      busy(btn, true, 'Sending…'); $('#rerr').textContent = '';
      try { const d = await api('request', 'POST', body); f.innerHTML = '<div class="sent" role="status"><h2>Request sent</h2><p>Thank you, ' + esc(body.name.split(' ')[0]) + '. ' + (d.updated ? 'Your earlier request has been updated. ' : '') + TEACHER + ' will look at your request and give you your password when he accepts it.</p><p class="muted">You asked for: ' + esc(scopeText(body.scopes)) + '.</p><button type="button" class="btn btn-ghost" id="toLogin2">Back to sign in</button></div>'; $('#toLogin2').onclick = () => showLogin(); }
      catch (err) { $('#rerr').textContent = err.message; busy(btn, false); }
    };
    $('#em').focus();
  }

  /* ---------- frame ---------- */
  // Mr Kailembo has two areas: the Academic Office (timetable, teachers, classes, duty) and Teaching (his platform).
  const AREAS = {
    office: [['#/office', 'Today', 'o-home'], ['#/office/mapper', 'Subject mapper', 'o-map'], ['#/office/timetable', 'Timetable', 'o-tt'], ['#/office/teachers', 'Teachers', 'o-teach'], ['#/office/classes', 'Classes', 'o-cls'], ['#/office/analytics', 'Analytics', 'o-ana'], ['#/office/duty', 'Teacher on duty', 'o-duty'], ['#/office/setup', 'School day', 'o-set']],
    teach: [['#/dash', 'Dashboard', 'dash'], ['#/dash/requests', 'Requests', 'req', 'requests'], ['#/dash/students', 'Students', 'stu'], ['#/dash/marking', 'Marking', 'mark', 'toMark'], ['#/live', 'Live classes', 'live'], ['#/dash/tuition', 'Tuition', 'tut', 'tuitionNew'], ['#/lessons', 'Lessons', 'home'], ['#/lab', 'Practicals', 'lab'], ['#/dash/reports', 'Reports', 'rep'], ['#/dash/settings', 'Settings', 'set']]
  };
  function frame(html, active) {
    halt();
    document.body.className = isAdmin() ? 'is-admin' : '';
    const link = (h, t, k, b) => '<a href="' + h + '"' + (active === k ? ' aria-current="page"' : '') + '>' + t + (b && badges[b] ? ' <span class="badge">' + badges[b] + '</span>' : '') + '</a>';
    const has = sj => courses().some(c => c.subject === sj);
    let top, sub = '';
    if (isAdmin()) {
      const area = String(active).startsWith('o-') ? 'office' : 'teach';
      top = '<a href="#/office" class="area' + (area === 'office' ? ' on' : '') + '">' + icon('calendar') + 'Academic Office</a><a href="#/dash" class="area' + (area === 'teach' ? ' on' : '') + '">' + icon('board') + 'Teaching' + (badges.toMark || badges.requests || badges.tuitionNew ? ' <span class="badge">' + ((badges.toMark || 0) + (badges.requests || 0) + (badges.tuitionNew || 0)) + '</span>' : '') + '</a>';
      sub = '<nav class="subnav" aria-label="' + (area === 'office' ? 'Academic Office' : 'Teaching') + '">' + AREAS[area].map(x => link(x[0], x[1], x[2], x[3])).join('') + '</nav>';
    } else top = link('#/', 'Home', 'home') + (has('phy') ? link('#/s/phy', 'Physics', 'phy') : '') + (has('math') ? link('#/s/math', 'Mathematics', 'math') : '') + link('#/lab', 'Practicals', 'lab') + link('#/assignments', 'Assignments', 'asg') + link('#/live', 'Live classes', 'live') + link('#/tuition', 'Tuition', 'tut') + link('#/progress', 'Progress', 'progress');
    $('#app').innerHTML = '<header class="top"><a class="wordmark" href="#/" aria-label="Pius-Lab home">' + LOGO + brand + '</a><nav class="mainnav" aria-label="Main">' + top + '</nav><span class="who">' + esc(user.name) + '</span><button class="btn btn-ghost" id="out">Sign out</button></header>' + sub + '<main class="page" id="main">' + html + '</main><footer class="foot">' + (isAdmin() ? 'Pius-Lab · Academic Office for ' + 'St. Ursula Mtumba Girls Secondary School' + ' · Lessons follow the TIE Physics and Mathematics textbooks, Form One to Form Six.' : 'Pius-Lab follows the chapter order of the Tanzania Institute of Education textbooks for Physics and Mathematics, Form One to Form Six.') + '</footer>';
    $('#out').onclick = () => signOut();
    window.scrollTo(0, 0);
  }
  const loading = (title, lead, k) => { frame('<h1 class="h-page">' + title + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '') + '<div id="dz" class="dz"><p class="muted">Loading…</p></div>', k); return $('#dz'); };
  const failBox = (host, e) => { if (e.message !== 'signed-out' && host && host.isConnected) host.innerHTML = '<p class="err">' + esc(e.message) + '</p><button class="btn btn-ghost" onclick="location.reload()">Try again</button>'; };

  /* ---------- courses ---------- */
  const topicCard = (c, t, i) => { const b = best(c, t), dn = prog.done[key(c, t)]; return '<a class="topic ' + c.subject + '" href="#/t/' + c.id + '/' + t.id + '"><span class="topic-ic">' + icon(t.icon) + '</span><span class="topic-n">Chapter ' + (i + 1) + '</span><strong>' + esc(t.title) + '</strong><span class="topic-b">' + esc(t.blurb) + '</span><span class="chips">' + (dn ? '<span class="chip ok">Lesson done</span>' : '') + (b ? '<span class="chip ' + (b.s / b.n >= .5 ? 'ok' : 'low') + '">Quiz ' + b.s + '/' + b.n + '</span>' : '') + (t.sims.length ? '<span class="chip">' + t.sims.length + (t.sims.length > 1 ? ' practicals' : ' practical') + '</span>' : c.subject === 'math' ? '<span class="chip">Working area</span>' : '') + '</span></a>'; };
  const courseCard = c => { const done = c.topics.filter(t => prog.done[key(c, t)]).length; return '<a class="course ' + c.subject + '" href="#/c/' + c.id + '"><span class="course-form">' + (c.subject === 'phy' ? 'Physics' : c.form >= 5 ? 'Advanced Mathematics' : 'Basic Mathematics') + '</span><strong>Form ' + formName(c.form) + '</strong><span>' + c.topics.length + ' chapters' + (done ? ', ' + done + ' done' : '') + '</span><span class="course-list">' + c.topics.map(t => esc(t.title)).join(', ') + '</span></a>'; };
  function home() {
    const tot = courses().reduce((n, c) => n + c.topics.length, 0), dn = Object.keys(prog.done).length, qz = Object.keys(prog.quiz).length, nc = courses().length;
    frame('<section class="hero"><div><h1>' + (isAdmin() ? 'Your lessons, ' + esc(user.name.split(' ')[0]) + '.' : 'Welcome, ' + esc(user.name.split(' ')[0]) + '.') + '</h1><p>' + (NUMW[nc] || nc).replace(/^./, m => m.toUpperCase()) + ' course' + (nc === 1 ? '' : 's') + ', ' + tot + ' chapters, ' + labIds().length + ' practicals and a working area for every chapter. ' + (isAdmin() ? 'Open any chapter to teach from it.' : 'Pick a form to study, or go straight to the practicals.') + '</p><p class="hero-act"><a class="btn btn-amber" href="#/lab">Open the practicals</a>' + (isAdmin() ? '<a class="btn btn-line" href="#/board">Open a blank working area</a>' : '<a class="btn btn-line" href="#/progress">' + dn + ' lessons done, ' + qz + ' quizzes taken</a>') + '</p></div>' + chalk + '</section>' +
      ['O', 'A'].map(lv => { const list = courses().filter(c => (c.form >= 5 ? 'A' : 'O') === lv); if (!list.length) return ''; return '<section class="shelf"><h2 class="h-sec">' + (lv === 'O' ? 'O level · Forms One to Four' : 'A level · Forms Five and Six') + '</h2>' + ['phy', 'math'].map(sj => { const l2 = list.filter(c => c.subject === sj).sort((a, b) => a.form - b.form); return l2.length ? '<h3 class="h-sub ' + sj + '"><a href="#/s/' + sj + '">' + (sj === 'phy' ? 'Physics' : lv === 'O' ? 'Basic Mathematics' : 'Advanced Mathematics') + '</a></h3><div class="courses">' + l2.map(courseCard).join('') + '</div>' : ''; }).join('') + '</section>'; }).join(''), 'home');
  }
  function subject(s) {
    if (!courses().some(c => c.subject === s)) return home();
    frame('<h1 class="h-page">' + subjName(s) + '</h1>' + courses().filter(c => c.subject === s).sort((a, b) => a.form - b.form).map(c => '<h2 class="h-sec">' + esc(c.title) + ' <small class="lv">' + level(c.form) + '</small></h2><div class="topics">' + c.topics.map((t, i) => topicCard(c, t, i)).join('') + '</div>').join(''), s);
  }
  function coursePage(c) { frame('<p class="crumb"><a href="#/s/' + c.subject + '">' + subjName(c.subject) + '</a> · ' + level(c.form) + '</p><h1 class="h-page">' + esc(c.title) + '</h1><div class="topics">' + c.topics.map((t, i) => topicCard(c, t, i)).join('') + '</div>', isAdmin() ? 'home' : c.subject); }

  /* ---------- practical ---------- */
  function practical(host, ids, pick) {
    const id = ids.includes(pick) ? pick : ids[0], s = HL.sims[id];
    host.innerHTML = (ids.length > 1 ? '<div class="pills" role="tablist">' + ids.map(x => '<button role="tab" aria-selected="' + (x === id) + '" data-sim="' + x + '">' + esc(HL.sims[x].title) + '</button>').join('') + '</div>' : '') +
      '<div class="prac-head"><h2>' + esc(s.title) + '</h2><p><b>Aim:</b> ' + esc(s.aim) + '</p></div><div id="simhost"></div><div class="prac-steps"><h3>What to do</h3><ol>' + s.steps.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol></div>';
    host.querySelectorAll('[data-sim]').forEach(b => (b.onclick = () => { if (stopSim) stopSim(); practical(host, ids, b.dataset.sim); }));
    stopSim = HL.mount(id, host.querySelector('#simhost'));
  }
  function mountBoard(host, k, opts) { const b = HL.board(host, Object.assign({ key: (user ? user.id : '') + '.' + k }, opts || {})); stopBoard = b.destroy; return b; }

  /* ---------- quiz ---------- */
  function quiz(host, c, t) {
    const qs = t.quiz.map(q => { const o = q[1].map((x, i) => ({ x, ok: i === q[2] })).sort(() => Math.random() - .5); return { q: q[0], o, why: q[3], pick: -1 }; });
    let marked = false;
    const draw = () => {
      const score = qs.filter(q => q.pick >= 0 && q.o[q.pick].ok).length, left = qs.filter(q => q.pick < 0).length;
      host.innerHTML = (marked ? '<div class="score ' + (score / qs.length >= .5 ? 'ok' : 'low') + '" role="status"><strong>' + score + ' out of ' + qs.length + '</strong><span>' + (score === qs.length ? 'Every answer correct.' : score / qs.length >= .5 ? 'Read the explanations for the ones you missed.' : 'Go back over the lesson, then try again.') + '</span><button class="btn btn-main" id="again">Try again</button></div>' : '') +
        '<ol class="quiz">' + qs.map((q, i) => '<li><p class="q">' + esc(q.q) + '</p><div class="opts">' + q.o.map((o, j) => '<button type="button" class="opt' + (q.pick === j ? ' picked' : '') + (marked ? (o.ok ? ' right' : q.pick === j ? ' wrong' : '') : '') + '" data-q="' + i + '" data-o="' + j + '"' + (marked ? ' disabled' : '') + ' aria-pressed="' + (q.pick === j) + '">' + esc(o.x) + (marked && o.ok ? ' <em>correct</em>' : marked && q.pick === j ? ' <em>your answer</em>' : '') + '</button>').join('') + '</div>' + (marked ? '<p class="why">' + esc(q.why) + '</p>' : '') + '</li>').join('') + '</ol>' +
        (marked ? '' : '<div class="quiz-act"><button class="btn btn-main" id="mark">Mark my answers</button><span class="muted" id="left">' + (left ? left + ' still to answer' : 'All answered') + '</span></div>');
      host.querySelectorAll('.opt').forEach(b => (b.onclick = () => { qs[+b.dataset.q].pick = +b.dataset.o; draw(); }));
      const m = host.querySelector('#mark'); if (m) m.onclick = () => { if (qs.some(q => q.pick < 0) && !confirmSkip(host)) return; marked = true; const s = qs.filter(q => q.pick >= 0 && q.o[q.pick].ok).length, b = best(c, t); if (!b || s > b.s) { prog.quiz[key(c, t)] = { s, n: qs.length }; save(); } record({ type: 'quiz', key: key(c, t), s, n: qs.length }); draw(); host.scrollIntoView({ block: 'start' }); };
      const a = host.querySelector('#again'); if (a) a.onclick = () => quiz(host, c, t);
    };
    draw();
  }
  function confirmSkip(host) { const l = host.querySelector('#left'); if (l.dataset.warned) return true; l.dataset.warned = 1; l.textContent = 'Some questions are unanswered and will be marked wrong. Press “Mark my answers” again to continue.'; l.className = 'err'; return false; }

  /* ---------- assignment: answer, working, photo, submit ---------- */
  // Used both for chapter assignments and for assignments Mr Kailembo sets.
  async function assignmentBlock(host, o) {
    // o: { id, title, scope, questions: [..] | instructions, marks, due, boardKey }
    const qHtml = o.questions && o.questions.length ? '<ol class="asg-q">' + o.questions.map(q => '<li>' + esc(q) + '</li>').join('') + '</ol>' : '<div class="asg-ins">' + esc(o.instructions || '').replace(/\n/g, '<br>') + '</div>';
    const meta = (o.marks ? '<span class="chip">' + o.marks + ' marks</span>' : '') + (o.due ? '<span class="chip' + (o.due < Date.now() ? ' low' : '') + '">Due ' + when(o.due) + '</span>' : '');
    if (isAdmin()) { host.innerHTML = '<section class="panel asg"><h2>' + esc(o.title) + '</h2>' + (meta ? '<p class="chips">' + meta + '</p>' : '') + qHtml + '<p class="row-act"><a class="btn btn-main" href="#/dash/marking/' + encodeURIComponent(o.id) + '">See what students handed in</a></p></section>'; return; }
    host.innerHTML = '<section class="panel asg"><h2>' + esc(o.title) + '</h2>' + (meta ? '<p class="chips">' + meta + '</p>' : '') + qHtml + '<div id="subState"><p class="muted">Checking your submission…</p></div></section>';
    let sub = null; try { sub = (await api('assignments/' + encodeURIComponent(o.id) + '/submission')).submission; } catch (e) { if (e.message === 'signed-out') return; }
    const st = host.querySelector('#subState'); if (!st) return;
    const shown = sub ? '<div class="sub-done ' + (sub.marked ? 'marked' : '') + '"><h3>' + (sub.marked ? 'Marked: ' + sub.score + ' out of ' + sub.outOf : 'Handed in ' + ago(sub.updated || sub.at).toLowerCase()) + '</h3>' + (sub.feedback ? '<p class="fb"><b>' + TEACHER + ':</b> ' + esc(sub.feedback) + '</p>' : '') + (sub.text ? '<p class="your">' + esc(sub.text).replace(/\n/g, '<br>') + '</p>' : '') + (sub.image ? '<img class="sub-img" src="' + sub.image + '" alt="Your working">' : '') + '</div>' : '';
    if (sub && sub.marked) { st.innerHTML = shown; return; }
    st.innerHTML = shown + '<h3 class="asg-h">' + (sub ? 'Change your answer' : 'Your answer') + '</h3><textarea id="atext" rows="6" maxlength="8000" placeholder="Write your answers here. Number them to match the questions.">' + esc(sub ? sub.text : '') + '</textarea>' +
      '<h3 class="asg-h">Show your working <span class="opt-l">(optional)</span></h3><p class="muted">Write on the board with a pen or your finger, add a photo of your exercise book, or both.</p><div id="aboard"></div>' +
      '<label class="file-pick"><input type="file" id="aphoto" accept="image/*" capture="environment"><span class="btn btn-ghost">Add a photo of your work</span><span id="aphn" class="muted"></span></label>' +
      '<p class="err" id="aerr" role="alert"></p><div class="row-act"><button class="btn btn-main" id="asend">' + (sub ? 'Hand in again' : 'Hand in') + '</button></div>';
    const board = mountBoard(st.querySelector('#aboard'), 'asg.' + o.id, { grid: o.grid || 'lines' });
    let photo = null;
    st.querySelector('#aphoto').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { photo = await shrink(f, 1400); st.querySelector('#aphn').textContent = f.name + ' added'; } catch (er) { st.querySelector('#aerr').textContent = 'That picture could not be read. Try another photo.'; } };
    st.querySelector('#asend').onclick = async () => {
      const btn = st.querySelector('#asend'), text = st.querySelector('#atext').value.trim(), err = st.querySelector('#aerr');
      let image = ''; const imgs = []; if (!board.empty()) imgs.push(board.jpeg(1200)); if (photo) imgs.push(photo);
      if (imgs.length) image = await stack(imgs);
      if (!text && !image) { err.textContent = 'Write your answer or show your working before you hand in.'; return; }
      busy(btn, true, 'Handing in…'); err.textContent = '';
      try { await api('assignments/' + encodeURIComponent(o.id) + '/submit', 'POST', { title: o.title, text, image }); assignmentBlock(host, o); }
      catch (e) { err.textContent = e.message; busy(btn, false); }
    };
  }
  const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  async function shrink(file, max) { const url = URL.createObjectURL(file); try { const i = await loadImg(url); const k = Math.min(1, max / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .8); } finally { URL.revokeObjectURL(url); } }
  async function stack(srcs) { const ims = await Promise.all(srcs.map(loadImg)); const w = 1200, hs = ims.map(i => Math.round(i.height * w / i.width)), c = document.createElement('canvas'); c.width = w; c.height = hs.reduce((a, b) => a + b, 0) + (ims.length - 1) * 16; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); let y = 0; ims.forEach((i, k) => { x.drawImage(i, 0, y, w, hs[k]); y += hs[k] + 16; }); let q = .82, out = c.toDataURL('image/jpeg', q); while (out.length > 1_300_000 && q > .4) { q -= .12; out = c.toDataURL('image/jpeg', q); } return out; }

  /* ---------- chapter page ---------- */
  function topicPage(c, t, tab, pick) {
    const i = c.topics.indexOf(t), prev = c.topics[i - 1], next = c.topics[i + 1], base = '#/t/' + c.id + '/' + t.id, x = extra(c, t);
    tab = tab || 'lesson';
    const tabs = [['lesson', 'Lesson']].concat(t.sims.length ? [['practical', 'Practical' + (t.sims.length > 1 ? 's' : '')]] : []).concat([['work', 'Working area'], ['quiz', 'Quiz'], ['assignment', 'Assignment']]);
    frame('<p class="crumb"><a href="#/s/' + c.subject + '">' + subjName(c.subject) + '</a> / <a href="#/c/' + c.id + '">' + esc(c.title.replace(/,.*/, '')) + ', Form ' + formName(c.form) + '</a></p>' +
      '<div class="topic-head ' + c.subject + '"><span class="topic-ic big">' + icon(t.icon) + '</span><div><p class="topic-n">Chapter ' + (i + 1) + ' · ' + level(c.form) + '</p><h1>' + esc(t.title) + '</h1><p>' + esc(t.blurb) + '</p></div>' + (isAdmin() ? '<a class="btn btn-ghost teach-btn" href="#/live?new=' + c.id + '&t=' + encodeURIComponent(t.title) + '">' + icon('video') + 'Teach this live</a>' : '') + '</div>' +
      '<div class="tabs" role="tablist">' + tabs.map(x2 => '<a role="tab" href="' + base + '/' + x2[0] + '" aria-selected="' + (tab === x2[0]) + '">' + x2[1] + '</a>').join('') + '</div><div id="pane" class="pane"></div>' +
      '<nav class="pager" aria-label="Chapters">' + (prev ? '<a href="#/t/' + c.id + '/' + prev.id + '">Previous: ' + esc(prev.title) + '</a>' : '<span></span>') + (next ? '<a href="#/t/' + c.id + '/' + next.id + '">Next: ' + esc(next.title) + '</a>' : '<span></span>') + '</nav>', isAdmin() ? 'home' : c.subject);
    const pane = $('#pane');
    if (tab === 'lesson') {
      const dn = prog.done[key(c, t)];
      const tech = x ? (x.eq && x.eq.length ? '<section class="tech"><h2>Key equations</h2><table class="eqs"><thead><tr><th>Quantity</th><th>Equation</th><th>Units and notes</th></tr></thead><tbody>' + x.eq.map(e => '<tr><td>' + esc(e[0]) + '</td><td class="eq">' + esc(e[1]) + '</td><td>' + esc(e[2]) + '</td></tr>').join('') + '</tbody></table></section>' : '') + (x.ex ? '<section class="tech"><h2>Worked example</h2><p>' + x.ex + '</p></section>' : '') + (x.tip ? '<section class="tip"><h2>Exam tip</h2><p>' + esc(x.tip) + '</p></section>' : '') : '';
      pane.innerHTML = '<article class="notes">' + t.notes.map(n => '<section><h2>' + esc(n[0]) + '</h2>' + n[1] + '</section>').join('') + tech + '</article><div class="lesson-act"><button class="btn ' + (dn ? 'btn-ghost' : 'btn-main') + '" id="done">' + (dn ? 'Lesson done. Mark as not done' : 'Mark this lesson as done') + '</button>' + (t.sims.length ? '<a class="btn btn-line" href="' + base + '/practical">Do the practical</a>' : '') + '<a class="btn btn-line" href="' + base + '/work">Open the working area</a><a class="btn btn-line" href="' + base + '/quiz">Take the quiz</a><a class="btn btn-line" href="' + base + '/assignment">Assignment</a></div>';
      $('#done').onclick = () => { const was = !!prog.done[key(c, t)]; if (was) delete prog.done[key(c, t)]; else prog.done[key(c, t)] = 1; save(); record({ type: 'lesson', key: key(c, t), done: !was }); topicPage(c, t, 'lesson'); };
    } else if (tab === 'practical' && t.sims.length) practical(pane, t.sims, pick);
    else if (tab === 'work') { pane.innerHTML = '<p class="lead">' + (c.subject === 'math' ? 'This is your working area for ' + esc(t.title) + '. Write with a pen, a finger or a mouse, switch to graph paper, and type a function next to “Plot” to draw its graph.' : 'Use the working area to draw diagrams, write out calculations and sketch graphs for this chapter.') + ' Your pages stay on this device.</p><div id="wb"></div>'; mountBoard($('#wb'), 'ch.' + key(c, t), t.board || { grid: 'lines' }); }
    else if (tab === 'assignment') assignmentBlock(pane, { id: 'ch-' + c.id + '-' + t.id, title: 'Assignment: ' + t.title, scope: c.id, questions: asgOf(c, t), grid: (t.board || {}).grid });
    else quiz(pane, c, t);
  }

  const labIds = () => isAdmin() ? Object.keys(HL.sims) : Object.keys(HL.sims).filter(id => courses().some(c => c.topics.some(t => t.sims.includes(id))));
  function lab(pick) {
    if (pick && HL.sims[pick] && labIds().includes(pick)) { frame('<p class="crumb"><a href="#/lab">All practicals</a></p><div id="pane" class="pane"></div>', 'lab'); practical($('#pane'), [pick]); return; }
    const card = id => { const s = HL.sims[id]; return '<a class="topic phy" href="#/lab/' + id + '"><strong>' + esc(s.title) + '</strong><span class="topic-b">' + esc(s.aim) + '</span></a>'; };
    const firstForm = id => { let f = 9; courses().forEach(c => c.topics.forEach(t => { if (t.sims.includes(id)) f = Math.min(f, c.form); })); return f; };
    const ids = labIds();
    frame('<h1 class="h-page">Practicals</h1><p class="lead">Every Physics practical can be run here on its own. Drag, click and measure just as you would in the laboratory. For Mathematics, every chapter has a working area with graph paper and a function plotter.</p>' + [1, 2, 3, 4, 5, 6, 9].map(f => { const list = ids.filter(i => firstForm(i) === f); return list.length ? '<h2 class="h-sec">' + (f === 9 ? 'Extra' : 'Form ' + formName(f)) + '</h2><div class="topics">' + list.map(card).join('') + '</div>' : ''; }).join('') + '<h2 class="h-sec">Mathematics</h2><div class="topics"><a class="topic math" href="#/board"><span class="topic-ic">' + icon('board') + '</span><strong>Open a blank working area</strong><span class="topic-b">A whiteboard with lined, dotted and graph paper, shapes, text and a function plotter.</span></a></div>', 'lab');
  }
  function boardPage() { frame('<h1 class="h-page">Working area</h1><p class="lead">A blank whiteboard. Use full screen to teach from it, or save a page as a picture.</p><div id="wb"></div>', isAdmin() ? 'home' : 'lab'); mountBoard($('#wb'), 'free', { grid: 'graph' }); }
  function progress() {
    frame('<h1 class="h-page">Progress</h1><p class="lead">' + (isAdmin() ? 'You are signed in as the teacher, so nothing here is recorded. See student progress on the Students and Reports pages.' : 'Your progress is saved to your account, so it follows you to any device you sign in on.') + '</p>' + courses().map(c => '<h2 class="h-sec">' + esc(c.title) + '</h2><div class="table-wrap"><table class="ptab"><thead><tr><th>Chapter</th><th>Lesson</th><th>Best quiz score</th></tr></thead><tbody>' + c.topics.map((t, i) => { const b = best(c, t); return '<tr><td><a href="#/t/' + c.id + '/' + t.id + '">' + (i + 1) + '. ' + esc(t.title) + '</a></td><td>' + (prog.done[key(c, t)] ? 'Done' : 'Not yet') + '</td><td>' + (b ? b.s + ' / ' + b.n : 'Not taken') + '</td></tr>'; }).join('') + '</tbody></table></div>').join(''), 'progress');
  }

  /* ---------- assignments (student) ---------- */
  const findTopic = k => { const [cid, tid] = k.split('/'), c = HL.courses.find(x => x.id === cid), t = c && c.topics.find(x => x.id === tid); return c && t ? { c, t, n: c.topics.indexOf(t) + 1 } : null; };
  const chFromAid = aid => { const m = /^ch-([a-z0-9]+)-([a-z0-9]+)$/.exec(aid); return m ? findTopic(m[1] + '/' + m[2]) : null; };
  async function assignmentsPage(id) {
    const host = loading('Assignments', '', 'asg');
    try {
      const { assignments, submissions } = await api('assignments');
      if (id) { const a = assignments.find(x => x.id === id); if (!a) { frame('<p class="crumb"><a href="#/assignments">All assignments</a></p><p class="empty">That assignment is no longer available.</p>', 'asg'); return; } frame('<p class="crumb"><a href="#/assignments">All assignments</a> · ' + esc(scopeLabel(a.scope)) + '</p><div id="pane"></div>', 'asg'); assignmentBlock($('#pane'), { id: a.id, title: a.title, scope: a.scope, instructions: a.instructions, marks: a.marks, due: a.due }); return; }
      const subOf = aid => submissions.find(s => s.aid === aid);
      const state = s => !s ? '<span class="chip low">Not handed in</span>' : s.marked ? '<span class="chip ok">Marked ' + s.score + '/' + s.outOf + '</span>' : '<span class="chip">Handed in, waiting for marking</span>';
      const setList = assignments.length ? '<div class="asg-list">' + assignments.map(a => '<a class="asg-row" href="#/assignments/' + a.id + '"><span><strong>' + esc(a.title) + '</strong><small>' + esc(scopeLabel(a.scope)) + (a.marks ? ' · ' + a.marks + ' marks' : '') + '</small></span><span>' + (a.due ? '<small class="' + (a.due < Date.now() && !subOf(a.id) ? 'late' : '') + '">Due ' + when(a.due) + '</small>' : '') + state(subOf(a.id)) + '</span></a>').join('') + '</div>' : '<p class="empty">No assignments set by ' + TEACHER + ' at the moment.</p>';
      const chSubs = submissions.filter(s => /^ch-/.test(s.aid));
      const chList = chSubs.length ? '<div class="asg-list">' + chSubs.map(s => { const f = chFromAid(s.aid); return '<a class="asg-row" href="' + (f ? '#/t/' + f.c.id + '/' + f.t.id + '/assignment' : '#/assignments') + '"><span><strong>' + esc(f ? f.t.title : s.title) + '</strong><small>' + esc(f ? courseShort(f.c) : '') + '</small></span><span>' + state(s) + '</span></a>'; }).join('') + '</div>' : '<p class="empty">Every chapter has an assignment on its Assignment tab. Work you hand in from a chapter appears here.</p>';
      frame('<h1 class="h-page">Assignments</h1><h2 class="h-sec">Set by ' + TEACHER + '</h2>' + setList + '<h2 class="h-sec">Chapter assignments you have handed in</h2>' + chList, 'asg');
    } catch (e) { failBox(host, e); }
  }

  /* ---------- live classes ---------- */
  async function livePage() {
    const host = loading('Live classes', '', 'live');
    const q = new URLSearchParams(location.hash.split('?')[1] || '');
    try {
      const { classes, provider } = await api('classes');
      const now = Date.now();
      const row = c => { const open = c.open, past = c.start + c.mins * 6e4 < now; return '<li class="live-row' + (open ? ' open' : '') + (past ? ' past' : '') + '"><div class="live-when"><b>' + new Date(c.start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) + '</b><span>' + new Date(c.start).toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true }) + ' · ' + c.mins + ' min</span></div><div class="live-what"><strong>' + esc(c.title) + '</strong><small>' + esc(c.only && c.only.length ? 'Private tuition' : scopeLabel(c.scope)) + (c.note ? ' · ' + esc(c.note) : '') + '</small></div><div class="live-act">' + (open || isAdmin() && !past ? '<button class="btn ' + (open ? 'btn-amber' : 'btn-ghost') + ' join" data-id="' + c.id + '">' + (isAdmin() ? 'Start or join' : 'Join now') + '</button>' : past ? '<span class="muted">Ended</span>' : '<span class="muted">Opens 15 min before</span>') + (isAdmin() ? '<button class="btn btn-ghost del" data-id="' + c.id + '">Delete</button>' : '') + '</div></li>'; };
      const up = classes.filter(c => c.start + c.mins * 6e4 >= now), past = classes.filter(c => c.start + c.mins * 6e4 < now).reverse();
      const form = isAdmin() ? '<section class="panel"><h2>Schedule a live class</h2><form id="lc" class="grid-form" novalidate><label>Title<input name="title" maxlength="140" value="' + esc(q.get('t') ? 'Live lesson: ' + q.get('t') : '') + '" placeholder="For example: Live lesson on quadratic equations"></label><label>Course' + scopeSelect('scope', q.get('new') || 'math2') + '</label><label>Date<input name="date" type="date" required></label><label>Start time<input name="time" type="time" value="16:00" required></label><label>Length<select name="mins"><option value="40">40 minutes</option><option value="60" selected>1 hour</option><option value="80">80 minutes</option><option value="120">2 hours</option></select></label><label class="wide">Note for students <span class="opt-l">(optional)</span><input name="note" maxlength="500" placeholder="Bring your calculator and exercise book"></label><p class="err wide" id="lce"></p><div class="wide"><button class="btn btn-main">Schedule the class</button></div></form></section>' : '';
      frame('<h1 class="h-page">Live classes</h1><p class="lead">' + (isAdmin() ? 'Classes open in ' + provider + '. Students in the course see them here and can join from 15 minutes before the start. ' + (provider === 'Jitsi Meet' ? 'Connect a BigBlueButton server in <a href="#/dash/settings">Settings</a> to use BigBlueButton instead, with its whiteboard and breakout rooms.' : '') : 'Join a live class from here when it opens, 15 minutes before it starts. Classes run in ' + provider + ' in your browser; on a phone you may be asked to install its app.') + '</p>' + form +
        '<h2 class="h-sec">Coming up</h2>' + (up.length ? '<ul class="live-list">' + up.map(row).join('') + '</ul>' : '<p class="empty">No live classes scheduled yet.</p>') + (past.length ? '<h2 class="h-sec">Recent</h2><ul class="live-list">' + past.slice(0, 8).map(row).join('') + '</ul>' : ''), 'live');
      if (isAdmin()) { const f = $('#lc'); const d = new Date(Date.now() + 864e5); f.date.value = d.toISOString().slice(0, 10);
        f.onsubmit = async e => { e.preventDefault(); const btn = f.querySelector('button'), start = new Date(f.date.value + 'T' + f.time.value).getTime(); busy(btn, true, 'Scheduling…'); try { await api('admin/classes', 'POST', { title: f.title.value, scope: f.scope.value, start, mins: +f.mins.value, note: f.note.value }); history.replaceState(null, '', '#/live'); livePage(); } catch (er) { $('#lce').textContent = er.message; busy(btn, false); } }; }
      document.querySelectorAll('.join').forEach(b => b.onclick = async () => { const w = window.open('', '_blank'); busy(b, true, 'Opening…'); try { const d = await api('classes/' + b.dataset.id + '/join', 'POST', {}); if (w) w.location = d.url; else location.href = d.url; busy(b, false); } catch (er) { if (w) w.close(); b.textContent = er.message; } });
      document.querySelectorAll('.live-act .del').forEach(b => confirmBtn(b, 'Press again to delete', async () => { await api('admin/classes/' + b.dataset.id, 'DELETE').catch(() => { }); livePage(); }));
    } catch (e) { failBox(host, e); }
  }

  /* ---------- tuition (student) ---------- */
  async function tuitionPage() {
    const host = loading('Tuition', '', 'tut');
    try {
      const { tuition } = await api('tuition');
      const st = t => ({ new: '<span class="chip">Waiting for ' + TEACHER + '</span>', accepted: '<span class="chip ok">Accepted' + (t.when ? ': ' + when(t.when) : '') + '</span>', declined: '<span class="chip low">Not possible this time</span>', done: '<span class="chip ok">Done</span>' }[t.status]);
      frame('<h1 class="h-page">Tuition</h1><p class="lead">Ask ' + TEACHER + ' for extra help on a topic: one-to-one or in a small group, online or in person. He will reply here with a time.</p>' +
        '<section class="panel"><h2>Request tuition</h2><form id="tf" class="grid-form" novalidate><label>Course' + scopeSelect('scope', (user.scopes || [])[0], user.scopes) + '</label><label>Topic<input name="topic" maxlength="160" placeholder="For example: completing the square"></label><label>How<select name="mode"><option value="online">Online (live class)</option><option value="in person">In person</option></select></label><label>Who<select name="kind"><option value="one-to-one">Just me</option><option value="group">A small group</option></select></label><label class="wide">Times that suit you<input name="times" maxlength="200" placeholder="For example: weekdays after 4 pm, Saturday morning"></label><label class="wide">Anything else <span class="opt-l">(optional)</span><textarea name="note" rows="3" maxlength="600"></textarea></label><p class="err wide" id="tfe"></p><div class="wide"><button class="btn btn-main">Send the request</button></div></form></section>' +
        '<h2 class="h-sec">Your requests</h2>' + (tuition.length ? '<div class="asg-list">' + tuition.map(t => '<div class="asg-row"><span><strong>' + esc(t.topic) + '</strong><small>' + esc(scopeLabel(t.scope)) + ' · ' + t.kind + ', ' + t.mode + ' · sent ' + ago(t.at).toLowerCase() + '</small>' + (t.reply ? '<small class="reply">' + TEACHER + ': ' + esc(t.reply) + '</small>' : '') + '</span><span>' + st(t) + (t.classId ? '<a class="btn btn-ghost" href="#/live">Live classes</a>' : '') + '</span></div>').join('') + '</div>' : '<p class="empty">No requests yet.</p>'), 'tut');
      const f = $('#tf'); f.onsubmit = async e => { e.preventDefault(); const btn = f.querySelector('button'); busy(btn, true, 'Sending…'); try { await api('tuition', 'POST', { scope: f.scope.value, topic: f.topic.value, mode: f.mode.value, kind: f.kind.value, times: f.times.value, note: f.note.value }); tuitionPage(); } catch (er) { $('#tfe').textContent = er.message; busy(btn, false); } };
    } catch (e) { failBox(host, e); }
  }

  /* ---------- Mr Kailembo: teaching dashboard ---------- */
  const topicLabel = k => { const f = findTopic(k); return f ? f.t.title + ' (' + courseShort(f.c) + ')' : k; };
  const avgOf = u => { let t = 0, s2 = 0; Object.values(u.quiz || {}).forEach(q => { t += q.tries; s2 += q.sum; }); return t ? s2 / t : null; };
  const setBadges = s2 => { badges = { requests: s2.requests || 0, toMark: s2.toMark || 0, tuitionNew: s2.tuitionNew || 0 }; };
  async function dash() {
    const host = loading('Teaching dashboard', '', 'dash');
    try {
      const s2 = await api('admin/stats'); setBadges(s2); frame('<h1 class="h-page">Teaching dashboard</h1><div id="dz" class="dz"></div>', 'dash');
      const ch = Object.entries(s2.chapters).map(([k, v]) => ({ k, avg: v.sum / v.tries, tries: v.tries })).sort((a, b) => a.avg - b.avg);
      $('#dz').innerHTML = '<div class="tiles">' +
        '<a class="tile" href="#/dash/students"><b>' + s2.students + '</b><span>Students</span></a>' +
        '<a class="tile' + (s2.requests ? ' hot' : '') + '" href="#/dash/requests"><b>' + s2.requests + '</b><span>Account requests</span></a>' +
        '<a class="tile' + (s2.toMark ? ' hot' : '') + '" href="#/dash/marking"><b>' + s2.toMark + '</b><span>To mark</span></a>' +
        '<a class="tile' + (s2.tuitionNew ? ' hot' : '') + '" href="#/dash/tuition"><b>' + s2.tuitionNew + '</b><span>Tuition requests</span></a>' +
        '<div class="tile"><b>' + pct(s2.avg) + '</b><span>Average quiz score (' + s2.attempts + ' quizzes)</span></div></div>' +
        (s2.nextClass ? '<a class="next-live" href="#/live">' + icon('video') + '<span><b>Next live class:</b> ' + esc(s2.nextClass.title) + ' · ' + when(s2.nextClass.start) + '</span></a>' : '<a class="next-live quiet" href="#/live">' + icon('video') + '<span>No live class scheduled. Schedule one.</span></a>') +
        '<div class="dash-cols"><section class="panel"><h2>Chapters by average quiz score</h2><p class="muted">Lowest first, so you can see what to revisit.</p>' +
        (ch.length ? '<ol class="bars">' + ch.slice(0, 12).map(x => '<li><span class="bar-l">' + esc(topicLabel(x.k)) + '</span><span class="bar-t"><span class="bar-f' + (x.avg < .5 ? ' low' : '') + '" style="width:' + Math.max(2, x.avg * 100) + '%"></span></span><span class="bar-v">' + pct(x.avg) + ' <small>' + x.tries + ' tries</small></span></li>').join('') + '</ol>' : '<p class="empty">No quizzes taken yet. Scores appear here once students start.</p>') + '</section>' +
        '<section class="panel"><h2>Recent activity</h2>' + (s2.recent.length ? '<ul class="feed">' + s2.recent.map(e => '<li><b>' + esc(e.name) + '</b> ' + (e.t === 'quiz' ? 'scored ' + e.s + '/' + e.n + ' on ' + esc(topicLabel(e.k)) : e.t === 'sub' ? 'handed in ' + esc(e.title) : (e.done ? 'finished the lesson ' : 'unmarked the lesson ') + esc(topicLabel(e.k))) + '<small>' + ago(e.at) + '</small></li>').join('') + '</ul>' : '<p class="empty">Nothing yet.</p>') + '</section></div>' +
        '<section class="panel"><h2>Teach a lesson</h2><p class="muted">Open any course to teach from it.</p><div class="chips big">' + HL.courses.slice().sort((a, b) => a.form - b.form || (a.subject === 'phy' ? -1 : 1)).map(c => '<a class="chip ' + c.subject + '" href="#/c/' + c.id + '">' + esc(courseShort(c)) + '</a>').join('') + '<a class="chip" href="#/board">Blank working area</a></div></section>';
    } catch (e) { failBox(host, e); }
  }

  const accountForm = o => '<div class="acc-form">' + (o.withId ? '<div class="two"><label>Full name<input name="name" value="' + esc(o.name || '') + '" maxlength="80"></label><label>Email or phone number<input name="id" value="' + esc(o.id || '') + '"></label></div><label>School <span class="opt-l">(optional)</span><input name="school" maxlength="100"></label>' : '<label>Name on the account<input name="name" value="' + esc(o.name || '') + '" maxlength="80"></label>') +
    '<fieldset class="scopes"><legend>Access</legend>' + scopePicker('sc', o.scopes) + '</fieldset>' +
    '<label>Password for the student</label><div class="pw"><input name="password" value="' + genPw() + '" autocomplete="off" spellcheck="false"><button type="button" class="btn btn-ghost gen">New password</button></div>' +
    '<p class="err"></p><div class="row-act"><button type="button" class="btn btn-main go">' + o.go + '</button><button type="button" class="btn btn-ghost cancel">Cancel</button></div></div>';
  const wireForm = (box, onGo, onCancel) => { box.querySelector('.gen').onclick = () => { box.querySelector('[name=password]').value = genPw(); }; box.querySelector('.cancel').onclick = onCancel; const go = box.querySelector('.go'); go.onclick = async () => { const v = n => (box.querySelector('[name=' + n + ']') || {}).value, data = { name: (v('name') || '').trim(), id: (v('id') || '').trim(), school: (v('school') || '').trim(), password: (v('password') || '').trim(), scopes: picked(box, 'sc') }; busy(go, true, 'Saving…'); box.querySelector('.err').textContent = ''; try { await onGo(data); } catch (e) { box.querySelector('.err').textContent = e.message; busy(go, false); } }; };
  const credentials = (name, id, pw) => '<div class="creds" role="status"><h3>Account ready for ' + esc(name) + '</h3><p>Give these sign-in details to the student. The password is shown only now; you can set a new one later from the Students page.</p><dl><dt>Sign in with</dt><dd>' + esc(showId(id)) + '</dd><dt>Password</dt><dd><code>' + esc(pw) + '</code></dd></dl><button type="button" class="btn btn-main copy">Copy details</button></div>';
  const credText = (id, pw) => 'Pius-Lab sign-in\n' + location.origin + '\nSign in with: ' + showId(id) + '\nPassword: ' + pw;

  async function requestsPage() {
    const host = loading('Account requests', '', 'req');
    try {
      const { requests } = await api('admin/requests'); badges.requests = requests.length;
      frame('<h1 class="h-page">Account requests</h1><p class="lead">Students ask for an account on the sign-in page. Accept a request to create the account and choose its password, then give the password to the student.</p><p><button class="btn btn-line" id="addStu">Add a student without a request</button></p><div id="addBox"></div><div id="dz" class="dz"></div>', 'req');
      const dz = $('#dz');
      $('#addStu').onclick = () => { const b = $('#addBox'); b.innerHTML = '<section class="card-req open"><h2>Add a student</h2>' + accountForm({ withId: true, scopes: [], go: 'Create account' }) + '</section>'; wireForm(b, async d => { const r = await api('admin/users', 'POST', d); b.innerHTML = credentials(d.name, r.id, d.password); copyBtn(b.querySelector('.copy'), credText(r.id, d.password)); }, () => { b.innerHTML = ''; }); };
      if (!requests.length) { dz.innerHTML = '<p class="empty">No requests waiting. New requests from the sign-in page will appear here.</p>'; return; }
      dz.innerHTML = requests.map((r, i) => '<section class="card-req" data-i="' + i + '"><div class="req-top"><div><h2>' + esc(r.name) + '</h2><p class="muted">' + esc(showId(r.id)) + (r.school ? ' · ' + esc(r.school) : '') + '</p></div><p class="muted">' + day(r.updated || r.at) + '</p></div><p><b>Wants:</b> ' + esc(scopeText(r.scopes)) + '</p>' + (r.note ? '<blockquote>' + esc(r.note) + '</blockquote>' : '') + '<div class="row-act"><button class="btn btn-main acc">Accept…</button><button class="btn btn-ghost del">Delete request</button></div><div class="box"></div></section>').join('');
      dz.querySelectorAll('.card-req').forEach(card => {
        const r = requests[+card.dataset.i], box = card.querySelector('.box'), acts = card.querySelector('.row-act');
        card.querySelector('.acc').onclick = () => { acts.hidden = true; box.innerHTML = accountForm({ name: r.name, scopes: r.scopes, go: 'Create account' }); wireForm(box, async d => { await api('admin/requests/' + encodeURIComponent(r.id) + '/accept', 'POST', d); card.classList.add('done'); card.innerHTML = credentials(d.name || r.name, r.id, d.password); copyBtn(card.querySelector('.copy'), credText(r.id, d.password)); }, () => { box.innerHTML = ''; acts.hidden = false; }); };
        confirmBtn(card.querySelector('.del'), 'Press again to delete', async () => { try { await api('admin/requests/' + encodeURIComponent(r.id), 'DELETE'); card.remove(); if (!dz.querySelector('.card-req')) dz.innerHTML = '<p class="empty">No requests waiting.</p>'; } catch (e) { box.innerHTML = '<p class="err">' + esc(e.message) + '</p>'; } });
      });
    } catch (e) { failBox(host, e); }
  }

  async function studentsPage() {
    const host = loading('Students', '', 'stu');
    try {
      const { users } = await api('admin/users');
      frame('<h1 class="h-page">Students</h1><p class="lead">' + users.length + ' student account' + (users.length === 1 ? '' : 's') + '. Open “Manage” to change a student’s access, give them a new password or delete the account.</p><div class="tools"><input id="q" type="search" placeholder="Search by name, email, phone or school" aria-label="Search students"><a class="btn btn-line" href="#/dash/requests">Add a student</a></div><div id="dz" class="dz"></div>', 'stu');
      const draw = () => {
        const q = $('#q').value.trim().toLowerCase(), list = users.filter(u => !q || (u.name + ' ' + u.id + ' ' + u.school).toLowerCase().includes(q));
        $('#dz').innerHTML = !users.length ? '<p class="empty">No students yet. Accept a request to create the first account.</p>' : !list.length ? '<p class="empty">No student matches “' + esc(q) + '”.</p>' :
          '<div class="table-wrap"><table class="ptab stu"><thead><tr><th>Student</th><th>Access</th><th>Lessons done</th><th>Quizzes</th><th>Quiz average</th><th>Assignments</th><th>Last active</th><th></th></tr></thead><tbody>' + list.map(u => '<tr data-e="' + esc(u.id) + '"><td><b>' + esc(u.name) + '</b><br><small>' + esc(showId(u.id)) + (u.school ? '<br>' + esc(u.school) : '') + '</small></td><td>' + esc(scopeText(u.scopes)) + '</td><td>' + Object.keys(u.done).length + '</td><td>' + Object.keys(u.quiz).length + '</td><td>' + pct(avgOf(u)) + '</td><td>' + u.subs + (u.marked ? ' <small>(' + u.marked + ' marked, ' + pct(u.markAvg) + ')</small>' : '') + '</td><td>' + ago(u.last) + '</td><td><button class="btn btn-ghost man">Manage</button></td></tr><tr class="mrow" hidden><td colspan="8"></td></tr>').join('') + '</tbody></table></div>';
        $('#dz').querySelectorAll('.man').forEach(b => b.onclick = () => {
          const tr = b.closest('tr'), u = users.find(x => x.id === tr.dataset.e), cell = tr.nextElementSibling.firstElementChild; tr.nextElementSibling.hidden = !tr.nextElementSibling.hidden; if (tr.nextElementSibling.hidden) return;
          cell.innerHTML = '<div class="manage"><section><h3>Access</h3>' + scopePicker('sc', u.scopes) + '<button class="btn btn-main sv">Save access</button><p class="msg1 muted"></p></section><section><h3>New password</h3><div class="pw"><input class="np" value="' + genPw() + '" autocomplete="off" spellcheck="false"><button class="btn btn-ghost gen">New</button></div><button class="btn btn-main sp">Set this password</button><div class="msg2"></div></section><section><h3>Other</h3><a class="btn btn-line" href="#/dash/reports/' + encodeURIComponent(u.id) + '">View report</a><button class="btn btn-ghost dl">Delete student</button><p class="msg3 err"></p></section></div>';
          cell.querySelector('.gen').onclick = () => { cell.querySelector('.np').value = genPw(); };
          cell.querySelector('.sv').onclick = async () => { const m = cell.querySelector('.msg1'); try { const sc = picked(cell, 'sc'); await api('admin/users/' + encodeURIComponent(u.id), 'PATCH', { scopes: sc }); u.scopes = sc; m.textContent = 'Access saved: ' + scopeText(sc) + '.'; tr.children[1].textContent = scopeText(sc); } catch (e) { m.textContent = e.message; } };
          cell.querySelector('.sp').onclick = async () => { const m = cell.querySelector('.msg2'), pw = cell.querySelector('.np').value.trim(); try { await api('admin/users/' + encodeURIComponent(u.id), 'PATCH', { password: pw }); m.innerHTML = credentials(u.name, u.id, pw); copyBtn(m.querySelector('.copy'), credText(u.id, pw)); } catch (e) { m.innerHTML = '<p class="err">' + esc(e.message) + '</p>'; } };
          confirmBtn(cell.querySelector('.dl'), 'Press again: delete ' + u.name.split(' ')[0] + ' and all their work', async () => { try { await api('admin/users/' + encodeURIComponent(u.id), 'DELETE'); users.splice(users.indexOf(u), 1); draw(); } catch (e) { cell.querySelector('.msg3').textContent = e.message; } });
        });
      };
      $('#q').oninput = draw; draw();
    } catch (e) { failBox(host, e); }
  }

  /* ---------- marking and setting assignments ---------- */
  async function markingPage(aid, who) {
    const host = loading('Marking', '', 'mark');
    try {
      if (aid && who) return markOne(decodeURIComponent(aid), decodeURIComponent(who));
      const [{ submissions }, { assignments }] = await Promise.all([api('admin/submissions'), api('assignments')]);
      badges.toMark = submissions.filter(s => !s.marked).length;
      const filterAid = aid ? decodeURIComponent(aid) : '';
      const titleOf = id => { const a = assignments.find(x => x.id === id); if (a) return a.title; const f = chFromAid(id); return f ? 'Chapter: ' + f.t.title + ' (' + courseShort(f.c) + ')' : id; };
      const list = submissions.filter(s => !filterAid || s.aid === filterAid);
      frame('<h1 class="h-page">Marking</h1><p class="lead">Work handed in from chapter assignments and from assignments you set. Unmarked work comes first.</p>' +
        '<section class="panel"><h2>Set a new assignment</h2><form id="af" class="grid-form" novalidate><label>Course' + scopeSelect('scope', 'math2') + '</label><label>Title<input name="title" maxlength="140" placeholder="For example: Homework on logarithms"></label><label class="wide">Questions and instructions<textarea name="instructions" rows="5" maxlength="6000" placeholder="Write the questions. Students can answer in text, on the working area, or with a photo of their exercise book."></textarea></label><label>Total marks<input name="marks" type="number" min="0" max="500" value="20"></label><label>Due date<input name="due" type="datetime-local"></label><label class="check wide"><input type="checkbox" name="lock"> Stop accepting work after the due date</label><p class="err wide" id="afe"></p><div class="wide"><button class="btn btn-main">Set the assignment</button></div></form></section>' +
        (assignments.length ? '<h2 class="h-sec">Assignments you have set</h2><div class="asg-list">' + assignments.map(a => { const n = submissions.filter(s => s.aid === a.id), m = n.filter(s => s.marked).length; return '<div class="asg-row"><span><strong>' + esc(a.title) + '</strong><small>' + esc(scopeLabel(a.scope)) + (a.due ? ' · due ' + when(a.due) : '') + ' · ' + n.length + ' handed in, ' + m + ' marked</small></span><span><a class="btn btn-ghost" href="#/dash/marking/' + a.id + '">See work</a><button class="btn btn-ghost adel" data-id="' + a.id + '">Delete</button></span></div>'; }).join('') + '</div>' : '') +
        '<h2 class="h-sec">' + (filterAid ? esc(titleOf(filterAid)) + ' <a class="small-link" href="#/dash/marking">Show all work</a>' : 'Handed in') + '</h2>' + (list.length ? '<div class="table-wrap"><table class="ptab"><thead><tr><th>Student</th><th>Assignment</th><th>Handed in</th><th>Status</th><th></th></tr></thead><tbody>' + list.map(s => '<tr><td><b>' + esc(s.name) + '</b></td><td>' + esc(titleOf(s.aid)) + '</td><td>' + ago(s.updated || s.at) + '</td><td>' + (s.marked ? '<span class="chip ok">' + s.score + '/' + s.outOf + '</span>' : '<span class="chip low">To mark</span>') + '</td><td><a class="btn btn-' + (s.marked ? 'ghost' : 'main') + '" href="#/dash/marking/' + encodeURIComponent(s.aid) + '/' + encodeURIComponent(s.by) + '">' + (s.marked ? 'Open' : 'Mark') + '</a></td></tr>').join('') + '</tbody></table></div>' : '<p class="empty">Nothing handed in yet.</p>'), 'mark');
      const f = $('#af'); f.onsubmit = async e => { e.preventDefault(); const btn = f.querySelector('button'); busy(btn, true, 'Saving…'); try { await api('admin/assignments', 'POST', { scope: f.scope.value, title: f.title.value, instructions: f.instructions.value, marks: +f.marks.value, due: f.due.value ? new Date(f.due.value).getTime() : 0, lock: f.lock.checked }); markingPage(); } catch (er) { $('#afe').textContent = er.message; busy(btn, false); } };
      document.querySelectorAll('.adel').forEach(b => confirmBtn(b, 'Press again: delete it and the work handed in', async () => { await api('admin/assignments/' + b.dataset.id, 'DELETE').catch(() => { }); markingPage(); }));
    } catch (e) { failBox(host, e); }
  }
  async function markOne(aid, who) {
    const host = loading('Marking', '', 'mark');
    try {
      const { submission: s } = await api('admin/submissions/' + encodeURIComponent(aid) + '/' + encodeURIComponent(who));
      let qs = ''; const f = chFromAid(aid); if (f) qs = '<ol class="asg-q">' + asgOf(f.c, f.t).map(q => '<li>' + esc(q) + '</li>').join('') + '</ol>';
      else { try { const { assignments } = await api('assignments'); const a = assignments.find(x => x.id === aid); if (a) qs = '<div class="asg-ins">' + esc(a.instructions).replace(/\n/g, '<br>') + '</div>'; } catch (e) { } }
      frame('<p class="crumb"><a href="#/dash/marking">Marking</a></p><h1 class="h-page">' + esc(s.name) + '</h1><p class="lead">' + esc(s.title) + ' · handed in ' + when(s.updated || s.at) + '</p>' +
        '<div class="mark-cols"><section class="panel"><h2>The questions</h2>' + (qs || '<p class="muted">Questions not found.</p>') + '<h2>The answer</h2>' + (s.text ? '<p class="your">' + esc(s.text).replace(/\n/g, '<br>') + '</p>' : '<p class="muted">No written answer.</p>') + (s.image ? '<h2>Working</h2><a href="' + s.image + '" target="_blank" rel="noopener"><img class="sub-img" src="' + s.image + '" alt="Student working"></a>' : '') + '</section>' +
        '<section class="panel mark-box"><h2>Mark</h2><form id="mf" novalidate><div class="two"><label>Score<input name="score" type="number" min="0" step="0.5" value="' + (s.marked ? s.score : '') + '"></label><label>Out of<input name="outOf" type="number" min="1" value="' + (s.outOf || 10) + '"></label></div><label>Feedback to the student<textarea name="feedback" rows="6" maxlength="3000" placeholder="What was good, what to correct, what to practise next.">' + esc(s.feedback || '') + '</textarea></label><p class="err" id="mfe"></p><div class="row-act"><button class="btn btn-main">' + (s.marked ? 'Update the mark' : 'Save the mark') + '</button><button type="button" class="btn btn-ghost" id="ret">Return for correction</button></div></form></section></div>', 'mark');
      const fm = $('#mf'); fm.onsubmit = async e => { e.preventDefault(); const btn = fm.querySelector('button'); if (fm.score.value === '') { $('#mfe').textContent = 'Enter a score.'; return; } busy(btn, true, 'Saving…'); try { await api('admin/submissions/' + encodeURIComponent(aid) + '/' + encodeURIComponent(who) + '/mark', 'POST', { score: +fm.score.value, outOf: +fm.outOf.value, feedback: fm.feedback.value }); location.hash = '#/dash/marking'; } catch (er) { $('#mfe').textContent = er.message; busy(btn, false); } };
      $('#ret').onclick = async () => { try { await api('admin/submissions/' + encodeURIComponent(aid) + '/' + encodeURIComponent(who) + '/return', 'POST', { feedback: fm.feedback.value }); location.hash = '#/dash/marking'; } catch (er) { $('#mfe').textContent = er.message; } };
    } catch (e) { failBox(host, e); }
  }

  /* ---------- tuition (teacher) ---------- */
  async function tuitionAdmin() {
    const host = loading('Tuition requests', '', 'tut');
    try {
      const { tuition } = await api('admin/tuition'); badges.tuitionNew = tuition.filter(t => t.status === 'new').length;
      frame('<h1 class="h-page">Tuition requests</h1><p class="lead">Students ask for extra help here. Accept with a time; for online tuition Pius-Lab can create a private live class for the student.</p><div id="dz" class="dz">' + (tuition.length ? tuition.map(t => '<section class="card-req' + (t.status !== 'new' ? ' done' : '') + '" data-id="' + t.id + '"><div class="req-top"><div><h2>' + esc(t.topic) + '</h2><p class="muted">' + esc(t.name) + ' · ' + esc(scopeLabel(t.scope)) + ' · ' + t.kind + ', ' + t.mode + '</p></div><p class="muted">' + day(t.at) + '</p></div>' + (t.times ? '<p><b>Times that suit:</b> ' + esc(t.times) + '</p>' : '') + (t.note ? '<blockquote>' + esc(t.note) + '</blockquote>' : '') + '<p><b>Status:</b> ' + ({ new: 'New', accepted: 'Accepted' + (t.when ? ' for ' + when(t.when) : ''), declined: 'Declined', done: 'Done' }[t.status]) + (t.reply ? ' · Your reply: ' + esc(t.reply) : '') + '</p>' +
        '<form class="grid-form tut-f" novalidate><label>Date<input name="date" type="date"></label><label>Time<input name="time" type="time" value="16:00"></label><label>Length<select name="mins"><option value="40">40 minutes</option><option value="60" selected>1 hour</option><option value="90">90 minutes</option></select></label><label class="wide">Reply to the student<input name="reply" maxlength="600" placeholder="For example: See you in the physics laboratory"></label>' + (t.mode === 'online' ? '<label class="check wide"><input type="checkbox" name="make" checked> Create a private live class for this student</label>' : '') + '<p class="err wide"></p><div class="wide row-act"><button class="btn btn-main" data-s="accepted">Accept</button><button class="btn btn-ghost" type="button" data-s="declined">Decline</button><button class="btn btn-ghost" type="button" data-s="done">Mark as done</button><button class="btn btn-ghost" type="button" data-s="delete">Delete</button></div></form></section>').join('') : '<p class="empty">No tuition requests yet. Students send them from the Tuition page.</p>') + '</div>', 'tut');
      document.querySelectorAll('.tut-f').forEach(f => { const id = f.closest('[data-id]').dataset.id, err = f.querySelector('.err'); f.date.value = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
        f.querySelectorAll('[data-s]').forEach(b => b.onclick = async e => { e.preventDefault(); const s = b.dataset.s; try { if (s === 'delete') await api('admin/tuition/' + id, 'DELETE'); else await api('admin/tuition/' + id, 'PATCH', { status: s, reply: f.reply.value, when: s === 'accepted' && f.date.value ? new Date(f.date.value + 'T' + f.time.value).getTime() : undefined, mins: +f.mins.value, makeClass: s === 'accepted' && f.make && f.make.checked }); tuitionAdmin(); } catch (er) { err.textContent = er.message; } }); });
    } catch (e) { failBox(host, e); }
  }

  /* ---------- reports ---------- */
  async function reportsPage(who) {
    const host = loading('Reports', '', 'rep');
    try {
      const { users } = await api('admin/users'); const u = who && users.find(x => x.id === decodeURIComponent(who));
      const rows = [], cols = u ? ['Course', 'Chapter', 'Lesson', 'Quiz attempts', 'Best score', 'Average score'] : ['Course', 'Chapter', 'Students with access', 'Finished the lesson', 'Took the quiz', 'Average score'];
      const cs = HL.courses.filter(c => u ? u.scopes.includes(c.id) : users.some(x => x.scopes.includes(c.id)));
      let html = '';
      cs.forEach(c => {
        const trs = c.topics.map((t, i) => { const k = c.id + '/' + t.id, chn = (i + 1) + '. ' + t.title; let r;
          if (u) { const q = u.quiz[k]; r = [c.title, chn, u.done[k] ? 'Done' : 'Not yet', q ? q.tries : 0, q ? q.best + '/' + q.n : '–', q ? pct(q.sum / q.tries) : '–']; }
          else { const acc = users.filter(x => x.scopes.includes(c.id)), dn = acc.filter(x => x.done[k]).length, qz = acc.filter(x => x.quiz[k]), av = qz.length ? qz.reduce((a, x) => a + x.quiz[k].sum / x.quiz[k].tries, 0) / qz.length : null; r = [c.title, chn, acc.length, dn, qz.length, pct(av)]; }
          rows.push(r); return '<tr>' + r.slice(1).map(v => '<td>' + esc(v) + '</td>').join('') + '</tr>'; }).join('');
        html += '<h2 class="h-sec">' + esc(c.title) + '</h2><div class="table-wrap"><table class="ptab"><thead><tr>' + cols.slice(1).map(x => '<th>' + x + '</th>').join('') + '</tr></thead><tbody>' + trs + '</tbody></table></div>';
      });
      const head = u ? '<div class="rep-head"><p><b>' + esc(u.name) + '</b> · ' + esc(showId(u.id)) + (u.school ? ' · ' + esc(u.school) : '') + '</p><p>Access: ' + esc(scopeText(u.scopes)) + ' · Account since ' + day(u.createdAt) + ' · Last active ' + ago(u.last).toLowerCase() + '</p><p>Lessons done: <b>' + Object.keys(u.done).length + '</b> · Quizzes taken: <b>' + Object.keys(u.quiz).length + '</b> · Average quiz score: <b>' + pct(avgOf(u)) + '</b> · Assignments handed in: <b>' + u.subs + '</b>' + (u.marked ? ' (average mark ' + pct(u.markAvg) + ')' : '') + '</p></div>'
        : '<div class="rep-head"><p><b>All students</b> · ' + users.length + ' students · Report date ' + day(Date.now()) + '</p></div>';
      frame('<h1 class="h-page">Reports</h1><div class="tools no-print"><label class="inline">Report for <select id="who"><option value="">All students</option>' + users.map(x => '<option value="' + esc(x.id) + '"' + (u && u.id === x.id ? ' selected' : '') + '>' + esc(x.name) + '</option>').join('') + '</select></label><button class="btn btn-main" id="pr">Print or save as PDF</button><button class="btn btn-line" id="csv">Download spreadsheet (CSV)</button></div>' +
        '<div class="report"><p class="print-only wordmark">' + LOGO + brand + '<span class="rep-word">report</span></p>' + head + (cs.length ? html : '<p class="empty">' + (users.length ? 'This student has no courses yet.' : 'No students yet. Reports appear once you accept requests.') + '</p>') + '</div>', 'rep');
      $('#who').onchange = e => { location.hash = '#/dash/reports' + (e.target.value ? '/' + encodeURIComponent(e.target.value) : ''); };
      $('#pr').onclick = () => window.print();
      $('#csv').onclick = () => downloadCsv('pius-lab-report-' + (u ? u.name.replace(/\W+/g, '-').toLowerCase() : 'all') + '-' + new Date().toISOString().slice(0, 10) + '.csv', [cols, ...rows]);
    } catch (e) { failBox(host, e); }
  }
  function downloadCsv(name, rows) { const q = v => '"' + String(v).replace(/"/g, '""') + '"', csv = rows.map(r => r.map(q).join(',')).join('\r\n'), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' })); a.download = name; document.body.append(a); a.click(); a.remove(); }

  async function settingsPage() {
    frame('<h1 class="h-page">Settings</h1><div class="set-cols"><section class="panel"><h2>Change your password</h2><form id="cp" novalidate><label for="c0">Current password</label><input id="c0" type="password" autocomplete="current-password"><label for="c1">New password</label><input id="c1" type="password" autocomplete="new-password"><label for="c2">Type the new password again</label><input id="c2" type="password" autocomplete="new-password"><p class="err" id="cpe" role="alert"></p><button class="btn btn-main">Change password</button></form></section>' +
      '<section class="panel"><h2>Live classes: BigBlueButton</h2><div id="bbb"><p class="muted">Checking…</p></div></section>' +
      '<section class="panel"><h2>Your account</h2><p>' + esc(user.name) + ' · signs in with ' + esc(showId(user.id)) + '</p><p class="muted">Signed in as the teacher. You can see every course, and nothing you do in lessons or quizzes is recorded as student progress.</p></section></div>', 'set');
    $('#cp').onsubmit = async e => { e.preventDefault(); const a = $('#c0').value, b = $('#c1').value, c = $('#c2').value, m = $('#cpe'), btn = $('#cp button'); m.className = 'err';
      if (b.length < 6) { m.textContent = 'The new password must have at least 6 characters.'; return; } if (b !== c) { m.textContent = 'The two new passwords are different. Type them again.'; return; }
      busy(btn, true, 'Saving…'); try { const d = await api('password', 'POST', { current: a, next: b }); session.token = d.token; sess.set(session, !!localStorage.getItem(SKEY)); m.className = 'ok-msg'; m.textContent = 'Password changed. Use the new one next time you sign in.'; $('#cp').reset(); } catch (err) { m.textContent = err.message; } busy(btn, false); };
    try {
      const b = await api('admin/bbb'), box = $('#bbb');
      box.innerHTML = (b.set ? '<p class="ok-msg">Connected to ' + esc(b.url) + (b.from === 'env' ? ' (set in Netlify environment variables)' : '') + '.</p>' : '<p class="muted">Not connected, so live classes open in Jitsi Meet. To use BigBlueButton, enter your server’s address and shared secret (from your hosting provider, or <code>bbb-conf --secret</code> on your server).</p>') +
        (b.from === 'env' ? '' : '<form id="bf" novalidate><label>Server address<input name="url" placeholder="https://bbb.example.com/bigbluebutton/" value="' + esc(b.url) + '"></label><label>Shared secret<input name="secret" type="password" autocomplete="off"></label><p class="err" id="bfe"></p><div class="row-act"><button class="btn btn-main">Test and save</button>' + (b.set ? '<button type="button" class="btn btn-ghost" id="bclr">Disconnect</button>' : '') + '</div></form>');
      const f = $('#bf'); if (f) { f.onsubmit = async e => { e.preventDefault(); const btn = f.querySelector('button'); busy(btn, true, 'Testing…'); try { await api('admin/bbb', 'POST', { url: f.url.value, secret: f.secret.value }); settingsPage(); } catch (er) { $('#bfe').textContent = er.message; busy(btn, false); } }; const c = $('#bclr'); if (c) c.onclick = async () => { await api('admin/bbb', 'POST', { clear: true }); settingsPage(); }; }
    } catch (e) { }
  }

  /* ---------- routing ---------- */
  const PL = window.PL = { api, frame, esc, icon, IC, loading, failBox, busy, confirmBtn, downloadCsv, when, day, ago, LOGO, brand, user: () => user, badges: () => badges, setBadges, mountBoard, halt };
  const office = window.Office ? window.Office(PL) : null;
  function route() {
    if (!user) return showLogin();
    const h = location.hash.replace(/^#\/?/, '').split('?')[0], p = h.split('/');
    if (isAdmin() && p[0] === 'office' && office) return office.route(p.slice(1));
    if (p[0] === 'dash' && isAdmin()) { if (p[1] === 'requests') return requestsPage(); if (p[1] === 'students') return studentsPage(); if (p[1] === 'reports') return reportsPage(p[2]); if (p[1] === 'settings') return settingsPage(); if (p[1] === 'marking') return markingPage(p[2], p[3]); if (p[1] === 'tuition') return tuitionAdmin(); return dash(); }
    if (p[0] === 's' && (p[1] === 'phy' || p[1] === 'math')) return subject(p[1]);
    if (p[0] === 'c' && course(p[1])) return coursePage(course(p[1]));
    if (p[0] === 't' && course(p[1])) { const c = course(p[1]), t = c.topics.find(x => x.id === p[2]); if (t) return topicPage(c, t, p[3], p[4]); }
    if (p[0] === 'lab') return lab(p[1]);
    if (p[0] === 'board') return boardPage();
    if (p[0] === 'live') return livePage();
    if (p[0] === 'progress') return progress();
    if (p[0] === 'assignments' && !isAdmin()) return assignmentsPage(p[1]);
    if (p[0] === 'tuition' && !isAdmin()) return tuitionPage();
    if (p[0] === 'lessons' || !isAdmin()) return home();
    if (office) return office.route([]);
    dash();
  }
  async function boot() {
    if (!session) return showLogin();
    $('#app').innerHTML = '<p class="booting">Opening Pius-Lab…</p>';
    try { const d = await api('me'); user = session.user = d.user; } catch (e) { if (!session) return; }
    prog = store.get(progKey(), { done: {}, quiz: {} });
    if (!isAdmin()) { try { const p2 = await api('progress'); prog = { done: Object.fromEntries(Object.keys(p2.done).map(k => [k, 1])), quiz: Object.fromEntries(Object.entries(p2.quiz).map(([k, q]) => [k, { s: q.best, n: q.n }])) }; save(); } catch (e) { if (!session) return; } }
    else { try { setBadges(await api('admin/stats')); } catch (e) { } }
    route();
  }
  window.addEventListener('hashchange', () => { if (session) route(); });
  boot();
})();
