/* Svět v souvislostech: Výprava – hlavní logika */
(function () {
  const C = window.CONTENT;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MS = C.MISSIONS, PLAY = MS.filter((m) => !m.stub);
  const byId = Object.fromEntries(MS.map((m) => [m.id, m]));
  const chOf = (n) => C.CHAPTERS.find((c) => c.id === n);
  const SCHOOL = 'ZŠ VIDA Chýně · Svět v souvislostech';
  const VERSION = '1.0';

  let S = null; // stav hráče
  let tab = 'globe';
  const fresh = new Set(); // čerstvě objevené pojmy (zvýraznění v mapě)

  /* ---------- odvozené hodnoty ---------- */
  function knownConcepts() { const k = new Set(); for (const id in S.done) { const m = byId[id]; if (m && m.steps) m.steps.forEach((s) => k.add(s.gain)); } return k; }
  function crossFound(known) { known = known || knownConcepts(); return C.CROSS.filter((x) => known.has(x[0]) && known.has(x[1])); }
  function xp() {
    let v = 0; for (const id in S.done) v += 40 + S.done[id] * 20;
    return v + crossFound().length * 10 + Math.min(20, (S.explored || []).length) * 2;
  }
  function rank(v) { let r = C.RANKS[0], next = null; for (let i = 0; i < C.RANKS.length; i++) { if (v >= C.RANKS[i][0]) { r = C.RANKS[i]; next = C.RANKS[i + 1] || null; } } return { r, next }; }
  const chMissions = (n) => MS.filter((m) => m.ch === n);
  const chPlayable = (n) => PLAY.filter((m) => m.ch === n);
  const chDone = (n) => chPlayable(n).length > 0 && chPlayable(n).every((m) => S.done[m.id]);
  const unlockedCh = (n) => n <= S.unlocked;
  const certReady = () => PLAY.every((m) => S.done[m.id]);
  const conceptMission = (cid) => PLAY.find((m) => m.steps.some((s) => s.gain === cid));

  const BADGES = [
    ['prvni', '🥾', 'První krok', 'Dokonči první výpravu', () => Object.keys(S.done).length >= 1],
    ['voda', '💧', 'Strážce vody', 'Dokonči kapitolu Voda', () => chDone(1)],
    ['obchod', '🍫', 'Stopař zboží', 'Dokonči kapitolu Jídlo a obchod', () => chDone(2)],
    ['klima', '🧊', 'Klimatolog', 'Dokonči kapitolu Klima a ledovce', () => chDone(3)],
    ['prales', '🌳', 'Ochránce pralesa', 'Dokonči kapitolu Pralesy a lidé', () => chDone(4)],
    ['bezchyby', '🎯', 'Bez chyby', 'Dokonči výpravu se 3 hvězdami', () => Object.values(S.done).some((v) => v >= 3)],
    ['pavucina', '🕸️', 'Pavučinář', 'Objev 5 souvislostí napříč výpravami', () => crossFound().length >= 5],
    ['tkadlec', '🧵', 'Tkadlec světa', 'Objev 12 souvislostí napříč výpravami', () => crossFound().length >= 12],
    ['cocky', '🔍', 'Šest pohledů', 'Poznej pojmy ze všech 6 pohledů', () => { const l = new Set([...knownConcepts()].map((c) => C.CONCEPTS[c].l)); return l.size >= 6; }],
    ['kontinenty', '✈️', 'Světoběžník', 'Výpravy na 5 kontinentech', () => new Set(Object.keys(S.done).map((id) => byId[id] && byId[id].k)).size >= 5],
    ['objevitel', '🔭', 'Zvědavec', 'Klepni na glóbusu na 10 různých zemí', () => (S.explored || []).length >= 10],
    ['tym', '🤝', 'Člen výpravy', 'Zadej kód od učitele', () => !!S.codeUsed],
    ['mistr', '🏆', 'Mistr souvislostí', 'Dokonči všechny dostupné výpravy', () => certReady()]
  ];

  /* ---------- ukládání ---------- */
  function fresh0() { return { v: 1, name: '', avatar: 0, done: {}, unlocked: 1, codeUsed: false, explored: [], muted: false, created: Date.now(), seenConcepts: 0 }; }
  function save() { window.SaveStore.save(S); }

  /* ---------- toasty ---------- */
  function toast(html, cls) {
    const t = document.createElement('div'); t.className = 'toast ' + (cls || ''); t.innerHTML = html;
    $('#toasts').appendChild(t); requestAnimationFrame(() => t.classList.add('in'));
    setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 400); }, 3200);
  }

  /* ---------- horní lišta, kontinenty, značky ---------- */
  function renderTop() {
    const v = xp(), { r } = rank(v);
    $('#rank-e').textContent = r[2]; $('#rank-n').textContent = r[1]; $('#xp-n').textContent = v + ' b.';
    $('#btn-mute').textContent = S.muted ? '🔇' : '🔊';
    const known = knownConcepts().size, nb = $('#nav-badge');
    const nnew = Math.max(0, known - (S.seenConcepts || 0));
    nb.textContent = nnew; nb.classList.toggle('hidden', !nnew);
  }

  function ring(p, color, size) {
    const r = 15, c = 2 * Math.PI * r, s = size || 38;
    return `<svg class="ring" viewBox="0 0 38 38" width="${s}" height="${s}"><circle cx="19" cy="19" r="${r}" class="ring-bg"/><circle cx="19" cy="19" r="${r}" class="ring-fg" style="stroke:${color};stroke-dasharray:${(c * p).toFixed(1)} ${c.toFixed(1)}"/></svg>`;
  }
  function renderContinents() {
    const order = ['EU', 'AF', 'AS', 'NA', 'SA', 'OC'];
    $('#continents').innerHTML = order.map((k) => {
      const all = MS.filter((m) => m.k === k), d = all.filter((m) => S.done[m.id]).length;
      const p = all.length ? d / all.length : 0, c = C.CONTINENTS[k];
      return `<button class="cont" data-k="${k}">${ring(p, c.c)}<span class="cont-t"><b>${c.n}</b><small>${d}/${all.length} výprav</small></span></button>`;
    }).join('');
  }

  function renderMarkers() {
    Globe.setMarkers(MS.map((m) => {
      const ch = chOf(m.ch), locked = !unlockedCh(m.ch), done = S.done[m.id];
      let cls = locked ? 'locked' : m.stub ? 'stub' : done ? 'done' : 'avail';
      return { id: m.id, lon: m.lon, lat: m.lat, icon: locked ? '🔒' : m.e, color: ch.c, cls, label: m.t + (locked ? ' (zamčeno)' : ''), small: locked, badge: locked ? '' : done ? '★'.repeat(done) : m.stub ? '…' : '' };
    }));
    const arcs = [];
    crossFound().forEach((x) => {
      const a = conceptMission(x[0]), b = conceptMission(x[1]);
      if (a && b && a !== b) arcs.push({ from: [a.lon, a.lat], to: [b.lon, b.lat] });
    });
    Globe.setArcs(arcs);
  }

  function refresh() { renderTop(); renderContinents(); renderMarkers(); if (tab !== 'globe') renderPanel(); }

  /* ---------- spodní list (sheet) ---------- */
  function openSheet(html, cls) {
    const sh = $('#sheet'); sh.className = 'sheet ' + (cls || '');
    sh.innerHTML = `<div class="sheet-card"><button class="icon-btn sheet-x" aria-label="Zavřít">✕</button>${html}</div>`;
    requestAnimationFrame(() => sh.classList.add('in'));
    $('.sheet-x', sh).onclick = closeSheet;
    const opened = performance.now();
    sh.onclick = (e) => { if (e.target === sh && performance.now() - opened > 450) closeSheet(); };
    return sh;
  }
  function closeSheet() { const sh = $('#sheet'); sh.classList.remove('in'); setTimeout(() => { if (!sh.classList.contains('in')) sh.className = 'hidden'; }, 250); }

  function missionSheet(id) {
    const m = byId[id]; if (!m) return; Sound.play('tap');
    const ch = chOf(m.ch), locked = !unlockedCh(m.ch), done = S.done[m.id];
    Globe.flyTo(m.lon, m.lat, Math.max(1.6, Globe.state.zoom), 800);
    let body;
    if (locked) {
      body = `<p class="muted">Tahle výprava patří do kapitoly <b>${ch.e} ${esc(ch.n)}</b>, která je zatím zamčená. Otevře se kódem, který dostaneš od učitele po společné zastávce ve třídě.</p>${codeForm()}`;
    } else if (m.stub) {
      body = `<p>${esc(m.teaser)}</p><p class="soon">🛠️ Tahle výprava se teprve připravuje – brzy bude hratelná.</p>`;
    } else {
      const lenses = [...new Set(m.steps.map((s) => s.l))].map((l) => `<span class="lens" style="--c:${C.LENSES[l].c}">${C.LENSES[l].e} ${C.LENSES[l].n}</span>`).join('');
      body = `<p>${esc(m.intro)}</p><div class="lenses">${lenses}</div>
        ${done ? `<p class="stars-row">${'★'.repeat(done)}${'☆'.repeat(3 - done)} <span class="muted">splněno</span></p>` : ''}
        <button class="btn primary big" id="go-mission">${done ? '🔁 Projít znovu' : '🚀 Vyrazit na výpravu'}</button>`;
    }
    const sh = openSheet(`<div class="ms-head"><span class="ms-e" style="--c:${ch.c}">${m.e}</span><div><small class="tag" style="--c:${ch.c}">Kapitola ${ch.id} · ${esc(ch.n)}</small><h3>${esc(m.t)}</h3><p class="muted">📍 ${esc(m.place)}</p></div></div>${body}`);
    const go = $('#go-mission', sh); if (go) go.onclick = () => { closeSheet(); playMission(m.id); };
    bindCodeForm(sh);
  }

  function continentSheet(k) {
    const c = C.CONTINENTS[k]; Sound.play('tap');
    Globe.flyTo(c.lon, c.lat, 1.5, 900);
    const list = MS.filter((m) => m.k === k);
    openSheet(`<h3>${esc(c.n)}</h3><p>${esc(c.fact)}</p><div class="mlist">${list.map(missionRow).join('')}</div>`);
    bindRows($('#sheet'));
  }
  function missionRow(m) {
    const ch = chOf(m.ch), locked = !unlockedCh(m.ch), d = S.done[m.id];
    const st = locked ? '🔒' : m.stub ? '<span class="muted">brzy</span>' : d ? `<span class="gold">${'★'.repeat(d)}</span>` : '<span class="go">▶</span>';
    return `<button class="mrow ${locked ? 'locked' : ''} ${m.stub ? 'stub' : ''}" data-m="${m.id}"><span class="mrow-e" style="--c:${ch.c}">${m.e}</span><span class="mrow-t"><b>${esc(m.t)}</b><small>${esc(m.place)}</small></span><span class="mrow-s">${st}</span></button>`;
  }
  function bindRows(root) { $$('.mrow', root).forEach((b) => (b.onclick = () => { if (tab !== 'globe' && isNarrow()) setTab('globe'); missionSheet(b.dataset.m); })); }

  /* ---------- kód od učitele ---------- */
  function codeForm() { return `<form class="code-form" autocomplete="off"><input name="code" maxlength="20" placeholder="Kód od učitele" aria-label="Kód od učitele" autocapitalize="characters" spellcheck="false"><button class="btn primary" type="submit">Odemknout</button></form>`; }
  function bindCodeForm(root) { $$('.code-form', root).forEach((f) => (f.onsubmit = (e) => { e.preventDefault(); const v = f.code.value; if (tryCode(v)) { f.code.value = ''; closeSheet(); } else { f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); Sound.play('bad'); toast('Tenhle kód nesedí. Zkontroluj ho a zkus to znovu.', 'warn'); } })); }
  function hashCode(s) { let x = 2166136261; for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619) >>> 0; } return x.toString(36); }
  function tryCode(raw) {
    const v = String(raw || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/\s+/g, '');
    if (!v) return false;
    const h = hashCode(v);
    let to = 0;
    if (h === C.MASTER) to = C.CHAPTERS.length;
    else { const ch = C.CHAPTERS.find((c) => c.code && c.code === h); if (ch) to = ch.id + 1; }
    if (!to) return false;
    const before = S.unlocked; S.unlocked = Math.max(S.unlocked, to); S.codeUsed = true; save();
    Sound.play('unlock');
    if (S.unlocked > before) {
      const nc = chOf(S.unlocked);
      toast(`🔓 Odemčeno: <b>Kapitola ${nc.id} – ${esc(nc.n)}</b>`, 'good');
      const first = chMissions(S.unlocked)[0]; if (first) setTimeout(() => Globe.flyTo(first.lon, first.lat, 1.6, 1200), 300);
    } else toast('Tahle kapitola už je odemčená 👍', 'good');
    refresh();
    return true;
  }

  /* ---------- panel ---------- */
  const isNarrow = () => window.innerWidth < 860;
  function setTab(t) {
    tab = t; $$('#nav button').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    const p = $('#panel');
    if (t === 'globe') { p.classList.add('hidden'); $('#stage').classList.remove('with-panel'); }
    else { p.classList.remove('hidden'); $('#stage').classList.add('with-panel'); renderPanel(); p.scrollTop = 0; $('#panel-body').scrollTop = 0; }
    setTimeout(() => Globe.resize(), 30);
  }
  function renderPanel() {
    const body = $('#panel-body');
    if (tab === 'chapters') { $('#panel-title').textContent = '🗂️ Kapitoly výpravy'; body.innerHTML = chaptersHTML(); bindRows(body); bindCodeForm(body); $$('.src-t', body).forEach((b) => (b.onclick = () => b.parentElement.classList.toggle('open'))); }
    if (tab === 'map') { $('#panel-title').textContent = '🕸️ Mapa souvislostí'; renderMap(body); }
    if (tab === 'profile') { $('#panel-title').textContent = '🎒 Můj deník průzkumníka'; renderProfile(body); }
  }

  function chaptersHTML() {
    let h = `<div class="card code-card"><b>Máš kód od učitele?</b><p class="muted">Po každé kapitole ji probereme společně ve třídě. Pak dostaneš kód k další.</p>${codeForm()}</div>`;
    for (const ch of C.CHAPTERS) {
      const ms = chMissions(ch.id), pl = chPlayable(ch.id), d = pl.filter((m) => S.done[m.id]).length;
      const locked = !unlockedCh(ch.id), stubOnly = !pl.length;
      const p = ms.length ? ms.filter((m) => S.done[m.id]).length / ms.length : 0;
      h += `<section class="chap ${locked ? 'locked' : ''}" style="--c:${ch.c}">
        <div class="chap-h">${ring(p, ch.c, 46)}<span class="chap-e">${ch.e}</span><div><small>Kapitola ${ch.id}${locked ? ' · 🔒 zamčeno' : stubOnly ? ' · připravujeme' : ` · ${d}/${pl.length} hotovo`}</small><h3>${esc(ch.n)}</h3></div></div>
        <div class="mlist">${ms.map(missionRow).join('')}</div>`;
      if (!locked && chDone(ch.id)) {
        h += `<div class="checkpoint"><b>🏕️ Zastávka ve třídě: ${esc(ch.checkpoint.t)}</b><ul>${ch.checkpoint.q.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>${ch.id < C.CHAPTERS.length && S.unlocked <= ch.id ? '<p class="muted">Promysli si odpovědi – na hodině je probereme a dostaneš kód k další kapitole.</p>' : ''}</div>`;
      }
      if (ch.sources && ch.sources.length) h += `<div class="sources"><button class="src-t">📚 Zdroje kapitoly</button><ul>${ch.sources.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`;
      h += '</section>';
    }
    return h;
  }

  function graphData() {
    const known = knownConcepts();
    const nodes = [...known].map((id) => { const c = C.CONCEPTS[id], m = conceptMission(id); return { id, ...c, ch: m ? m.ch : 0 }; });
    const edges = [];
    for (const id in S.done) { const m = byId[id]; if (m && m.links) m.links.forEach((l) => edges.push({ a: l[0], b: l[1], t: l[2] })); }
    crossFound(known).forEach((x) => edges.push({ a: x[0], b: x[1], t: x[2], cross: true }));
    return { nodes, edges, fresh };
  }
  function renderMap(body) {
    const g = graphData(), cross = g.edges.filter((e) => e.cross).length;
    body.innerHTML = `<div class="map-stats"><span>💡 <b>${g.nodes.length}</b>/${Object.keys(C.CONCEPTS).length} pojmů</span><span>🔗 <b>${g.edges.length - cross}</b> vazeb</span><span>🌟 <b>${cross}</b>/${C.CROSS.length} souvislostí napříč světem</span></div>
      <div id="graph-box"></div>
      <div class="legend">${Object.values(C.LENSES).map((l) => `<span class="lens" style="--c:${l.c}">${l.e} ${l.n}</span>`).join('')}<span class="lens cross-l">┅ souvislost napříč výpravami</span></div>
      <div id="node-info" class="card muted">Klepni na pojem a uvidíš, s čím souvisí. Mapu můžeš posouvat a přibližovat.</div>`;
    Graph.render($('#graph-box', body), g, (id) => {
      const box = $('#node-info', body);
      if (!id) { box.className = 'card muted'; box.innerHTML = 'Klepni na pojem a uvidíš, s čím souvisí.'; return; }
      Sound.play('tap');
      const c = C.CONCEPTS[id], m = conceptMission(id), L = C.LENSES[c.l];
      const rel = g.edges.filter((e) => e.a === id || e.b === id).map((e) => { const o = C.CONCEPTS[e.a === id ? e.b : e.a]; return `<li class="${e.cross ? 'x' : ''}">${o.e} <b>${esc(o.n)}</b> – ${esc(e.t)}</li>`; }).join('');
      box.className = 'card node-card';
      box.innerHTML = `<div class="nc-h"><span class="nc-e" style="--c:${L.c}">${c.e}</span><div><b>${esc(c.n)}</b><small><span class="lens" style="--c:${L.c}">${L.e} ${L.n}</span> · ${m ? esc(m.t) : ''}</small></div></div><p>${esc(c.d)}</p>${rel ? `<p class="muted">Souvisí s:</p><ul class="rel">${rel}</ul>` : ''}`;
    });
    S.seenConcepts = g.nodes.length; fresh.clear(); save(); renderTop();
  }

  function renderProfile(body) {
    const v = xp(), { r, next } = rank(v), known = knownConcepts().size, cf = crossFound().length;
    const pr = next ? (v - r[0]) / (next[0] - r[0]) : 1;
    const doneN = PLAY.filter((m) => S.done[m.id]).length;
    const stars = Object.values(S.done).reduce((a, b) => a + b, 0);
    body.innerHTML = `
      <div class="card prof">
        <div class="prof-av">${ring(pr, '#ffcf4a', 84)}<span>${C.AVATARS[S.avatar] || '🧭'}</span></div>
        <div><h3>${esc(S.name)}</h3><p>${r[2]} <b>${r[1]}</b> · ${v} bodů</p><p class="muted">${next ? `Do hodnosti ${next[2]} ${next[1]} zbývá ${next[0] - v} b.` : 'Nejvyšší hodnost!'}</p></div>
      </div>
      <div class="stats"><div><b>${doneN}/${PLAY.length}</b><small>výprav</small></div><div><b>${known}</b><small>pojmů</small></div><div><b>${cf}</b><small>souvislostí</small></div><div><b>${stars}</b><small>hvězd</small></div></div>
      <h4>🏅 Odznaky</h4>
      <div class="badges">${BADGES.map((b) => { const ok = b[4](); return `<div class="badge ${ok ? 'on' : ''}" title="${esc(b[3])}"><span>${b[1]}</span><b>${esc(b[2])}</b><small>${esc(b[3])}</small></div>`; }).join('')}</div>
      <h4>📜 Certifikát</h4>
      <div class="card">${certReady() ? `<p>Splnil(a) jsi všechny dostupné výpravy! 🎉</p><button class="btn primary" id="btn-cert">🏆 Vytvořit certifikát</button>` : `<p class="muted">Certifikát získáš po splnění všech výprav (${doneN}/${PLAY.length}).</p><div class="bar"><i style="width:${(doneN / PLAY.length) * 100}%"></i></div>`}</div>
      <h4>🔑 Kód postupu</h4>
      <div class="card">
        <p class="muted">Hraješ na jiném iPadu nebo Chromebooku? Opiš si kód (nebo vyfoť QR) a na druhém zařízení ho zadej. Postup se uloží jen v zařízení – kód je tvoje záloha.</p>
        <button class="btn" id="btn-export">Zobrazit můj kód</button>
        <div id="export-box"></div>
        <form id="import-form" class="code-form" autocomplete="off"><input name="code" placeholder="Vlož kód postupu" aria-label="Kód postupu" autocapitalize="characters" spellcheck="false"><button class="btn" type="submit">Načíst</button></form>
      </div>
      <h4>⚙️ Nastavení</h4>
      <div class="card settings">
        <button class="btn" id="btn-rename">✏️ Změnit přezdívku a avatara</button>
        <button class="btn" id="btn-mute2">${S.muted ? '🔇 Zvuk vypnutý' : '🔊 Zvuk zapnutý'}</button>
        <button class="btn danger" id="btn-reset">🗑️ Smazat postup v tomto zařízení</button>
      </div>
      <div class="card privacy"><b>🔒 Soukromí</b><p>Hra si pamatuje jen tvou přezdívku a postup, a to pouze v tomto zařízení (localStorage). Nic neodesílá na internet, nepoužívá reklamy ani sledování. Kód postupu obsahuje jen přezdívku a splněné výpravy. Jako přezdívku klidně použij jen křestní jméno nebo vymyšlené jméno.</p></div>
      <p class="muted center">Svět v souvislostech: Výprava · verze ${VERSION}</p>`;
    const cb = $('#btn-cert', body); if (cb) cb.onclick = showCertificate;
    $('#btn-export', body).onclick = () => showExport($('#export-box', body));
    $('#import-form', body).onsubmit = (e) => { e.preventDefault(); askImport(e.target.code.value); };
    $('#btn-rename', body).onclick = () => onboarding(true);
    $('#btn-mute2', body).onclick = toggleMute;
    $('#btn-reset', body).onclick = () => confirmBox('Opravdu smazat postup?', 'Smaže se přezdívka i všechny výpravy v tomto zařízení. Pokud máš kód postupu, můžeš ho později znovu načíst.', 'Smazat', async () => { await window.SaveStore.clear(); location.hash = ''; location.reload(); });
  }

  function showExport(box) {
    const code = ProgressCode.encode(S, MS);
    const url = location.origin + location.pathname + '#kod=' + code;
    let qr = '';
    try { const q = qrcode(0, 'M'); q.addData(url); q.make(); qr = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) {}
    box.innerHTML = `<div class="export"><div class="code-out" id="code-out">${code}</div><div class="qr">${qr}</div><button class="btn primary" id="btn-copy">📋 Zkopírovat kód</button><p class="muted">QR kód stačí naskenovat fotoaparátem na druhém zařízení – hra se otevře a nabídne načtení postupu.</p></div>`;
    $('#btn-copy', box).onclick = async () => {
      try { await navigator.clipboard.writeText(code); toast('Kód zkopírován ✔', 'good'); }
      catch (e) { const r = document.createRange(); r.selectNodeContents($('#code-out', box)); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast('Kód je označený – zkopíruj ho', 'good'); }
    };
    Sound.play('tap');
  }
  function askImport(code) {
    const d = ProgressCode.decode(code, MS);
    if (!d) { Sound.play('bad'); toast('Tenhle kód postupu nefunguje. Zkontroluj, jestli je opsaný celý.', 'warn'); return false; }
    const n = Object.keys(d.done).length;
    closeModalIfImport(); confirmBox(`Načíst postup: ${d.name}?`, `${n} splněných výprav, odemčeno do kapitoly ${d.unlocked}. Postup v tomto zařízení se nahradí.`, 'Načíst', () => applyImport(d));
    return true;
  }
  function closeModalIfImport() {}
  function applyImport(d) {
    const keep = { explored: S ? S.explored : [], muted: S ? S.muted : false };
    S = { ...fresh0(), ...keep, name: d.name || 'Průzkumník', avatar: d.avatar || 0, done: d.done, unlocked: d.unlocked, codeUsed: d.codeUsed };
    save(); closeModal(); Sound.play('unlock'); toast(`Vítej zpět, <b>${esc(S.name)}</b>! Postup načten.`, 'good');
    if (location.hash.includes('kod=')) history.replaceState(null, '', location.pathname);
    refresh(); if (tab === 'profile') renderPanel();
  }

  /* ---------- modální okno ---------- */
  function openModal(html, cls) {
    const m = $('#modal'); m.className = 'modal ' + (cls || ''); m.innerHTML = html;
    requestAnimationFrame(() => m.classList.add('in')); return m;
  }
  function closeModal() { const m = $('#modal'); m.classList.remove('in'); m.className = 'hidden'; m.innerHTML = ''; }
  function confirmBox(title, text, ok, fn) {
    const o = document.createElement('div'); o.className = 'modal center in confirm-layer';
    o.innerHTML = `<div class="dialog"><h3>${esc(title)}</h3><p>${esc(text)}</p><div class="row"><button class="btn" data-a="no">Zrušit</button><button class="btn primary" data-a="ok">${esc(ok)}</button></div></div>`;
    document.body.appendChild(o);
    o.onclick = (e) => { const a = e.target.closest('[data-a]'); if (!a && e.target !== o) return; o.remove(); if (a && a.dataset.a === 'ok') fn(); };
  }

  /* ---------- úvod ---------- */
  function onboarding(edit) {
    let av = S ? S.avatar : 0;
    const m = openModal(`<div class="dialog onb">
      <div class="onb-globe">🌍</div>
      <h2>${edit ? 'Uprav svůj profil' : 'Vítej na výpravě!'}</h2>
      ${edit ? '' : '<p>Planeta Země je plná souvislostí. Voda z hor živí města, čokoláda propojuje kontinenty a led v Grónsku ovlivňuje ostrovy v Indickém oceánu. Staň se <b>Průzkumníkem souvislostí</b> – vydej se tam, kam tě to láká, a postupně poskládej celou mapu světa.</p>'}
      <form id="onb-form" autocomplete="off">
        <label>Tvoje přezdívka<input name="name" maxlength="20" required placeholder="např. Ema nebo Kapitán Kuba" value="${esc(S ? S.name : '')}"></label>
        <div class="avatars">${C.AVATARS.map((a, i) => `<button type="button" class="av ${i === av ? 'sel' : ''}" data-i="${i}" aria-label="Avatar ${i + 1}">${a}</button>`).join('')}</div>
        <button class="btn primary big" type="submit">${edit ? 'Uložit' : '🚀 Začít výpravu'}</button>
      </form>
      ${edit ? '<button class="btn" id="onb-cancel">Zrušit</button>' : '<button class="link" id="onb-import">Už jsem hrál(a) na jiném zařízení – mám kód postupu</button>'}
      <p class="privacy-mini">🔒 Hra si pamatuje jen přezdívku a postup, a to jen v tomto zařízení. Žádný e-mail ani účet.</p>
    </div>`, 'center onb-modal');
    $$('.av', m).forEach((b) => (b.onclick = () => { av = +b.dataset.i; $$('.av', m).forEach((x) => x.classList.toggle('sel', x === b)); Sound.unlock(); Sound.play('tap'); }));
    $('#onb-form', m).onsubmit = (e) => {
      e.preventDefault(); const name = e.target.name.value.trim().slice(0, 20); if (!name) return;
      Sound.unlock();
      if (!S) S = fresh0();
      S.name = name; S.avatar = av; save(); closeModal(); refresh();
      if (!edit) { Sound.play('win'); startHints(); } else if (tab === 'profile') renderPanel();
    };
    const c = $('#onb-cancel', m); if (c) c.onclick = closeModal;
    const imp = $('#onb-import', m); if (imp) imp.onclick = () => {
      const mm = openModal(`<div class="dialog"><h3>Načíst kód postupu</h3><p class="muted">Kód najdeš na původním zařízení v Profilu → Kód postupu.</p><form id="imp2" class="code-form" autocomplete="off"><input name="code" placeholder="XXXX-XXXX-…" autocapitalize="characters" spellcheck="false"><button class="btn primary">Načíst</button></form><button class="btn" id="imp-back">Zpět</button></div>`, 'center');
      $('#imp2', mm).onsubmit = (e) => { e.preventDefault(); askImport(e.target.code.value); };
      $('#imp-back', mm).onclick = () => onboarding(false);
    };
    setTimeout(() => { const i = $('input[name=name]', m); if (i && !edit) i.focus(); }, 300);
  }
  function startHints() {
    const h = $('#globe-hint'); h.classList.remove('hidden');
    setTimeout(() => h.classList.add('hidden'), 6000);
    const first = byId.nil; setTimeout(() => Globe.flyTo(first.lon, first.lat, 1.4, 1600), 400);
    setTimeout(() => toast(`👋 Ahoj, <b>${esc(S.name)}</b>! Klepni na zářící značku – první výprava čeká u řeky Nil.`, 'good'), 1800);
  }

  /* ---------- hraní mise ---------- */
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  let P = null;
  function playMission(id) {
    const m = byId[id]; if (!m || m.stub || !unlockedCh(m.ch)) return;
    P = { m, i: -1, mistakes: 0, gained: [], before: new Set(knownConcepts()) };
    Sound.play('tap');
    renderIntro();
  }
  function missionFrame(inner, progress) {
    const m = P.m, ch = chOf(m.ch), n = m.steps.length + 1;
    const dots = Array.from({ length: n }, (_, k) => `<i class="${k < progress ? 'on' : k === progress ? 'cur' : ''}"></i>`).join('');
    const md = openModal(`<div class="mission" style="--c:${ch.c}">
      <div class="mi-top"><button class="icon-btn" id="mi-x" aria-label="Zavřít">✕</button><div class="mi-title"><small>${m.e} ${esc(m.place)}</small><b>${esc(m.t)}</b></div><div class="dots">${dots}</div></div>
      <div class="mi-body">${inner}</div></div>`, 'full');
    $('#mi-x', md).onclick = () => { if (P && P.finished) { closeModal(); return; } confirmBox('Ukončit výpravu?', 'Postup v této výpravě se neuloží.', 'Ukončit', () => { P = null; closeModal(); }); };
    return md;
  }
  function renderIntro() {
    const m = P.m;
    const md = missionFrame(`<div class="intro-card"><div class="intro-e">${m.e}</div><h2>${esc(m.t)}</h2><p class="lead">${esc(m.intro)}</p>
      <p class="muted">Projdeš ${m.steps.length} zastávky a na každé objevíš nový pojem a nový pohled. Nakonec je propojíš.</p>
      <button class="btn primary big" id="mi-start">Jdeme na to ➜</button></div>`, 0);
    $('#mi-start', md).onclick = () => { P.i = 0; renderStep(); };
  }
  function renderStep() {
    const m = P.m, s = m.steps[P.i], L = C.LENSES[s.l];
    const opts = shuffle(s.o.map((o, k) => ({ t: o[0], ok: o[1], fb: o[2], k })));
    const md = missionFrame(`<div class="step">
      <span class="lens big" style="--c:${L.c}">${L.e} ${L.n}</span>
      <p class="info">${esc(s.txt)}</p>
      <h3 class="q">${s.type === 'volba' ? '🤔 ' : '❓ '}${esc(s.q)}</h3>
      ${s.type === 'volba' ? '<p class="muted small">Tady není jediná správná odpověď – vyber, co bys udělal(a) ty.</p>' : ''}
      <div class="opts">${opts.map((o) => `<button class="opt" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div>
      <div id="fb"></div></div>`, P.i);
    const answered = { done: false };
    $$('.opt', md).forEach((b) => (b.onclick = () => {
      if (answered.done || b.disabled) return;
      const o = opts.find((x) => x.k === +b.dataset.k);
      const fb = $('#fb', md);
      if (s.type === 'volba' || o.ok) {
        answered.done = true; b.classList.add(s.type === 'volba' ? 'chosen' : 'right');
        $$('.opt', md).forEach((x) => { if (x !== b) x.classList.add('dim'); x.disabled = true; });
        Sound.play('good');
        const c = C.CONCEPTS[s.gain];
        fb.innerHTML = `<div class="fb good">${s.type === 'volba' ? '💬 ' : '✅ '}${esc(o.fb)}</div>
          <div class="reveal" style="--c:${C.LENSES[c.l].c}"><div class="rv-in"><small>✨ Nový pojem objeven</small><div class="rv-h"><span>${c.e}</span><b>${esc(c.n)}</b></div><p>${esc(c.d)}</p></div></div>
          <button class="btn primary big" id="next">Pokračovat ➜</button>`;
        P.gained.push(s.gain);
        setTimeout(() => Sound.play('reveal'), 350);
        $('#next', md).onclick = () => { P.i++; if (P.i < m.steps.length) renderStep(); else renderLink(); };
        setTimeout(() => $('#next', md) && $('#next', md).scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 450);
      } else {
        P.mistakes++; b.classList.add('wrong'); b.disabled = true; Sound.play('bad');
        fb.innerHTML = `<div class="fb bad">🤏 ${esc(o.fb)} <b>Zkus jinou možnost.</b></div>`;
      }
    }));
  }
  function renderLink() {
    const m = P.m, l = m.link, A = C.CONCEPTS[l.a], B = C.CONCEPTS[l.b];
    const opts = shuffle(l.o.map((o, k) => ({ t: o[0], ok: o[1], k })));
    const md = missionFrame(`<div class="step link-step">
      <span class="lens big gold">🔗 Spoj souvislost</span>
      <div class="pair"><div class="pc" style="--c:${C.LENSES[A.l].c}"><span>${A.e}</span><b>${esc(A.n)}</b></div><div class="wire"><i></i></div><div class="pc" style="--c:${C.LENSES[B.l].c}"><span>${B.e}</span><b>${esc(B.n)}</b></div></div>
      <h3 class="q">${esc(l.q)}</h3>
      <div class="opts">${opts.map((o) => `<button class="opt" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div><div id="fb"></div></div>`, m.steps.length);
    let done = false;
    $$('.opt', md).forEach((b) => (b.onclick = () => {
      if (done || b.disabled) return; const o = opts.find((x) => x.k === +b.dataset.k);
      if (o.ok) {
        done = true; b.classList.add('right'); $$('.opt', md).forEach((x) => { if (x !== b) x.classList.add('dim'); x.disabled = true; });
        $('.pair', md).classList.add('linked'); Sound.play('link');
        $('#fb', md).innerHTML = `<div class="fb good">🔗 Souvislost objevena! Teď vidíš, jak spolu tyhle věci souvisí.</div><button class="btn primary big" id="next">Dokončit výpravu 🏁</button>`;
        $('#next', md).onclick = finishMission;
      } else { P.mistakes++; b.classList.add('wrong'); b.disabled = true; Sound.play('bad'); $('#fb', md).innerHTML = '<div class="fb bad">🤏 To nesedí. Zkus to znovu – vzpomeň si, co jsi cestou objevil(a).</div>'; }
    }));
  }
  function finishMission() {
    const m = P.m, stars = P.mistakes === 0 ? 3 : P.mistakes <= 2 ? 2 : 1;
    const prevXp = xp(), prevBadges = BADGES.filter((b) => b[4]()).map((b) => b[0]);
    const prevCross = new Set(crossFound().map((x) => x[0] + x[1]));
    const wasChDone = chDone(m.ch);
    S.done[m.id] = Math.max(S.done[m.id] || 0, stars); save();
    m.steps.forEach((s) => { if (!P.before.has(s.gain)) fresh.add(s.gain); });
    const newCross = crossFound().filter((x) => !prevCross.has(x[0] + x[1]));
    const newBadges = BADGES.filter((b) => b[4]() && !prevBadges.includes(b[0]));
    const gain = xp() - prevXp;
    P.finished = true;
    const ch = chOf(m.ch), chNow = chDone(m.ch);
    const md = missionFrame(`<div class="summary">
      <div class="trophy">🏁</div><h2>Výprava splněna!</h2>
      <div class="big-stars">${[1, 2, 3].map((k) => `<span class="${k <= stars ? 'on' : ''}" style="animation-delay:${k * 0.25}s">★</span>`).join('')}</div>
      <p class="muted">${stars === 3 ? 'Bez jediné chyby – skvělé!' : stars === 2 ? 'Skoro bez chyby!' : 'Zvládnuto! Příště to půjde ještě líp.'} ${gain > 0 ? `<b class="gold">+${gain} bodů</b>` : ''}</p>
      <div class="card"><b>Co teď víš</b><ul>${m.sum.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="gained">${m.steps.map((s) => { const c = C.CONCEPTS[s.gain]; return `<span class="gchip" style="--c:${C.LENSES[c.l].c}">${c.e} ${esc(c.n)}</span>`; }).join('')}</div>
      ${newCross.length ? `<div class="card cross-new"><b>🌟 Nové souvislosti napříč světem!</b><ul>${newCross.map((x) => `<li>${C.CONCEPTS[x[0]].e} ${esc(C.CONCEPTS[x[0]].n)} ↔ ${C.CONCEPTS[x[1]].e} ${esc(C.CONCEPTS[x[1]].n)}<small>${esc(x[2])}</small></li>`).join('')}</ul></div>` : ''}
      ${newBadges.length ? `<div class="card badge-new"><b>🏅 Nový odznak!</b><div class="badges">${newBadges.map((b) => `<div class="badge on"><span>${b[1]}</span><b>${esc(b[2])}</b></div>`).join('')}</div></div>` : ''}
      ${chNow && !wasChDone ? `<div class="card checkpoint"><b>🏕️ Kapitola ${ch.id} je hotová!</b><p>Teď přichází <b>zastávka ve třídě: ${esc(ch.checkpoint.t)}</b> Probereme ji společně a dostaneš kód k další kapitole.</p></div>` : ''}
      ${newBadges.some((b) => b[0] === 'mistr') ? '<div class="card checkpoint"><b>🏆 Splnil(a) jsi všechny dostupné výpravy!</b><p>V Profilu si můžeš vytvořit certifikát.</p></div>' : ''}
      <div class="row"><button class="btn" id="to-globe">🌍 Na glóbus</button><button class="btn primary" id="to-map">🕸️ Mapa souvislostí</button></div></div>`, m.steps.length + 1);
    Sound.play('win'); if (newCross.length) setTimeout(() => Sound.play('link'), 900);
    confetti(md);
    $('#to-globe', md).onclick = () => { closeModal(); setTab('globe'); P = null; refresh(); };
    $('#to-map', md).onclick = () => { closeModal(); P = null; refresh(); setTab('map'); };
    refresh();
  }
  function confetti(root) {
    const box = document.createElement('div'); box.className = 'confetti';
    const cols = ['#ffcf4a', '#4aa8ff', '#34c27a', '#ff7aa8', '#b48cff'];
    for (let i = 0; i < 40; i++) { const s = document.createElement('i'); s.style.left = Math.random() * 100 + '%'; s.style.background = cols[i % cols.length]; s.style.animationDelay = Math.random() * 0.6 + 's'; s.style.transform = `rotate(${Math.random() * 360}deg)`; box.appendChild(s); }
    root.appendChild(box); setTimeout(() => box.remove(), 3500);
  }

  /* ---------- certifikát ---------- */
  function certInfo() {
    const arcs = []; crossFound().forEach((x) => { const a = conceptMission(x[0]), b = conceptMission(x[1]); if (a && b && a !== b) arcs.push({ from: [a.lon, a.lat], to: [b.lon, b.lat] }); });
    const d = new Date();
    return { name: S.name, missions: PLAY.filter((m) => S.done[m.id]).length, concepts: knownConcepts().size, links: crossFound().length, stars: Object.values(S.done).reduce((a, b) => a + b, 0), chapters: new Set(PLAY.map((m) => m.ch)).size, rank: rank(xp()).r[1], school: SCHOOL, date: `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`, arcs };
  }
  function showCertificate() {
    const cv = Cert.make(certInfo()), url = cv.toDataURL('image/png');
    const m = openModal(`<div class="dialog cert-dlg"><h3>🏆 Tvůj certifikát</h3><img id="cert-img" src="${url}" alt="Certifikát"><div class="row"><a class="btn primary" id="cert-dl" download="certifikat-${esc(S.name.replace(/[^\w\u00C0-\u017F-]+/g, '_'))}.png" href="${url}">⬇️ Stáhnout PNG</a><button class="btn" id="cert-print">🖨️ Vytisknout</button><button class="btn" id="cert-x">Zavřít</button></div></div>`, 'center');
    $('#cert-x', m).onclick = closeModal;
    $('#cert-print', m).onclick = () => { document.body.classList.add('printing'); setTimeout(() => { window.print(); setTimeout(() => document.body.classList.remove('printing'), 500); }, 100); };
    Sound.play('win');
    return url;
  }

  /* ---------- ostatní ---------- */
  function toggleMute() { S.muted = !S.muted; Sound.setMuted(S.muted); save(); renderTop(); if (tab === 'profile') renderPanel(); if (!S.muted) Sound.play('tap'); }
  function fullscreen() {
    const d = document, el = d.documentElement;
    const isFs = d.fullscreenElement || d.webkitFullscreenElement;
    if (isFs) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) { try { const p = req.call(el); if (p && p.catch) p.catch(() => fsHint()); } catch (e) { fsHint(); } } else fsHint();
  }
  function fsHint() { openModal(`<div class="dialog"><h3>Celá obrazovka</h3><p>Na iPhonu to Safari tlačítkem neumí. Klepni na <b>Sdílet ⬆️ → Přidat na plochu</b>. Hra se pak spustí z plochy přes celý displej a bude fungovat i bez internetu.</p><button class="btn primary" id="fs-ok">Rozumím</button></div>`, 'center'); $('#fs-ok').onclick = closeModal; }

  function onCountry(f) {
    if (!f) return;
    S.explored = S.explored || [];
    if (!S.explored.includes(f.properties.n)) { S.explored.push(f.properties.n); save(); renderTop(); if (S.explored.length === 10) toast('🔭 Odznak <b>Zvědavec</b> – prozkoumal(a) jsi 10 zemí!', 'good'); }
    Sound.play('tap');
  }

  async function init() {
    S = await window.SaveStore.load();
    if (S) S = { ...fresh0(), ...S };
    Sound.setMuted(S ? S.muted : false);
    Globe.init({ onMarker: missionSheet, onCountry });
    $('#continents').addEventListener('click', (e) => { const b = e.target.closest('.cont'); if (b) continentSheet(b.dataset.k); });
    $$('#nav button').forEach((b) => (b.onclick = () => { Sound.play('tap'); setTab(b.dataset.tab === tab && tab !== 'globe' ? 'globe' : b.dataset.tab); }));
    $('#panel-close').onclick = () => setTab('globe');
    $('#btn-home').onclick = () => setTab('globe');
    $('#rank-chip').onclick = () => setTab('profile');
    $('#btn-mute').onclick = toggleMute;
    $('#btn-fs').onclick = fullscreen;
    document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (document.querySelector('.confirm-layer')) return document.querySelector('.confirm-layer').remove(); if ($('#sheet').classList.contains('in')) return closeSheet(); if (tab !== 'globe' && $('#modal').classList.contains('hidden')) setTab('globe'); });
    document.addEventListener('gesturestart', (e) => e.preventDefault());
    document.addEventListener('dblclick', (e) => e.preventDefault());
    if (!S) { S = fresh0(); refresh(); S = null; onboarding(false); }
    else refresh();
    const mk = location.hash.match(/kod=([0-9A-Za-z-]+)/);
    if (mk) setTimeout(() => { if (!S) S = fresh0(); askImport(mk[1]); }, 400);
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
    // testovací háčky
    window.__svv = {
      get state() { return S; }, Globe, MS, PLAY,
      complete(id, stars) { S.done[id] = stars || 3; save(); refresh(); },
      completeAll() { PLAY.forEach((m) => (S.done[m.id] = 3)); S.unlocked = Math.max(S.unlocked, Math.max(...PLAY.map((m) => m.ch))); save(); refresh(); },
      certificate: showCertificate, code: () => ProgressCode.encode(S, MS), tryCode, setTab, crossFound: () => crossFound().length
    };
  }
  init();
})();
