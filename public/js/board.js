/* Pius-Lab working area: a smart whiteboard for pen, finger, mouse or stylus.
   Pages, pens with pressure, highlighter, eraser, shapes, text, graph paper and a function plotter.
   HL.board(root, { key, grid, plot }) mounts it and returns { png(), destroy() }. Work is kept on this device per key. */
(function () {
  const HL = (window.HL = window.HL || {});
  const W = 1600, H = 1000, SQ = 40;
  const COLORS = [['#13233F', 'Navy'], ['#1F5FBF', 'Blue'], ['#C0392B', 'Red'], ['#1E7F55', 'Green'], ['#C98A12', 'Gold'], ['#111111', 'Black']];
  const SIZES = [[2.5, 'Fine'], [5, 'Medium'], [10, 'Thick']];
  const TOOLS = [['pen', 'Pen', 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3'], ['marker', 'Highlighter', 'M7 14l7-7 4 4-7 7H7zM5 21h9'], ['eraser', 'Eraser', 'M8 20h12M5 15l8-9 6 6-6 7H9z'], ['line', 'Line', 'M5 19L19 5'], ['arrow', 'Arrow', 'M5 19L19 5M19 5h-7M19 5v7'], ['rect', 'Rectangle', 'M4 6h16v12H4z'], ['ellipse', 'Circle', 'M12 5a8 7 0 1 0 0.01 0'], ['text', 'Text', 'M5 6h14M12 6v13M9 19h6'], ['pan', 'Select nothing (scroll)', 'M12 3v18M3 12h18']];

  /* ---------- safe expression parser for the plotter ---------- */
  const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10, floor: Math.floor };
  HL.compile = function (src) {
    let s = String(src).toLowerCase().replace(/^\s*y\s*=\s*/, '').replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi').replace(/²/g, '^2').replace(/³/g, '^3');
    if (!s || s.length > 120) throw new Error('Type a function of x, for example 2x + 1 or sin(x).');
    const toks = s.match(/\d*\.?\d+(e[+-]?\d+)?|[a-z]+|[-+*/^(),]/g);
    if (!toks || toks.join('') !== s) throw new Error('Use only numbers, x, + − × ÷ ^, brackets and functions such as sin, cos, sqrt, ln.');
    const out = []; let prev = null;
    for (let t of toks) {
      const isNum = /^\d|^\./.test(t), isWord = /^[a-z]+$/.test(t);
      if (isWord && !(t === 'x' || t === 'pi' || t === 'e' || FN[t])) {
        // allow implicit products such as "2xsin" by splitting known names
        throw new Error('“' + t + '” is not a function the plotter knows.');
      }
      const startsValue = isNum || isWord || t === '(';
      if (prev && startsValue && (prev.v || prev.t === ')') && !(prev.fn)) out.push('*');
      if (isNum) { out.push(t); prev = { v: true }; }
      else if (t === 'x') { out.push('x'); prev = { v: true }; }
      else if (t === 'pi') { out.push('Math.PI'); prev = { v: true }; }
      else if (t === 'e') { out.push('Math.E'); prev = { v: true }; }
      else if (FN[t]) { out.push('F.' + t); prev = { fn: true }; }
      else if (t === '^') { out.push('**'); prev = { t }; }
      else { out.push(t); prev = { t }; }
    }
    let code = out.join('');
    // unary minus: -x^2 means -(x^2), and JavaScript needs it written as (-1)*x**2
    code = code.replace(/(^|[(+\-,/]|(?<!\*)\*)-\(/g, '$1(-1)*(').replace(/(^|[(+\-,/]|(?<!\*)\*)-([\w.]+(\*\*[\w.]+)?)/g, '$1(-1)*$2');
    let f; try { f = new Function('F', 'x', '"use strict";return (' + code + ');').bind(null, FN); f(1.234); } catch (e) { throw new Error('That expression is not complete. Check the brackets and signs.'); }
    return f;
  };

  HL.board = function (root, opts) {
    opts = opts || {};
    const key = 'pius-lab.board.' + (opts.key || 'scratch');
    let saved = null; try { saved = JSON.parse(localStorage.getItem(key)); } catch (e) { }
    const st = saved && saved.pages ? saved : { pages: [{ items: [], grid: opts.grid || 'lines', plots: (opts.plot || []).slice(), scale: 1 }], page: 0 };
    let tool = 'pen', color = COLORS[0][0], size = SIZES[1][0], redo = [], drawing = null, penSeen = false, alive = true;
    const page = () => st.pages[st.page];
    const persist = () => { try { localStorage.setItem(key, JSON.stringify(st)); } catch (e) { } };

    root.innerHTML = '';
    const wrap = document.createElement('div'); wrap.className = 'board';
    const icon = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
    wrap.innerHTML = '<div class="board-bar" role="toolbar" aria-label="Whiteboard tools">' +
      '<div class="bb-group">' + TOOLS.filter(t => t[0] !== 'pan').map(t => '<button type="button" class="bb-tool" data-tool="' + t[0] + '" aria-pressed="' + (t[0] === tool) + '" title="' + t[1] + '" aria-label="' + t[1] + '">' + icon(t[2]) + '</button>').join('') + '</div>' +
      '<div class="bb-group">' + COLORS.map(c => '<button type="button" class="bb-col" data-col="' + c[0] + '" style="--sw:' + c[0] + '" aria-pressed="' + (c[0] === color) + '" title="' + c[1] + '" aria-label="' + c[1] + ' ink"></button>').join('') + '</div>' +
      '<div class="bb-group">' + SIZES.map(s => '<button type="button" class="bb-size" data-size="' + s[0] + '" aria-pressed="' + (s[0] === size) + '" title="' + s[1] + '" aria-label="' + s[1] + ' line"><i style="--d:' + (s[0] * 1.3 + 2) + 'px"></i></button>').join('') + '</div>' +
      '<div class="bb-group"><button type="button" class="bb-btn" data-act="undo" title="Undo (Ctrl+Z)">Undo</button><button type="button" class="bb-btn" data-act="redo" title="Redo (Ctrl+Y)">Redo</button><button type="button" class="bb-btn" data-act="clear" title="Clear this page">Clear</button></div>' +
      '<div class="bb-group bb-right"><label class="bb-sel">Paper<select data-act="grid"><option value="none">Plain</option><option value="lines">Lined</option><option value="graph">Graph</option><option value="dots">Dotted</option></select></label><button type="button" class="bb-btn" data-act="full" title="Full screen for teaching">Full screen</button><button type="button" class="bb-btn" data-act="save" title="Download this page as a picture">Save picture</button></div></div>' +
      '<div class="board-plot"><label for="bbfx">Plot y =</label><input id="bbfx" placeholder="for example 2x + 1, x^2 − 4, sin(x)" autocomplete="off" spellcheck="false"><button type="button" class="btn btn-main" data-act="plot">Plot</button><label class="bb-sel">One square =<select data-act="scale"><option value="0.5">0.5 unit</option><option value="1">1 unit</option><option value="2">2 units</option><option value="5">5 units</option></select></label><span class="bb-plots"></span><span class="bb-msg" role="status"></span></div>' +
      '<div class="board-stage"><canvas aria-label="Whiteboard. Draw with a pen, finger or mouse."></canvas><div class="bb-pages"></div></div>';
    root.append(wrap);
    const cv = wrap.querySelector('canvas'), ctx = cv.getContext('2d'), stage = wrap.querySelector('.board-stage');
    const msg = t => { wrap.querySelector('.bb-msg').textContent = t || ''; };
    let scaleK = 1;
    const resize = () => { const r = stage.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2); const w = Math.max(320, r.width); cv.style.height = (w * H / W) + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(w * H / W * dpr); scaleK = cv.width / W; draw(); };

    /* ---------- drawing ---------- */
    const ox = W / 2, oy = H / 2, unit = () => SQ / page().scale;
    function paper(c, p) {
      c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H);
      if (p.grid === 'lines') { c.strokeStyle = 'rgba(31,95,191,.16)'; c.lineWidth = 1.2; for (let y = 60; y < H; y += SQ) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.strokeStyle = 'rgba(192,57,43,.3)'; c.beginPath(); c.moveTo(90, 0); c.lineTo(90, H); c.stroke(); }
      if (p.grid === 'dots') { c.fillStyle = 'rgba(19,35,63,.25)'; for (let x = SQ; x < W; x += SQ) for (let y = SQ; y < H; y += SQ) { c.beginPath(); c.arc(x, y, 1.8, 0, 7); c.fill(); } }
      if (p.grid === 'graph') {
        for (let x = 0; x <= W; x += SQ / 5) { c.strokeStyle = (Math.round(x / (SQ / 5)) % 5) ? 'rgba(30,127,85,.10)' : 'rgba(30,127,85,.28)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
        for (let y = 0; y <= H; y += SQ / 5) { c.strokeStyle = (Math.round(y / (SQ / 5)) % 5) ? 'rgba(30,127,85,.10)' : 'rgba(30,127,85,.28)'; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
        c.strokeStyle = '#13233F'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, oy); c.lineTo(W, oy); c.moveTo(ox, 0); c.lineTo(ox, H); c.stroke();
        c.fillStyle = '#13233F'; c.font = '600 15px "Source Sans 3", system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'top';
        const s = p.scale; for (let i = -19; i <= 19; i++) { if (!i || i % 2) continue; c.fillText(String(+(i * s).toFixed(2)), ox + i * SQ, oy + 6); }
        c.textAlign = 'right'; c.textBaseline = 'middle'; for (let j = -12; j <= 12; j++) { if (!j || j % 2) continue; c.fillText(String(+(-j * s).toFixed(2)), ox - 8, oy + j * SQ); }
        c.font = 'italic 600 20px "Source Serif 4", Georgia, serif'; c.textAlign = 'left'; c.fillText('x', W - 24, oy - 16); c.fillText('y', ox + 10, 16);
        const PC = ['#1F5FBF', '#C0392B', '#1E7F55', '#C98A12', '#7B3FA0'];
        p.plots.forEach((src, k) => { let f; try { f = HL.compile(src); } catch (e) { return; } c.strokeStyle = PC[k % PC.length]; c.lineWidth = 3.2; c.beginPath(); let pen = false, lastY = 0;
          for (let px = 0; px <= W; px += 2) { const x = (px - ox) / SQ * s; let y; try { y = f(x); } catch (e) { y = NaN; } const py = oy - y / s * SQ; if (!isFinite(py) || Math.abs(py) > 4 * H || (pen && Math.abs(py - lastY) > H)) { pen = false; continue; } pen ? c.lineTo(px, py) : c.moveTo(px, py); pen = true; lastY = py; }
          c.stroke(); c.fillStyle = PC[k % PC.length]; c.font = '700 18px "Source Sans 3", system-ui'; c.textAlign = 'left'; c.fillText('y = ' + src, 14, 24 + k * 26); });
      }
    }
    function item(c, it) {
      c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = it.c; c.fillStyle = it.c;
      if (it.t === 'pen' || it.t === 'marker') {
        if (it.t === 'marker') { c.globalAlpha = .32; c.lineCap = 'butt'; }
        const P = it.pts; if (P.length === 1) { c.beginPath(); c.arc(P[0][0], P[0][1], it.w / 2, 0, 7); c.fill(); }
        for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; c.lineWidth = it.t === 'marker' ? it.w * 4 : it.w * (0.45 + (b[2] == null ? .5 : b[2])); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
      } else if (it.t === 'line' || it.t === 'arrow') {
        c.lineWidth = it.w; c.beginPath(); c.moveTo(it.x1, it.y1); c.lineTo(it.x2, it.y2); c.stroke();
        if (it.t === 'arrow') { const a = Math.atan2(it.y2 - it.y1, it.x2 - it.x1), s2 = 14 + it.w * 2; c.beginPath(); c.moveTo(it.x2, it.y2); c.lineTo(it.x2 - s2 * Math.cos(a - .4), it.y2 - s2 * Math.sin(a - .4)); c.lineTo(it.x2 - s2 * Math.cos(a + .4), it.y2 - s2 * Math.sin(a + .4)); c.closePath(); c.fill(); }
      } else if (it.t === 'rect') { c.lineWidth = it.w; c.strokeRect(Math.min(it.x1, it.x2), Math.min(it.y1, it.y2), Math.abs(it.x2 - it.x1), Math.abs(it.y2 - it.y1)); }
      else if (it.t === 'ellipse') { c.lineWidth = it.w; c.beginPath(); c.ellipse((it.x1 + it.x2) / 2, (it.y1 + it.y2) / 2, Math.abs(it.x2 - it.x1) / 2 + .1, Math.abs(it.y2 - it.y1) / 2 + .1, 0, 0, 7); c.stroke(); }
      else if (it.t === 'text') { c.font = '600 ' + it.size + 'px "Source Sans 3", system-ui, sans-serif'; c.textBaseline = 'top'; String(it.s).split('\n').forEach((ln, i) => c.fillText(ln, it.x, it.y + i * it.size * 1.25)); }
      c.restore();
    }
    function render(c) { const p = page(); paper(c, p); p.items.forEach(it => item(c, it)); if (drawing) item(c, drawing); }
    function draw() { if (!alive) return; ctx.setTransform(scaleK, 0, 0, scaleK, 0, 0); render(ctx); }

    /* ---------- pointer input ---------- */
    const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    const eraseAt = (x, y) => { const p = page(), R = 18; const before = p.items.length;
      p.items = p.items.filter(it => { if (it.t === 'pen' || it.t === 'marker') return !it.pts.some(q => Math.hypot(q[0] - x, q[1] - y) < R + it.w); if (it.t === 'text') return !(x >= it.x - 6 && x <= it.x + it.size * .6 * it.s.length && y >= it.y - 6 && y <= it.y + it.size * 1.3); const minx = Math.min(it.x1, it.x2) - R, maxx = Math.max(it.x1, it.x2) + R, miny = Math.min(it.y1, it.y2) - R, maxy = Math.max(it.y1, it.y2) + R; return !(x > minx && x < maxx && y > miny && y < maxy); });
      return p.items.length !== before; };
    let active = null;
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType === 'pen') penSeen = true;
      if (penSeen && e.pointerType === 'touch') return; // palm rejection once a stylus is in use
      if (e.button > 0) return;
      const [x, y] = at(e); cv.setPointerCapture(e.pointerId); active = e.pointerId; e.preventDefault();
      if (tool === 'text') { addText(x, y); active = null; return; }
      if (tool === 'eraser') { if (eraseAt(x, y)) { redo = []; draw(); } drawing = { t: 'erase' }; return; }
      const pr = e.pointerType === 'pen' ? e.pressure || .5 : .5;
      drawing = tool === 'pen' || tool === 'marker' ? { t: tool, c: color, w: size, pts: [[x, y, pr]] } : { t: tool, c: color, w: size, x1: x, y1: y, x2: x, y2: y };
      draw();
    });
    cv.addEventListener('pointermove', e => {
      if (active !== e.pointerId || !drawing) return; const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      if (drawing.t === 'erase') { const [x, y] = at(e); if (eraseAt(x, y)) draw(); return; }
      evs.forEach(ev => { const [x, y] = at(ev); if (drawing.pts) { const L = drawing.pts[drawing.pts.length - 1]; if (Math.hypot(x - L[0], y - L[1]) > 1.2) drawing.pts.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10, ev.pointerType === 'pen' ? +(ev.pressure || .5).toFixed(2) : .5]); } else { drawing.x2 = x; drawing.y2 = y; if (e.shiftKey && drawing.t !== 'rect' && drawing.t !== 'ellipse') { const a = Math.round(Math.atan2(y - drawing.y1, x - drawing.x1) / (Math.PI / 4)) * Math.PI / 4, l = Math.hypot(x - drawing.x1, y - drawing.y1); drawing.x2 = drawing.x1 + l * Math.cos(a); drawing.y2 = drawing.y1 + l * Math.sin(a); } } });
      draw();
    });
    const finish = e => { if (active !== e.pointerId) return; active = null; if (drawing && drawing.t !== 'erase') { const tiny = drawing.pts ? false : Math.hypot(drawing.x2 - drawing.x1, drawing.y2 - drawing.y1) < 4; if (!tiny) { page().items.push(drawing); redo = []; } } drawing = null; draw(); persist(); };
    cv.addEventListener('pointerup', finish); cv.addEventListener('pointercancel', finish);
    function addText(x, y) {
      const box = document.createElement('textarea'); box.className = 'bb-text'; box.rows = 2; box.placeholder = 'Type, then press Enter'; box.style.left = (x / W * 100) + '%'; box.style.top = (y / H * 100) + '%'; box.style.color = color; stage.append(box); setTimeout(() => box.focus(), 0);
      const done = ok => { const s = box.value.trim(); box.remove(); if (ok && s) { page().items.push({ t: 'text', c: color, x, y, s, size: size < 4 ? 26 : size < 8 ? 34 : 48 }); redo = []; draw(); persist(); } };
      box.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); done(true); } if (ev.key === 'Escape') done(false); });
      box.addEventListener('blur', () => done(true));
    }

    /* ---------- toolbar ---------- */
    const pressed = (sel, attr, v) => wrap.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', b.dataset[attr] == v));
    wrap.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => { tool = b.dataset.tool; pressed('[data-tool]', 'tool', tool); cv.style.cursor = tool === 'text' ? 'text' : 'crosshair'; });
    wrap.querySelectorAll('[data-col]').forEach(b => b.onclick = () => { color = b.dataset.col; pressed('[data-col]', 'col', color); if (tool === 'eraser') { tool = 'pen'; pressed('[data-tool]', 'tool', tool); } });
    wrap.querySelectorAll('[data-size]').forEach(b => b.onclick = () => { size = +b.dataset.size; pressed('[data-size]', 'size', size); });
    const act = n => wrap.querySelector('[data-act=' + n + ']');
    const undo = () => { const it = page().items.pop(); if (it) { redo.push(it); draw(); persist(); } };
    const redoF = () => { const it = redo.pop(); if (it) { page().items.push(it); draw(); persist(); } };
    act('undo').onclick = undo; act('redo').onclick = redoF;
    let clearArmed = 0; act('clear').onclick = () => { if (!page().items.length) return; if (Date.now() - clearArmed > 3000) { clearArmed = Date.now(); act('clear').textContent = 'Press again'; setTimeout(() => { act('clear').textContent = 'Clear'; }, 3000); return; } redo = page().items.slice().reverse(); page().items = []; act('clear').textContent = 'Clear'; draw(); persist(); };
    const gridSel = act('grid'); gridSel.value = page().grid; gridSel.onchange = () => { page().grid = gridSel.value; syncPlot(); draw(); persist(); };
    const scaleSel = act('scale'); scaleSel.onchange = () => { page().scale = +scaleSel.value; draw(); persist(); };
    act('full').onclick = () => { const f = document.fullscreenElement; if (f) document.exitFullscreen(); else (wrap.requestFullscreen ? wrap.requestFullscreen() : Promise.reject()).catch(() => msg('Full screen is not available in this browser.')); };
    document.addEventListener('fullscreenchange', () => { act('full').textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; setTimeout(resize, 60); });
    act('save').onclick = () => { const a = document.createElement('a'); a.href = api.png(); a.download = 'pius-lab-working-page-' + (st.page + 1) + '.png'; document.body.append(a); a.click(); a.remove(); };
    const fx = wrap.querySelector('#bbfx');
    const plotNow = () => { const v = fx.value.trim(); if (!v) return; try { HL.compile(v); } catch (e) { msg(e.message); return; } if (page().grid !== 'graph') { page().grid = 'graph'; gridSel.value = 'graph'; } page().plots.push(v.replace(/^\s*y\s*=\s*/i, '')); if (page().plots.length > 5) page().plots.shift(); fx.value = ''; msg(''); syncPlot(); draw(); persist(); };
    act('plot').onclick = plotNow; fx.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); plotNow(); } });
    function syncPlot() {
      scaleSel.value = String(page().scale); const box = wrap.querySelector('.bb-plots');
      box.innerHTML = page().plots.map((p, i) => '<button type="button" class="chip" data-rm="' + i + '" title="Remove this graph">y = ' + p.replace(/</g, '&lt;') + ' ✕</button>').join('');
      box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { page().plots.splice(+b.dataset.rm, 1); syncPlot(); draw(); persist(); });
    }
    function syncPages() {
      const box = wrap.querySelector('.bb-pages');
      box.innerHTML = st.pages.map((p, i) => '<button type="button" class="bb-page" aria-pressed="' + (i === st.page) + '" data-pg="' + i + '">' + (i + 1) + '</button>').join('') + '<button type="button" class="bb-page add" data-pg="new" title="Add a page">+ Page</button>';
      box.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { if (b.dataset.pg === 'new') { st.pages.push({ items: [], grid: page().grid, plots: [], scale: 1 }); st.page = st.pages.length - 1; } else st.page = +b.dataset.pg; redo = []; gridSel.value = page().grid; syncPlot(); syncPages(); draw(); persist(); });
    }
    const keys = e => { if (!wrap.isConnected) return; if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { if (document.activeElement && /input|textarea/i.test(document.activeElement.tagName)) return; e.preventDefault(); e.shiftKey ? redoF() : undo(); } if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redoF(); } };
    document.addEventListener('keydown', keys);
    const ro = new ResizeObserver(resize); ro.observe(stage);
    syncPlot(); syncPages(); resize();

    const api = {
      png(maxW) { const w = maxW || 1200, c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * H / W); const x = c.getContext('2d'); x.scale(w / W, w / H * (H / W) * (W / H)); x.setTransform(w / W, 0, 0, w / W, 0, 0); render(x); return c.toDataURL('image/png'); },
      jpeg(maxW) { const w = maxW || 1200, c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * H / W); const x = c.getContext('2d'); x.setTransform(w / W, 0, 0, w / W, 0, 0); render(x); return c.toDataURL('image/jpeg', .85); },
      empty() { return !page().items.length && !page().plots.length; },
      destroy() { alive = false; ro.disconnect(); document.removeEventListener('keydown', keys); }
    };
    return api;
  };
})();
