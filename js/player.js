/* Přehrávač mise (beta): zastávky quiz / volba / order / odhad / mytus / najdi, Křižovatka, shrnutí se zdroji.
   Závisí na window.G (js/app.js), window.UI, window.Icons, window.Globe, window.DataStore. */
window.Player = (function () {
  const U = window.UI, C = window.CONTENT, esc = U.esc, ic = U.ic;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0').replace('.', ',');
  const R = {
    good: ['Přesně. Atlas to potvrzuje.', 'Sedí. Tahle souvislost drží.', 'Dobrá volba. Spojnice svítí.', 'Souhlasím. Přesně tak to je.', 'Hotovo – a spojnice svítí.'],
    bad: ['Zajímavé. Proč tě to napadlo? Podívej se ještě jednou do textu.', 'Tahle možnost vypadá logicky – proto je dobrá past. Zkus jinou.', 'Ještě ne. Zkus to znovu.', 'To by dávalo smysl, kdyby platil opak. Tady se děje něco jiného.'],
    second: 'Nic se neděje. Chceš Radu? Je to normální nástroj.',
    third: 'Ukážu ti odpověď. Nový pojem získáš stejně, tohle je v pořádku.',
    order: 'Podívej se na velikosti. Pořadí, které vypadá logicky, nemusí být to správné.',
    myth: 'To zní skoro pravdivě – to je na polopravdách to nebezpečné.',
    volba: 'Tohle není test. Každá možnost má cenu. Hledej tu s nejmenší.'
  };
  const KIND = { quiz: 'Otázka', volba: 'Rozhodnutí', order: 'Seřaď', odhad: 'Odhad', mytus: 'Mýtus, fakt, nebo polopravda?', najdi: 'Najdi na glóbu', zdroje: 'Porovnej dva zdroje', obhajoba: 'Odhadni a zdůvodni', retezec: 'Řetězec souvislostí', detektiv: 'Detektiv informací', rovnovaha: 'Rovnováha území', stopar: 'Stopař na glóbu' };

  /* ---------- panel ---------- */
  let panel = null;
  function openPanel(o) {
    closePanel();
    panel = U.el('<section class="pl" role="dialog" aria-label="' + esc(o.title) + '" style="--c:' + (o.color || 'var(--sv-ember)') + '"><header class="pl-top"><div class="pl-ttl"><span class="sv-eyebrow">' + esc(o.eyebrow) + '</span><b>' + esc(o.title) + '</b></div><div class="pl-dots"></div>' + '<button class="pl-exit" aria-label="Zpět na glóbus (postup se uloží)">' + ic('globe', 16) + '<span>Glóbus</span></button>' + '</header><div class="pl-body"></div></section>');
    document.querySelector('.sv-app').appendChild(panel);
    document.body.classList.add('is-playing');
    requestAnimationFrame(() => panel && panel.classList.add('is-in'));
    $('.pl-exit', panel).onclick = () => o.onClose && o.onClose();
    return panel;
  }
  function closePanel() {
    if (!panel) return; const p = panel; panel = null; p.classList.remove('is-in'); p.classList.add('is-out');
    document.body.classList.remove('is-playing', 'is-peek'); setTimeout(() => p.remove(), 420);
  }
  function dots(n, i) {
    const d = $('.pl-dots', panel); if (!d) return;
    let h = ''; for (let k = 0; k < n; k++) h += (k ? '<s class="' + (k <= i ? 'on' : '') + '"></s>' : '') + '<i class="' + (k < i ? 'on' : k === i ? 'cur' : '') + '"></i>';
    d.innerHTML = h;
  }
  const body = () => $('.pl-body', panel);
  function peek(on) { document.body.classList.toggle('is-peek', !!on); }

  /* ---------- texty ---------- */
  function gloss(txt, w) {
    let h = esc(G.tx(txt));
    if (w) Object.keys(w).forEach((k) => { const re = new RegExp('(^|[^\\p{L}])(' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'iu'); h = h.replace(re, (m0, a, b) => a + '<button class="gl" data-w="' + esc(k) + '">' + b + '</button>'); });
    return h;
  }
  function nora(box, text, opt) {
    opt = opt || {};
    return U.narrator.say(box, { name: opt.zk ? 'Klamná zkratka' : 'Emil', glyph: opt.zk ? '?' : 'E', text: G.tx(text), accent: opt.zk ? '#8b97a0' : 'var(--sv-ember)', speed: 14 });
  }

  /* ---------- jedna zastávka ---------- */
  // vrací Promise<{ok, hints, errors}>
  function runStep(m, st, idx, total, isDeep) {
    return new Promise((resolve) => {
      const S = G.S, level = S.level, guided = level === 'zaklad';
      let easy = S.textMode === 'short' && !!st.easy, errors = 0, hintsUsed = 0, finished = false, idkUsed = false;
      const b = body(); b.scrollTop = 0;
      const lens = C.LENSES[st.l] || C.LENSES.priroda;
      b.innerHTML = '<div class="st' + (isDeep ? ' st--deep' : '') + '">' +
        '<div class="st-meta"><span class="sv-chip" style="color:' + lens.c + '">' + ic(lens.icon, 14) + esc(lens.n) + '</span>' + (isDeep ? '<span class="sv-chip sv-chip--ember">' + ic('peak', 14) + 'Hloubkový vrt</span>' : '<span class="sv-note">Zastávka ' + (idx + 1) + ' z ' + total + '</span>') + '</div>' +
        '<p class="st-txt"></p>' + (st.more ? '<details class="st-more"><summary>' + ic('eye', 16) + '<span>Detaily a zdroje</span></summary><p>' + esc(G.tx(st.more)) + '</p></details>' : '') + '<div class="st-gl" hidden></div>' +
        '<div class="st-tools">' + (st.easy ? '<button class="tool" data-t="easy" aria-pressed="false">' + ic('minus', 16) + '<span>Jednoduše</span></button>' : '') + (st.k !== 'detektiv' && st.k !== 'stopar' && st.k !== 'retezec' && st.h && st.h.length ? '<button class="tool tool--idk" data-t="idk">' + ic('compass', 16) + '<span>Zatím nevím</span></button>' : '') + '<button class="tool" data-t="say" hidden>' + ic('sound', 16) + '<span>Poslech</span></button></div>' +
        '<div class="st-kind sv-eyebrow">' + esc(KIND[st.k] || '') + '</div><h3 class="st-q sv-title">' + gloss(st.q || '', st.w) + '</h3>' +
        '<div class="st-play"></div><div class="st-hint"></div><div class="st-fb" aria-live="polite"></div>' +
        '<div class="st-next"></div>' +
        '<button class="st-report">' + ic('shield', 15) + '<span>Myslím, že to není správně</span></button></div>';
      const root = $('.st', b), txtEl = $('.st-txt', root), play = $('.st-play', root), fb = $('.st-fb', root), hintBox = $('.st-hint', root), next = $('.st-next', root);
      const paintTxt = () => { txtEl.innerHTML = gloss(easy && st.easy ? st.easy : st.txt, st.w); const t = $('[data-t="easy"]', root); if (t) { t.classList.toggle('is-on', easy); t.setAttribute('aria-pressed', easy); } };
      paintTxt();
      root.addEventListener('click', (e) => {
        const g = e.target.closest('.gl'); if (g) { const box = $('.st-gl', root); box.hidden = false; box.innerHTML = '<b>' + esc(g.dataset.w) + '</b> ' + esc(st.w[g.dataset.w]); return; }
        const t = e.target.closest('.tool'); if (!t) return;
        if (t.dataset.t === 'easy') { easy = !easy; paintTxt(); G.log('easy', m, idx, isDeep); widget.onEasy && widget.onEasy(easy); }
        if (t.dataset.t === 'say') G.speak(txtEl.textContent + '. ' + (st.q || ''));
        if (t.dataset.t === 'idk') { if (!idkUsed) { idkUsed = true; G.sound('humble'); G.compass && G.compass('otevrenost', 1, 'Poctivé „Zatím nevím“ (' + m.t + ')'); t.classList.add('is-on'); } mountHint(); react('Přiznat, že něco zatím nevíš, je dobrý začátek. Otevřel' + G.tx('{a}') + ' jsi vodítko — nic se nepočítá jako chyba.', true); }
      });
      if (G.canSpeak()) $('[data-t="say"]', root).hidden = false;
      $('.st-report', root).onclick = () => G.report({ m, step: idx, deep: isDeep, q: st.q || st.txt });

      // Rada (3 stupně): Průvodce hned; jinak se nabídne po 2. chybě
      let hint = null;
      const hintLevels = (st.h || []).slice(0, 3).map((t, i) => ({ kind: ['Směr', 'Zúžení', 'Ukaž mi'][i], text: G.tx(t) }));
      function mountHint() {
        if (hint || !hintLevels.length) return;
        hint = U.hint({ levels: hintLevels, penalty: 0, onReveal(i) { hintsUsed++; G.log('hint', m, idx, isDeep, i + 1); widget.onHint && widget.onHint(i); if (i === hintLevels.length - 1) widget.show && widget.show(); } });
        hintBox.appendChild(hint.el);
      }
      if (guided) mountHint();

      function react(text, good) { fb.innerHTML = '<div class="fb-n"></div>'; nora($('.fb-n', fb), text); fb.dataset.k = good ? 'good' : 'bad'; }
      function explain(html) { const d = document.createElement('div'); d.className = 'fb-x'; d.innerHTML = html; fb.appendChild(d); }
      function done(ok, html) {
        if (finished) return; finished = true;
        if (ok) G.sound('good'); 
        if (html) explain(html);
        if (st.gain && C.CONCEPTS[st.gain]) { const c = C.CONCEPTS[st.gain]; const fresh = G.gain(st.gain); explain('<div class="gain' + (fresh ? ' is-new' : '') + '" style="--lc:' + (C.LENSES[c.l] || lens).c + '">' + ic((C.LENSES[c.l] || lens).icon, 18) + '<span><small>' + (fresh ? 'Nový pojem' : 'Pojem') + '</small><b>' + esc(c.n) + '</b>' + esc(c.d) + '</span></div>'); }
        next.innerHTML = U.btn({ label: idx + 1 < total ? 'Další zastávka' : 'Dokončit', icon: 'next', kind: 'ember', cls: 'st-go' });
        $('.st-go', next).onclick = () => { G.sound('tap'); resolve({ ok, hints: hintsUsed, errors }); };
        setTimeout(() => { const r = next.getBoundingClientRect(), pb = b.getBoundingClientRect(); if (r.bottom > pb.bottom) b.scrollBy({ top: r.bottom - pb.bottom + 24, behavior: 'smooth' }); }, 80);
      }
      function wrong(text, html) {
        errors++; G.sound('bad');
        root.classList.remove('shake'); void root.offsetWidth; root.classList.add('shake');
        if (errors >= 3) { react(R.third, false); G.log('shown', m, idx, isDeep); widget.show(); return; }
        react(errors === 2 ? R.second : (text || pick(R.bad)), false);
        if (html) explain(html);
        if (errors === 2) mountHint();
      }
      const api = { st, root, play, fb, react, explain, done, wrong, easy: () => easy, m };
      const widget = (W[st.k] || W.quiz)(api);
    });
  }

  /* ---------- widgety ---------- */
  const W = {};
  W.quiz = W.volba = function (a) {
    const st = a.st; let opts = shuffle(st.o.map((o, i) => ({ t: o[0], ok: !!o[1], fb: o[2], i })));
    if (st.k === 'volba') a.react(R.volba, true);
    const paint = () => {
      const red = a.easy() && opts.length > 2 ? (() => { const c = opts.find((o) => o.ok); const w = opts.find((o) => !o.ok); return opts.filter((o) => o === c || o === w); })() : opts;
      a.play.innerHTML = '<div class="opts">' + red.map((o) => '<button class="opt" data-i="' + o.i + '"><span class="opt-k"></span><span>' + esc(G.tx(o.t)) + '</span></button>').join('') + '</div>';
    };
    paint();
    let locked = false;
    a.play.addEventListener('click', (e) => {
      const btn = e.target.closest('.opt'); if (!btn || locked || btn.disabled) return;
      const o = opts.find((x) => x.i === +btn.dataset.i);
      if (o.ok) { locked = true; btn.classList.add('is-ok'); $$('.opt', a.play).forEach((x) => (x.disabled = true)); a.react(pick(R.good), true); a.done(true, esc(G.tx(o.fb || ''))); }
      else { btn.classList.add('is-no'); btn.disabled = true; a.wrong(null, esc(G.tx(o.fb || ''))); }
    });
    return {
      onEasy: () => { if (!locked) paint(); },
      onHint(i) { if (i === 1) { const w = $$('.opt:not(:disabled)', a.play).find((x) => !opts.find((o) => o.i === +x.dataset.i).ok); if (w) { w.disabled = true; w.classList.add('is-dim'); } } },
      show() { if (locked) return; locked = true; const c = opts.find((o) => o.ok); $$('.opt', a.play).forEach((x) => { x.disabled = true; if (+x.dataset.i === c.i) x.classList.add('is-ok'); }); a.done(false, esc(G.tx(c.fb || ''))); }
    };
  };

  W.order = function (a) {
    const st = a.st, tier = st.mode === 'tier';
    const items = st.items.map((x, i) => ({ t: x[0], w: x[1], lab: x[2], i }));
    const correct = items.slice().sort((p, q) => tier ? q.w - p.w : p.w - q.w);
    let cur = shuffle(items); if (cur.every((x, k) => x === correct[k])) cur.reverse();
    let fixed = 0, sel = null, locked = false;
    const okAt = (x, k) => tier ? x.w === correct[k].w : x === correct[k];
    function applyEasy(on) { fixed = on ? 1 : 0; if (on) { cur = cur.filter((x) => x !== correct[0]); cur.unshift(correct[0]); } }
    function paint(mark) {
      a.play.innerHTML = '<div class="ord"><div class="ord-end sv-eyebrow">' + ic('chevron', 14) + esc(st.top || 'Nahoře') + '</div><ol>' + cur.map((x, k) => '<li class="ord-i' + (k < fixed ? ' is-fixed' : '') + (sel === k ? ' is-sel' : '') + (mark ? (okAt(x, k) ? ' is-ok' : ' is-no') : '') + '" data-k="' + k + '"><span class="ord-n">' + (k + 1) + '</span><span class="ord-t">' + esc(G.tx(x.t)) + (locked && x.lab ? '<small>' + esc(x.lab) + '</small>' : '') + '</span><span class="ord-b"><button data-mv="-1" aria-label="Posunout výš"' + (k <= fixed ? ' disabled' : '') + '>' + ic('chevron', 18, 'up') + '</button><button data-mv="1" aria-label="Posunout níž"' + (k < fixed || k === cur.length - 1 ? ' disabled' : '') + '>' + ic('chevron', 18, 'down') + '</button></span></li>').join('') + '</ol><div class="ord-end sv-eyebrow">' + esc(st.bottom || 'Dole') + '</div>' + (locked ? '' : '<p class="sv-note">Klepni na dvě položky a prohodí se, nebo použij šipky.</p><div class="ord-go">' + U.btn({ label: 'Zkontrolovat', icon: 'check', kind: 'soft', cls: 'ord-check' }) + '</div>') + '</div>';
    }
    if (a.easy()) applyEasy(true);
    paint();
    a.play.addEventListener('click', (e) => {
      if (locked) return;
      const mv = e.target.closest('[data-mv]'), li = e.target.closest('.ord-i');
      if (e.target.closest('.ord-check')) return check();
      if (!li) return; const k = +li.dataset.k; if (k < fixed) return;
      if (mv) { const j = k + +mv.dataset.mv; if (j < fixed || j >= cur.length) return; [cur[k], cur[j]] = [cur[j], cur[k]]; sel = null; G.sound('tap'); return paint(); }
      if (sel == null) { sel = k; return paint(); }
      if (sel !== k) { [cur[k], cur[sel]] = [cur[sel], cur[k]]; G.sound('tap'); }
      sel = null; paint();
    });
    function check() {
      const ok = cur.every((x, k) => okAt(x, k));
      if (ok) { locked = true; paint(true); a.react(pick(R.good), true); a.done(true, esc(G.tx(st.fb || ''))); }
      else { paint(true); const n = cur.filter((x, k) => okAt(x, k)).length; a.wrong(tier ? R.order : null, '<p class="sv-note">Na správném místě: ' + n + ' z ' + cur.length + '.</p>'); }
    }
    return {
      onEasy(on) { if (!locked) { applyEasy(on); paint(); } },
      onHint(i) { if (i === 1 && !locked) { applyEasy(true); fixed = Math.min(cur.length - 1, 2); cur = correct.slice(0, fixed).concat(cur.filter((x) => correct.indexOf(x) >= fixed)); paint(); } },
      show() { if (locked) return; locked = true; cur = correct.slice(); paint(true); a.done(false, esc(G.tx(st.fb || ''))); }
    };
  };

  W.odhad = function (a) {
    const st = a.st; let min = st.min, max = st.max, locked = false;
    const unit = st.unit ? ' ' + st.unit : '';
    let val = Math.round(((min + max) / 2) / st.step) * st.step;
    function paint() {
      a.play.innerHTML = '<div class="est"><output class="est-v sv-num">' + fmt(val) + '<small>' + esc(unit) + '</small></output><input type="range" min="' + min + '" max="' + max + '" step="' + st.step + '" value="' + val + '" aria-label="Odhad"><div class="est-sc"><span>' + fmt(min) + '</span><span>' + fmt(max) + '</span></div>' + (locked ? '' : '<div class="ord-go">' + U.btn({ label: 'Potvrdit odhad', icon: 'target', kind: 'soft', cls: 'est-go' }) + '</div>') + '</div>';
      const r = $('input', a.play); r.oninput = () => { val = +r.value; $('.est-v', a.play).innerHTML = fmt(val) + '<small>' + esc(unit) + '</small>'; };
      const g = $('.est-go', a.play); if (g) g.onclick = check;
    }
    paint();
    const ans = () => 'Podle zdroje: <b>' + fmt(st.ans) + esc(unit) + '</b>. ' + esc(G.tx(st.fb || ''));
    function check() {
      if (Math.abs(val - st.ans) <= st.tol) { locked = true; paint(); a.react(Math.abs(val - st.ans) <= st.tol / 2 ? 'Skoro na čárku.' : pick(R.good), true); a.done(true, ans()); }
      else a.wrong(val < st.ans ? 'Ve skutečnosti je to víc. Zkus vyšší číslo.' : 'Ve skutečnosti je to méně. Zkus nižší číslo.');
    }
    return {
      onHint(i) { if (i === 1 && !locked) { const span = Math.max(st.tol * 4, st.step * 4); min = Math.max(st.min, Math.floor((st.ans - span) / st.step) * st.step); max = Math.min(st.max, Math.ceil((st.ans + span * 0.8) / st.step) * st.step); val = Math.max(min, Math.min(max, val)); paint(); } },
      show() { if (locked) return; locked = true; val = st.ans; paint(); a.done(false, ans()); }
    };
  };

  W.zdroje = function (a) {
    const st = a.st, card = (s, k) => '<div class="src2-c"><span class="src2-k sv-eyebrow">Zdroj ' + k + '</span><b>' + esc(G.tx(s[0])) + '</b><p>„' + esc(G.tx(s[1])) + '“</p></div>';
    a.play.innerHTML = '<div class="src2">' + card(st.a, 'A') + card(st.b, 'B') + '</div><div class="src2-o"></div>';
    return W.quiz(Object.assign({}, a, { play: $('.src2-o', a.play) }));
  };

  W.obhajoba = function (a) {
    const st = a.st, S = G.S; let min = st.min, max = st.max, locked = false, why = '';
    const unit = st.unit ? ' ' + st.unit : '';
    let val = Math.round(((min + max) / 2) / st.step) * st.step;
    function paint() {
      a.play.innerHTML = '<div class="est ob"><output class="est-v sv-num">' + fmt(val) + '<small>' + esc(unit) + '</small></output><input type="range" min="' + min + '" max="' + max + '" step="' + st.step + '" value="' + val + '" aria-label="Můj odhad"' + (locked ? ' disabled' : '') + '><div class="est-sc"><span>' + fmt(min) + '</span><span>' + fmt(max) + '</span></div>' +
        (locked ? '' : '<label class="sv-note" for="ob-why">' + esc(G.tx(st.why || 'Proč si to myslíš? Jedna věta.')) + '</label><textarea id="ob-why" class="ob-why" maxlength="300" rows="2" placeholder="Protože…">' + esc(why) + '</textarea><div class="ord-go">' + U.btn({ label: 'Porovnat se skutečností', icon: 'target', kind: 'soft', cls: 'est-go' }) + '</div>') + '</div>';
      const r = $('input', a.play); r.oninput = () => { val = +r.value; $('.est-v', a.play).innerHTML = fmt(val) + '<small>' + esc(unit) + '</small>'; };
      const t = $('.ob-why', a.play); if (t) t.oninput = () => { why = t.value; };
      const g = $('.est-go', a.play); if (g) g.onclick = check;
    }
    paint();
    function reveal(mine) {
      const good = Math.abs(mine - st.ans) <= st.tol;
      const bar = (v) => Math.max(0, Math.min(100, (v - st.min) / (st.max - st.min) * 100));
      const html = '<div class="ob-cmp"><div class="ob-bar"><i class="ob-m" style="left:' + bar(mine) + '%"></i><i class="ob-a" style="left:' + bar(st.ans) + '%"></i></div>' +
        '<p><span class="ob-k ob-k--m"></span>Tvůj odhad: <b>' + fmt(mine) + esc(unit) + '</b></p><p><span class="ob-k ob-k--a"></span>Podle zdroje: <b>' + fmt(st.ans) + esc(unit) + '</b></p>' +
        (why ? '<p class="ob-y">Tvoje zdůvodnění: „' + esc(why) + '“</p>' : '') + '<p>' + esc(G.tx(st.fb || '')) + '</p></div>';
      return { good, html };
    }
    function check() {
      const t = $('.ob-why', a.play); why = (t ? t.value : why).trim();
      if (why.length < 3) { if (t) t.focus(); a.react('Napiš krátce, proč si to myslíš. Stačí jedna věta.', false); return; }
      locked = true; const mine = val; paint();
      const r = reveal(mine);
      try { window.DataStore.note({ pupil: S.name, mission: a.m.id, ch: a.m.ch, title: a.m.t + ' · odhad', text: 'Odhad ' + fmt(mine) + unit + ' (zdroj ' + fmt(st.ans) + unit + '): ' + why }); } catch (e) { /* ukládání je nepovinné */ }
      a.react(r.good ? 'Blízko a se zdůvodněním. Přesně tak pracuje badatel.' : 'Dobrý pokus. Porovnej svůj odhad se skutečností a podívej se, kde se úvaha rozešla.', r.good);
      a.done(r.good, r.html);
    }
    return {
      onHint(i) { if (i === 1 && !locked) { const span = Math.max(st.tol * 4, st.step * 4); min = Math.max(st.min, Math.floor((st.ans - span) / st.step) * st.step); max = Math.min(st.max, Math.ceil((st.ans + span * 0.8) / st.step) * st.step); val = Math.max(min, Math.min(max, val)); paint(); } },
      show() { if (locked) return; locked = true; why = why.trim(); const mine = val; paint(); a.done(false, reveal(mine).html); }
    };
  };

  W.retezec = function (a) {
    const st = a.st, nodes = st.nodes.map((n, i) => ({ tag: n.tag, text: n.text, i }));
    let pool = shuffle(nodes), slots = new Array(nodes.length).fill(null), fixed = 0, locked = false, humbled = false;
    function paint(mark) {
      const doneAll = slots.every(Boolean);
      a.play.innerHTML = '<div class="ret"><div class="ret-slots">' + slots.map((s, k) =>
        (k ? '<div class="ret-conn' + (slots[k - 1] && s ? ' is-on' : '') + '"><i></i></div>' : '') +
        '<button type="button" class="ret-slot' + (s ? ' is-fill' : '') + (k < fixed ? ' is-fix' : '') + (mark && s ? (s.i === k ? ' is-ok' : ' is-no') : '') + '" data-slot="' + k + '"' + (locked || k < fixed ? ' disabled' : '') + '>' +
        '<span class="ret-num">' + (k + 1) + '</span>' +
        (s ? '<span class="ret-body"><small>' + esc(s.tag) + '</small><b>' + esc(G.tx(s.text)) + '</b></span>' : '<span class="ret-empty">Klepni na kartu dole…</span>') +
        '</button>'
      ).join('') + '</div>' +
      (locked ? '' : '<div class="ret-pool">' + pool.map((n) => '<button type="button" class="ret-card" data-card="' + n.i + '"><small>' + esc(n.tag) + '</small><span>' + esc(G.tx(n.text)) + '</span></button>').join('') + '</div>' +
      '<div class="ret-act">' + (!fixed ? '<button type="button" class="tool ret-idk">' + ic('compass', 16) + '<span>Nevím — ukaž 1. článek</span></button>' : '') +
      (doneAll ? U.btn({ label: 'Propojit řetězec', icon: 'network', kind: 'ember', small: true, cls: 'ret-go' }) : '') + '</div>') + '</div>';
    }
    if (a.easy()) { fixed = 1; slots[0] = nodes[0]; pool = pool.filter((x) => x.i !== 0); }
    paint();
    a.play.addEventListener('click', (e) => {
      if (locked) return;
      const card = e.target.closest('.ret-card');
      if (card) {
        const idx = +card.dataset.card, n = pool.find((x) => x.i === idx), open = slots.indexOf(null);
        if (n && open >= 0) { slots[open] = n; pool = pool.filter((x) => x.i !== idx); G.sound('snap'); paint(); }
        return;
      }
      const sl = e.target.closest('.ret-slot');
      if (sl) {
        const k = +sl.dataset.slot;
        if (k >= fixed && slots[k]) { pool.push(slots[k]); slots[k] = null; G.sound('tap'); paint(); }
        return;
      }
      if (e.target.closest('.ret-idk')) {
        if (!humbled) { humbled = true; G.sound('humble'); G.compass && G.compass('otevrenost', 1, 'Řetězec: odkryt 1. článek na vyžádání'); }
        const cur0 = slots[0];
        if (cur0 && cur0.i !== 0) pool.push(cur0);
        const pos = slots.findIndex((x) => x && x.i === 0);
        if (pos > 0) slots[pos] = null;
        slots[0] = nodes[0]; pool = pool.filter((x) => x.i !== 0); fixed = 1;
        a.react('Výborně — začátek řetězce je na místě. Teď zkus navázat, co z toho vzniklo.', true);
        paint();
        return;
      }
      if (e.target.closest('.ret-go')) {
        const ok = slots.every((s, k) => s && s.i === k);
        if (ok) {
          locked = true; paint(true); G.sound('link');
          G.compass && G.compass('souvislosti', 2, 'Propojený řetězec: ' + a.m.t);
          a.react('Řetězec drží pohromadě! Každý článek spouští ten další.', true);
          a.done(true, esc(G.tx(st.fb || '')));
        } else {
          paint(true);
          const n = slots.filter((s, k) => s && s.i === k).length;
          a.wrong('Zatím sedí ' + n + ' z ' + nodes.length + ' článků. Klepnutím na kartu v řetězci ji vrátíš zpět a můžeš pořadí opravit.');
        }
      }
    });
    return {
      onEasy(on) { if (!locked && on && !fixed) { const pos = slots.findIndex((x) => x && x.i === 0); if (pos > 0) slots[pos] = null; if (slots[0] && slots[0].i !== 0) pool.push(slots[0]); slots[0] = nodes[0]; pool = pool.filter((x) => x.i !== 0); fixed = 1; paint(); } },
      onHint(i) { if (i === 1 && !locked) { for (let k = 0; k < Math.min(2, nodes.length - 1); k++) { const pos = slots.findIndex((x) => x && x.i === k); if (pos >= 0 && pos !== k) slots[pos] = null; if (slots[k] && slots[k].i !== k) pool.push(slots[k]); slots[k] = nodes[k]; pool = pool.filter((x) => x.i !== k); } fixed = Math.min(2, nodes.length - 1); paint(); } },
      show() { if (locked) return; locked = true; slots = nodes.slice(); pool = []; paint(true); a.done(false, esc(G.tx(st.fb || ''))); }
    };
  };

  W.detektiv = function (a) {
    const st = a.st;
    let stance = null, revised = false, quizWidget = null;
    a.play.innerHTML = '<div class="det">' +
      '<div class="det-card"><span class="sv-eyebrow">' + ic('shield', 14) + esc(st.sourceLabel || 'Tvrzení ze sítě') + '</span><blockquote>' + esc(G.tx(st.headline || '')) + '</blockquote></div>' +
      '<div class="det-p1"><p class="sv-note">Než uvidíš důkazy — jaký je tvůj první dojem?</p>' +
      '<div class="det-st">' +
      '<button type="button" class="det-b" data-s="agree"><span>Spíš souhlasím</span></button>' +
      '<button type="button" class="det-b" data-s="doubt"><span>Spíš pochybuji</span></button>' +
      '<button type="button" class="det-b det-b--idk" data-s="idk">' + ic('compass', 16) + '<span>Zatím nevím — chci důkazy</span></button>' +
      '</div></div>' +
      '<div class="det-clues" hidden></div>' +
      '<div class="det-p2" hidden></div>' +
      '<div class="det-quiz" hidden></div></div>';

    const p1 = $('.det-p1', a.play), cluesBox = $('.det-clues', a.play), p2 = $('.det-p2', a.play), qBox = $('.det-quiz', a.play);

    function openClues() {
      cluesBox.hidden = false;
      cluesBox.innerHTML = '<div class="sv-eyebrow">Nalezené důkazy</div>' +
        (st.clues || []).map((c, i) => '<div class="det-cl" style="--d:' + (i * 90) + 'ms"><b>' + esc(c[0]) + '</b><p>' + esc(G.tx(c[1])) + '</p></div>').join('');
      p2.hidden = false;
      setTimeout(() => cluesBox.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      if (stance === 'agree') {
        p2.innerHTML = '<p class="sv-note">Nové důkazy mluví jinak než titulek. Jak teď upravíš svůj pohled?</p><div class="det-st">' +
          '<button type="button" class="det-b det-b--shift" data-r="change">' + ic('spark', 16) + '<span>Měním názor podle důkazů</span></button>' +
          '<button type="button" class="det-b" data-r="keep"><span>Chci si to ještě promyslet</span></button></div>';
      } else {
        p2.innerHTML = '<p class="sv-note">Důkazy máš před sebou. Vyber závěr, který nejlíp vystihuje realitu:</p>';
        openQuiz();
      }
    }
    function openQuiz() {
      if (quizWidget) return;
      qBox.hidden = false;
      quizWidget = W.quiz(Object.assign({}, a, {
        play: qBox,
        done(ok, html) {
          G.compass && G.compass('argumentace', 1, 'Detektiv informací: ' + a.m.t);
          a.done(ok, html);
        }
      }));
    }

    a.play.addEventListener('click', (e) => {
      const sb = e.target.closest('.det-b[data-s]');
      if (sb && !stance) {
        stance = sb.dataset.s;
        $$('.det-b[data-s]', p1).forEach((x) => { x.disabled = true; x.classList.toggle('is-on', x === sb); });
        if (stance === 'idk') {
          G.sound('humble');
          G.compass && G.compass('otevrenost', 2, 'Poctivé „Zatím nevím — chci důkazy“ (' + a.m.t + ')');
          a.react('Skvělý reflex. Počkat si na důkazy, než člověk vynese soud, je znak dobrého geografa.', true);
        } else if (stance === 'doubt') {
          G.sound('snap');
          G.compass && G.compass('zvedavost', 1);
          a.react('Zdravá pochybnost. Pojďme si ji ověřit na skutečných datech.', true);
        } else {
          G.sound('tap');
          a.react('Dobře, máš první tip. Teď se podívej na důkazy — možná tě překvapí.', true);
        }
        openClues();
        return;
      }
      const rb = e.target.closest('.det-b[data-r]');
      if (rb && !revised) {
        revised = true;
        $$('.det-b[data-r]', p2).forEach((x) => { x.disabled = true; x.classList.toggle('is-on', x === rb); });
        if (rb.dataset.r === 'change') {
          G.sound('shift');
          G.compass && G.compass('otevrenost', 2, 'Změna názoru po nových důkazech (' + a.m.t + ')');
          a.react('Změnit názor po novém důkazu je síla, ne prohra. Přesně tak se rodí vlastní přemýšlení.', true);
        } else {
          G.sound('tap');
          a.react('V pořádku, nespěchej. Zkus teď porovnat tři možná shrnutí důkazů:', true);
        }
        openQuiz();
      }
    });
    return {
      onEasy(on) { quizWidget && quizWidget.onEasy && quizWidget.onEasy(on); },
      onHint(i) { if (!stance) { stance = 'idk'; openClues(); } quizWidget && quizWidget.onHint && quizWidget.onHint(i); },
      show() { if (!stance) { stance = 'idk'; openClues(); } if (!quizWidget) openQuiz(); quizWidget.show(); }
    };
  };

  W.rovnovaha = function (a) {
    const st = a.st, goal = st.goal || 60;
    const vals = {}; (st.sliders || []).forEach((s) => (vals[s.id] = s.val));
    let locked = false, moves = 0;
    const barCls = (n) => (n >= goal ? 'is-ok' : n >= 40 ? 'is-mid' : 'is-low');
    function paint() {
      const r = st.calc(vals);
      const balanced = r.nature >= goal && r.people >= goal && r.future >= goal;
      a.play.innerHTML = '<div class="rov">' +
        '<div class="rov-meters">' +
        [['Příroda', r.nature, 'nature'], ['Místní lidé', r.people, 'people'], ['Budoucnost', r.future, 'spark']].map(([lab, v, ico]) =>
          '<div class="rov-m ' + barCls(v) + '"><div class="rov-mh">' + ic(ico, 15) + '<span>' + lab + '</span><b class="sv-num">' + v + ' %</b></div><div class="rov-bar"><i style="width:' + v + '%"></i><s style="left:' + goal + '%"></s></div></div>'
        ).join('') + '</div>' +
        '<p class="rov-note">' + esc(r.note) + '</p>' +
        '<div class="rov-sl">' + (st.sliders || []).map((s) =>
          '<label class="rov-s"><span><b>' + esc(s.label) + '</b><em class="sv-num">' + vals[s.id] + ' %</em></span>' +
          '<input type="range" data-id="' + s.id + '" min="' + s.min + '" max="' + s.max + '" step="5" value="' + vals[s.id] + '"' + (locked ? ' disabled' : '') + '></label>'
        ).join('') + '</div>' +
        (locked ? '' : '<div class="rov-act">' +
          U.btn({ label: balanced ? 'Potvrdit rovnováhu' : 'Zkusit tohle rozdělení', icon: 'check', kind: balanced ? 'ember' : 'soft', cls: 'rov-go' }) +
          (moves >= 2 && !balanced ? '<button type="button" class="tool rov-commit">' + ic('compass', 15) + '<span>Přijmout tento kompromis</span></button>' : '') +
        '</div>') + '</div>';
      let lastTick = 0;
      $$('input[type=range]', a.play).forEach((inp) => {
        inp.oninput = () => { const now = Date.now(); if (now - lastTick > 95) { lastTick = now; G.sound('tick'); }
          vals[inp.dataset.id] = +inp.value; moves++;
          const nr = st.calc(vals), okNow = nr.nature >= goal && nr.people >= goal && nr.future >= goal;
          inp.previousElementSibling.querySelector('em').textContent = vals[inp.dataset.id] + ' %';
          const ms = $$('.rov-m', a.play);
          [nr.nature, nr.people, nr.future].forEach((v, i) => {
            ms[i].className = 'rov-m ' + barCls(v);
            ms[i].querySelector('b').textContent = v + ' %';
            ms[i].querySelector('.rov-bar i').style.width = v + '%';
          });
          $('.rov-note', a.play).textContent = nr.note;
          const go = $('.rov-go', a.play);
          if (go) { go.className = 'sv-btn sv-btn--' + (okNow ? 'ember' : 'soft') + ' rov-go'; go.querySelector('span').textContent = okNow ? 'Potvrdit rovnováhu' : 'Zkusit tohle rozdělení'; }
        };
      });
      const go = $('.rov-go', a.play);
      if (go) go.onclick = () => {
        const nr = st.calc(vals), okNow = nr.nature >= goal && nr.people >= goal && nr.future >= goal;
        if (okNow) {
          locked = true; paint(); G.sound('win');
          G.compass && G.compass('souvislosti', 2, 'Rovnováha území: ' + a.m.t);
          G.compass && G.compass('argumentace', 1);
          a.react('Podařilo se ti vyvážit přírodu, lidi i budoucnost. Vidíš, jak každá páka ovlivňuje ty ostatní.', true);
          a.done(true, esc(G.tx(st.fb || '')));
        } else {
          moves += 2; paint();
          a.wrong('Jedna z oblastí je zatím pod ' + goal + ' %. Zkus posuvníky vyvážit — nebo přijmout vědomý kompromis.');
        }
      };
      const cm = $('.rov-commit', a.play);
      if (cm) cm.onclick = () => {
        locked = true; paint(); G.sound('humble');
        G.compass && G.compass('otevrenost', 1, 'Vědomý kompromis v území: ' + a.m.t);
        G.compass && G.compass('souvislosti', 1);
        a.react('V reálném světě jsou kompromisy normální — důležité je vidět, co za svou volbu platíš.', true);
        a.done(true, esc(G.tx(st.fb || '')));
      };
    }
    paint();
    return {
      onHint(i) { if (i === 1 && !locked) { a.react('Tip: zaměř se na posuvník, který pomáhá přírodě i lidem zároveň.', true); } },
      show() { if (locked) return; locked = true; paint(); a.done(false, esc(G.tx(st.fb || ''))); }
    };
  };

  W.stopar = function (a) {
    const st = a.st, stops = st.stops || [];
    let cur = 0, locked = false, found = [];
    function dirText(from, to) {
      const dLon = to[0] - from[0], dLat = to[1] - from[1];
      const ns = Math.abs(dLat) > 2 ? (dLat > 0 ? 'sever' : 'jih') : '';
      const ew = Math.abs(dLon) > 2 ? (dLon > 0 ? 'východ' : 'západ') : '';
      return ns && ew ? ns + 'o' + ew : (ns || ew || 'kousek vedle');
    }
    function draw() {
      const s = stops[cur];
      a.play.innerHTML = '<div class="stp"><div class="stp-steps">' + stops.map((x, i) =>
        '<span class="sv-chip' + (i < cur ? ' sv-chip--moss' : i === cur ? ' sv-chip--ember' : '') + '">' + ic(i < cur ? 'check' : 'pin', 14) + esc(x.name) + '</span>'
      ).join('') + '</div>' +
      (s ? '<p class="sv-body"><b>Cíl ' + (cur + 1) + '/' + stops.length + ': ' + esc(s.name) + '</b><br>' + esc(s.hint) + '</p>' : '') +
      '<div class="find-r sv-note"></div>' +
      '<div class="row">' +
      U.btn({ label: 'Ukázat glóbus', icon: 'eye', kind: 'soft', small: true, cls: 'find-peek' }) +
      '<button type="button" class="tool stp-idk">' + ic('compass', 15) + '<span>Nevím — ukaž směr</span></button>' +
      '</div></div>';
      $('.find-peek', a.play).onclick = () => peek(!document.body.classList.contains('is-peek'));
      $('.stp-idk', a.play).onclick = () => {
        if (!s || locked) return;
        G.sound('humble');
        G.compass && G.compass('otevrenost', 1, 'Stopař: vyžádán směr (' + s.name + ')');
        G.globe.flyTo(s.at[0] + 6, s.at[1] + 4, 1.9, 1000);
        peek(true);
        $('.find-r', a.play).textContent = 'Glóbus se natočil blíž k cíli — klepni do vyznačené oblasti.';
      };
    }
    function paintGlobe() {
      const mks = found.map((s, i) => ({ id: 'stp' + i, label: s.name, color: 'var(--sv-moss)', icon: ic('check', 16), lon: s.at[0], lat: s.at[1], cls: 'mk-goal' }));
      G.globe.setMarkers(mks);
      const arcs = [];
      for (let i = 1; i < found.length; i++) arcs.push({ key: 'stp-a' + i, from: found[i - 1].at, to: found[i].at, gold: true });
      if (arcs.length) G.globe.setArcs(arcs);
    }
    draw();
    if (stops[0]) G.globe.flyTo(stops[0].at[0] + 25, Math.max(-45, Math.min(50, stops[0].at[1] * 0.5)), 1.15, 900);
    peek(true);
    G.globe.setTap((p) => {
      if (locked || !stops[cur]) return false;
      const s = stops[cur], km = s.km || 400;
      const d = Math.round(d3.geoDistance(p, s.at) * 6371);
      if (d <= km) {
        found.push(s); cur++; G.sound('link'); paintGlobe();
        G.globe.flyTo(s.at[0], s.at[1], 2.0, 900);
        if (cur >= stops.length) {
          locked = true; G.globe.setTap(null); peek(false);
          G.compass && G.compass('zvedavost', 2, 'Vystopovaná trasa: ' + a.m.t);
          a.react('Trasa je kompletní! Na glóbu teď svítí celé propojení.', true);
          a.done(true, esc(G.tx(st.fb || '')));
        } else {
          draw();
          a.react('Máš první bod (' + s.name + ')! Teď najdi další článek trasy.', true);
          setTimeout(() => peek(true), 600);
        }
      } else {
        const dir = dirText(p, s.at);
        G.globe.setMarkers(found.map((x, i) => ({ id: 'stp' + i, label: x.name, color: 'var(--sv-moss)', icon: ic('check', 16), lon: x.at[0], lat: x.at[1], cls: 'mk-goal' })).concat([{ id: 'try', label: 'Tvůj tip', color: 'var(--sv-paper)', icon: ic('pin', 16), lon: p[0], lat: p[1], small: true, cls: 'mk-try' }]));
        $('.find-r', a.play).textContent = 'Tvůj tip je asi ' + fmt(Math.round(d / 50) * 50) + ' km daleko — zkus víc na ' + dir + '.';
        peek(false);
        a.wrong('Blízko! Hledej víc na ' + dir + '.');
      }
      return true;
    });
    return {
      onHint(i) { const s = stops[cur]; if (i === 1 && s) { G.globe.flyTo(s.at[0] + 5, s.at[1] + 3, 2.0, 900); peek(true); } },
      show() { if (locked) return; locked = true; found = stops.slice(); cur = stops.length; G.globe.setTap(null); peek(false); paintGlobe(); a.done(false, esc(G.tx(st.fb || ''))); }
    };
  };

  W.mytus = function (a) {
    const st = a.st; let k = 0, miss = 0, locked = false;
    const NAME = { f: 'Fakt', m: 'Mýtus', p: 'Polopravda' };
    function card() {
      const c = st.cards[k];
      a.play.innerHTML = '<div class="myth"><div class="myth-n sv-note">Výrok ' + (k + 1) + ' z ' + st.cards.length + '</div><blockquote class="myth-c">' + esc(G.tx(c[0])) + '</blockquote><div class="myth-b">' + ['f', 'p', 'm'].map((x) => '<button class="myth-o" data-v="' + x + '">' + ic(x === 'f' ? 'check' : x === 'm' ? 'close' : 'eye', 18) + '<span>' + NAME[x] + '</span></button>').join('') + '</div><div class="myth-x"></div></div>';
    }
    card();
    a.play.addEventListener('click', (e) => {
      const o = e.target.closest('.myth-o'), nx = e.target.closest('.myth-next');
      if (nx) { k++; if (k < st.cards.length) { card(); a.fb.innerHTML = ''; } else finish(); return; }
      if (!o || locked) return; locked = true;
      const c = st.cards[k], ok = o.dataset.v === c[1];
      $$('.myth-o', a.play).forEach((x) => { x.disabled = true; if (x.dataset.v === c[1]) x.classList.add('is-ok'); else if (x === o) x.classList.add('is-no'); });
      if (ok) { G.sound('good'); a.react(pick(R.good), true); } else { miss++; G.sound('bad'); a.react(c[1] === 'p' || o.dataset.v === 'p' ? R.myth : 'Tohle je ' + NAME[c[1]].toLowerCase() + '. Proč?', false); }
      $('.myth-x', a.play).innerHTML = '<p><b>' + NAME[c[1]] + '.</b> ' + esc(G.tx(c[2])) + '</p>' + U.btn({ label: k + 1 < st.cards.length ? 'Další výrok' : 'Hotovo', icon: 'next', kind: 'soft', small: true, cls: 'myth-next' });
      locked = false; $$('.myth-o', a.play).forEach((x) => (x.disabled = true));
    });
    function finish() { a.play.innerHTML = '<p class="sv-body">Výroků správně: ' + (st.cards.length - miss) + ' z ' + st.cards.length + '. Mýty i polopravdy se šíří, protože znějí jednoduše.</p>'; a.fb.innerHTML = ''; a.done(miss === 0, ''); }
    return { onHint() {}, show() { /* u mýtů se vysvětlení ukazuje u každé karty */ } };
  };

  W.najdi = function (a) {
    const st = a.st, at = st.at, km = st.km || 300; let locked = false, tries = 0;
    a.play.innerHTML = '<div class="find"><p class="sv-body">' + ic('globe', 20) + ' Otoč glóbus, přibliž si ho a klepni na místo.</p><div class="find-r sv-note"></div><div class="row">' + U.btn({ label: 'Ukázat glóbus', icon: 'eye', kind: 'soft', small: true, cls: 'find-peek' }) + '</div></div>';
    G.globe.flyTo(at[0] + 40, Math.max(-50, Math.min(55, at[1] * 0.4)), 1.05, 900);
    peek(true);
    $('.find-peek', a.play).onclick = () => peek(!document.body.classList.contains('is-peek'));
    G.globe.setTap((p) => {
      if (locked) return false;
      const d = Math.round(d3.geoDistance(p, at) * 6371);
      G.globe.setMarkers([{ id: 'try', label: 'Tvůj tip', color: 'var(--sv-paper)', icon: ic('pin', 16), lon: p[0], lat: p[1], small: true, cls: 'mk-try' }]);
      if (d <= km) { locked = true; ok(true, d); }
      else { tries++; $('.find-r', a.play).textContent = 'Tvůj tip je asi ' + fmt(Math.round(d / 50) * 50) + ' km od cíle.'; peek(false); a.wrong(d < km * 3 ? 'Blízko. Ještě kousek.' : null); }
      return true;
    });
    function ok(good, d) {
      G.globe.setTap(null); peek(false);
      G.globe.setMarkers([{ id: 'goal', label: 'Cíl', color: 'var(--sv-moss)', icon: ic('target', 18), lon: at[0], lat: at[1], cls: 'mk-goal' }]);
      G.globe.flyTo(at[0], at[1], 2.4, 1200);
      if (good) { a.react(pick(R.good), true); }
      a.done(good, esc(G.tx(st.fb || '')));
    }
    return {
      onHint(i) { if (i === 1) { G.globe.flyTo(at[0] + 6, at[1] + 4, 1.8, 1000); peek(true); } },
      show() { if (locked) return; locked = true; ok(false); }
    };
  };

  /* ---------- celá mise ---------- */
  // opts: { deepOnly }
  async function play(m, opts) {
    opts = opts || {};
    const S = G.S, ch = C.CHAPTERS[m.ch - 1];
    const expert = S.level === 'expert';
    const list = opts.deepOnly ? m.deep.map((s) => [s, true]) : m.steps.map((s) => [s, false]).concat(expert && !S.deep[m.id] ? m.deep.map((s) => [s, true]) : []);
    let start = opts.deepOnly ? 0 : Math.min(S.prog[m.id] || 0, list.length - 1);
    if (S.done[m.id] && !opts.deepOnly) start = 0;
    let quit = false;
    const res = { hints: 0, errors: 0 };
    G.setActiveMission && G.setActiveMission(m);
    openPanel({ eyebrow: (opts.deepOnly ? 'Hloubkový vrt · ' : 'Kapitola ' + m.ch + ' · ') + m.place, title: m.t, color: ch.color, onClose: () => { quit = true; G.globe.setTap(null); G.setActiveMission && G.setActiveMission(null); closePanel(); G.afterMission(m, null); } });
    G.globe.setMarkers([]);
    // úvod: Nora + Zkratka
    if (!opts.deepOnly && start === 0) {
      const b = body();
      const dlg = m.dialog;
      b.innerHTML = '<div class="intro">' +
        (dlg ? '<div class="dlg-head"><span class="sv-eyebrow">' + ic('pin', 14) + esc(dlg.who + ' · ' + dlg.role) + '</span></div>' : '') +
        '<div class="intro-n"></div>' +
        (dlg ? '<div class="dlg-opts">' + dlg.opts.map((o, i) => '<button type="button" class="dlg-b" data-i="' + i + '">' + ic('say', 16) + '<span>' + esc(o.q) + '</span></button>').join('') + '</div><div class="dlg-ans"></div>' : (m.zk ? '<div class="intro-z"></div>' : '')) +
        (m.perspectives ? '<div class="persp"><div class="sv-eyebrow">' + ic('people', 14) + 'Hlas druhé strany · dva pohledy</div><div class="persp-tabs">' + m.perspectives.map((ps, i) => '<button type="button" class="persp-t' + (i === 0 ? ' is-on' : '') + '" data-p="' + i + '">' + esc(ps.who) + '</button>').join('') + '</div><p class="persp-say">„' + esc(m.perspectives[0].say) + '“</p></div>' : '') +
        '<div class="intro-meta">' + '<span class="sv-chip">' + ic('thread', 14) + list.length + ' zastávky</span>' + (m.deep.length && !expert ? '<span class="sv-chip">' + ic('peak', 14) + 'Vrt po misi</span>' : '') + '</div>' +
        '<div class="intro-act">' + U.btn({ label: dlg ? 'Vyrazit do terénu' : 'Vyrazit', icon: 'play', kind: 'ember', cls: 'intro-go' }) + '<button type="button" class="sv-btn sv-btn--ghost sv-btn--sm intro-back">' + ic('globe', 16) + '<span>Zpět na glóbus</span></button></div></div>';
      const n = dlg
        ? U.narrator.say($('.intro-n', b), { name: dlg.who, glyph: dlg.glyph || dlg.who[0], text: G.tx(dlg.open), accent: ch.color || 'var(--sv-tide)', speed: 8 })
        : nora($('.intro-n', b), m.nora);
      if (!dlg && m.zk) n.done.then(() => { const z = $('.intro-z', b); if (z) nora(z, m.zk, { zk: true }); });
      if (dlg) {
        const asked = new Set();
        $('.dlg-opts', b).addEventListener('click', (e) => {
          const btn = e.target.closest('.dlg-b'); if (!btn) return;
          const idx = +btn.dataset.i, o = dlg.opts[idx];
          btn.classList.add('is-on');
          if (!asked.has(idx)) { asked.add(idx); G.sound('snap'); G.compass && G.compass(o.trait || 'zvedavost', 1, dlg.who + ': ' + o.q); }
          n.skip();
          const ans = $('.dlg-ans', b);
          ans.innerHTML = '<div class="dlg-me">' + esc(o.q) + '</div><div class="dlg-rep"></div>';
          U.narrator.say($('.dlg-rep', ans), { name: dlg.who, glyph: dlg.glyph || dlg.who[0], text: G.tx(o.a), accent: ch.color || 'var(--sv-tide)', speed: 7 });
          setTimeout(() => ans.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
        });
      }
      if (m.perspectives) {
        let sawOther = false;
        $('.persp-tabs', b).addEventListener('click', (e) => {
          const tb = e.target.closest('.persp-t'); if (!tb) return;
          const idx = +tb.dataset.p;
          $$('.persp-t', b).forEach((x) => x.classList.toggle('is-on', x === tb));
          $('.persp-say', b).textContent = '„' + m.perspectives[idx].say + '“';
          if (idx === 1 && !sawOther) { sawOther = true; G.sound('humble'); G.compass && G.compass('otevrenost', 1, 'Hlas druhé strany: ' + m.perspectives[1].who); }
          else G.sound('tap');
        });
      }
      G.globe.flyTo(m.lon, m.lat, 2.2, 1300);
      await new Promise((r) => {
        $('.intro-go', b).onclick = () => { n.skip(); r(); };
        $('.intro-back', b).onclick = () => { n.skip(); quit = true; G.globe.setTap(null); G.setActiveMission && G.setActiveMission(null); closePanel(); G.afterMission(m, null); r(); };
      });
      if (quit) return;
    }
    for (let i = start; i < list.length; i++) {
      if (quit) return;
      dots(list.length, i);
      const [st, deep] = list[i];
      if (st.k !== 'najdi') G.globe.flyTo(m.lon, m.lat, 2.2, 1000);
      const r = await runStep(m, st, i, list.length, deep);
      if (quit) return;
      G.globe.setTap(null); peek(false);
      res.hints += r.hints; res.errors += r.errors;
      if (!opts.deepOnly && !deep) { S.prog[m.id] = i + 1; G.save(); }
    }
    if (quit) return;
    dots(list.length, list.length);
    const firstTime = opts.deepOnly ? !S.deep[m.id] : !S.done[m.id];
    if (opts.deepOnly || (expert && m.deep.length)) S.deep[m.id] = 1;
    if (!opts.deepOnly) { S.done[m.id] = 1; delete S.prog[m.id]; }
    G.save();
    await summary(m, opts, firstTime);
    G.setActiveMission && G.setActiveMission(null);
    closePanel();
    G.afterMission(m, { firstTime, deepOnly: !!opts.deepOnly });
  }

  function summary(m, opts, firstTime) {
    return new Promise((resolve) => {
      const S = G.S, b = body(); b.scrollTop = 0;
      const expert = S.level === 'expert', canDeep = !opts.deepOnly && m.deep.length && !S.deep[m.id];
      let note = (S.notes && S.notes[m.id]) || '';
      b.innerHTML = '<div class="sum">' +
        '<div class="sv-eyebrow">' + (opts.deepOnly ? 'Vrt dokončen' : 'Co teď víš') + '</div>' +
        (opts.deepOnly ? '<p class="sv-body">Zlatý okraj razítka je tvůj. Vrt nic nepodmiňuje – je to výzva navíc.</p>' : '<ol class="sum-l">' + m.sum.map((s) => '<li>' + esc(G.tx(s)) + '</li>').join('') + '</ol>') +
        '<details class="sum-w"' + (expert || m.final ? ' open' : '') + '><summary>' + ic('say', 18) + '<span>' + (m.final ? 'Tvoje věta pro Radu' : 'Vysvětli to vlastními slovy') + '</span><small>nepovinné</small></summary>' +
        '<label class="sv-note" for="own">' + esc(m.write || 'Jak bys to vysvětlil' + G.tx('{a}') + ' kamarádovi? Jedna dvě věty.') + '</label>' +
        (m.final ? '<div class="chips">' + G.myConcepts(6).map((c) => '<button class="sv-chip" data-c="' + esc(c.n) + '">' + esc(c.n) + '</button>').join('') + '</div>' : '') +
        '<textarea id="own" maxlength="600" rows="3" placeholder="' + esc(m.write || 'Moje vysvětlení…') + '">' + esc(note) + '</textarea><div class="row">' + U.btn({ label: 'Uložit do profilu', icon: 'check', kind: 'soft', small: true, cls: 'own-save' }) + '<span class="sv-note own-ok"></span></div></details>' +
        '<div class="src"><div class="sv-eyebrow">Zdroje mise</div><ul>' + m.src.map((s) => '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a></li>').join('') + '</ul><button class="st-report sum-rep">' + ic('shield', 15) + '<span>Myslím, že v misi něco není správně</span></button></div>' +
        '<div class="sum-go">' + (canDeep ? U.btn({ label: 'Hloubkový vrt', icon: 'peak', kind: 'soft', cls: 'go-deep' }) : '') + U.btn({ label: 'Rozsvítit spojnici', icon: 'spark', kind: 'ember', cls: 'go-on' }) + '</div></div>';
      const ta = $('#own', b);
      $$('.chips [data-c]', b).forEach((x) => (x.onclick = () => { ta.value = (ta.value ? ta.value.trim() + ' ' : '') + x.dataset.c; ta.focus(); }));
      $('.own-save', b).onclick = () => { const v = ta.value.trim(); if (!v) return; if (v === note) return; note = v; S.notes = S.notes || {}; S.notes[m.id] = v; G.save(); window.DataStore.note({ pupil: S.name, mission: m.id, ch: m.ch, title: m.t, text: v }); $('.own-ok', b).textContent = 'Uloženo. Uvidí to i vyučující na tomto zařízení.'; G.sound('tap'); };
      $('.sum-rep', b).onclick = () => G.report({ m, step: -1, q: m.t });
      const dp = $('.go-deep', b); if (dp) dp.onclick = () => { resolve(); setTimeout(() => play(m, { deepOnly: true }), 450); };
      $('.go-on', b).onclick = () => { const v = ta.value.trim(); if (v && v !== note) $('.own-save', b).click(); resolve(); };
      G.sound(firstTime ? 'win' : 'reveal');
    });
  }

  /* ---------- Křižovatka ---------- */
  function cross(ch, o) {
    return new Promise((resolve) => {
      const S = G.S, pairs = ((o && o.pairs) || ch.xr).filter((p) => C.CONCEPTS[p[0]] && C.CONCEPTS[p[1]]);
      let i = 0, errors = 0, quit = false;
      openPanel({ eyebrow: 'Kapitola ' + ch.id + ' · Křižovatka', title: 'Znovu napoj atlas', color: ch.color, onClose: () => { quit = true; closePanel(); resolve(false); } });
      G.globe.flyTo(ch.lon, ch.lat, 1.3, 1200);
      const pool = [...new Set(ch.xr.flatMap((p) => [p[0], p[1]]))].concat(ch.missions.flatMap((id) => C.MISSIONS.find((x) => x.id === id).steps.map((s) => s.gain)).filter(Boolean));
      function step() {
        if (quit) return;
        if (i >= pairs.length) return fin();
        dots(pairs.length, i); errors = 0;
        const [a, bId, label] = pairs[i], A = C.CONCEPTS[a];
        const used = new Set([a, bId]);
        const distract = shuffle([...new Set(pool)].filter((x) => !used.has(x) && C.CONCEPTS[x])).slice(0, 2);
        const opts = shuffle([bId].concat(distract));
        const b = body(); b.scrollTop = 0;
        const la = C.LENSES[A.l];
        b.innerHTML = '<div class="xr"><p class="sv-body">' + (i === 0 ? 'Na křižovatce se potkávají pojmy z různých míst. Ke každému najdi ten, se kterým tvoří souvislost.' : 'Další spojnice.') + '</p>' +
          '<div class="xr-a" style="--lc:' + la.c + '">' + ic(la.icon, 22) + '<span><b>' + esc(A.n) + '</b>' + esc(A.d) + '</span></div><svg class="xr-th" viewBox="0 0 40 60"><path d="M20 0 C 4 20, 36 40, 20 60" pathLength="100"/></svg>' +
          '<div class="xr-o">' + opts.map((id) => { const c = C.CONCEPTS[id], l = C.LENSES[c.l]; return '<button class="opt xr-b" data-id="' + id + '" style="--lc:' + l.c + '">' + ic(l.icon, 18) + '<span><b>' + esc(c.n) + '</b><small>' + esc(c.d) + '</small></span></button>'; }).join('') + '</div><div class="st-fb"></div><div class="st-next"></div></div>';
        const fb = $('.st-fb', b);
        b.querySelector('.xr-o').onclick = (e) => {
          const o = e.target.closest('.xr-b'); if (!o || o.disabled) return;
          if (o.dataset.id === bId || errors >= 2) {
            $$('.xr-b', b).forEach((x) => { x.disabled = true; if (x.dataset.id === bId) x.classList.add('is-ok'); });
            b.querySelector('.xr').classList.add('is-linked'); G.sound('link');
            fb.innerHTML = '<div class="fb-n"></div><div class="fb-x"><b>' + esc(label) + '</b></div>'; nora($('.fb-n', fb), o.dataset.id === bId ? pick(R.good) : R.third);
            G.gain(a); G.gain(bId); S.links = S.links || {}; S.links[a + '|' + bId] = 1; G.save();
            $('.st-next', b).innerHTML = U.btn({ label: i + 1 < pairs.length ? 'Další spojnice' : 'Dokončit Křižovatku', icon: 'next', kind: 'ember', cls: 'xr-go' });
            $('.xr-go', b).onclick = () => { i++; step(); };
          } else { errors++; o.disabled = true; o.classList.add('is-no'); G.sound('bad'); fb.innerHTML = '<div class="fb-n"></div>'; nora($('.fb-n', fb), errors === 2 ? 'Zkus to ještě jednou. Pak ti spojnici ukážu.' : pick(R.bad)); G.log(errors === 2 ? 'shown' : 'xr-miss', { id: 'xr' + ch.id, ch: ch.id }, i, false); }
        };
      }
      function fin() { S.xr[ch.id] = 1; G.save(); closePanel(); resolve(true); }
      step();
    });
  }

  return { play, cross, closePanel, get open() { return !!panel; } };
})();
