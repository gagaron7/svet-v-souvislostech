/* Ukázka kitu pro design.html (není součástí hry). */
(function () {
  const $ = (s) => document.querySelector(s), U = window.UI, I = window.Icons;
  // barvy
  const SW = [['Inkoust 950','--sv-ink-950','#f4ecda'],['Inkoust 850','--sv-ink-850','#f4ecda'],['Inkoust 700','--sv-ink-700','#f4ecda'],['Papír','--sv-paper','#09121a'],['Ember (akce, nitě)','--sv-ember','#2a0f06'],['Tide (voda, info)','--sv-tide','#04222d'],['Sand (odměna)','--sv-sand','#2a1d06'],['Moss (hotovo)','--sv-moss','#142405'],['Příroda','--sv-l-nature','#0b2210'],['Historie','--sv-l-history','#2a1d06'],['Lidé','--sv-l-people','#32101c'],['Ekonomika','--sv-l-economy','#0a1e3a'],['Kultura','--sv-l-culture','#1e1038'],['Věda a technika','--sv-l-science','#04262a']];
  $('#sw').innerHTML = SW.map(([n, v, t]) => '<div style="background:var(' + v + ');color:' + t + '">' + n + '<small>' + getComputedStyle(document.documentElement).getPropertyValue(v).trim() + '</small></div>').join('');
  $('#icons').innerHTML = I.names.map((n) => '<div>' + I.svg(n, { size: 28 }) + n + '</div>').join('');
  $('#btns').innerHTML = U.btn({ label: 'Začít výpravu', icon: 'next' }) + U.btn({ label: 'Odhalit', kind: 'ember', icon: 'spark' }) + U.btn({ label: 'Zpět', kind: 'soft', icon: 'back' }) + U.btn({ label: 'Přeskočit', kind: 'ghost' }) + U.btn({ label: 'Zamčeno', kind: 'soft', icon: 'lock', disabled: true });
  $('#ibtns').innerHTML = [['plus','Přiblížit'],['minus','Oddálit'],['target','Celá Země'],['sound','Zvuk'],['fullscreen','Celá obrazovka'],['sliders','Nastavení']].map(([i, l]) => U.iconBtn({ icon: i, label: l })).join('') + U.iconBtn({ icon: 'compass', label: 'Aktivní', on: true });
  // HUD + dok
  const hf = $('#hudframe');
  hf.innerHTML = U.hud({ title: 'Svět v souvislostech', eyebrow: 'Kapitola 1', rank: { pct: 62, icon: 'compass', name: 'Stopař', points: '148 světel' }, buttons: [{ icon: 'sound', label: 'Zvuk' }] });
  const dk = U.dock({ items: [{ id: 'globe', icon: 'globe', label: 'Glóbus' }, { id: 'ch', icon: 'atlas', label: 'Kapitoly' }, { id: 'web', icon: 'network', label: 'Souvislosti', badge: true }, { id: 'me', icon: 'profile', label: 'Profil' }], active: 'globe' });
  hf.appendChild(dk.el);
  // karty
  $('#mcards').innerHTML = U.missionCard({ id: 'a', title: 'Kam teče voda z Alp', lens: 'priroda', state: 'done', lights: 3, minutes: 6, steps: 4 }) + U.missionCard({ id: 'b', title: 'Přehrada na Nilu', lens: 'ekonomika', state: 'open', progress: 40, minutes: 8, steps: 5 }) + U.missionCard({ id: 'c', title: 'Aralské jezero', lens: 'lide', state: 'open', progress: 0, minutes: 7, steps: 4 }) + U.missionCard({ id: 'd', title: 'Virtuální voda v oběde', lens: 'veda', state: 'locked', minutes: 9, steps: 5 });
  // vypravěč
  const say = () => U.narrator.say($('#narr'), { name: 'Navigátorka', glyph: 'N', text: 'Podívej se na mapu: voda nepozná hranice států. Co se stane, když stát u pramene postaví přehradu?' });
  say(); $('#narr-again').onclick = say;
  // nápověda + výzva
  $('#hint').appendChild(U.hint({ penalty: 1, levels: [{ kind: 'Směr', text: 'Zamysli se, kdo žije proti proudu a kdo po proudu řeky.' }, { kind: 'Zúžení', text: 'Správná odpověď se týká sdílení vody, ne jejího množství.' }, { kind: 'Vysvětlení', text: 'Stát u pramene může řeku zadržet, a tím ovlivní zemědělství a energii států níž po proudu.' }] }).el);
  $('#level').appendChild(U.level({ value: 'zaklad' }).el);
  // sheet + toast
  $('#b-sheet').onclick = () => { const n = document.createElement('div'); n.innerHTML = '<p class="sv-body">Detail mise, popis a cíle. Sheet jde přetáhnout nahoru i dolů.</p>' + '<div class="stack" style="margin-top:14px">' + U.missionCard({ id: 'x', title: 'Přehrada na Nilu', lens: 'ekonomika', state: 'open', progress: 40, minutes: 8, steps: 5 }) + '</div><div style="margin-top:18px" id="sh-lv"></div><div style="margin:18px 0 120px" class="row">' + U.btn({ label: 'Vyrazit', icon: 'play', kind: 'ember' }) + '</div>'; const s = U.sheet.open({ eyebrow: 'Kapitola 1', title: 'Přehrada na Nilu', node: n, snap: 'half' }); n.querySelector('#sh-lv').appendChild(U.level().el); };
  $('#b-toast').onclick = () => U.toast('Souvislost odhalena: voda a energie', { icon: 'thread' });
  // scény
  const at = (e) => { const r = e.currentTarget.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  $('#s-ch').onclick = (e) => U.scene.chapter({ n: 1, title: 'Voda – zdroj všeho', sub: 'Odkud se bere, kam teče a proč o ni státy vedou spory.', color: 'var(--sv-tide)', from: at(e) });
  $('#s-mi').onclick = (e) => U.scene.mission({ title: 'Přehrada na Nilu', eyebrow: 'Mise 2 · Ekonomika', sub: 'Egypt, Etiopie a jedna řeka.', icon: 'economy', color: 'var(--sv-l-economy)', from: at(e) });
  $('#s-re').onclick = (e) => U.scene.reveal({ a: { icon: 'water', label: 'Voda', color: 'var(--sv-tide)' }, b: { icon: 'energy', label: 'Energie', color: 'var(--sv-sand)' }, title: 'Přehrada spojuje vodu s energií', text: 'Zadržená voda pohání turbíny, ale ubírá ji státům níž po proudu.', points: 10, from: at(e) });
  $('#s-en').onclick = (e) => U.scene.end({ title: 'Voda – zdroj všeho', total: 5, done: 4, points: 126, text: 'Zbývá jedna mise do plného souhvězdí.', from: at(e) });

  // dvě varianty světa: A viditelný svět + světelné nitě, B rozsvěcení ze tmy
  (function () {
    if (!window.createGlobe) return;
    const gA = window.createGlobe(), gB = window.createGlobe();
    const wa = $('#gA'), wb = $('#gB');
    gA.init({ wrap: wa, mode: 'svet', autoSpin: false }); gB.init({ wrap: wb, mode: 'tma', autoSpin: false });
    const CZ = [14.4, 50.1];
    const STEPS = [
      { t: 'Stanice Atlas se ozývá', d: 'První místo: Česko', lon: 14.4, lat: 50.1, r: 9, countries: ['Česko'], amb: 0.08, z: 2.3 },
      { t: 'Nit k Egyptu', d: 'Voda a řeka Nil', lon: 31, lat: 28, r: 12, countries: ['Egypt'], amb: 0.18, z: 1.9, arc: [CZ, [31.2, 30]] },
      { t: 'Nit k Etiopii', d: 'Pramen Nilu a přehrada', lon: 39, lat: 8.5, r: 11, countries: ['Etiopie', 'Súdán', 'Jižní Súdán'], amb: 0.3, z: 1.8, arc: [[31.2, 30], [38.7, 9]] },
      { t: 'Evropa se rozsvítí', d: 'Celý kontinent a Středozemní moře', lon: 15, lat: 47, r: 18, continents: ['EU'], oceans: ['Středozemní moře'], amb: 0.45, z: 1.5, arc: [CZ, [2.3, 48.9]] },
      { t: 'Afrika a oceány', d: 'Atlantik a Indický oceán', lon: 20, lat: 5, r: 22, continents: ['AF'], oceans: ['Atlantský oceán', 'Indický oceán'], amb: 0.65, z: 1.2, arc: [[38.7, 9], [3.4, 6.5]] },
      { t: 'Zbytek světa', d: 'Asie, Amerika a Oceánie', lon: 90, lat: 30, r: 30, continents: ['AS', 'NA', 'SA', 'OC'], oceans: ['Tichý oceán'], amb: 0.85, z: 1.0, arc: [CZ, [116.4, 39.9]] },
      { t: 'Úsvit', d: 'Celý svět svítí a má denní světlo', sunrise: true, lon: 15, lat: 30, z: 1.0, arc: [[116.4, 39.9], [-74, 40.7]] }
    ];
    let n = 0, arcs = [];
    const cap = $('#gcap'), chip = $('#gchip');
    function reset() { n = 0; arcs = []; gA.setArcs([]); gB.setArcs([]); gB.resetLights(); gB.setStation({ lon: CZ[0], lat: CZ[1], radius: 3.5 }); gA.flyTo(15, 30, 1, 800); gB.flyTo(15, 30, 1, 800); cap.innerHTML = '<b>Začátek</b><span>B: temnota a jen maják Stanice Atlas. A: svět viditelný, nitě zatím chybí.</span>'; chip.textContent = '0 / ' + STEPS.length; $('#g-next').classList.remove('is-off'); }
    function next() {
      if (n >= STEPS.length) return; const s = STEPS[n++];
      if (s.arc) { arcs = arcs.concat([{ from: s.arc[0], to: s.arc[1] }]); gA.setArcs(arcs); gB.setArcs(arcs); }
      gA.flyTo(s.lon, s.lat, s.z, 1100); gB.flyTo(s.lon, s.lat, s.z, 1100);
      setTimeout(() => { if (s.sunrise) gB.sunrise(s.lon, s.lat, 4200); else gB.lightUp({ id: 's' + n, lon: s.lon, lat: s.lat, radius: s.r, countries: s.countries, continents: s.continents, oceans: s.oceans, ambient: s.amb }); }, 700);
      cap.innerHTML = '<b>' + s.t + '</b><span>' + s.d + '</span>'; chip.textContent = n + ' / ' + STEPS.length;
      if (n >= STEPS.length) $('#g-next').classList.add('is-off');
    }
    $('#g-next').onclick = next; $('#g-reset').onclick = reset;
    setTimeout(reset, 400);
  })();
})();
