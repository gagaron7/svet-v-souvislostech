/* Svět v souvislostech: Výprava – beta. Hlavní obrazovka, příběh, kapitoly, síť, profil.
   Fakta jsou jen v js/kapitoly/*.js. Tento soubor nepřidává žádná čísla. */
(function () {
  const U = window.UI, C = window.CONTENT, I = window.Icons, esc = U.esc, ic = U.ic;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const TMA = new URLSearchParams(location.search).get('svet') === 'tma';
  const MS = C.MISSIONS, CH = C.CHAPTERS, HOME = [C.HOME.lon, C.HOME.lat];
  const byId = (id) => MS.find((m) => m.id === id);
  let S = null, dock = null, noraBox = null, lastRank = null, activeMission = null;

  /* ---------- sdílené pro přehrávač ---------- */
  const G = window.G = {
    get S() { return S; }, globe: window.Globe, tma: TMA,
    save() { if (TMA) S.lights = window.Globe.getLightState(); window.SaveStore.save(S); paintHud(); },
    tx(s) {
      const g = S ? S.gender : 'n';
      return String(s == null ? '' : s)
        .replace(/sám\{a2\}/g, g === 'f' ? 'sama' : g === 'm' ? 'sám' : 'sám/sama')
        .replace(/\{a3\}/g, g === 'f' ? 'yně' : g === 'm' ? '' : '(yně)')
        .replace(/\{a2\}/g, g === 'f' ? 'a' : g === 'm' ? '' : '(a)')
        .replace(/\{a\}/g, g === 'f' ? 'a' : g === 'm' ? '' : '(a)');
    },
    sound(n) { if (!S || !S.muted) window.Sound.play(n); },
    gain(id) { if (!C.CONCEPTS[id]) return false; const f = !S.concepts[id]; S.concepts[id] = 1; return f; },
    log(kind, m, step, deep, lvl) { if (kind === 'easy' && G._easyLogged && G._easyLogged[m.id + step]) return; if (kind === 'easy') (G._easyLogged = G._easyLogged || {})[m.id + step] = 1; window.DataStore.hint({ pupil: S.name || '(bez jména)', mission: m.id, ch: m.ch, step: step + 1, deep: !!deep, kind, level: lvl || null, mode: S.level }); },
    report, speak, canSpeak, afterMission, myConcepts,
    setActiveMission(m) { activeMission = m || null; paintHud(); },
    compass(trait, pts, note) {
      if (!S) return;
      S.compass = S.compass || { zvedavost: 0, souvislosti: 0, argumentace: 0, otevrenost: 0 };
      if (trait && trait in S.compass) S.compass[trait] = (S.compass[trait] || 0) + (pts || 1);
      if (note) { S.journal = S.journal || []; S.journal.unshift({ ts: Date.now(), trait: trait || 'zvedavost', text: note }); if (S.journal.length > 40) S.journal.length = 40; }
      G.save();
      if (S.name) try { window.DataStore.compass({ pupil: S.name, trait, pts: pts || 1, note: note || '', totals: { ...S.compass }, stats: { lupa: Object.keys(S.lupa || {}).length, rozcesti: Object.keys(S.rozcesti || {}).length, vyzvy: S.vyzvy || 0, media: Object.keys(S.mediaLab || {}).length, args: Object.keys(S.args || {}).length } }); } catch (e) {}
    }
  };

  /* ---------- pomocné ---------- */
  const chOf = (m) => CH[m.ch - 1];
  const stations = (ch) => ch.missions.map(byId).filter((m) => !m.final);
  const finalOf = (ch) => ch.missions.map(byId).find((m) => m.final);
  const doneCount = (ch) => stations(ch).filter((m) => S.done[m.id]).length;
  // Plán: 'hodiny' = kapitola na dvě vyučovací hodiny (2 mise + Křižovatka | zbytek + brífink), 'kratky' = jen 3 mise
  const hodiny = () => !S || S.plan !== 'kratky';
  const need = (ch) => hodiny() ? stations(ch).length : Math.min(3, stations(ch).length);   // kolik stanovišť je povinných
  const xrNeed = (ch) => Math.min(hodiny() ? 2 : 3, stations(ch).length);
  const xrOpen = (ch) => doneCount(ch) >= xrNeed(ch);
  const finalOpen = (ch) => doneCount(ch) >= need(ch);
  const coreDone = (ch) => doneCount(ch) >= need(ch) && !!S.xr[ch.id];
  const chDone = (ch) => coreDone(ch) && (!finalOf(ch) || S.done[finalOf(ch).id]);
  const lessonOfM = (m) => { const ch = chOf(m); return m.final || stations(ch).indexOf(m) >= xrNeed(ch) ? 2 : 1; };
  const lessonOf = (ch) => (S.xr[ch.id] ? 2 : 1);
  const xrLeft = (ch) => ch.xr.filter((p) => C.CONCEPTS[p[0]] && C.CONCEPTS[p[1]] && !(S.links && S.links[p[0] + '|' + p[1]]));
  function xrPairs(ch) {   // 1. hodina: jen spojnice z pojmů, které už hráč zná
    if (S.xr[ch.id]) return xrLeft(ch).length ? xrLeft(ch) : ch.xr;
    if (!hodiny()) return ch.xr;
    const known = ch.xr.filter((p) => S.concepts[p[0]] && S.concepts[p[1]]);
    return known.length ? known : ch.xr;
  }
  const lights = () => Object.keys(S.concepts).length + Object.keys(S.xr).length * 3 + Object.keys(S.deep).length;
  const RANK_F = { 'Cestovatel': 'Cestovatelka', 'Analytik': 'Analytička', 'Terénní analytik': 'Terénní analytička', 'Koordinátor': 'Koordinátorka', 'Kartograf souvislostí': 'Kartografka souvislostí' };
  const rankName = (n) => (S && S.gender === 'f' && RANK_F[n]) || n;
  const svetel = (p) => p + (p === 1 ? ' světlo' : p >= 2 && p <= 4 ? ' světla' : ' světel');
  function rank() { const p = lights(); let r = C.RANKS[0], nx = null; for (const x of C.RANKS) { if (p >= x[0]) r = x; else { nx = x; break; } } return { name: rankName(r[1]), icon: r[2], pct: nx ? Math.round(((p - r[0]) / (nx[0] - r[0])) * 100) : 100, points: svetel(p), next: nx }; }
  function curChapter() { for (let i = 0; i < S.unlocked; i++) if (!chDone(CH[i])) return CH[i]; return CH[Math.min(S.unlocked, CH.length) - 1]; }
  function myConcepts(n) { const ids = Object.keys(S.concepts); const xr = CH.flatMap((c) => c.xr.flatMap((p) => [p[0], p[1]])).filter((id) => S.concepts[id]); return [...new Set(xr.concat(ids))].slice(0, n).map((id) => C.CONCEPTS[id]); }
  function hashCode(s) { let x = 2166136261; for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619) >>> 0; } return x.toString(36); }

  /* ---------- hlas ---------- */
  function csVoice() { try { return speechSynthesis.getVoices().find((v) => /^cs/i.test(v.lang)); } catch (e) { return null; } }
  function canSpeak() { return 'speechSynthesis' in window && !!csVoice(); }
  function speak(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'cs-CZ'; u.voice = csVoice(); u.rate = 0.95; speechSynthesis.speak(u); } catch (e) {} }

  /* ---------- kostra obrazovky ---------- */
  function shell() {
    document.body.className = 'sv sv-game' + (TMA ? ' is-tma' : '');
    const app = U.el('<div class="sv-app"><div id="globe-wrap" class="gw"><canvas></canvas><div class="g-markers" id="markers"></div><div class="g-tip hidden" id="country-tip"></div><div class="g-ctrl">' + '<button class="sv-iconbtn" data-g="in" aria-label="Přiblížit">' + ic('plus', 20) + '</button><button class="sv-iconbtn" data-g="out" aria-label="Oddálit">' + ic('minus', 20) + '</button><button class="sv-iconbtn" data-g="home" aria-label="Celá Země">' + ic('target', 20) + '</button></div></div><div class="g-layers" role="group" aria-label="Vrstvy glóbu"><button type="button" class="gl-b is-on" data-l="trasa">Trasa</button><button type="button" class="gl-b" data-l="tepny">Tepny</button><button type="button" class="gl-b" data-l="podnebi">Podnebí</button></div><div class="g-art-bar" hidden></div><div class="hudw"></div><div class="nora-bar"><div class="nb-say"></div><div class="nb-act"></div></div><div class="net" hidden></div></div>');
    document.body.innerHTML = ''; document.body.appendChild(app);
    noraBox = $('.nb-say', app);
    noraBox.addEventListener('click', (e) => { if (e.target.closest('.sv-avatar')) $('.nora-bar').classList.toggle('is-min'); });
    dock = U.dock({ items: [{ id: 'globe', icon: 'globe', label: 'Glóbus' }, { id: 'ch', icon: 'atlas', label: 'Kapitoly' }, { id: 'net', icon: 'network', label: 'Síť' }, { id: 'me', icon: 'profile', label: 'Profil' }], active: 'globe', onSelect: tab });
    app.appendChild(dock.el);
    window.Globe.init({ wrap: $('#globe-wrap'), mode: TMA ? 'tma' : 'svet', onMarker: onMarker, onCountry: onGlobeLupa });
    if (TMA) { $('.g-layers').hidden = true; }
    else {
      const arts = (window.Expedice && window.Expedice.arteries()) || [];
      const bar = $('.g-art-bar');
      bar.innerHTML = arts.map((a) => '<button type="button" class="art-c" data-aid="' + a.id + '"><i style="background:' + a.color + '"></i><span>' + esc(a.name) + '</span></button>').join('');
      $$('.art-c', bar).forEach((b) => {
        b.onclick = () => {
          const a = arts.find((x) => x.id === b.dataset.aid); if (!a) return;
          G.sound('lupa');
          window.Globe.flyTo(a.focus[0], a.focus[1], 1.45, 950);
          $('.nora-bar').classList.add('is-on'); $('.nora-bar').classList.remove('is-min');
          const n = U.narrator.say(noraBox, { name: 'Emil', glyph: 'E', text: a.fact, accent: a.color || 'var(--sv-tide)', speed: 14 });
          const bub = n.el.querySelector('.sv-bubble');
          if (bub) bub.insertBefore(U.el('<div class="lupa-tag"><b>' + esc(a.name) + '</b><span>Tepna světa</span></div>'), bub.firstChild);
          const acts = $('.nb-act');
          acts.innerHTML = U.btn({ label: 'Zavřít', kind: 'soft', small: true, cls: 'nb-close' });
          $('.nb-close', acts).onclick = () => { n.skip(); hush(); };
        };
      });
      $$('.g-layers .gl-b').forEach((b) => {
        b.onclick = () => {
          const lv = b.dataset.l;
          $$('.g-layers .gl-b').forEach((x) => x.classList.toggle('is-on', x === b));
          window.Globe.setLayer(lv, lv === 'tepny' ? arts : null);
          bar.hidden = lv !== 'tepny';
          G.sound('tap');
          if (lv === 'podnebi') U.toast('Podnebné pásy: rovník, obratníky a polární kruhy', { icon: 'globe', ms: 2600 });
          else if (lv === 'tepny') U.toast('Tepny světa: klepni na trasu dole a Emil ji vysvětlí', { icon: 'thread', ms: 2600 });
        };
      });
    }
    paintHud(); dayChip();
  }
  function dayChip() {
    if (TMA || !S || !S.onboard || document.querySelector('.day-chip')) return;
    const Q = ['Kudy asi putuje kapka vody z tvého kohoutku, než doteče do moře?', 'Ze kolika světadílů pochází tvoje dnešní snídaně?', 'Proč na rovníku není zima, ale na pólech ano?', 'Která řeka teče nejblíž tvé škole — a kam?', 'Co by se změnilo, kdyby Země přestala mít led na pólech?', 'Proč většina velkých měst vznikla u vody?', 'Odkud mohl přijet tvůj mobil, než se dostal k tobě?'];
    const d = new Date(), key = d.toISOString().slice(0, 10);
    try { if (localStorage.getItem('svv-day') === key) return; } catch (e) {}
    const q = Q[(d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()) % Q.length];
    const c = U.el('<button type="button" class="day-chip" aria-label="Otázka dne od Emila, klepnutím zavřít"><b>Emil · otázka dne</b><span>' + q + '</span><i>×</i></button>');
    c.onclick = () => { try { localStorage.setItem('svv-day', key); } catch (e) {} c.classList.add('out'); setTimeout(() => c.remove(), 300); };
    $('.sv-app').appendChild(c);
  }
  function paintHud() {
    const w = $('.hudw'); if (!w || !S) return;
    const r = rank(), ch = activeMission ? chOf(activeMission) : curChapter();
    w.innerHTML = U.hud({ eyebrow: TMA ? 'Svět ve tmě · Kapitola ' + ch.id : 'Kapitola ' + ch.id + (hodiny() && !chDone(ch) ? ' · Hodina ' + lessonOf(ch) + '/2' : ' · ' + ch.t), title: 'Svět v souvislostech', rank: r, buttons: (TMA ? [] : [{ id: 'b-vyz', icon: 'target', label: 'Výzva na glóbu' }, { id: 'b-dnk', icon: 'journal', label: 'Deník expedice' }]).concat([{ id: 'b-snd', icon: S.muted ? 'mute' : 'sound', label: S.muted ? 'Zapnout zvuk' : 'Vypnout zvuk' }, { id: 'b-fs', icon: 'fullscreen', label: 'Celá obrazovka' }]) });
    $('.sv-rank', w).onclick = () => { dock.set('me'); tab('me'); };
    if ($('.sv-hud__name', w)) { $('.sv-hud__name', w).style.cursor = 'pointer'; $('.sv-hud__name', w).onclick = () => { dock.set('ch'); tab('ch'); }; }
    if ($('#b-vyz', w)) $('#b-vyz', w).onclick = () => startChallenge();
    if ($('#b-dnk', w)) $('#b-dnk', w).onclick = () => openJournal('lupa');
    $('#b-snd', w).onclick = () => { S.muted = !S.muted; window.Sound.setMuted(S.muted); G.save(); };
    $('#b-fs', w).onclick = () => { const d = document; if (d.fullscreenElement) d.exitFullscreen && d.exitFullscreen(); else d.documentElement.requestFullscreen && d.documentElement.requestFullscreen().catch(() => {}); };
    if (lastRank && lastRank !== r.name) U.toast('Nová role: ' + r.name, { icon: r.icon, ms: 3200 });
    lastRank = r.name;
  }
  function say(text, act, opt) {
    opt = opt || {};
    $('.nora-bar').classList.add('is-on'); $('.nora-bar').classList.remove('is-min');
    const n = U.narrator.say(noraBox, { name: opt.zk ? 'Klamná zkratka' : 'Emil', glyph: opt.zk ? '?' : 'E', text: G.tx(text), accent: opt.zk ? '#8b97a0' : 'var(--sv-ember)', speed: 16 });
    $('.nb-act').innerHTML = act ? U.btn({ label: act.label, icon: act.icon || 'next', kind: act.kind || 'ember', small: true, cls: 'nb-go' }) : '';
    if (act) $('.nb-go').onclick = () => { n.skip(); act.fn(); };
    return n;
  }
  function onGlobeLupa(f, p, sea) {
    if (TMA || activeMission || !S || !S.onboard) return;
    if ($('.net') && !$('.net').hidden) return;
    if (document.querySelector('.sv-sheet, .sv-modal')) return;
    const item = window.Expedice && window.Expedice.lupa(f, sea);
    if (!item) return;
    S.lupa = S.lupa || {};
    const fresh = !S.lupa[item.key];
    if (fresh) {
      S.lupa[item.key] = 1;
      G.compass('zvedavost', 1, 'Lupa na glóbu: ' + item.title);
      G.sound('lupa');
    } else { G.sound('tap'); }
    const m = item.mission ? byId(item.mission) : null;
    const mOpen = m && chOf(m) && chOf(m).id <= S.unlocked && (!m.final || finalOpen(chOf(m)));
    $('.nora-bar').classList.add('is-on'); $('.nora-bar').classList.remove('is-min');
    const n = U.narrator.say(noraBox, { name: 'Emil', glyph: 'E', text: item.fact, accent: 'var(--sv-tide)', speed: 15 });
    const bub = n.el.querySelector('.sv-bubble');
    if (bub) {
      const tag = U.el('<div class="lupa-tag"><b>' + esc(item.title) + '</b><span>' + esc(item.sub) + '</span>' + (fresh ? '<i>+1 Zvědavost</i>' : '') + '</div>');
      bub.insertBefore(tag, bub.firstChild);
    }
    const acts = $('.nb-act');
    acts.innerHTML = (mOpen ? U.btn({ label: 'Přejít na výpravu', icon: 'next', kind: 'ember', small: true, cls: 'nb-go' }) : '') +
      U.btn({ label: 'Zavřít', kind: 'soft', small: true, cls: 'nb-close' });
    if (mOpen) $('.nb-go', acts).onclick = () => { n.skip(); focus(m); };
    $('.nb-close', acts).onclick = () => { n.skip(); hush(); };
  }

  function hush() { $('.nora-bar').classList.remove('is-on'); }

  /* ---------- glóbus: značky, nitě, světlo ---------- */
  function paintMarkers() {
    const list = [];
    for (let i = 0; i < Math.min(S.unlocked, CH.length); i++) {
      const ch = CH[i];
      for (const m of ch.missions.map(byId)) {
        const locked = m.final && !finalOpen(ch);
        const dot = ch !== curChapter();
        list.push({ id: m.id, label: m.t, color: ch.color, icon: dot ? '' : ic(m.icon || U.lensIcon(m.lens), 18), lon: m.lon, lat: m.lat, small: dot, cls: dot ? 'dot' + (S.deep[m.id] ? ' deep' : '') : (S.done[m.id] ? 'done' : locked ? 'locked' : 'avail') + (S.deep[m.id] ? ' deep' : '') });
      }
      if (ch.xr.length && !(ch !== curChapter() && S.xr[ch.id])) list.push({ id: 'xr:' + ch.id, label: 'Křižovatka – kapitola ' + ch.id, color: 'var(--sv-sand)', icon: ic('network', 18), lon: ch.lon, lat: ch.lat, cls: 'xr ' + (S.xr[ch.id] ? (xrLeft(ch).length ? 'done avail' : 'done') : xrOpen(ch) ? 'avail' : 'locked') });
    }
    list.push({ id: 'home', label: 'Česko – start expedice', color: 'var(--sv-ember)', icon: ic('compass', 14), lon: HOME[0], lat: HOME[1], small: true, cls: 'home' });
    window.Globe.setMarkers(list);
  }
  function arcs() {
    const out = [];
    let last = HOME;
    for (const ch of CH) {
      for (const m of stations(ch)) {
        if (!S.done[m.id]) continue;
        out.push({ key: 'm:' + m.id, from: last, to: [m.lon, m.lat], instant: G._instant });
        last = [m.lon, m.lat];
      }
      if (S.xr[ch.id]) {
        const where = (cid) => MS.find((m) => m.steps.some((s) => s.gain === cid));
        ch.xr.forEach((p, k) => { const a = where(p[0]), b = where(p[1]); if (a && b && a !== b) out.push({ key: 'x:' + ch.id + ':' + k, from: [a.lon, a.lat], to: [b.lon, b.lat], gold: true, instant: G._instant }); });
      }
    }
    // Jemný tečkovaný náhled příštího úseku expedice (80 Days styl)
    const ch = curChapter();
    const nextM = stations(ch).find((m) => !S.done[m.id]);
    if (nextM) out.push({ key: 'next:' + nextM.id, from: last, to: [nextM.lon, nextM.lat], preview: true, instant: true });
    return out;
  }
  const amb = () => Math.min(0.9, 0.06 + (Object.keys(S.done).length / MS.length) * 0.8);
  function lightMission(m, instant) { window.Globe.lightUp({ id: m.id, lon: m.lon, lat: m.lat, radius: (m.light && m.light.r) || 10, countries: (m.light && m.light.countries) || [], oceans: (m.light && m.light.oceans) || [], ambient: amb(), dur: instant ? 1 : undefined, flash: !instant }); }
  function lightChapter(ch, instant) { window.Globe.lightUp({ id: 'ch' + ch.id, lon: ch.lon, lat: ch.lat, radius: 26, continents: ch.light.continents, oceans: ch.light.oceans, ambient: amb(), dur: instant ? 1 : undefined, flash: !instant }); }
  function rebuildLights() {
    window.Globe.resetLights(); window.Globe.setStation({ lon: HOME[0], lat: HOME[1], radius: 3.5 });
    MS.forEach((m) => { if (S.done[m.id] && !m.final) lightMission(m, true); });
    CH.forEach((ch) => { if (S.xr[ch.id]) lightChapter(ch, true); });
    if (S.finale) window.Globe.sunrise(15, 30, 1);
    setTimeout(() => { dayChip(); routeChip(); }, 1500);
  }
  function world(instant) {
    if (TMA) { window.Globe.setArcs([]); return; }
    G._instant = !!instant; window.Globe.setArcs(arcs()); G._instant = false;
  }

  /* ---------- průvodce: co dál ---------- */
  function guide() {
    if (Player.open) return;
    const ch = curChapter(), st = stations(ch), left = st.filter((m) => !S.done[m.id]);
    paintMarkers();
    if (chDone(ch) && ch.id === CH.length) return say(TMA ? (ch.tma.end || ch.nora.end) : ch.nora.end, { label: 'Certifikát', icon: 'medal', fn: () => { dock.set('me'); tab('me'); } });
    if (chDone(ch)) return say('Kapitola je hotová. Teď brífink ve třídě a kód od vedoucího výpravy.', { label: 'Brífink a kód', icon: 'people', fn: () => brief(ch) });
    if (left.length === st.length) return say(TMA ? ch.tma.start : ch.nora.start, { label: 'Další signál', icon: 'pin', fn: () => focus(left[0]) });
    if (left.length && !xrOpen(ch)) return say((hodiny() ? 'Hodina 1. ' : '') + 'Signál čeká: ' + left[0].place + '. Klepni na blikající místo na glóbu.', { label: 'Ukaž mi ho', icon: 'pin', fn: () => focus(left[0]) });
    if (!S.xr[ch.id]) return say('Křižovatka je otevřená. Tam se pojmy z různých míst spojí do jedné sítě.' + (hodiny() ? ' Pak je hodina 1 hotová.' : left.length ? ' Zbylé stanoviště můžeš dohrát kdykoli.' : ''), { label: 'Na Křižovatku', icon: 'network', fn: () => startCross(ch) });
    if (left.length && doneCount(ch) < need(ch)) return say((hodiny() ? 'Hodina 2. ' : '') + (need(ch) - doneCount(ch) === 1 ? 'Ještě jedno stanoviště: ' : 'Další stanoviště: ') + left[0].place + '.', { label: 'Ukaž mi ho', icon: 'pin', fn: () => focus(left[0]) });
    const f = finalOf(ch); if (f && !S.done[f.id]) return say(ch.nora.before || f.nora, { label: 'Slyšení', icon: 'teacher', fn: () => openMission(f) });
  }
  function focus(m) { window.Globe.flyTo(m.lon, m.lat, 1.8, 1200); setTimeout(() => openMission(m), 900); }

  /* ---------- mise ---------- */
  function onMarker(id) {
    G.sound('tap');
    if (id === 'home') return U.toast('Česko – tady začíná tvoje expedice kolem Země.', { icon: 'compass' });
    if (id.startsWith('xr:')) { const ch = CH[+id.slice(3) - 1]; if (!xrOpen(ch)) return U.toast('Křižovatka se otevře po ' + (xrNeed(ch) === 2 ? 'dvou' : 'třech') + ' stanovištích.', { icon: 'lock' }); if (S.xr[ch.id] && !xrLeft(ch).length) return U.toast('Křižovatka je hotová.', { icon: 'check' }); return startCross(ch); }
    const m = byId(id); if (m) openMission(m);
  }
  function openMission(m) {
    const ch = chOf(m);
    if (m.final && !finalOpen(ch)) return U.toast('Slyšení začne, až dokončíš všechna stanoviště kapitoly.', { icon: 'lock' });
    const lens = C.LENSES[m.lens];
    const done = S.done[m.id], resume = S.prog[m.id];
    const node = U.el('<div class="ms"><p class="ms-place">' + ic('pin', 16) + esc(m.place) + '</p><div class="ms-chips"><span class="sv-chip" style="color:' + lens.c + '">' + ic(lens.icon, 14) + esc(lens.n) + '</span>' + (hodiny() ? '<span class="sv-chip sv-chip--lesson">' + ic('timer', 14) + 'Hodina ' + lessonOfM(m) + '/2</span>' : !m.final && stations(ch).indexOf(m) >= need(ch) ? '<span class="sv-chip">nepovinná</span>' : '') + '<span class="sv-chip">' + ic('thread', 14) + m.steps.length + ' zastávky</span>' + (m.deep.length ? '<span class="sv-chip' + (S.deep[m.id] ? ' sv-chip--moss' : '') + '">' + ic('peak', 14) + (S.deep[m.id] ? 'Vrt hotový' : 'Hloubkový vrt') + '</span>' : '') + (done ? '<span class="sv-chip sv-chip--moss">' + ic('check', 14) + 'Splněno</span>' : '') + '</div><div class="ms-n"></div><div class="ms-lv"><div class="sv-eyebrow">Jak chceš hrát?</div></div><div class="ms-go">' + U.btn({ label: done ? 'Hrát znovu' : resume ? 'Pokračovat' : 'Vyrazit', icon: 'play', kind: 'ember', cls: 'go' }) + (done && m.deep.length && !S.deep[m.id] ? U.btn({ label: 'Hloubkový vrt', icon: 'peak', kind: 'soft', cls: 'go-deep' }) : '') + '</div></div>');
    const lv = U.level({ value: S.level, onChange: (v) => { S.level = v; G.save(); } }); $('.ms-lv', node).appendChild(lv.el);
    const sh = U.sheet.open({ eyebrow: 'Kapitola ' + m.ch + ' · ' + ch.t, title: m.t, node, snap: 'half' });
    U.narrator.say($('.ms-n', node), { name: 'Emil', glyph: 'E', text: G.tx(m.nora), accent: 'var(--sv-ember)', speed: 12 });
    window.Globe.flyTo(m.lon, m.lat, 1.9, 1100);
    $('.go', node).onclick = (e) => { const r = e.currentTarget.getBoundingClientRect(); sh.close(); start(m, {}, { x: r.left + r.width / 2, y: r.top + r.height / 2 }); };
    const d = $('.go-deep', node); if (d) d.onclick = () => { sh.close(); start(m, { deepOnly: true }); };
  }
  async function start(m, opts, from) {
    hush();
    if (TMA && !S.done[m.id] && !m.final) window.Globe.lightUp({ id: 'sig:' + m.id, lon: m.lon, lat: m.lat, radius: 5, flash: false });
    Player.play(m, opts);
  }
  async function afterMission(m, r) {
    paintMarkers();
    if (!r) { guide(); return; }
    const ch = chOf(m);
    if (r.deepOnly) { U.toast('Vrt hotový: zlatý okraj razítka', { icon: 'peak' }); guide(); return; }
    if (m.final) return finale(m);
    if (r.firstTime) {
      window.Globe.flyTo(m.lon, m.lat, 1.5, 900);
      if (TMA) { lightMission(m); G.save(); } else { world(); G.sound('route'); }
      const gained = m.steps.map((s) => C.CONCEPTS[s.gain]).filter(Boolean);
      const a = gained[0], b = gained[gained.length - 1];
      await new Promise((res) => setTimeout(res, 900));
      if (a && b) { const rv = await U.scene.reveal({ a: { icon: C.LENSES[a.l].icon, label: a.n, color: C.LENSES[a.l].c }, b: { icon: C.LENSES[b.l].icon, label: b.n, color: C.LENSES[b.l].c }, title: TMA ? 'Místo se rozsvítilo' : 'Spojnice svítí', text: m.sum[0], points: gained.length, cta: 'Zpět na glóbus', cta2: 'Deník a Kompas' }); if (rv === 'alt') { dock.set('me'); tab('me'); return; } }
      if (xrOpen(ch) && !S.xr[ch.id] && doneCount(ch) === xrNeed(ch)) U.toast('Otevřela se Křižovatka', { icon: 'network', ms: 3000 });
      if (coreDone(ch) && !S.ends[ch.id]) { await chapterEnd(ch); if (!finalOf(ch)) return brief(ch); }
    }
    guide();
  }
  async function startCross(ch) {
    hush();
    await U.scene.mission({ title: 'Křižovatka', eyebrow: 'Kapitola ' + ch.id, sub: 'Znovu napoj atlas', icon: 'network', color: 'var(--sv-sand)', auto: 1600 });
    const first = !S.xr[ch.id];
    const ok = await Player.cross(ch, { pairs: xrPairs(ch) });
    if (!ok) return guide();
    paintMarkers();
    window.Globe.flyTo(ch.lon, ch.lat, 1.1, 1100);
    if (TMA) { lightChapter(ch); G.save(); } else world();
    if (coreDone(ch) && !S.ends[ch.id]) { await chapterEnd(ch); if (!finalOf(ch)) return brief(ch); return guide(); }
    if (first && hodiny() && !coreDone(ch)) {
      const left = stations(ch).filter((m) => !S.done[m.id]);
      const eh = await U.scene.end({ title: 'Hodina 1 je hotová', total: xrNeed(ch) + 1, done: xrNeed(ch) + 1, points: lights(), text: 'Postup je uložený na tomto zařízení. Příště pokračuješ stanovištěm ' + (left[0] ? left[0].place : '') + '.', cta: 'Na glóbus', cta2: 'Deník a Kompas' }); if (eh === 'alt') { dock.set('me'); tab('me'); return; }
      return guide();
    }
    guide();
  }
  async function chapterEnd(ch) {
    if (S.ends[ch.id]) return; S.ends[ch.id] = 1; G.save();
    await new Promise((r) => setTimeout(r, 1300));
    await U.scene.end({ title: ch.t, total: stations(ch).length + 1, done: doneCount(ch) + (S.xr[ch.id] ? 1 : 0), points: lights(), text: 'Revize hypotézy: „' + ch.hyp + '“ – a co jsi zjistil' + G.tx('{a}') + ' ty?', cta: 'Pokračovat' });
    if (ch.nora.confess) await story(ch.nora.confess, 'Emil');
    if (ch.id < CH.length) await story(ch.nora.end, 'Emil');
  }
  function story(text, who) {
    return new Promise((res) => {
      const s = U.el('<div class="sv story story--dock"><div class="story-in"><div class="story-n"></div><div class="story-acts">' +
        U.btn({ label: 'Pokračovat', icon: 'next', kind: 'ember', small: true, cls: 'story-go' }) +
        '<button type="button" class="sv-btn sv-btn--soft sv-btn--sm story-save">' + ic('compass', 16) + '<span>Zapsat do deníku</span></button>' +
        '</div></div></div>');
      document.body.appendChild(s); requestAnimationFrame(() => s.classList.add('is-in'));
      const n = U.narrator.say($('.story-n', s), { name: who || 'Emil', glyph: (who || 'N')[0], text: G.tx(text), accent: 'var(--sv-ember)', speed: 18 });
      const close = () => { n.skip(); s.classList.remove('is-in'); setTimeout(() => { s.remove(); res(); }, 320); };
      $('.story-go', s).onclick = close;
      $('.story-save', s).onclick = () => { G.compass('zvedavost', 1, (who || 'Emil') + ': ' + G.tx(text).slice(0, 90)); U.toast('Zapsáno do deníku výpravy', { icon: 'compass' }); close(); };
    });
  }

  /* ---------- brífink a kódy ---------- */
  const ROLES = [['Zpravodaj/ka', 'shrne mapu kapitoly'], ['Skeptik/čka', 'hledá, co by mohla být polopravda'], ['Obhájce/kyně', 'hájí jedno stanovisko'], ['Cestář/ka', 'sleduje cestu věci po světě na glóbu']];
  function brief(ch) {
    const node = U.el('<div class="br"><p class="sv-body">Brífink je ve třídě se skutečným vedoucím výpravy. Ve dvojicích nebo čtveřicích si rozdělte role:</p><div class="br-roles">' + ROLES.map((r) => '<div><b>' + r[0] + '</b><span>' + r[1] + '</span></div>').join('') + '</div><div class="sv-eyebrow">Otázky</div><ol class="br-q">' + ch.brief.q.map((q) => '<li>' + esc(q) + '</li>').join('') + '</ol><p class="sv-note">Na konci vyberte tři nejdůležitější souvislosti kapitoly.</p>' + (S.xr[ch.id] && xrLeft(ch).length ? '<div class="br-xr"><span class="sv-note">Nepovinné: na Křižovatce zbývá ' + xrLeft(ch).length + ' ' + (xrLeft(ch).length === 1 ? 'spojnice' : xrLeft(ch).length < 5 ? 'spojnice' : 'spojnic') + ' ze 2. hodiny.</span>' + U.btn({ label: 'Dokončit Křižovatku', icon: 'network', kind: 'soft', small: true, cls: 'br-xr-go' }) + '</div>' : '') + (ch.id < CH.length ? '<div class="sv-eyebrow">Kód od vedoucího výpravy</div>' + codeForm() : '') + '</div>');
    const bsh = U.sheet.open({ eyebrow: 'Brífink · Kapitola ' + ch.id, title: ch.brief.t, node, snap: 'full', onClose: () => guide() });
    const xg = $('.br-xr-go', node); if (xg) xg.onclick = () => { bsh.close(); setTimeout(() => startCross(ch), 350); };
    bindCode(node);
  }
  const codeForm = () => '<form class="code" autocomplete="off"><input name="code" maxlength="24" placeholder="Kód" aria-label="Kód od vedoucího výpravy" autocapitalize="characters" spellcheck="false"><button class="sv-btn sv-btn--ember sv-btn--sm" type="submit">' + ic('lock', 18) + '<span>Odemknout</span></button></form>';
  function bindCode(root) {
    $$('form.code', root).forEach((f) => (f.onsubmit = (e) => {
      e.preventDefault();
      if (tryCode(f.code.value)) { f.code.value = ''; U.sheet.close(); }
      else { f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); G.sound('bad'); U.toast('Tenhle kód nesedí. Zkontroluj písmena.', { icon: 'lock' }); }
    }));
  }
  function tryCode(raw) {
    const v = String(raw || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/\s+/g, '');
    if (!v) return false;
    const h = hashCode(v); let to = 0;
    if (h === C.MASTER || h === hashCode('UCITEL')) to = CH.length; else { const ch = CH.find((c) => c.code && c.code === h); if (ch) to = ch.id + 1; }
    if (!to) return false;
    const before = S.unlocked; S.unlocked = Math.max(S.unlocked, to); S.codeUsed = true; G.save(); G.sound('unlock');
    if (S.unlocked > before) setTimeout(() => signal(before, S.unlocked), 420);
    else U.toast('Kapitola už je odemčená.', { icon: 'check' });
    return true;
  }
  async function signal(from, to) {
    hush(); paintMarkers(); paintHud();
    const prev = CH[from - 1], next = CH[to - 1];
    if (to - from === 1 && prev) await story(TMA ? prev.tma.signal : prev.nora.signal, 'Emil');
    else U.toast('Vedoucí výpravy odemkl' + ' kapitoly 1–' + to, { icon: 'teacher', ms: 3000 });
    await U.scene.chapter({ n: next.id, title: next.t, sub: next.sub, color: next.color });
    S.signals[next.id] = 1; G.save();
    window.Globe.flyTo(next.lon, next.lat, 1.2, 1400);
    guide();
  }

  /* ---------- finále ---------- */
  async function finale(m) {
    const first = !S.finale;
    S.finale = S.finale || Date.now(); G.save();
    if (TMA) { window.Globe.sunrise(15, 30, 4800); setTimeout(() => G.save(), 5000); }
    else { world(); window.Globe.flyTo(15, 30, 1, 1600); }
    await new Promise((r) => setTimeout(r, TMA ? 3200 : 1600));
    const ch = chOf(m);
    await U.scene.end({ title: 'Velká mapa souvislostí', total: CH.length, done: CH.filter((c) => S.xr[c.id]).length, points: lights(), text: 'Místo jedné věty jsi ukázal' + G.tx('{a}') + ' mapu. A víš, kam sáhnout nejdřív.', cta: 'Pokračovat' });
    await story(TMA ? (ch.tma.end || ch.nora.end) : ch.nora.end, 'Emil');
    if (first) await story(ch.nora.signal, 'Emil');
    paintMarkers(); paintHud();
    say('Certifikát je připravený v Profilu. Ukazuje tvoji vlastní síť.', { label: 'Certifikát', icon: 'medal', fn: () => { dock.set('me'); tab('me'); } });
  }

  /* ---------- hlášení chyby ---------- */
  function report(ctx) {
    const REASONS = [['nepravdivy', 'Nepravdivý údaj'], ['zastarale', 'Zastaralé'], ['zavadejici', 'Zavádějící'], ['jine', 'Jiné']];
    const node = U.el('<form class="rep" autocomplete="off"><p class="sv-body">Díky, že kontroluješ. Přesně tohle dělají dobří analytici. Hlášení uvidí vyučující.</p><div class="sv-note rep-q">„' + esc(G.tx(ctx.q || '')).slice(0, 220) + '“</div><fieldset><legend class="sv-eyebrow">Co je špatně?</legend><div class="rep-r">' + REASONS.map((r, i) => '<label><input type="radio" name="why" value="' + r[0] + '"' + (i === 0 ? ' checked' : '') + '><span>' + r[1] + '</span></label>').join('') + '</div></fieldset><label class="sv-eyebrow" for="rep-c">Komentář (nepovinné)</label><textarea id="rep-c" name="c" rows="3" maxlength="800" placeholder="Co přesně nesedí?"></textarea><label class="sv-eyebrow" for="rep-s">Zdroj (nepovinné)</label><input id="rep-s" name="s" maxlength="300" placeholder="Odkaz nebo název zdroje"><div class="row">' + U.btn({ label: 'Odeslat hlášení', icon: 'shield', kind: 'ember', attrs: 'type="submit"' }) + '</div></form>');
    const sh = U.sheet.open({ eyebrow: ctx.m.t, title: 'Myslím, že to není správně', node, snap: 'full' });
    node.onsubmit = async (e) => {
      e.preventDefault();
      const f = new FormData(node);
      await window.DataStore.report({ pupil: S.name || '(bez jména)', mission: ctx.m.id, ch: ctx.m.ch, title: ctx.m.t, step: ctx.step + 1, deep: !!ctx.deep, question: G.tx(ctx.q || ''), reason: f.get('why'), comment: String(f.get('c') || '').trim(), source: String(f.get('s') || '').trim(), variant: TMA ? 'B' : 'A' });
      sh.close(); U.toast('Hlášení uloženo. Díky!', { icon: 'check' });
    };
  }

  /* ---------- záložky ---------- */
  /* ---------- v3.3: Deník expedice (Razítka Lupy, Kompas, Souvislosti světa) ---------- */
  /* ---------- v3.4: Zpráva z trasy (80 Days styl rozcestí) ---------- */
  function nextDilemma() {
    const all = (window.Expedice && window.Expedice.dilemmas()) || [];
    const done = (S && S.rozcesti) || {};
    return all.find((d) => d.ch <= (S ? S.unlocked : 1) && !done[d.id]) || null;
  }
  function routeChip() {
    if (TMA || activeMission || !S || !S.onboard) return;
    if (document.querySelector('.route-chip') || document.querySelector('.sv-sheet.is-open')) return;
    const d = nextDilemma(); if (!d) return;
    const c = U.el('<div class="route-chip" role="region" aria-label="Zpráva z trasy">' +
      '<button type="button" class="rc-open">' + ic('say', 15) + '<span><b>Zpráva z trasy</b><small>' + esc(d.who) + ' · ' + esc(d.place) + '</small></span></button>' +
      '<button type="button" class="rc-x" aria-label="Zavřít upozornění">×</button></div>');
    $('.rc-open', c).onclick = () => { c.remove(); openDilemma(d); };
    $('.rc-x', c).onclick = () => { c.classList.add('out'); setTimeout(() => c.remove(), 260); };
    $('.sv-app').appendChild(c);
  }
  function openDilemma(d) {
    if (TMA || !S || !d) return;
    G.sound('page');
    S.rozcesti = S.rozcesti || {};
    const prev = S.rozcesti[d.id];
    const node = U.el('<div class="dil"><div class="dil-say"></div><div class="dil-ch"></div><div class="dil-res" hidden></div></div>');
    U.narrator.say($('.dil-say', node), { name: d.who, glyph: d.who[0], text: G.tx(d.text), accent: d.accent || 'var(--sv-tide)', speed: 15 });
    const chBox = $('.dil-ch', node), resBox = $('.dil-res', node);
    function showRes(opt, fresh) {
      resBox.hidden = false;
      resBox.innerHTML = '<div class="dil-card"><small>' + (fresh ? 'Zapsáno do Deníku · +1 ' + ({ souvislosti: 'Souvislosti', argumentace: 'Argumentace', otevrenost: 'Otevřenost' }[opt.trait] || 'Kompas') : 'Tvoje dřívější volba') + '</small><p>' + esc(opt.res) + '</p>' +
        '<div class="dil-act">' + U.btn({ label: 'Zpět na glóbus', kind: 'ember', small: true, cls: 'dil-ok' }) + '</div></div>';
      $('.dil-ok', resBox).onclick = () => { U.sheet.close(); };
    }
    chBox.innerHTML = d.choices.map((o) =>
      '<button type="button" class="dil-b' + (prev === o.id ? ' is-pick' : '') + '" data-id="' + o.id + '">' + esc(o.label) + '</button>'
    ).join('');
    $$('.dil-b', chBox).forEach((b) => {
      b.onclick = () => {
        const opt = d.choices.find((x) => x.id === b.dataset.id); if (!opt) return;
        $$('.dil-b', chBox).forEach((x) => x.classList.toggle('is-pick', x === b));
        const fresh = !S.rozcesti[d.id];
        S.rozcesti[d.id] = opt.id;
        G.sound('shift');
        if (fresh) G.compass(opt.trait, 1, 'Rozcestí (' + d.place + '): ' + opt.label);
        else G.save();
        showRes(opt, fresh);
      };
    });
    if (prev) { const o = d.choices.find((x) => x.id === prev); if (o) showRes(o, false); }
    U.sheet.open({ eyebrow: 'Zpráva z trasy · ' + d.place, title: d.who + ' má otázku', node, snap: 'full' });
  }

  /* ---------- v3.4: Výzva malého geografa (3 kola přímo na 3D glóbu) ---------- */
  let challengeOn = false;
  function dirHint(from, to) {
    let dl = to[0] - from[0];
    if (dl > 180) dl -= 360;
    if (dl < -180) dl += 360;
    const da = to[1] - from[1];
    const ns = da > 8 ? 'sever' : da < -8 ? 'jih' : '';
    const ew = dl > 10 ? 'východ' : dl < -10 ? 'západ' : '';
    if (ns === 'sever' && ew === 'východ') return 'severovýchod';
    if (ns === 'sever' && ew === 'západ') return 'severozápad';
    if (ns === 'jih' && ew === 'východ') return 'jihovýchod';
    if (ns === 'jih' && ew === 'západ') return 'jihozápad';
    return ns || ew || 'úplně blízko';
  }
  function startChallenge() {
    if (TMA || activeMission || !S || !S.onboard) return;
    U.sheet.close();
    const pool = ((window.Expedice && window.Expedice.challenges()) || []).slice();
    if (pool.length < 3) return;
    // Shuffle deterministically-friendly random 3 rounds
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const rounds = pool.slice(0, 3);
    let idx = 0, misses = 0, hits = 0;
    challengeOn = true;
    G.sound('route');
    window.Globe.flyTo(15, 22, 1.05, 800);

    function stopChallenge(msg) {
      challengeOn = false;
      window.Globe.setTap(null);
      if (msg) U.toast(msg, { icon: 'compass', ms: 2800 });
      hush();
    }
    function paintRound(prefix) {
      const q = rounds[idx];
      $('.nora-bar').classList.add('is-on'); $('.nora-bar').classList.remove('is-min');
      const n = U.narrator.say(noraBox, { name: 'Emil', glyph: 'E', text: (prefix ? prefix + ' ' : '') + q.prompt, accent: 'var(--sv-ember)', speed: 14 });
      const bub = n.el.querySelector('.sv-bubble');
      if (bub) bub.insertBefore(U.el('<div class="vyz-tag"><b>Výzva ' + (idx + 1) + ' / 3</b><span>Klepni na glóbus</span></div>'), bub.firstChild);
      const acts = $('.nb-act');
      acts.innerHTML = (misses >= 2 ? U.btn({ label: 'Ukázat a dál', kind: 'soft', small: true, cls: 'vyz-skip' }) : '') +
        U.btn({ label: 'Ukončit', kind: 'soft', small: true, cls: 'vyz-end' });
      $('.vyz-end', acts).onclick = () => { n.skip(); stopChallenge('Výzva ukončena — glóbus je zase volný.'); };
      if ($('.vyz-skip', acts)) {
        $('.vyz-skip', acts).onclick = () => {
          n.skip();
          const tc = window.Globe.placeCoords(q.target);
          window.Globe.flyToPlace(q.target);
          if (tc) setTimeout(() => window.Globe.pulseLonLat(tc[0], tc[1], 'g-pulse--gold'), 450);
          idx++; misses = 0;
          if (idx >= rounds.length) finishChallenge();
          else setTimeout(() => paintRound('Tady je ' + q.target + '. Další:'), 950);
        };
      }
    }
    function finishChallenge() {
      challengeOn = false;
      window.Globe.setTap(null);
      S.vyzvy = (S.vyzvy || 0) + 1;
      G.sound('win');
      G.compass('souvislosti', 1, 'Výzva na glóbu dokončena (' + hits + '/3)');
      $('.nora-bar').classList.add('is-on');
      U.narrator.say(noraBox, { name: 'Emil', glyph: 'E', text: 'Skvělá orientace! Zvládl' + G.tx('{a}') + ' jsi ' + hits + ' ze 3 kol Výzvy malého geografa (+1 Souvislosti do Kompasu).', accent: 'var(--sv-tide)', speed: 15 });
      const acts = $('.nb-act');
      acts.innerHTML = U.btn({ label: 'Nová výzva', icon: 'target', kind: 'ember', small: true, cls: 'vyz-re' }) +
        U.btn({ label: 'Hotovo', kind: 'soft', small: true, cls: 'vyz-done' });
      $('.vyz-re', acts).onclick = () => startChallenge();
      $('.vyz-done', acts).onclick = () => hush();
    }
    window.Globe.setTap((p, f, sea) => {
      if (!challengeOn) return false;
      const q = rounds[idx];
      const tc = window.Globe.placeCoords(q.target);
      const hitName = (f && f.properties && f.properties.n === q.target) || (sea && sea.n === q.target);
      const hitNear = tc && d3.geoDistance(p, tc) < (sea ? 0.28 : 0.14);
      if (hitName || hitNear) {
        hits++; misses = 0;
        G.sound('good');
        if (tc) window.Globe.pulseLonLat(tc[0], tc[1], 'g-pulse--gold');
        G.compass('zvedavost', 1, 'Výzva trefena: ' + q.target);
        idx++;
        if (idx >= rounds.length) finishChallenge();
        else paintRound('Trefa — ' + q.target + '!');
      } else {
        misses++;
        G.sound('tap');
        const dir = tc ? dirHint(p, tc) : 'jinam';
        const tapped = (f && f.properties && f.properties.n) || (sea && sea.n) || 'tady';
        const hint = dir === 'úplně blízko' ? 'Jsi úplně blízko cíle — zkus klepnout o kousek vedle (' + tapped + ').' : 'Tohle je ' + tapped + '. Zkus to víc na ' + dir + '…';
        paintRound(hint);
      }
      return true;
    });
    paintRound('');
  }

  function openJournal(initialTab) {
    if (TMA || !S) return;
    G.sound('page');
    const lupaAll = (window.Expedice && window.Expedice.lupaList()) || [];
    const lupaFound = S.lupa || {};
    const foundCount = lupaAll.filter((x) => lupaFound[x.key]).length;
    const links = (window.Expedice && window.Expedice.worldLinks()) || [];
    const cp = S.compass || { zvedavost: 0, souvislosti: 0, argumentace: 0, otevrenost: 0 };

    const node = U.el('<div class="dnk"><div class="dnk-tabs" role="tablist">' +
      '<button type="button" class="dnk-t" role="tab" data-tab="lupa">' + ic('search', 15) + '<span>Razítka Lupy</span></button>' +
      '<button type="button" class="dnk-t" role="tab" data-tab="kompas">' + ic('compass', 15) + '<span>Kompas</span></button>' +
      '<button type="button" class="dnk-t" role="tab" data-tab="links">' + ic('thread', 15) + '<span>Souvislosti</span></button>' +
      '<button type="button" class="dnk-t" role="tab" data-tab="media">' + ic('eye', 15) + '<span>Pod lupou</span></button>' +
      '</div><div class="dnk-body"></div></div>');
    const body = $('.dnk-body', node);
    let sh = null;
    let selectedStamp = null;

    function renderLupa() {
      const pct = lupaAll.length ? Math.round((foundCount / lupaAll.length) * 100) : 0;
      const sel = selectedStamp ? lupaAll.find((x) => x.key === selectedStamp) : null;
      body.innerHTML =
        '<div class="dnk-sum"><div><b>' + foundCount + ' / ' + lupaAll.length + ' objeveno</b><span>Klepni na libovolný stát nebo oceán na glóbu a sbírej razítka.</span></div><div class="dnk-bar"><i style="width:' + pct + '%"></i></div></div>' +
        (sel ? '<div class="dnk-detail"><div class="dnk-det-top"><b>' + esc(sel.title) + '</b><small>' + esc(sel.kind) + '</small></div><p>' + esc(sel.fact) + '</p><div class="dnk-det-act">' +
          U.btn({ label: 'Přeletět na glóbu', icon: 'target', kind: 'ember', small: true, cls: 'dnk-fly' }) +
          '<button type="button" class="sv-btn sv-btn--soft sv-btn--sm dnk-det-x"><span>Skrýt</span></button></div></div>' : '') +
        '<div class="dnk-stamps">' + lupaAll.map((it) => {
          const ok = !!lupaFound[it.key];
          const active = selectedStamp === it.key;
          return '<button type="button" class="dnk-st' + (ok ? ' is-ok' : '') + (active ? ' is-sel' : '') + '" data-k="' + esc(it.key) + '"' + (ok ? '' : ' disabled') + '>' +
            ic(ok ? 'pin' : 'lock', 14) + '<span>' + (ok ? esc(it.title) : 'Neobjeveno') + '</span></button>';
        }).join('') + '</div>';
      $$('.dnk-st.is-ok', body).forEach((b) => {
        b.onclick = () => { G.sound('tap'); selectedStamp = b.dataset.k; renderLupa(); };
      });
      if ($('.dnk-fly', body) && sel) {
        $('.dnk-fly', body).onclick = () => {
          G.sound('route');
          U.sheet.close();
          window.Globe.flyToPlace(sel.title);
          setTimeout(() => {
            $('.nora-bar').classList.add('is-on'); $('.nora-bar').classList.remove('is-min');
            const n = U.narrator.say(noraBox, { name: 'Emil', glyph: 'E', text: sel.fact, accent: 'var(--sv-tide)', speed: 15 });
            const bub = n.el.querySelector('.sv-bubble');
            if (bub) bub.insertBefore(U.el('<div class="lupa-tag"><b>' + esc(sel.title) + '</b><span>' + esc(sel.kind) + '</span></div>'), bub.firstChild);
            const acts = $('.nb-act');
            acts.innerHTML = U.btn({ label: 'Zavřít', kind: 'soft', small: true, cls: 'nb-close' });
            $('.nb-close', acts).onclick = () => { n.skip(); hush(); };
          }, 550);
        };
      }
      if ($('.dnk-det-x', body)) $('.dnk-det-x', body).onclick = () => { selectedStamp = null; renderLupa(); };
    }

    function renderKompas() {
      const max = Math.max(5, cp.zvedavost, cp.souvislosti, cp.argumentace, cp.otevrenost);
      const dims = [
        ['Zvědavost', cp.zvedavost, 'var(--sv-tide)', 'Objevování míst v Lupě a rozhovory s místními'],
        ['Souvislosti', cp.souvislosti, 'var(--sv-ember)', 'Propojování příčin a následků po planetě'],
        ['Argumentace', cp.argumentace, 'var(--sv-sand)', 'Ověřování zdrojů a obhajoba vlastního úsudku'],
        ['Otevřenost', cp.otevrenost, 'var(--sv-sage)', 'Poctivé „Zatím nevím“ a naslouchání druhé straně']
      ];
      const sum = cp.zvedavost + cp.souvislosti + cp.argumentace + cp.otevrenost;
      const top = [
        ['zvedavost', 'Táhne tě Zvědavost — rád' + G.tx('{a}') + ' objevuješ místa na glóbu a ptáš se na příběhy za čísly.'],
        ['souvislosti', 'Vidíš svět v souvislostech — sleduješ, jak rozhodnutí na jednom místě ovlivní druhý konec planety.'],
        ['argumentace', 'Stojíš na Argumentaci — nenecháš se nachytat klamnou zkratkou a hledáš důkazy.'],
        ['otevrenost', 'Tvou silou je Otevřenost — umíš poctivě přiznat nejistotu a slyšet obě strany.']
      ].sort((a, b) => (cp[b[0]] || 0) - (cp[a[0]] || 0))[0];
      const refText = sum === 0 ? 'Tvůj kompas zatím čeká na první objevy na glóbu nebo v misích.' : top[1];
      const badges = [
        { name: 'První stopa', ok: foundCount >= 1 || sum >= 1, hint: 'Objev 1 místo v Lupě nebo získej bod v Kompasu' },
        { name: 'Zvědavý cestovatel', ok: foundCount >= 5 || cp.zvedavost >= 5, hint: 'Objev 5 míst na glóbu nebo 5 bodů Zvědavosti' },
        { name: 'Mistr souvislostí', ok: cp.souvislosti >= 3, hint: '3+ body v Souvislostech' },
        { name: 'Poctivý badatel', ok: cp.otevrenost >= 2 || cp.argumentace >= 2, hint: '2+ body v Otevřenosti nebo Argumentaci' }
      ];
      const notes = (S.journal || []).slice(0, 6);
      body.innerHTML =
        '<div class="dnk-dims">' + dims.map(([nm, v, col, d]) =>
          '<div class="cmp-r"><div class="cmp-h"><b>' + nm + '</b><span>' + (v || 0) + '</span></div><div class="cmp-bar"><i style="width:' + Math.round(((v || 0) / max) * 100) + '%;background:' + col + '"></i></div><small>' + d + '</small></div>'
        ).join('') + '</div>' +
        '<p class="cmp-ref">' + refText + '</p>' +
        '<div class="sv-eyebrow" style="margin-top:12px">' + ic('medal', 14) + 'Milníky expedice</div>' +
        '<div class="dnk-badges">' + badges.map((b) =>
          '<div class="dnk-bg' + (b.ok ? ' is-ok' : '') + '">' + ic(b.ok ? 'medal' : 'lock', 16) + '<div><b>' + b.name + '</b><small>' + b.hint + '</small></div></div>'
        ).join('') + '</div>' +
        '<div class="sv-eyebrow" style="margin-top:14px">' + ic('spark', 14) + 'Stavitel argumentu (Můj argument)</div>' +
        '<div class="arg-box"></div>' +
        '<div class="sv-eyebrow" style="margin-top:12px">' + ic('say', 14) + 'Zprávy z trasy</div>' +
        '<div class="dnk-dils">' + ((window.Expedice && window.Expedice.dilemmas()) || []).filter((d) => d.ch <= S.unlocked).map((d) => {
          const done = S.rozcesti && S.rozcesti[d.id];
          return '<button type="button" class="dnk-dil' + (done ? ' is-ok' : '') + '" data-did="' + d.id + '">' + ic(done ? 'check' : 'say', 14) + '<span><b>' + esc(d.place) + '</b><small>' + esc(d.who) + (done ? ' · vyřešeno' : ' · nové rozcestí') + '</small></span></button>';
        }).join('') + '</div>' +
        '<div class="sv-eyebrow" style="margin-top:12px">' + ic('journal', 14) + 'Zápisky z cesty</div>' +
        (notes.length ? '<ul class="dnk-notes">' + notes.map((n) => '<li>' + esc(n.text) + '</li>').join('') + '</ul>' : '<p class="sv-note">Zatím žádné zápisky — objev první místo v Lupě nebo splň úkol v misi.</p>');
      const argHost = $('.arg-box', body);
      const topics = (window.Expedice && window.Expedice.argTopics()) || [];
      S.args = S.args || {};
      let argTid = topics[0] ? topics[0].id : null;
      let argClaim = '', argEv = [], argCounter = '';
      function paintArg() {
        if (!argHost || !topics.length) return;
        const tp = topics.find((x) => x.id === argTid) || topics[0];
        const saved = S.args[tp.id];
        if (!argClaim) argClaim = (saved && saved.claim) || tp.claims[0];
        if (!argEv.length) argEv = (saved && saved.ev && saved.ev.slice()) || [tp.evidence[0]];
        if (!argCounter) argCounter = (saved && saved.counter) || tp.counters[0];
        argHost.innerHTML =
          '<div class="arg-tops">' + topics.map((t) => '<button type="button" class="arg-tp' + (t.id === tp.id ? ' is-on' : '') + (S.args[t.id] ? ' is-done' : '') + '" data-tid="' + t.id + '">' + esc(t.short) + '</button>').join('') + '</div>' +
          '<div class="arg-step"><small>1. Tvrzení (vyber nebo uprav vlastní větou)</small><div class="arg-opts">' +
            tp.claims.map((c, i) => '<button type="button" class="arg-o' + (argClaim === c ? ' is-on' : '') + '" data-ac="' + i + '">' + esc(c) + '</button>').join('') +
          '</div><input type="text" class="arg-in" maxlength="160" placeholder="Nebo napiš vlastní krátké tvrzení…" value="' + esc(argClaim) + '"></div>' +
          '<div class="arg-step"><small>2. Důkaz z expedice (vyber 1–2 fakta)</small><div class="arg-chips">' +
            tp.evidence.map((e, i) => '<button type="button" class="arg-ch' + (argEv.includes(e) ? ' is-on' : '') + '" data-ae="' + i + '">' + esc(e) + '</button>').join('') +
          '</div></div>' +
          '<div class="arg-step"><small>3. Druhá strana nebo otevřená otázka</small><div class="arg-opts">' +
            tp.counters.map((q, i) => '<button type="button" class="arg-o' + (argCounter === q ? ' is-on' : '') + '" data-aq="' + i + '">' + esc(q) + '</button>').join('') +
          '</div></div>' +
          '<div class="arg-go">' + U.btn({ label: saved ? 'Aktualizovat argument' : 'Složit a uložit argument', icon: 'check', kind: 'ember', small: true, cls: 'arg-save' }) + '</div>' +
          (saved ? '<div class="arg-card"><small>Uložený argument · ' + esc(tp.title) + '</small><p><b>Tvrzení:</b> ' + esc(saved.claim) + '</p><p><b>Důkaz:</b> ' + esc(saved.ev.join(' ')) + '</p><p><b>Otevřený pohled:</b> ' + esc(saved.counter) + '</p></div>' : '');
        $$('.arg-tp', argHost).forEach((b) => { b.onclick = () => { G.sound('tap'); argTid = b.dataset.tid; argClaim = ''; argEv = []; argCounter = ''; paintArg(); }; });
        $$('[data-ac]', argHost).forEach((b) => { b.onclick = () => { G.sound('tap'); argClaim = tp.claims[+b.dataset.ac]; paintArg(); }; });
        const inp = $('.arg-in', argHost);
        if (inp) inp.oninput = () => { argClaim = inp.value; };
        $$('[data-ae]', argHost).forEach((b) => {
          b.onclick = () => {
            G.sound('tap');
            const v = tp.evidence[+b.dataset.ae];
            if (argEv.includes(v)) { if (argEv.length > 1) argEv = argEv.filter((x) => x !== v); }
            else argEv = argEv.concat(v).slice(-2);
            paintArg();
          };
        });
        $$('[data-aq]', argHost).forEach((b) => { b.onclick = () => { G.sound('tap'); argCounter = tp.counters[+b.dataset.aq]; paintArg(); }; });
        $('.arg-save', argHost).onclick = () => {
          const cl = (argClaim || '').trim() || tp.claims[0];
          const fresh = !S.args[tp.id];
          S.args[tp.id] = { claim: cl, ev: argEv.slice(), counter: argCounter, ts: Date.now() };
          const composed = cl + ' Důkaz: ' + argEv.join(' ') + ' ' + argCounter;
          G.sound('good');
          if (fresh) {
            G.compass('argumentace', 1, 'Můj argument (' + tp.title + '): ' + cl.slice(0, 70));
            G.compass('otevrenost', 1);
          } else G.save();
          if (S.name) try { window.DataStore.note({ pupil: S.name, mission: 'arg:' + tp.id, title: 'Můj argument: ' + tp.title, text: composed }); } catch (e) {}
          U.toast(fresh ? 'Argument uložen (+1 Argumentace, +1 Otevřenost)' : 'Argument aktualizován', { icon: 'check', ms: 2600 });
          paintArg();
        };
      }
      paintArg();
      $$('.dnk-dil', body).forEach((b) => {
        b.onclick = () => {
          const d = window.Expedice.dilemmas().find((x) => x.id === b.dataset.did);
          if (d) { U.sheet.close(); setTimeout(() => openDilemma(d), 220); }
        };
      });
    }

    function renderLinks() {
      const doneCh = (id) => { const c = CH.find((x) => x.id === id); return c && chDone(c); };
      const unlocked = links.filter((l) => doneCh(l.ch) || l.places.some((k) => lupaFound[k]));
      body.innerHTML =
        '<div class="dnk-sum"><div><b>' + unlocked.length + ' / ' + links.length + ' propojení odemčeno</b><span>Odemkneš je dokončením kapitol nebo objevením míst v Lupě.</span></div></div>' +
        '<div class="dnk-links">' + links.map((l) => {
          const ok = doneCh(l.ch) || l.places.some((k) => lupaFound[k]);
          return '<div class="dnk-lk' + (ok ? ' is-ok' : '') + '"><div class="dnk-lk-pair"><b>' + esc(l.a) + '</b><i>' + ic('thread', 15) + '</i><b>' + esc(l.b) + '</b></div>' +
            (ok ? '<p>' + esc(l.text) + '</p>' : '<small>Odemkneš v Kapitole ' + l.ch + ' nebo klepnutím na tato místa na glóbu.</small>') + '</div>';
        }).join('') + '</div>';
    }

    function renderMedia() {
      const cases = (window.Expedice && window.Expedice.mediaLab()) || [];
      S.mediaLab = S.mediaLab || {};
      const solved = cases.filter((c) => S.mediaLab[c.id]).length;
      body.innerHTML =
        '<div class="dnk-sum"><div><b>' + solved + ' / ' + cases.length + ' zpráv prozkoumáno</b><span>Krátká mediální laboratoř: poznej klíčový signál zprávy, nebo poctivě zvol „Nejsem si jistý/á“.</span></div></div>' +
        '<div class="ml-list">' + cases.map((cs) => {
          const picked = S.mediaLab[cs.id];
          return '<div class="ml-card' + (picked ? ' is-done' : '') + '" data-cid="' + cs.id + '">' +
            '<div class="ml-head"><b>' + esc(cs.title) + '</b>' + (picked ? '<i>Prozkoumáno</i>' : '') + '</div>' +
            '<blockquote class="ml-q">' + esc(cs.snippet) + '</blockquote>' +
            '<div class="ml-opts">' + cs.opts.map((o) =>
              '<button type="button" class="ml-b' + (picked === o.id ? (o.right ? ' is-ok' : ' is-no') : '') + '" data-oid="' + o.id + '">' + esc(o.label) + '</button>'
            ).join('') +
            '<button type="button" class="ml-b ml-b--idk' + (picked === 'idk' ? ' is-idk' : '') + '" data-oid="idk">Nejsem si jistý/á — chci vysvětlení</button></div>' +
            (picked ? '<div class="ml-exp"><b>Emil:</b> ' + esc(cs.explain) + '</div>' : '') +
          '</div>';
        }).join('') + '</div>';
      $$('.ml-card .ml-b', body).forEach((b) => {
        b.onclick = () => {
          const card = b.closest('.ml-card'), cid = card.dataset.cid, oid = b.dataset.oid;
          const cs = cases.find((x) => x.id === cid); if (!cs) return;
          const fresh = !S.mediaLab[cid];
          S.mediaLab[cid] = oid;
          const opt = cs.opts.find((x) => x.id === oid);
          if (oid === 'idk') {
            G.sound('humble');
            if (fresh) G.compass('otevrenost', 1, 'Pod lupou (poctivá nejistota): ' + cs.title);
          } else if (opt && opt.right) {
            G.sound('good');
            if (fresh) G.compass('argumentace', 1, 'Pod lupou: ' + cs.title);
          } else {
            G.sound('tap');
            if (fresh) G.compass('otevrenost', 1, 'Pod lupou (poučení): ' + cs.title);
          }
          G.save();
          renderMedia();
        };
      });
    }

    function showTab(id) {
      $$('.dnk-t', node).forEach((b) => {
        const on = b.dataset.tab === id;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (id === 'lupa') renderLupa();
      else if (id === 'kompas') renderKompas();
      else if (id === 'media') renderMedia();
      else renderLinks();
    }
    $$('.dnk-t', node).forEach((b) => {
      b.onclick = () => { G.sound('page'); showTab(b.dataset.tab); };
    });
    showTab(initialTab || 'lupa');
    sh = U.sheet.open({ eyebrow: 'Expedice kolem Země', title: 'Deník expedice', node, snap: 'full' });
  }

  function tab(id) {
    G.sound('tap');
    const net = $('.net');
    if (id !== 'net') { net.hidden = true; document.body.classList.remove('is-net'); }
    if (id === 'globe') { U.sheet.close(); guide(); }
    if (id === 'ch') chapters();
    if (id === 'net') network();
    if (id === 'me') profile();
  }
  function chapters() {
    const fast = !hodiny();
    const totalDone = CH.reduce((acc, c) => acc + doneCount(c), 0);
    const totalNeed = CH.reduce((acc, c) => acc + need(c), 0);
    let h = '<div class="chs">' +
      '<div class="chs-plan"><div class="chs-pl-top"><div><div class="sv-eyebrow">Jízdní řád expedice · ' + totalDone + ' / ' + totalNeed + ' misí</div><p class="sv-note">' + (fast ? 'Rychlý režim do 1 hodiny: 3 povinné mise + Křižovatka v každé kapitole (~45 min).' : 'Plný režim na 2 hodiny: všechny 4 mise + Křižovatka a brífink (2 × 45 min).') + '</p></div></div>' +
      '<div class="seg chs-seg" data-k="plan"><button type="button" data-v="hodiny" class="' + (!fast ? 'is-on' : '') + '">Na 2 hodiny (4 mise)</button><button type="button" data-v="kratky" class="' + (fast ? 'is-on' : '') + '">Rychlý režim (3 mise)</button></div></div>' +
      '<div class="chs-code"><div class="sv-eyebrow">Kód od vedoucího výpravy</div>' + codeForm() + '</div>';
    for (const ch of CH) {
      const open = ch.id <= S.unlocked;
      const dCnt = doneCount(ch), nCnt = need(ch), est = fast ? '~45 min' : '2 × 45 min';
      h += '<section class="chs-c' + (open ? '' : ' is-locked') + '" style="--c:' + ch.color + '"><header><span class="chs-n sv-num">' + ch.id + '</span><div><b class="sv-title">' + esc(ch.t) + '</b><span class="sv-note">' + esc(ch.sub) + ' · ' + dCnt + '/' + nCnt + ' misí · ' + est + '</span></div>' + (chDone(ch) ? '<span class="sv-chip sv-chip--moss">' + ic('check', 14) + 'hotovo</span>' : open ? '' : '<span class="sv-chip">' + ic('lock', 14) + 'kód</span>') + '</header>';
      if (open) {
        const card = (m) => U.missionCard({ id: m.id, title: m.t, lens: m.lens, icon: m.icon, state: S.done[m.id] ? 'done' : m.final && !finalOpen(ch) ? 'locked' : 'open', progress: S.prog[m.id] ? Math.round((S.prog[m.id] / m.steps.length) * 100) : 0, steps: m.steps.length, lights: S.done[m.id] ? 3 : 0 });
        const xcard = U.missionCard({ id: 'xr:' + ch.id, title: 'Křižovatka', lens: 'ekonomika', icon: 'network', state: S.xr[ch.id] ? 'done' : xrOpen(ch) ? 'open' : 'locked', steps: xrPairs(ch).length, lights: S.xr[ch.id] ? 3 : 0 });
        const ms = ch.missions.map(byId), lh = (n, t) => '<div class="chs-h sv-eyebrow">' + ic('timer', 14) + 'Hodina ' + n + '/2 · ' + t + '</div>';
        h += '<div class="chs-m">' + (hodiny()
          ? lh(1, 'mise a Křižovatka') + ms.filter((m) => lessonOfM(m) === 1).map(card).join('') + xcard + lh(2, (finalOf(ch) ? 'mise a finále' : 'mise a brífink')) + ms.filter((m) => lessonOfM(m) === 2).map(card).join('')
          : ms.map(card).join('') + xcard) +
          '<button class="sv-btn sv-btn--soft sv-btn--sm chs-br" data-br="' + ch.id + '">' + ic('people', 18) + '<span>Brífink: ' + esc(ch.brief.t) + '</span></button></div>';
      }
      h += '</section>';
    }
    h += '</div>';
    const sh = U.sheet.open({ eyebrow: 'Atlas · ' + CH.length + ' kapitol', title: 'Kapitoly', html: h, snap: 'full', onClose: () => { if (dock.active === 'ch') dock.set('globe'); } });
    bindCode(sh.body);
    $$('.chs-seg button', sh.body).forEach((b) => {
      b.onclick = () => {
        S.plan = b.dataset.v; G.save(); G.sound('tap');
        paintHud(); paintMarkers();
        sh.close(); setTimeout(() => chapters(), 380);
      };
    });
    sh.body.addEventListener('click', (e) => {
      const c = e.target.closest('[data-m]'), b = e.target.closest('[data-br]');
      if (b) { sh.close(); setTimeout(() => brief(CH[+b.dataset.br - 1]), 300); return; }
      if (!c || c.getAttribute('aria-disabled') === 'true') { if (c) U.toast('Ještě zamčeno.', { icon: 'lock' }); return; }
      sh.close(); dock.set('globe');
      const id = c.dataset.m;
      setTimeout(() => { if (id.startsWith('xr:')) startCross(CH[+id.slice(3) - 1]); else focus(byId(id)); }, 350);
    });
  }
  function network() {
    const net = $('.net'); net.hidden = false; document.body.classList.add('is-net'); U.sheet.close(); hush();
    const nodes = [], edges = [];
    for (const m of MS) {
      let prev = null;
      for (const s of m.steps) {
        const id = s.gain; if (!id || !S.concepts[id] || nodes.find((n) => n.id === id)) { if (id && S.concepts[id]) prev = id; continue; }
        const c = C.CONCEPTS[id]; nodes.push({ id, n: c.n, l: c.l, ch: m.ch });
        if (prev) edges.push({ a: prev, b: id }); prev = id;
      }
    }
    for (const ch of CH) for (const id of ch.xr.flatMap((p) => [p[0], p[1]])) if (S.concepts[id] && !nodes.find((n) => n.id === id)) { const c = C.CONCEPTS[id]; nodes.push({ id, n: c.n, l: c.l, ch: ch.id }); }
    for (const ch of CH) if (S.xr[ch.id]) ch.xr.forEach((p) => { if (S.concepts[p[0]] && S.concepts[p[1]]) edges.push({ a: p[0], b: p[1], cross: true }); });
    net.innerHTML = '<div class="net-h"><div><span class="sv-eyebrow">Tvoje síť</span><b class="sv-title">' + nodes.length + ' pojmů · ' + edges.filter((e) => e.cross).length + ' dálkových spojnic</b></div></div><div class="net-g"></div><div class="net-d" hidden></div>';
    const lastCh = Math.max(1, ...nodes.map((n) => n.ch));
    window.Graph.render($('.net-g', net), { nodes, edges, focus: nodes.filter((n) => n.ch === lastCh).map((n) => n.id) }, (id) => {
      const d = $('.net-d', net); if (!id) { d.hidden = true; return; }
      const c = C.CONCEPTS[id], l = C.LENSES[c.l]; const links = CH.flatMap((ch) => ch.xr.filter((p) => S.xr[ch.id] && (p[0] === id || p[1] === id)).map((p) => p[2]));
      d.hidden = false; d.innerHTML = '<span class="sv-chip" style="color:' + l.c + '">' + ic(l.icon, 14) + esc(l.n) + '</span><b class="sv-title">' + esc(c.n) + '</b><p class="sv-body">' + esc(c.d) + '</p>' + links.map((t) => '<p class="sv-note">' + ic('thread', 14) + esc(t) + '</p>').join('');
    });
  }
  function profile() {
    const r = rank();
    const total = MS.length, done = Object.keys(S.done).length;
    const node = U.el('<div class="pf"><div class="pf-top"><div class="pf-av" style="--p:' + r.pct + '">' + ic(C.AVATARS[S.avatar] || 'compass', 34) + '</div><div><b class="sv-title">' + esc(S.name || 'Cestovatel') + '</b><span class="sv-note">' + esc(r.name) + ' · ' + r.points + (r.next ? ' · další role: ' + esc(rankName(r.next[1])) + ' od ' + svetel(r.next[0]) : '') + '</span></div></div>' +
      '<div class="pf-st"><div><b class="sv-num">' + done + '</b><span>z ' + total + ' míst</span></div><div><b class="sv-num">' + Object.keys(S.concepts).length + '</b><span>pojmů</span></div><div><b class="sv-num">' + Object.keys(S.xr).length + '</b><span>Křižovatek</span></div><div><b class="sv-num">' + Object.keys(S.deep).length + '</b><span>vrtů</span></div></div>' +
      (function () {
        const cp = S.compass || { zvedavost: 0, souvislosti: 0, argumentace: 0, otevrenost: 0 };
        const max = Math.max(5, cp.zvedavost, cp.souvislosti, cp.argumentace, cp.otevrenost);
        const rows = [
          ['Zvědavost', cp.zvedavost, 'var(--sv-tide)', 'Kladení otázek a objevování míst'],
          ['Souvislosti', cp.souvislosti, 'var(--sv-ember)', 'Propojování příčin a následků'],
          ['Argumentace', cp.argumentace, 'var(--sv-sand)', 'Vlastní názor podložený důkazy'],
          ['Otevřenost', cp.otevrenost, 'var(--sv-moss)', 'Poctivé „Nevím“ a změna názoru po důkazu']
        ];
        const sum = cp.zvedavost + cp.souvislosti + cp.argumentace + cp.otevrenost;
        const top = [['otevrenost', 'Nejvíc u tebe svítí Otevřenost — umíš poctivě říct „zatím nevím“ a změnit názor, když se objeví nové důkazy.'],
          ['souvislosti', 'Vidíš svět v souvislostech — sleduješ, jak rozhodnutí na jednom konci Země pohne životem na druhém.'],
          ['zvedavost', 'Táhne tě Zvědavost — ptáš se místních lidí a hledáš skutečné příběhy za čísly.'],
          ['argumentace', 'Opíráš se o Argumentaci — vlastní názor dokážeš podložit ověřenými daty.']].sort((a, b) => (cp[b[0]] || 0) - (cp[a[0]] || 0))[0][1];
        const refl = sum > 0 ? top : 'Vydej se na první místo na glóbu — tvůj Kompas malého geografa se začne rýsovat.';
        return '<div class="cmp"><div class="sv-eyebrow">' + ic('compass', 14) + 'Kompas malého geografa</div>' +
          rows.map(([n, v, c, d]) => '<div class="cmp-r"><div class="cmp-h"><b>' + n + '</b><span class="sv-num">' + v + '</span></div><div class="cmp-bar"><i style="width:' + Math.min(100, Math.round((v / max) * 100)) + '%;background:' + c + '"></i></div><small>' + d + '</small></div>').join('') +
          '<p class="cmp-ref">' + esc(refl) + '</p></div>';
      })() +
      (S.journal && S.journal.length ? '<details class="jrn"><summary>' + ic('atlas', 16) + '<span>Cestovatelský deník (' + S.journal.length + ')</span></summary><ul>' + S.journal.slice(0, 12).map((j) => '<li><span>' + esc(j.text) + '</span></li>').join('') + '</ul></details>' : '') +
      (S.finale ? '<div class="pf-cert">' + U.btn({ label: 'Certifikát', icon: 'medal', kind: 'ember', cls: 'b-cert' }) + '</div>' : '<p class="sv-note">Certifikát se odemkne po finále v kapitole 8.</p>') +
      '<div class="sv-eyebrow">Obtížnost</div><div class="pf-lv"></div>' +
      '<div class="sv-eyebrow">Oslovení</div><div class="seg" data-k="gender">' + [['m', 'zvládl'], ['f', 'zvládla'], ['n', 'neutrálně']].map((x) => '<button data-v="' + x[0] + '" class="' + (S.gender === x[0] ? 'is-on' : '') + '">' + x[1] + '</button>').join('') + '</div>' +
      '<div class="sv-eyebrow">Jak chceš text?</div><div class="seg" data-k="textMode">' + [['short', 'Krátce a jasně'], ['full', 'Celý text']].map((x) => '<button data-v="' + x[0] + '" class="' + (S.textMode === x[0] ? 'is-on' : '') + '">' + x[1] + '</button>').join('') + '</div>' +
      '<div class="sv-eyebrow">Plán kapitoly</div><div class="seg" data-k="plan">' + [['hodiny', 'Na 2 hodiny'], ['kratky', 'Jen 3 mise']].map((x) => '<button data-v="' + x[0] + '" class="' + ((S.plan || 'hodiny') === x[0] ? 'is-on' : '') + '">' + x[1] + '</button>').join('') + '</div><p class="sv-note">' + (hodiny() ? 'Kapitola na dvě vyučovací hodiny: 2 mise a Křižovatka, potom 2 mise a brífink.' : 'Krátký režim: Křižovatka po 3 misích, čtvrtá mise je nepovinná.') + '</p>' +
      '<div class="sv-eyebrow">Svět</div><div class="seg seg--link"><a href="./" class="' + (TMA ? '' : 'is-on') + '">Viditelný (A)</a><a href="./?svet=tma" class="' + (TMA ? 'is-on' : '') + '">Ve tmě (B)</a></div>' +
      (S.notes && Object.keys(S.notes).length ? '<div class="sv-eyebrow">Moje vysvětlení</div><ul class="pf-notes">' + Object.keys(S.notes).map((id) => '<li><b>' + esc((byId(id) || { t: id }).t) + '</b>' + esc(S.notes[id]) + '</li>').join('') + '</ul>' : '') +
      '<div class="sv-eyebrow">Kód postupu</div><p class="sv-note">Přenese postup na jiné zařízení. Vyfoť si QR nebo opiš kód.</p><div class="row">' + U.btn({ label: 'Zobrazit můj kód', icon: 'eye', kind: 'soft', small: true, cls: 'b-code' }) + '</div><div class="pf-code" hidden></div><form class="imp" autocomplete="off"><input name="k" placeholder="Načíst kód postupu" aria-label="Kód postupu" spellcheck="false"><button class="sv-btn sv-btn--soft sv-btn--sm" type="submit"><span>Načíst</span></button></form>' +
      '<div class="row pf-misc">' + U.btn({ label: 'Úvod znovu', icon: 'play', kind: 'ghost', small: true, cls: 'b-intro' }) + U.btn({ label: 'Smazat postup', icon: 'close', kind: 'ghost', small: true, cls: 'b-reset' }) + '</div></div>');
    const lv = U.level({ value: S.level, onChange: (v) => { S.level = v; G.save(); } }); $('.pf-lv', node).appendChild(lv.el);
    const sh = U.sheet.open({ eyebrow: 'Profil', title: 'Expedice kolem Země', node, snap: 'full', onClose: () => { if (dock.active === 'me') dock.set('globe'); } });
    $$('.seg[data-k] button', node).forEach((b) => (b.onclick = () => { const k = b.parentNode.dataset.k; S[k] = b.dataset.v; G.save(); $$('button', b.parentNode).forEach((x) => x.classList.toggle('is-on', x === b)); if (k === 'plan') { const n = b.parentNode.nextElementSibling; if (n) n.textContent = hodiny() ? 'Kapitola na dvě vyučovací hodiny: 2 mise a Křižovatka, potom 2 mise a brífink.' : 'Krátký režim: Křižovatka po 3 misích, čtvrtá mise je nepovinná.'; paintHud(); paintMarkers(); } }));
    $('.b-code', node).onclick = () => {
      const code = window.ProgressCode.encode(S), url = location.origin + location.pathname + (TMA ? '?svet=tma' : '') + '#kod=' + code;
      let qr = ''; try { const q = qrcode(0, 'M'); q.addData(url); q.make(); qr = q.createSvgTag(4, 8); } catch (e) {}
      const box = $('.pf-code', node); box.hidden = false; box.innerHTML = '<div class="pf-qr">' + qr + '</div><code>' + esc(code) + '</code>';
    };
    $('.imp', node).onsubmit = (e) => { e.preventDefault(); const d = window.ProgressCode.decode(e.target.k.value); if (!d) { U.toast('Kód se nepodařilo načíst.', { icon: 'close' }); return; } adopt(d); sh.close(); };
    const bc = $('.b-cert', node); if (bc) bc.onclick = () => cert();
    $('.b-intro', node).onclick = () => { sh.close(); intro(true); };
    $('.b-reset', node).onclick = () => { if (confirm('Opravdu smazat postup v tomto zařízení? Kód postupu ho umí později vrátit.')) { window.SaveStore.clear().then(() => { location.hash = ''; location.reload(); }); } };
  }
  function adopt(d) {
    const keep = { muted: S ? S.muted : false, notes: S ? S.notes : {} };
    S = { ...window.SaveStore.fresh(), ...d, ...keep, onboard: 1 }; G.save();
    if (TMA) rebuildLights(); world(true); paintMarkers(); paintHud();
    U.toast('Postup načten: ' + (S.name || 'bez jména'), { icon: 'check', ms: 3000 }); guide();
  }
  function cert() {
    const done = MS.filter((m) => S.done[m.id] && !m.final);
    const c = window.Cert.make({ name: S.name || rankName('Cestovatel'), rank: rank().name, places: done.length, concepts: Object.keys(S.concepts).length, links: Object.keys(S.xr).length, deep: Object.keys(S.deep).length, points: done.map((m) => [m.lon, m.lat, chOf(m).color]), arcs: arcs().map((a) => ({ from: a.from, to: a.to, gold: a.gold })), date: new Date().toLocaleDateString('cs-CZ'), school: 'Svět v souvislostech · Expedice kolem Země', line: CH[CH.length - 1].nora.end });
    const url = c.toDataURL('image/png');
    U.sheet.open({ eyebrow: 'Certifikát', title: 'Kartograf souvislostí', html: '<img class="cert-img" src="' + url + '" alt="Certifikát"><div class="row">' + '<a class="sv-btn sv-btn--ember" download="certifikat-svet-v-souvislostech.png" href="' + url + '">' + ic('next', 18) + '<span>Stáhnout PNG</span></a><button class="sv-btn sv-btn--soft" onclick="print()">' + ic('atlas', 18) + '<span>Vytisknout</span></button></div>', snap: 'full' });
  }

  /* ---------- úvod ---------- */
  function intro(again) {
    return new Promise((res) => {
      window.Globe.flyTo(18, 26, 1.05, 1200);
      const s = U.el('<div class="sv story story--dock is-intro"><div class="story-in"><div class="story-n"></div><div class="story-opts"></div></div></div>');
      document.body.appendChild(s); requestAnimationFrame(() => s.classList.add('is-in'));
      const BEATS = [
        {
          text: 'Ahoj! Jsem Emil, tvůj průvodce na cestě kolem světa. Nad tebou je živý glóbus Země — a my spolu budeme objevovat, jak jsou různá místa propojená. Vyrazíš se mnou?',
          opts: [
            { label: 'Jdu do toho, vyrazíme!', kind: 'ember', next: 1, trait: 'zvedavost' },
            { label: 'Co přesně budeme hledat?', kind: 'soft', next: 2, trait: 'zvedavost' },
            { label: 'Rovnou na glóbus', kind: 'ghost', close: true }
          ]
        },
        {
          text: 'Skvělé! Nepotřebuješ nic nazpaměť. Budeš mluvit s lidmi z různých koutů Země, skládat řetězce souvislostí a zkoumat důkazy. A když něco nevíš? Stačí říct „Zatím nevím“ — to je u nás pochvala.',
          opts: [
            { label: 'Vytvořit cestovatelský pas', kind: 'ember', close: true, trait: 'otevrenost' },
            { label: 'Jen se zatím rozhlédnout', kind: 'soft', close: 'quick' }
          ]
        },
        {
          text: 'Hledáme, jak je svět propojený: jak tvá snídaně souvisí s farmářkou v Africe, jak řeka spojuje jedenáct států a jak poznat, kdy titulek na internetu přehání.',
          opts: [
            { label: 'To zní dobře, jedeme!', kind: 'ember', close: true, trait: 'souvislosti' },
            { label: 'Rovnou na glóbus', kind: 'soft', close: 'quick' }
          ]
        }
      ];
      let n = null;
      const close = (mode) => {
        if (n) n.skip();
        s.classList.remove('is-in');
        setTimeout(() => { s.remove(); res(mode); }, 320);
      };
      function show(idx) {
        const b = BEATS[idx];
        n = U.narrator.say($('.story-n', s), { name: 'Emil', glyph: 'E', text: b.text, accent: 'var(--sv-ember)', speed: 7 });
        const box = $('.story-opts', s);
        box.innerHTML = b.opts.map((o, i) => '<button type="button" class="sv-btn sv-btn--' + o.kind + ' sv-btn--sm story-ch" data-i="' + i + '"><span>' + esc(o.label) + '</span></button>').join('');
        box.onclick = (e) => {
          const btn = e.target.closest('.story-ch'); if (!btn) return;
          const o = b.opts[+btn.dataset.i];
          if (o.trait) G.compass(o.trait, 1);
          if (o.close) close(o.close);
          else show(o.next);
        };
      }
      show(0);
    }).then((mode) => {
      if (again) return null;
      if (mode === 'quick') { S.name = S.name || 'Cestovatel'; S.onboard = 1; S.signals[1] = 1; G.save(); world(true); guide(); return null; }
      return setup();
    });
  }
  function setup() {
    return new Promise((res) => {
      let av = S.avatar || 0, gender = S.gender || 'n';
      const node = U.el('<form class="ob" autocomplete="off"><label class="sv-eyebrow" for="ob-n">Přezdívka (bez příjmení)</label><input id="ob-n" name="n" maxlength="20" required placeholder="Jak ti mám říkat?" value="' + esc(S.name || '') + '">' +
        '<div class="sv-eyebrow">Znak</div><div class="ob-av">' + C.AVATARS.map((a, i) => '<button type="button" data-i="' + i + '" class="' + (i === av ? 'is-on' : '') + '" aria-label="Znak ' + (i + 1) + '">' + ic(a, 24) + '</button>').join('') + '</div>' +
        '<div class="sv-eyebrow">Jak tě mám oslovovat?</div><div class="seg">' + [['m', 'zvládl'], ['f', 'zvládla'], ['n', 'neutrálně']].map((x) => '<button type="button" data-g="' + x[0] + '" class="' + (gender === x[0] ? 'is-on' : '') + '">' + x[1] + '</button>').join('') + '</div>' +
        '<div class="sv-eyebrow">Jak chceš hrát? (jde kdykoli změnit)</div><div class="ob-lv"></div>' +
        '<div class="row">' + U.btn({ label: 'Vyrazit na expedici', icon: 'next', kind: 'ember', attrs: 'type="submit"' }) + '</div>' +
        '<details class="ob-imp"><summary class="sv-note">Mám kód postupu z jiného zařízení</summary><div class="imp"><input name="k" placeholder="Kód postupu" spellcheck="false"><button type="button" class="sv-btn sv-btn--soft sv-btn--sm b-imp"><span>Načíst</span></button></div></details></form>');
      const lv = U.level({ value: S.level || 'zaklad', onChange: (v) => { S.level = v; } }); $('.ob-lv', node).appendChild(lv.el);
      let finished = false;
      const sh = U.sheet.open({ eyebrow: 'Expedice kolem Země · cestovatelský pas', title: 'Kdo vyráží na expedici?', node, snap: 'full', onClose: () => { if (!finished) { finished = true; S.name = S.name || 'Cestovatel'; S.onboard = 1; S.signals[1] = 1; G.save(); res('quick'); } } });
      node.addEventListener('click', (e) => {
        const a = e.target.closest('[data-i]'), g = e.target.closest('[data-g]');
        if (a) { av = +a.dataset.i; $$('.ob-av button', node).forEach((x) => x.classList.toggle('is-on', x === a)); }
        if (g) { gender = g.dataset.g; $$('[data-g]', node).forEach((x) => x.classList.toggle('is-on', x === g)); }
        if (e.target.closest('.b-imp')) { const d = window.ProgressCode.decode(node.k.value); if (!d) return U.toast('Kód se nepodařilo načíst.', { icon: 'close' }); finished = true; sh.close(); adopt(d); res('imported'); }
      });
      node.onsubmit = (e) => {
        e.preventDefault(); const name = node.n.value.trim(); if (!name) return;
        S.name = name; S.avatar = av; S.gender = gender; S.level = lv.value; G.save(); finished = true; sh.close(); res('ok');
      };
    }).then((r) => (r === 'imported' ? null : r === 'quick' ? (world(true), guide(), null) : practice()));
  }
  function practice() {
    return new Promise((res) => {
      window.Globe.setMarkers([]); window.Globe.flyTo(30, 20, 1, 900);
      say('Cvičení: najdi na glóbu Česko uprostřed Evropy. Otoč Zemí, přibliž si ji dvěma prsty, kolečkem nebo tlačítkem + a klepni na Česko.', { label: 'Přeskočit', icon: 'next', kind: 'soft', fn: done });
      let tries = 0;
      window.Globe.setTap((p) => {
        const d = d3.geoDistance(p, HOME) * 6371;
        if (d < 340) { done(true); return true; }
        tries++;
        if (tries === 2) U.toast('Hledej ve střední Evropě, mezi Německem, Polskem, Rakouskem a Slovenskem.', { icon: 'hint', ms: 3600 });
        if (tries >= 4) window.Globe.flyTo(HOME[0], HOME[1], 3.2, 1200);
        return true;
      });
      let fin = false;
      function done(found) {
        if (fin) return; fin = true;
        window.Globe.setTap(null);
        if (found) {
          G.sound('link');
          if (TMA) window.Globe.lightUp({ id: 'cz', countries: ['Česko'], lon: HOME[0], lat: HOME[1], radius: 4, ambient: 0.06 });
          else window.Globe.setArcs([{ key: 'cvik', from: HOME, to: [14.42, 50.09] }]);
          U.toast('Našel' + G.tx('{a}') + ' jsi Česko. Odtud vyráží tvoje expedice kolem Země.', { icon: 'compass' });
        }
        S.onboard = 1; G.save();
        setTimeout(() => { say('Ještě jedna věc: Rada, Jednoduše a Poslech jsou nástroje. Nic z toho se nepočítá. Používej všechno.', { label: 'Začít kapitolu 1', icon: 'play', fn: async () => { hush(); await U.scene.chapter({ n: 1, title: CH[0].t, sub: CH[0].sub, color: CH[0].color }); S.signals[1] = 1; G.save(); if (!TMA) world(true); res(); } }); }, found ? 1600 : 100);
      }
    }).then(() => guide());
  }

  /* ---------- start ---------- */
  async function boot() {
    S = await window.SaveStore.load();
    const fresh = !S; if (!S) S = window.SaveStore.fresh();
    window.Sound.setMuted(S.muted);
    shell();
    if (TMA) { if (S.lights && S.lights.mode === 'tma') window.Globe.setLightState(S.lights); else rebuildLights(); window.Globe.setStation({ lon: HOME[0], lat: HOME[1], radius: 3.5 }); }
    world(true); paintMarkers();
    if (S.migrated === 1) { S.migrated = 2; G.save(); setTimeout(() => U.toast('Postup z první verze hry je převedený.', { icon: 'check', ms: 3600 }), 1200); }
    const mk = location.hash.match(/kod=([0-9A-Za-z-]+)/);
    if (mk) { history.replaceState(null, '', location.pathname + location.search); const d = window.ProgressCode.decode(mk[1]); if (d && (fresh || confirm('Načíst postup z kódu? Současný postup v tomto zařízení se nahradí.'))) { adopt(d); return; } }
    if (!S.onboard) { await intro(false); return; }
    window.Globe.flyTo(curChapter().lon, curChapter().lat, 1.1, 1400);
    guide();
  }
  if ('speechSynthesis' in window) try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } catch (e) {}
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  window.SVVApp = { get S() { return S; }, tryCode, guide, tab: (t) => { dock.set(t); tab(t); }, start, startCross, brief, cert, report };
  boot();
})();
