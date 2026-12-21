/* Světelný atlas – komponenty (vanilla JS). Závisí na js/icons.js a css/design.css.
   window.UI = { btn, iconBtn, hud, dock, sheet, missionCard, narrator, hint, level, toast, scene, rankRing, lights, esc }
   Všechny „vytvářecí“ funkce vracejí HTML řetězec (btn, missionCard, ...) nebo objekt s .el (hint, level, dock). */
window.UI = (function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const ic = (n, s, c) => window.Icons.svg(n, { size: s || 22, cls: c });
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = () => window.matchMedia && matchMedia('(min-width:900px) and (orientation:landscape)').matches;
  const LENS = { priroda: 'nature', historie: 'history', lide: 'people', ekonomika: 'economy', kultura: 'culture', veda: 'science' };
  const lensVar = (k) => 'var(--sv-l-' + (LENS[k] || k || 'nature') + ')';
  const lensIcon = (k) => (LENS[k] ? LENS[k] : (window.Icons.has(k) ? k : 'nature'));
  function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  let layer = null, toasts = null;
  function getLayer() {
    if (layer) return layer;
    layer = el('<div class="sv sv-layer"><div class="sv-scrim"></div></div>'); document.body.appendChild(layer); return layer;
  }

  /* ---------- tlačítka ---------- */
  // UI.btn({ label, icon, kind: 'primary'|'ember'|'soft'|'ghost', small, id, attrs })
  function btn(o) {
    const k = o.kind && o.kind !== 'primary' ? ' sv-btn--' + o.kind : '';
    return '<button class="sv-btn' + k + (o.small ? ' sv-btn--sm' : '') + (o.cls ? ' ' + o.cls : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + (o.disabled ? ' disabled' : '') + (o.attrs ? ' ' + o.attrs : '') + '>' + (o.icon ? ic(o.icon, 20) : '') + (o.label ? '<span>' + esc(o.label) + '</span>' : '') + '</button>';
  }
  function iconBtn(o) { return '<button class="sv-iconbtn' + (o.on ? ' is-on' : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + ' aria-label="' + esc(o.label) + '">' + ic(o.icon, 22) + '</button>'; }

  /* ---------- HUD a dok ---------- */
  // UI.rankRing({ pct, icon, name, points })
  function rankRing(o) {
    return '<button class="sv-rank" style="--p:' + (o.pct || 0) + '" aria-label="Profil: ' + esc(o.name) + '"><span class="sv-rank__ring">' + ic(o.icon || 'compass', 20) + '</span><span class="sv-rank__txt"><b>' + esc(o.name) + '</b><span>' + esc(o.points) + '</span></span></button>';
  }
  // UI.hud({ title, eyebrow, rank:{...}, buttons:[{id,icon,label}] })
  function hud(o) {
    return '<header class="sv-hud"><div class="sv-hud__brand"><span class="sv-hud__glyph">' + ic('globe', 24) + '</span><span class="sv-hud__name"><span class="sv-eyebrow">' + esc(o.eyebrow || 'Výprava') + '</span><b>' + esc(o.title || 'Svět v souvislostech') + '</b></span></div><div class="sv-hud__right">' + (o.rank ? rankRing(o.rank) : '') + (o.buttons || []).map(iconBtn).join('') + '</div></header>';
  }
  // UI.dock({ items:[{id,icon,label,badge}], active, onSelect })
  function dock(o) {
    const root = el('<nav class="sv-dock" aria-label="Hlavní navigace">' + o.items.map((it) => '<button class="sv-dock__item" data-id="' + it.id + '" aria-label="' + esc(it.label) + '">' + ic(it.icon, 22) + '<span>' + esc(it.label) + '</span>' + (it.badge ? '<i></i>' : '') + '</button>').join('') + '</nav>');
    const api = { el: root, set(id) { root.querySelectorAll('.sv-dock__item').forEach((b) => b.classList.toggle('is-active', b.dataset.id === id)); api.active = id; }, badge(id, on) { const b = root.querySelector('[data-id="' + id + '"]'); if (!b) return; let i = b.querySelector('i'); if (on && !i) b.appendChild(document.createElement('i')); if (!on && i) i.remove(); } };
    root.addEventListener('click', (e) => { const b = e.target.closest('.sv-dock__item'); if (!b) return; api.set(b.dataset.id); o.onSelect && o.onSelect(b.dataset.id); });
    api.set(o.active || o.items[0].id); return api;
  }

  /* ---------- pružina ---------- */
  function spring(from, to, v0, onTick, done, k, c) {
    k = k || 260; c = c || 24; let x = from, v = v0 || 0, last = performance.now(), raf;
    if (reduced()) { onTick(to); done && done(); return () => {}; }
    (function step(t) {
      const dt = Math.min(0.034, (t - last) / 1000); last = t;
      const a = -k * (x - to) - c * v; v += a * dt; x += v * dt; onTick(x);
      if (Math.abs(x - to) < 0.4 && Math.abs(v) < 8) { onTick(to); done && done(); return; }
      raf = requestAnimationFrame(step);
    })(last);
    return () => cancelAnimationFrame(raf);
  }

  /* ---------- sheet ---------- */
  // UI.sheet.open({ eyebrow, title, html | node, snap: 'half'|'full'|'peek', onClose }) -> { el, body, close(), snapTo(name) }
  const sheet = (function () {
    let cur = null;
    const SNAP = { peek: 0.34, half: 0.62, full: 0.92 };
    function open(o) {
      if (cur) cur.close(true);
      const L = getLayer(), scrim = $('.sv-scrim', L);
      const s = el('<section class="sv-sheet" role="dialog" aria-modal="true"><div class="sv-sheet__grab"></div><div class="sv-sheet__head"><div>' + (o.eyebrow ? '<div class="sv-eyebrow">' + esc(o.eyebrow) + '</div>' : '') + '<h2 class="sv-title">' + esc(o.title || '') + '</h2></div>' + iconBtn({ icon: 'close', label: 'Zavřít' }) + '</div><div class="sv-sheet__body"></div></section>');
      const body = $('.sv-sheet__body', s);
      if (o.node) body.appendChild(o.node); else body.innerHTML = o.html || '';
      L.appendChild(s); scrim.classList.add('is-on');
      const H = () => s.getBoundingClientRect().height || window.innerHeight * 0.92;
      let snapName = o.snap || 'half', y = H(), cancel = null, closed = false;
      const apply = (v) => { y = v; s.style.transform = 'translate(-50%,' + v + 'px)'; };
      const targetY = (n) => H() * (1 - SNAP[n] / SNAP.full);
      const api = {
        el: s, body,
        snapTo(n, v0) { snapName = n; cancel && cancel(); if (wide()) return; cancel = spring(y, targetY(n), v0 || 0, apply); },
        close(instant) {
          if (closed) return; closed = true; cancel && cancel(); scrim.classList.remove('is-on'); cur = null;
          const fin = () => { s.remove(); o.onClose && o.onClose(); };
          if (instant) return fin();
          if (wide()) { s.style.transform = ''; s.classList.remove('is-open'); setTimeout(fin, 420); } else spring(y, H() + 20, 0, apply, fin, 220, 26);
        }
      };
      if (wide()) { s.classList.add('is-side'); s.style.transform = ''; requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transform = 'translateX(0)'; })); }
      else { apply(H()); requestAnimationFrame(() => api.snapTo(snapName)); }
      $('.sv-iconbtn', s).onclick = () => api.close();
      scrim.onclick = () => api.close();
      // tažení za úchyt a hlavičku
      if (!wide()) {
        let drag = null;
        const grip = [$('.sv-sheet__grab', s), $('.sv-sheet__head', s)];
        grip.forEach((g) => {
          g.addEventListener('pointerdown', (e) => { if (e.target.closest('.sv-iconbtn')) return; g.setPointerCapture(e.pointerId); cancel && cancel(); drag = { y0: e.clientY, s0: y, t: performance.now(), v: 0, ly: e.clientY, lt: performance.now() }; });
          g.addEventListener('pointermove', (e) => { if (!drag) return; const now = performance.now(); const ny = Math.max(targetY('full') - 10, drag.s0 + (e.clientY - drag.y0)); drag.v = (e.clientY - drag.ly) / Math.max(8, now - drag.lt) * 1000; drag.ly = e.clientY; drag.lt = now; apply(ny); });
          const up = () => {
            if (!drag) return; const v = drag.v; drag = null;
            const proj = y + v * 0.18, names = ['full', 'half', 'peek'];
            let best = 'half', bd = 1e9; names.forEach((n) => { const d = Math.abs(targetY(n) - proj); if (d < bd) { bd = d; best = n; } });
            if (proj > targetY('peek') + H() * 0.16) return api.close();
            api.snapTo(best, v);
          };
          g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
        });
      }
      return (cur = api);
    }
    return { open, close() { cur && cur.close(); }, get current() { return cur; } };
  })();

  /* ---------- karta mise ---------- */
  // UI.missionCard({ id, title, lens:'priroda', state:'open'|'done'|'locked', progress:0-100, minutes, steps, lights:0-3, level })
  function lights(n, total) { total = total || 3; let h = '<span class="sv-lights" aria-label="' + n + ' z ' + total + ' světel">'; for (let i = 0; i < total; i++) h += '<i class="' + (i < n ? 'on' : '') + '"></i>'; return h + '</span>'; }
  function missionCard(m) {
    const st = m.state || 'open';
    const end = st === 'locked' ? ic('lock', 20) : st === 'done' ? ic('check', 22) : ic('next', 20);
    return '<button class="sv-mcard is-' + st + '" data-m="' + esc(m.id) + '" style="--lens:' + lensVar(m.lens) + ';--p:' + (st === 'done' ? 100 : (m.progress || 0)) + '"' + (st === 'locked' ? ' aria-disabled="true"' : '') + '><span class="sv-mcard__glyph">' + ic(m.icon || lensIcon(m.lens), 26) + '</span><span class="sv-mcard__txt"><b>' + esc(m.title) + '</b><span class="sv-mcard__meta">' + (m.minutes ? '<span>' + ic('timer', 14) + m.minutes + ' min</span>' : '') + (m.steps ? '<span>' + ic('thread', 14) + m.steps + (m.steps >= 2 && m.steps <= 4 ? ' souvislosti' : ' souvislostí') + '</span>' : '') + (st === 'done' ? lights(m.lights || 0) : '') + '</span></span><span class="sv-mcard__end">' + end + '</span></button>';
  }

  /* ---------- ilustrované SVG postavičky (bez emoji a bez koleček s písmenkem) ---------- */
  const CHARS = {
    'Emil':   { ai: true, bg: '#132842', skin: '#f5cfa8', hair: '#4a3525', style: 'swept', shirt: '#ff7b4f', glasses: true },
    'Klamná zkratka': { glitch: true, bg: '#202833' },
    'Tarek':  { bg: '#153042', skin: '#c68652', hair: '#1f1a17', style: 'short', shirt: '#5bc0e8', beard: true },
    'Aida':   { bg: '#1d2d44', skin: '#eac096', hair: '#2a1e17', style: 'scarf', shirt: '#e8c37a', scarf: '#d97b54' },
    'Amina':  { bg: '#26243b', skin: '#8d5524', hair: '#1a1412', style: 'scarf', shirt: '#a8d77c', scarf: '#e8c37a' },
    'Pavel':  { bg: '#1c312b', skin: '#f2c9a0', hair: '#6b4f35', style: 'hat', shirt: '#8db86c' },
    'Nuka':   { bg: '#12293e', skin: '#e8be98', hair: '#1f1c1a', style: 'hood', shirt: '#5bc0e8' },
    'Davi':   { bg: '#153226', skin: '#b87648', hair: '#1b1614', style: 'curly', shirt: '#7ec482' },
    'Klára':  { bg: '#112c42', skin: '#f4ceb0', hair: '#7c4c2b', style: 'bob', shirt: '#5bc0e8', glasses: true },
    'Mateo':  { bg: '#2d2320', skin: '#d19260', hair: '#261d18', style: 'short', shirt: '#e8a258', beard: true },
    'Tunde':  { bg: '#242038', skin: '#7c4923', hair: '#161311', style: 'short', shirt: '#ff8e66', glasses: true },
    'Mariyam':{ bg: '#112e3d', skin: '#c98a5b', hair: '#1f1815', style: 'scarf', shirt: '#5bc0e8', scarf: '#4ea8d4' },
    'Liam':   { bg: '#142f3c', skin: '#f3caa6', hair: '#a06a38', style: 'swept', shirt: '#5bc0e8' },
    'Martin': { bg: '#202938', skin: '#f0c6a2', hair: '#4f4842', style: 'short', shirt: '#e8c37a', glasses: true },
    'Leila':  { bg: '#2b2236', skin: '#d99e70', hair: '#221916', style: 'bun', shirt: '#ef7f8e' },
    'Jan':    { bg: '#182b3a', skin: '#f1c9a4', hair: '#5d4736', style: 'swept', shirt: '#5bc0e8', beard: true },
    'Marek':  { bg: '#1b2c3b', skin: '#f3cba7', hair: '#3f3026', style: 'short', shirt: '#a8d77c', glasses: true }
  };
  function avatarSvg(name) {
    const c = CHARS[name] || CHARS['Emil'];
    if (c.glitch) {
      return '<svg class="av-svg" viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect width="64" height="64" rx="32" fill="' + c.bg + '"/>' +
        '<path d="M14 34 L24 24 L32 38 L42 20 L50 32" fill="none" stroke="#8b97a0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="24" cy="24" r="2.5" fill="#ef7f8e"/><circle cx="42" cy="20" r="2.5" fill="#e8c37a"/>' +
        '<path d="M22 44 Q32 48 42 44" fill="none" stroke="#8b97a0" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 4"/>' +
        '</svg>';
    }
    let hairBack = '', hairFront = '';
    if (c.style === 'scarf') {
      hairBack = '<path d="M15 34 C15 16 49 16 49 34 L51 54 L13 54 Z" fill="' + (c.scarf || '#e8c37a') + '"/>';
    } else if (c.style === 'hood') {
      hairBack = '<path d="M14 36 C14 14 50 14 50 36 L52 58 L12 58 Z" fill="#2a4c6b"/><path d="M18 35 C18 19 46 19 46 35" fill="none" stroke="#d8e8f5" stroke-width="3" stroke-linecap="round"/>';
    } else if (c.style === 'bob') {
      hairBack = '<path d="M17 31 C17 15 47 15 47 31 L48 43 C48 45 45 46 43 44 L43 32 L21 32 L21 44 C19 46 16 45 16 43 Z" fill="' + c.hair + '"/>';
    } else if (c.style === 'bun') {
      hairBack = '<circle cx="32" cy="14" r="7" fill="' + c.hair + '"/><path d="M18 30 C18 16 46 16 46 30 Z" fill="' + c.hair + '"/>';
    } else if (c.style === 'curly') {
      hairBack = '<circle cx="21" cy="22" r="7" fill="' + c.hair + '"/><circle cx="32" cy="17" r="8" fill="' + c.hair + '"/><circle cx="43" cy="22" r="7" fill="' + c.hair + '"/><circle cx="19" cy="30" r="5" fill="' + c.hair + '"/><circle cx="45" cy="30" r="5" fill="' + c.hair + '"/>';
    } else if (c.style === 'hat') {
      hairFront = '<path d="M16 25 C18 14 46 14 48 25 Z" fill="#6b563e"/><rect x="12" y="23" width="40" height="4.5" rx="2.2" fill="#8c7254"/>';
    } else if (c.style === 'swept') {
      hairFront = '<path d="M18 29 C18 15 46 14 46 28 C41 22 27 21 18 29 Z" fill="' + c.hair + '"/>';
    } else {
      hairFront = '<path d="M19 29 C19 16 45 16 45 29 C40 23 24 23 19 29 Z" fill="' + c.hair + '"/>';
    }
    const aiGlow = c.ai ? '<circle cx="32" cy="32" r="29" fill="none" stroke="rgba(91,192,232,.45)" stroke-width="1.5" stroke-dasharray="4 4"/>' : '';
    const glasses = c.glasses ? '<g stroke="' + (c.ai ? '#5bc0e8' : '#2a3441') + '" stroke-width="1.8" fill="' + (c.ai ? 'rgba(91,192,232,.14)' : 'rgba(255,255,255,.12)') + '"><circle cx="26" cy="33" r="4.6"/><circle cx="38" cy="33" r="4.6"/><path d="M30.6 33 L33.4 33"/></g>' : '';
    const beard = c.beard ? '<path d="M21 37 C22 45 42 45 43 37 C40 42 24 42 21 37 Z" fill="' + c.hair + '" opacity=".75"/>' : '';
    const pin = c.ai ? '<circle cx="32" cy="54" r="3" fill="#e8c37a"/><circle cx="32" cy="54" r="1.2" fill="#132842"/>' : '';
    return '<svg class="av-svg" viewBox="0 0 64 64" aria-hidden="true">' +
      '<rect width="64" height="64" rx="32" fill="' + c.bg + '"/>' + aiGlow + hairBack +
      '<path d="M15 64 C16 50 23 46 32 46 C41 46 48 50 49 64 Z" fill="' + c.shirt + '"/>' +
      '<rect x="28" y="41" width="8" height="8" rx="3" fill="' + c.skin + '"/>' +
      '<ellipse cx="32" cy="33" rx="12.5" ry="13.5" fill="' + c.skin + '"/>' +
      hairFront + beard +
      '<g class="av-eye"><circle cx="26" cy="33" r="1.8" fill="#1b222c"/><circle cx="38" cy="33" r="1.8" fill="#1b222c"/></g>' +
      glasses +
      '<path d="M27.5 39.5 Q32 43 36.5 39.5" fill="none" stroke="#6c3f28" stroke-width="1.8" stroke-linecap="round"/>' +
      pin + '</svg>';
  }

  /* ---------- vypravěč ---------- */
  // UI.narrator.say(container, { name:'Navigátorka', glyph:'N', text, speed:18, accent }) -> { done:Promise, skip() }
  const narrator = {
    say(box, o) {
      box.innerHTML = '<div class="sv-narr is-talking"><div class="sv-avatar sv-avatar--art" style="--a:' + (o.accent || 'var(--sv-tide)') + '">' + avatarSvg(o.name || 'Emil') + '<i></i><span class="av-wave" aria-hidden="true"><span></span><span></span><span></span></span></div><div class="sv-bubble"><small>' + esc(o.name || 'Emil') + '</small><span class="t"></span><span class="caret"></span></div></div>';
      const root = box.firstElementChild, t = $('.t', root), bub = $('.sv-bubble', root); let i = 0, tm = null, resolve; const text = o.text || '';
      const done = new Promise((r) => (resolve = r));
      const finish = () => { clearInterval(tm); t.textContent = text; $('.caret', root) && $('.caret', root).remove(); root.classList.remove('is-talking'); resolve(); };
      if (reduced() || !text) finish(); else tm = setInterval(() => { i += 1 + (text[i] === ' ' ? 1 : 0); t.textContent = text.slice(0, i); if (i >= text.length) finish(); }, o.speed || 18);
      bub.addEventListener('click', finish);
      return { done, skip: finish, el: root };
    }
  };

  /* ---------- nápověda s postupným odhalováním ---------- */
  // UI.hint({ levels:[{ kind:'Směr', text }, { kind:'Zúžení', text }, { kind:'Vysvětlení', text }], penalty:1, onReveal(i, level) })
  function hint(o) {
    const root = el('<div class="sv-hint"><button class="sv-hint__btn" type="button">' + ic('hint', 22) + '<span class="lbl">Nápověda</span><span class="sv-hint__pips"></span></button><div class="sv-hint__list" aria-live="polite"></div><div class="sv-hint__cost"></div></div>');
    const b = $('.sv-hint__btn', root), list = $('.sv-hint__list', root), pips = $('.sv-hint__pips', root), cost = $('.sv-hint__cost', root);
    const api = { el: root, used: 0, levels: o.levels || [] };
    function paint() {
      const n = api.levels.length;
      pips.innerHTML = api.levels.map((_, i) => '<i class="' + (i < api.used ? 'on' : '') + '"></i>').join('');
      $('.lbl', b).textContent = api.used === 0 ? 'Nápověda' : api.used < n ? 'Další krok' : 'Vše odhaleno';
      b.disabled = api.used >= n;
      const pen = o.penalty == null ? 0 : o.penalty;
      cost.textContent = pen ? (api.used === 0 ? 'Nápovědu odkryješ po krocích. Každý krok ubere ' + pen + ' ' + (pen === 1 ? 'světlo' : 'světla') + '.' : 'Použito: ' + api.used + ' z ' + n + ' · −' + api.used * pen + ' světla') : 'Nápovědu odkryješ po krocích.';
    }
    b.onclick = () => {
      if (api.used >= api.levels.length) return;
      const lv = api.levels[api.used]; api.used++;
      list.appendChild(el('<div class="sv-hint__item" style="--lv:' + api.used + '"><small>' + esc(lv.kind || 'Nápověda ' + api.used) + '</small>' + esc(lv.text) + '</div>'));
      paint(); o.onReveal && o.onReveal(api.used - 1, lv);
    };
    api.reset = (levels) => { if (levels) api.levels = levels; api.used = 0; list.innerHTML = ''; paint(); };
    paint(); return api;
  }

  /* ---------- volba obtížnosti ---------- */
  const LEVELS = [
    { id: 'zaklad', name: 'Průvodce', icon: 'compass', text: 'Rada po krocích, tlačítko Jednoduše a kratší texty. Nic se nepočítá – používej, co pomůže.' },
    { id: 'vyzva', name: 'Výzva', icon: 'peak', text: 'Bez Rady (nabídne se, jen když uvízneš). Po každé misi čeká nepovinný Hloubkový vrt.' },
    { id: 'expert', name: 'Expert', icon: 'spark', text: 'Bez Rady, Hloubkový vrt přímo v misi a vlastní vysvětlení. Bez časomíry.' }
  ];
  const prefs = {
    get(k, d) { try { const v = localStorage.getItem('svv.' + k); return v == null ? d : v; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem('svv.' + k, v); } catch (_) {} }
  };
  // UI.level({ value, options, onChange(id, option) }) -> { el, value, set(id) }
  function level(o) {
    o = o || {}; const opts = o.options || LEVELS;
    const root = el('<div class="sv-level" role="radiogroup" aria-label="Obtížnost"><div class="sv-level__row"><span class="sv-level__thumb"></span>' + opts.map((x) => '<button class="sv-level__opt" role="radio" data-id="' + x.id + '">' + ic(x.icon, 18) + '<span>' + esc(x.name) + '</span></button>').join('') + '</div><div class="sv-level__info"></div></div>');
    const info = $('.sv-level__info', root);
    const api = { el: root, value: null, options: opts, set(id, silent) {
      const i = Math.max(0, opts.findIndex((x) => x.id === id)), x = opts[i]; api.value = x.id;
      root.style.setProperty('--i', i); root.dataset.v = x.id;
      root.querySelectorAll('.sv-level__opt').forEach((b) => { const on = b.dataset.id === x.id; b.classList.toggle('is-sel', on); b.setAttribute('aria-checked', on); });
      info.innerHTML = '<p>' + esc(x.text) + '</p>' + (x.mult ? '<div class="sv-level__mult">×' + String(x.mult).replace('.', ',') + '<small>světel</small></div>' : '');
      if (!silent) { prefs.set('level', x.id); o.onChange && o.onChange(x.id, x); }
    } };
    root.addEventListener('click', (e) => { const b = e.target.closest('.sv-level__opt'); if (b) api.set(b.dataset.id); });
    api.set(o.value || prefs.get('level', opts[0].id), true); return api;
  }

  /* ---------- toast ---------- */
  function toast(text, o) {
    o = o || {};
    if (!toasts) { toasts = el('<div class="sv sv-toasts" aria-live="polite"></div>'); document.body.appendChild(toasts); }
    const t = el('<div class="sv-toast">' + ic(o.icon || 'spark', 20) + '<span>' + esc(text) + '</span></div>'); toasts.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 380); }, o.ms || 2400);
  }

  /* ---------- scény ---------- */
  // Každá scéna vrací Promise, který se vyřeší po zavření (klepnutí / tlačítko / auto).
  // o.from = { x, y } v px – odkud se scéna otevře (kruhová clona), výchozí střed.
  const scene = (function () {
    function mount(html, o, cls) {
      const s = el('<div class="sv sv-scene ' + (cls || '') + '" style="--c:' + (o.color || 'var(--sv-tide)') + '">' + '<div class="sv-scene__stars"></div><button type="button" class="sv-iconbtn sv-scene__x" data-act="close" aria-label="Zavřít">' + ic('close', 20) + '</button>' + html + '</div>');
      if (o.from) { s.style.setProperty('--x', o.from.x + 'px'); s.style.setProperty('--y', o.from.y + 'px'); }
      document.body.appendChild(s);
      return new Promise((resolve) => {
        let closed = false;
        const close = (val) => { if (closed) return; closed = true; s.classList.add('out'); setTimeout(() => { s.remove(); resolve(val); }, reduced() ? 20 : 620); };
        s._close = close;
        s.addEventListener('click', (e) => { if (e.target.closest('[data-act]')) close(e.target.closest('[data-act]').dataset.act); else if (!s.querySelector('.sv-scene__acts [data-act]')) close('tap'); });
        if (o.auto) setTimeout(() => close('auto'), o.auto);
        if (o.onMount) o.onMount(s, close);
      });
    }
    return {
      // úvod kapitoly: velké číslo, nadpis, kreslená nit
      chapter(o) {
        const path = 'M2 40 C 90 4, 130 76, 210 38 S 330 6, 418 38';
        return mount('<div class="sv-scene__big">' + esc(o.n) + '</div><div class="sv-eyebrow rise" style="--d:0">Kapitola ' + esc(o.n) + '</div><h2 class="rise" style="--d:150">' + esc(o.title) + '</h2>' + (o.sub ? '<p class="rise" style="--d:300">' + esc(o.sub) + '</p>' : '') + '<svg class="sv-thread" viewBox="0 0 420 80" style="--len:520"><path d="' + path + '"/><circle cx="2" cy="40" r="4" style="animation-delay:.6s"/><circle cx="418" cy="38" r="4.5" style="animation-delay:2s"/></svg><div class="sv-scene__tap">Klepni pro pokračování</div>', o, 'is-chapter');
      },
      // vstup do mise: clona z místa klepnutí, ikona čočky, název
      mission(o) {
        o.auto = o.auto || 2200;
        return mount('<div class="sv-node rise" style="--c:' + (o.color || 'var(--sv-tide)') + ';--d:0"><div class="sv-node__orb">' + ic(o.icon || 'pin', 36) + '</div></div><div class="sv-eyebrow rise" style="--d:200;margin-top:22px">' + esc(o.eyebrow || 'Mise') + '</div><h2 class="rise" style="--d:300;font-size:clamp(30px,6.5vw,52px)">' + esc(o.title) + '</h2>' + (o.sub ? '<p class="rise" style="--d:450">' + esc(o.sub) + '</p>' : ''), o, 'is-mission');
      },
      // odhalení souvislosti: dva uzly, mezi nimi se rozsvítí nit
      reveal(o) {
        const n = (x) => '<div class="sv-node" style="--c:' + (x.color || 'var(--sv-tide)') + '"><div class="sv-node__orb">' + ic(x.icon || 'thread', 34) + '</div><span>' + esc(x.label) + '</span></div>';
        const d = 'M0 40 C 40 -4, 120 84, 160 40';
        return mount('<div class="sv-eyebrow rise" style="--d:0">Nová souvislost</div><div class="sv-pair rise" style="--d:100">' + n(o.a) + '<svg class="sv-pair__line" viewBox="0 0 160 80" preserveAspectRatio="none"><path d="' + d + '" pathLength="200"/><circle r="4" style="offset-path:path(\'' + d + '\');offset-distance:0%"/></svg>' + n(o.b) + '</div><h2 class="rise" style="--d:350;font-size:clamp(26px,5.4vw,42px)">' + esc(o.title) + '</h2>' + (o.text ? '<p class="rise" style="--d:450">' + esc(o.text) + '</p>' : '') + (o.points ? '<div class="rise" style="--d:520;margin-top:18px"><span class="sv-chip sv-chip--ember">+' + o.points + ' světel</span></div>' : '') + '<div class="rise sv-scene__acts" style="--d:600">' + btn({ label: o.cta || 'Pokračovat', icon: 'next', attrs: 'data-act="ok"' }) + (o.cta2 ? btn({ label: o.cta2, icon: 'atlas', kind: 'soft', attrs: 'data-act="alt"' }) : '') + '</div>', o, 'is-reveal');
      },
      // konec kapitoly: světla se spočítají, souhvězdí misí se rozsvítí
      end(o) {
        const n = o.total || 5, done = o.done == null ? n : o.done;
        let h = '<div class="sv-eyebrow rise" style="--d:0">Kapitola dokončena</div><h2 class="rise" style="--d:150">' + esc(o.title) + '</h2><div class="rise" style="--d:350;margin-top:26px"><div class="sv-score"><span class="cnt">0</span><small>světel</small></div></div><div class="sv-const rise" style="--d:500">';
        for (let i = 0; i < n; i++) h += (i ? '<s></s>' : '') + '<i></i>';
        h += '</div>' + (o.text ? '<p class="rise" style="--d:450">' + esc(o.text) + '</p>' : '') + '<div class="rise sv-scene__acts" style="--d:550">' + btn({ label: o.cta || 'Další kapitola', icon: 'next', attrs: 'data-act="next"' }) + (o.cta2 ? btn({ label: o.cta2, icon: 'profile', kind: 'soft', attrs: 'data-act="alt"' }) : '') + '</div>';
        o.onMount = (s) => {
          const dots = s.querySelectorAll('.sv-const i'), bars = s.querySelectorAll('.sv-const s'), cnt = $('.cnt', s), target = o.points || 0;
          dots.forEach((d, i) => setTimeout(() => { if (i < done) { d.classList.add('on'); bars[i - 1] && bars[i - 1].classList.add('on'); } }, 900 + i * 260));
          const t0 = performance.now() + 700; (function tick(t) { const k = Math.max(0, Math.min(1, (t - t0) / 1400)); cnt.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))); if (k < 1 && s.isConnected) requestAnimationFrame(tick); })(performance.now());
        };
        return mount(h, o, 'is-end');
      }
    };
  })();

  return { btn, iconBtn, hud, rankRing, dock, sheet, missionCard, lights, narrator, hint, level, LEVELS, prefs, toast, scene, spring, lensVar, lensIcon, ic, esc, el };
})();
