/* Interaktivní glóbus: ortografická projekce d3-geo na canvasu, značky misí jako HTML tlačítka.
   Dvě varianty světa (přepíná se parametrem URL ?svet=tma nebo Globe.setMode):
     'svet' (A, výchozí) – glóbus je celý vidět, jen se postupně rozsvěcují nitě souvislostí;
     'tma'  (B, „Rozsvěcení“) – svět začíná ve tmě, každá obnovená souvislost / místo / region / oceán ho rozsvítí.
   Rozsvěcení: Globe.lightUp(...), Globe.sunrise(...), Globe.setAmbient(...), Globe.getLightState() / setLightState().
   Popis: svv-team/vizual.md. createGlobe() umí víc nezávislých instancí (ukázky v design.html). */
(function () {
  const C = window.CONTENT;
  const topo = window.WORLD;
  const countries = topojson.feature(topo, topo.objects.countries).features;
  const borders = topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b);
  const graticule = d3.geoGraticule10();
  const sphere = { type: 'Sphere' };
  countries.forEach((f) => { f.c = d3.geoCentroid(f); f.a = d3.geoArea(f); });
  const byName = new Map(countries.map((f) => [f.properties.n, f]));
  const kCount = {}; countries.forEach((f) => { kCount[f.properties.k] = (kCount[f.properties.k] || 0) + 1; });
  const SEA_LIST = (window.SEAS || []).slice().sort((p, q) => p.t - q.t);
  const SEA_KIND = ['Oceán', 'Moře', 'Záliv', 'Průliv'];
  const FU = '"Instrument Sans", system-ui, -apple-system, "Segoe UI", sans-serif';
  const FW = '"Fraunces", Georgia, "Times New Roman", serif';
  const ZMIN = 0.8, ZMAX = 7;
  const easeOut = (k) => 1 - Math.pow(1 - Math.max(0, Math.min(1, k)), 3);
  const clamp01 = (k) => Math.max(0, Math.min(1, k));
  const RAD = 180 / Math.PI;

  function createGlobe() {
    let canvas, ctx, wrap, markersEl, tipEl, dpr = 1, W = 0, H = 0;
    let lcv, lctx, mcv, mctx;                       // pomocná plátna: osvětlený svět a maska světla
    let rot = [-15, -30, 0], zoom = 1, baseR = 200, cx = 0, cy = 0;
    const proj = d3.geoOrthographic().clipAngle(90).precision(0.6);
    let path = d3.geoPath(proj), pathL = null, pathM = null;
    let markers = [], arcs = [], selectedCountry = null, onMarker = () => {}, onCountry = () => {}, onLight = () => {}, onTap = null;
    let dirty = true, anim = null, autoSpin = true, vel = [0, 0], lastInteract = 0;
    let occupied = [], seaHits = [], showSeas = true, layer = 'trasa', arteries = [];
    // ---- svět: A / B ----
    let mode = (new URLSearchParams(location.search).get('svet') === 'tma') ? 'tma' : 'svet';
    const L = { sources: [], litC: new Map(), flashes: [], amb: { v: 0, from: 0, to: 0, t0: 0, dur: 1 }, world: false, station: null, contLit: {} };
    const arcBorn = new Map(); let hasPulseTimer = false;

    function contColor(k) { return (C.CONTINENTS[k] || C.CONTINENTS.AS).c; }

    function resize() {
      const r = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(50, r.width); H = Math.max(50, r.height);
      for (const c of [canvas, lcv, mcv]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      baseR = H > W * 1.3 ? Math.min(W * 0.47, H * 0.4) : Math.min(W, H) * 0.42;
      cx = W / 2; cy = H / 2 + (W < 600 ? -4 : 0);
      dirty = true;
    }

    // =====================  ROZSVĚCOVÁNÍ (varianta B)  =====================
    // Zdroje světla: kruhy na kouli (místo, region, oceán, celý svět). Státy: zvlášť, s rozběhem od středu.
    // Maska = součet měkkých kruhů a osvětlených států; osvětlený svět se vykreslí do pomocného plátna a maskou se vyřízne.
    function updateLights(now) {
      let busy = false;
      for (const s of L.sources) { const k = (now - s.t0) / s.dur; s.v = s.instant ? 1 : easeOut(k); if (k < 1) busy = true; }
      for (const [, e] of L.litC) { const k = (now - e.t0 - e.delay) / e.dur; e.v = e.instant ? 1 : easeOut(k); if (k < 1) busy = true; }
      const a = L.amb; { const k = (now - a.t0) / a.dur; a.v = k >= 1 ? a.to : a.from + (a.to - a.from) * easeOut(k); if (k < 1) busy = true; }
      L.flashes = L.flashes.filter((f) => now - f.t0 < f.dur); if (L.flashes.length) busy = true;
      if (L.station && !L.world && !hasPulseTimer) { hasPulseTimer = true; setInterval(() => { if (mode === 'tma' && L.station && !L.world) dirty = true; }, 80); }
      // podíl rozsvícených států na kontinentu (pro popisek kontinentu)
      const sum = {}; for (const [n, e] of L.litC) { const f = byName.get(n); if (f) sum[f.properties.k] = (sum[f.properties.k] || 0) + e.v; }
      L.contLit = {}; for (const k in kCount) L.contLit[k] = clamp01((sum[k] || 0) / kCount[k] * 2.4);
      return busy;
    }
    // jak moc svítí bod (lon, lat): 0 tma … 1 plné světlo
    function litAt(lon, lat) {
      if (mode !== 'tma') return 1;
      let best = 0;
      for (const s of L.sources) {
        if (s.v <= 0) continue;
        if (s.kind === 'world' && s.v >= 0.999) return 1;
        const edge = s.r * s.v, d = d3.geoDistance([lon, lat], [s.lon, s.lat]) * RAD;
        const val = d <= edge * 0.7 ? 1 : d <= edge ? (edge - d) / (edge * 0.3) : 0;
        if (val > best) best = val * Math.min(1, s.v * 2.2);
        if (best >= 1) return 1;
      }
      return best;
    }
    function litCountry(f) { const e = L.litC.get(f.properties.n); return Math.max(e ? e.v : 0, litAt(f.c[0], f.c[1])); }
    function ambient() { return mode === 'tma' ? L.amb.v : 1; }
    function hasLights() { return L.sources.length > 0 || L.litC.size > 0; }

    function ringDisc(c, p, lon, lat, rDeg, alpha) {
      if (rDeg <= 0.05) return;
      const steps = [[1, .09], [.95, .11], [.9, .14], [.85, .18], [.8, .24], [.75, .34], [.7, .5], [.65, 1]];
      for (const [k, a] of steps) {
        const poly = d3.geoCircle().center([lon, lat]).radius(Math.min(179.5, rDeg * k)).precision(rDeg > 60 ? 4 : 2)();
        c.beginPath(); p(poly); c.fillStyle = 'rgba(255,255,255,' + (a * alpha) + ')'; c.fill();
      }
    }
    function drawMask() {
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0); mctx.clearRect(0, 0, W, H);
      for (const s of L.sources) {
        if (s.kind === 'world' && s.v >= 0.999) { mctx.beginPath(); pathM(sphere); mctx.fillStyle = '#fff'; mctx.fill(); continue; }
        ringDisc(mctx, pathM, s.lon, s.lat, s.r * s.v, 1);
      }
      for (const [n, e] of L.litC) {
        if (e.v <= 0.01) continue; const f = byName.get(n); if (!f) continue;
        mctx.beginPath(); pathM(f); mctx.fillStyle = 'rgba(255,255,255,' + e.v + ')'; mctx.fill();
        mctx.lineWidth = 7 * zoom * 0.5 + 2; mctx.lineJoin = 'round'; mctx.strokeStyle = 'rgba(255,255,255,' + (0.28 * e.v) + ')'; mctx.stroke();   // jemný přesah světla přes pobřeží
      }
    }
    function drawDark(R) {
      const am = L.amb.v;
      const glow = ctx.createRadialGradient(cx, cy, R * 0.94, cx, cy, R * 1.2);
      glow.addColorStop(0, 'rgba(110,190,255,' + (0.04 + 0.5 * am) + ')'); glow.addColorStop(1, 'rgba(110,190,255,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, R * 1.2, 0, Math.PI * 2); ctx.fill();
      const g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      g.addColorStop(0, mix('#0b1822', '#12384f', am)); g.addColorStop(1, mix('#020407', '#071c2c', am));
      ctx.beginPath(); path(sphere); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); path(graticule); ctx.strokeStyle = 'rgba(160,205,230,' + (0.05 + 0.04 * am) + ')'; ctx.lineWidth = 0.6; ctx.stroke();
      ctx.strokeStyle = 'rgba(150,200,225,' + (0.16 + 0.1 * am) + ')'; ctx.lineWidth = zoom > 2 ? 0.9 : 0.6;
      for (const f of countries) { ctx.beginPath(); path(f); ctx.stroke(); }                 // jen obrysy pevnin
      if (L.station && visible(L.station.lon, L.station.lat, 0.02)) {                          // maják stanice: jediné světlo ve tmě
        const p = proj([L.station.lon, L.station.lat]), pulse = 0.5 + 0.5 * Math.sin(performance.now() / 700), rr = 26 + 6 * pulse;
        const gp = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr);
        gp.addColorStop(0, 'rgba(255,214,160,0.95)'); gp.addColorStop(0.25, 'rgba(255,150,90,0.45)'); gp.addColorStop(1, 'rgba(255,123,79,0)');
        ctx.fillStyle = gp; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, Math.PI * 2); ctx.fill();
      }
    }
    function mix(a, b, k) {
      const pa = [1, 3, 5].map((i) => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.substr(i, 2), 16));
      return 'rgb(' + pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(',') + ')';
    }
    function drawFlashes(now) {
      for (const f of L.flashes) {
        const k = (now - f.t0) / f.dur, e = easeOut(k), a = 1 - k;
        const poly = d3.geoCircle().center([f.lon, f.lat]).radius(Math.max(0.3, Math.min(120, f.r * 1.25 * e))).precision(2)();
        ctx.beginPath(); path(poly); ctx.strokeStyle = 'rgba(255,176,120,' + (0.85 * a) + ')'; ctx.lineWidth = 3 * a + 0.5; ctx.stroke();
        const p = proj([f.lon, f.lat]);
        if (p && visible(f.lon, f.lat, 0.02)) {
          const rr = 20 + 90 * e, gp = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr);
          gp.addColorStop(0, 'rgba(255,240,210,' + (0.9 * a) + ')'); gp.addColorStop(0.35, 'rgba(255,170,100,' + (0.4 * a) + ')'); gp.addColorStop(1, 'rgba(255,123,79,0)');
          ctx.fillStyle = gp; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    // veřejné API světla
    function lightUp(o) {
      const now = performance.now(), dur = o.dur || 1700, id = o.id || ('l' + L.sources.length);
      let lon = o.lon, lat = o.lat;
      const names = (o.countries || []).slice();
      for (const k of (o.continents || [])) countries.forEach((f) => { if (f.properties.k === k) names.push(f.properties.n); });
      if (lon == null && names.length) { const f = byName.get(names[0]); if (f) { lon = f.c[0]; lat = f.c[1]; } }
      if (o.lon != null || o.radius) L.sources.push({ id, lon, lat, r: o.radius || 12, t0: now, dur, v: 0, kind: o.kind || 'place' });
      for (const n of names) {
        const f = byName.get(n); if (!f || L.litC.has(n)) continue;
        const d = lon == null ? 0 : d3.geoDistance(f.c, [lon, lat]) * RAD;
        L.litC.set(n, { t0: now, delay: Math.min(1600, d * 22), dur: 1100, v: 0 });
      }
      for (const on of (o.oceans || [])) SEA_LIST.filter((s) => s.n === on).forEach((s) => L.sources.push({ id: 'o:' + on, lon: s.lon, lat: s.lat, r: s.t === 0 ? 30 : 14, t0: now + 120, dur: dur + 600, v: 0, kind: 'ocean' }));
      if (o.flash !== false && lon != null) L.flashes.push({ lon, lat, r: o.radius || 14, t0: now, dur: 1500 });
      if (o.ambient != null) setAmbient(o.ambient, 2200);
      dirty = true; onLight(o);
    }
    function setAmbient(v, dur) { const now = performance.now(); L.amb = { v: L.amb.v, from: L.amb.v, to: clamp01(v), t0: now, dur: dur || 1800 }; dirty = true; }
    // úsvit: světlo se rozlije po celém světě, přijde denní světlo a atmosféra
    function sunrise(lon, lat, dur) {
      const now = performance.now(); dur = dur || 4600; L.world = true;
      L.sources.push({ id: 'sunrise', lon: lon == null ? 15 : lon, lat: lat == null ? 30 : lat, r: 200, t0: now, dur, v: 0, kind: 'world' });
      L.flashes.push({ lon: lon == null ? 15 : lon, lat: lat == null ? 30 : lat, r: 90, t0: now, dur: 2600 });
      setAmbient(1, dur); dirty = true;
    }
    function getLightState() {
      return { mode, sources: L.sources.map((s) => ({ id: s.id, lon: s.lon, lat: s.lat, r: s.r, kind: s.kind })), countries: [...L.litC.keys()], ambient: L.amb.to, world: L.world, station: L.station };
    }
    function setLightState(st) {
      L.sources = []; L.litC = new Map(); L.flashes = []; L.world = false;
      if (!st) { setAmbient(0, 1); L.amb.v = 0; dirty = true; return; }
      for (const s of (st.sources || [])) L.sources.push({ ...s, t0: 0, dur: 1, v: 1, instant: true });
      for (const n of (st.countries || [])) L.litC.set(n, { t0: 0, delay: 0, dur: 1, v: 1, instant: true });
      L.world = !!st.world; L.amb = { v: st.ambient || 0, from: st.ambient || 0, to: st.ambient || 0, t0: 0, dur: 1 };
      if (st.station !== undefined) setStation(st.station);
      dirty = true;
    }
    // slabé světlo stanice: výchozí „bod života“ ve tmě
    function setStation(p) {
      L.sources = L.sources.filter((s) => s.id !== 'station'); L.station = p || null;
      if (p) L.sources.push({ id: 'station', lon: p.lon, lat: p.lat, r: p.radius || 5, t0: 0, dur: 1, v: 1, instant: true, kind: 'station' });
      dirty = true;
    }
    function resetLights() { setLightState(null); if (L.station) setStation(L.station); }
    function setMode(m) { mode = m === 'tma' ? 'tma' : 'svet'; dirty = true; }

    // =====================  VYKRESLENÍ  =====================
    function paintWorld(c, p, sel) {
      const R = baseR * zoom;
      const sea = c.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      sea.addColorStop(0, '#3d8fe0'); sea.addColorStop(0.7, '#1c5bb0'); sea.addColorStop(1, '#123f86');
      c.beginPath(); p(sphere); c.fillStyle = sea; c.fill();
      c.beginPath(); p(graticule); c.strokeStyle = 'rgba(255,255,255,0.10)'; c.lineWidth = 0.7; c.stroke();
      for (const f of countries) { c.beginPath(); p(f); c.fillStyle = f === sel ? '#fff3b0' : contColor(f.properties.k); c.fill(); }
      c.beginPath(); p(borders); c.strokeStyle = 'rgba(40,60,40,0.35)'; c.lineWidth = zoom > 2 ? 0.8 : 0.5; c.stroke();
      if (sel) { c.beginPath(); p(sel); c.strokeStyle = '#ffb300'; c.lineWidth = 2; c.stroke(); }
    }

    function drawArcs(now) {
      if (!arcs.length) return false; let busy = false;
      ctx.save(); ctx.lineCap = 'round';
      for (const a of arcs) {
        const key = a.key || (a.from + '>' + a.to);
        if (!arcBorn.has(key)) arcBorn.set(key, a.instant ? now - 5000 : now);
        const k = clamp01((now - arcBorn.get(key)) / 1500), e = k < 1 ? easeOut(k) : 1;
        if (k < 1) busy = true;
        const tip = e < 1 ? d3.geoInterpolate(a.from, a.to)(e) : a.to;
        const ls = { type: 'LineString', coordinates: e < 1 ? sample(a.from, tip) : [a.from, a.to] };
        ctx.beginPath(); path(ls);
        if (a.preview) {
          ctx.strokeStyle = 'rgba(91,192,232,0.22)'; ctx.lineWidth = 5; ctx.stroke();
          ctx.strokeStyle = 'rgba(186,232,255,0.82)'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 7]); ctx.lineDashOffset = -(now / 95); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
        } else {
          ctx.strokeStyle = a.gold ? 'rgba(242,193,102,0.32)' : 'rgba(255,123,79,0.28)'; ctx.lineWidth = a.gold ? 8.5 : 7.5; ctx.stroke();
          ctx.strokeStyle = a.gold ? 'rgba(255,226,160,0.98)' : 'rgba(255,204,168,0.98)'; ctx.lineWidth = a.gold ? 2.1 : 1.9; ctx.setLineDash(e < 1 ? [] : [7, 5]); ctx.stroke(); ctx.setLineDash([]);
        }
        if (e < 1) {                                          // jiskra na špičce rozsvěcované nitě
          const p = proj(tip);
          if (p) { const gp = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 14); gp.addColorStop(0, 'rgba(255,255,255,1)'); gp.addColorStop(0.4, 'rgba(255,170,110,.7)'); gp.addColorStop(1, 'rgba(255,123,79,0)'); ctx.fillStyle = gp; ctx.beginPath(); ctx.arc(p[0], p[1], 14, 0, 7); ctx.fill(); }
        }
      }
      ctx.restore(); return busy;
    }
    function sample(a, b) { const i = d3.geoInterpolate(a, b), out = []; for (let k = 0; k <= 24; k++) out.push(i(k / 24)); return out; }

    function setLayer(name, artList) {
      layer = (name === 'tepny' || name === 'podnebi') ? name : 'trasa';
      if (artList) arteries = artList.map((a) => ({ ...a, pts: a.via ? sample(a.from, a.via).concat(sample(a.via, a.to).slice(1)) : sample(a.from, a.to) }));
      dirty = true;
    }
    function parallelPts(lat) {
      const pts = [];
      for (let lon = -180; lon <= 180; lon += 5) pts.push([lon, lat]);
      return { type: 'LineString', coordinates: pts };
    }
    function drawClimate() {
      if (layer !== 'podnebi' || mode === 'tma') return;
      const lines = [
        { lat: 0, label: 'Rovník (0°)', col: 'rgba(232,107,60,0.85)', dash: [], w: 2 },
        { lat: 23.4, label: 'Obratník Raka', col: 'rgba(232,195,122,0.82)', dash: [6, 5], w: 1.4 },
        { lat: -23.4, label: 'Obratník Kozoroha', col: 'rgba(232,195,122,0.82)', dash: [6, 5], w: 1.4 },
        { lat: 66.6, label: 'Severní polární kruh', col: 'rgba(130,210,255,0.85)', dash: [4, 4], w: 1.4 },
        { lat: -66.6, label: 'Jižní polární kruh', col: 'rgba(130,210,255,0.85)', dash: [4, 4], w: 1.4 }
      ];
      ctx.save();
      ctx.font = '600 11px ' + FU;
      ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
      for (const ln of lines) {
        ctx.beginPath(); path(parallelPts(ln.lat));
        ctx.setLineDash(ln.dash);
        ctx.strokeStyle = ln.col; ctx.lineWidth = ln.w; ctx.stroke();
        // Place label near front meridian
        const midLon = -rot[0];
        if (visible(midLon, ln.lat, 0.2)) {
          const pt = proj([midLon, ln.lat]);
          if (pt) {
            ctx.setLineDash([]);
            const tw = ctx.measureText(ln.label).width + 12;
            ctx.fillStyle = 'rgba(13,27,38,0.78)';
            ctx.beginPath(); ctx.roundRect ? ctx.roundRect(pt[0] - tw / 2, pt[1] - 10, tw, 20, 99) : ctx.rect(pt[0] - tw / 2, pt[1] - 10, tw, 20);
            ctx.fill();
            ctx.fillStyle = ln.col; ctx.fillText(ln.label, pt[0], pt[1]);
          }
        }
      }
      ctx.restore();
    }
    function drawArteries(now) {
      if (layer !== 'tepny' || mode === 'tma' || !arteries.length) return false;
      ctx.save();
      ctx.lineCap = 'round';
      for (let idx = 0; idx < arteries.length; idx++) {
        const a = arteries[idx];
        const line = { type: 'LineString', coordinates: a.pts };
        ctx.beginPath(); path(line);
        ctx.strokeStyle = 'rgba(232,195,122,0.22)'; ctx.lineWidth = 5; ctx.setLineDash([]); ctx.stroke();
        ctx.beginPath(); path(line);
        ctx.strokeStyle = a.color || 'rgba(61,168,162,0.88)'; ctx.lineWidth = 2;
        ctx.setLineDash([7, 7]); ctx.lineDashOffset = -(now * 0.025 + idx * 9); ctx.stroke();
        // Animated pulse dot along artery
        const k = ((now * 0.00022 + idx * 0.17) % 1);
        const pos = a.pts[Math.min(a.pts.length - 1, Math.floor(k * a.pts.length))];
        if (pos && visible(pos[0], pos[1], 0.05)) {
          const p = proj(pos);
          if (p) {
            ctx.setLineDash([]);
            ctx.fillStyle = '#fff5dc';
            ctx.beginPath(); ctx.arc(p[0], p[1], 3.3, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
      ctx.restore();
      return true;
    }

    function draw() {
      const R = baseR * zoom, now = performance.now();
      proj.scale(R).translate([cx, cy]).rotate(rot);
      let busy = false;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (mode === 'tma') {
        busy = updateLights(now);
        drawDark(R);
        if (hasLights()) {
          lctx.setTransform(dpr, 0, 0, dpr, 0, 0); lctx.clearRect(0, 0, W, H);
          // atmosféra pod osvětlenou částí
          paintWorld(lctx, pathL, selectedCountry);
          drawMask();
          lctx.globalCompositeOperation = 'destination-in'; lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.drawImage(mcv, 0, 0); lctx.globalCompositeOperation = 'source-over';
          ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(lcv, 0, 0); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
      } else {
        const glow = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.18);
        glow.addColorStop(0, 'rgba(110,190,255,0.55)'); glow.addColorStop(1, 'rgba(110,190,255,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2); ctx.fill();
        paintWorld(ctx, path, selectedCountry);
      }
      // vrstvy souvislostí (Trasa / Tepny / Podnebí)
      if (layer === 'podnebi') drawClimate();
      if (layer === 'tepny') { if (drawArteries(now)) busy = true; }
      else if (drawArcs(now)) busy = true;
      // 3D stínování
      const shA = mode === 'tma' ? 0.35 + 0.65 * L.amb.v : 1;
      const sh = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.45, R * 0.05, cx, cy, R * 1.02);
      sh.addColorStop(0, 'rgba(255,255,255,' + 0.22 * shA + ')'); sh.addColorStop(0.45, 'rgba(255,255,255,0)'); sh.addColorStop(0.85, 'rgba(0,10,40,0.18)'); sh.addColorStop(1, 'rgba(0,10,40,0.5)');
      ctx.beginPath(); path(sphere); ctx.fillStyle = sh; ctx.fill();
      drawLabels();
      if (mode === 'tma') drawFlashes(now);
      placeMarkers();
      dirty = busy;
    }

    function drawLabels() {
      occupied = []; seaHits = [];
      ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
      const dark = mode === 'tma';
      if (zoom < 2.6) {
        const fs = Math.round(12 + zoom * 2);
        ctx.font = '650 ' + fs + 'px ' + FU;
        for (const k in C.CONTINENTS) {
          if (k === 'RU') continue;
          const c = C.CONTINENTS[k]; if (!visible(c.lon, c.lat, 0.25)) continue;
          const lv = dark ? Math.max(litAt(c.lon, c.lat), L.contLit[k] || 0) : 1; if (lv < 0.05) continue;
          const p = proj([c.lon, c.lat]);
          ctx.save(); ctx.globalAlpha = lv;
          ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(10,30,60,0.55)'; ctx.strokeText(c.n, p[0], p[1]);
          ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fillText(c.n, p[0], p[1]); ctx.restore();
          occupy(p[0], p[1], ctx.measureText(c.n).width, fs);
        }
      } else if (zoom >= 3) {
        ctx.font = '650 12px ' + FU;
        for (const f of countries) {
          const c = f.c; if (f.a * zoom * zoom < 0.012 || !visible(c[0], c[1], 0.3)) continue;
          const lv = dark ? litCountry(f) : 1; if (lv < 0.08) continue;
          const p = proj(c);
          ctx.save(); ctx.globalAlpha = lv;
          ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.strokeText(f.properties.n, p[0], p[1]);
          ctx.fillStyle = '#1d2b3a'; ctx.fillText(f.properties.n, p[0], p[1]); ctx.restore();
          occupy(p[0], p[1], ctx.measureText(f.properties.n).width, 12);
        }
      }
      if (showSeas) drawSeas(dark);
    }

    // ---- popisky oceánů a moří (data/seas.js) ----
    function occupy(x, y, w, h) { occupied.push({ x: x - w / 2, y: y - h / 2, w, h }); }
    function overlaps(bx) { return occupied.some((o) => bx.x < o.x + o.w && bx.x + bx.w > o.x && bx.y < o.y + o.h && bx.y + bx.h > o.y); }
    function angDist(lon, lat) { return d3.geoDistance([0, 0], d3.geoRotation(rot)([lon, lat])); }
    function spacedWidth(t, sp) { let w = 0; for (const ch of t) w += ctx.measureText(ch).width + sp; return w - sp; }
    function drawSpaced(t, x, y, sp, halo, fill, lw) {
      const w = spacedWidth(t, sp); let x0 = x - w / 2;
      ctx.textAlign = 'left';
      for (const ch of t) { if (halo) { ctx.lineWidth = lw; ctx.strokeStyle = halo; ctx.strokeText(ch, x0, y); } ctx.fillStyle = fill; ctx.fillText(ch, x0, y); x0 += ctx.measureText(ch).width + sp; }
      ctx.textAlign = 'center';
    }
    function drawSeas(dark) {
      ctx.save();
      for (const s of SEA_LIST) {
        if (zoom < s.z || zoom > (s.zx || 99)) continue;
        const d = angDist(s.lon, s.lat);
        if (d > Math.PI / 2 - 0.22) continue;
        const lv = dark ? litAt(s.lon, s.lat) : 1; if (lv < 0.05) continue;
        const fade = Math.max(0, Math.min(1, (Math.PI / 2 - 0.22 - d) / 0.35)) * lv;
        const p = proj([s.lon, s.lat]);
        let size, sp, weight;
        if (s.t === 0) { size = Math.min(23, 12.5 + zoom * 1.7); sp = size * 0.42; weight = 420; }
        else if (s.t === 1) { size = Math.min(17, 13 + zoom * 0.5); sp = size * 0.1; weight = 460; }
        else if (s.t === 2) { size = Math.min(15, 12 + zoom * 0.4); sp = size * 0.05; weight = 460; }
        else { size = 12; sp = 0.4; weight = 480; }
        ctx.font = 'italic ' + weight + ' ' + size + 'px ' + FW;
        const w = spacedWidth(s.n, sp);
        const bx = { x: p[0] - w / 2 - 4, y: p[1] - size / 2 - 3, w: w + 8, h: size + 6 };
        if (overlaps(bx)) continue;
        occupied.push(bx);
        ctx.globalAlpha = fade * (s.t === 0 ? 0.9 : 0.97);
        drawSpaced(s.n, p[0], p[1], sp, 'rgba(6,34,84,0.78)', s.t === 0 ? '#d4eeff' : '#e4f6ff', 3.4);
        seaHits.push({ s, bx });
      }
      ctx.restore();
    }
    function seaAtScreen(x, y) {
      for (const h of seaHits) { const b = h.bx; if (x >= b.x - 8 && x <= b.x + b.w + 8 && y >= b.y - 8 && y <= b.y + b.h + 8) return h.s; }
      return null;
    }

    function visible(lon, lat, margin) {
      const r = d3.geoRotation(rot)([lon, lat]);
      const d = d3.geoDistance([0, 0], r);
      return d < Math.PI / 2 - (margin || 0);
    }

    function placeMarkers() {
      const placed = [];
      for (const m of markers) {
        const vis = visible(m.lon, m.lat, 0.05);
        if (!vis) { if (m.el.style.display !== 'none') m.el.style.display = 'none'; continue; }
        let p = proj([m.lon, m.lat]), x = p[0], y = p[1];
        if (mode === 'tma') m.el.style.opacity = (0.22 + 0.78 * litAt(m.lon, m.lat)).toFixed(2); else if (m.el.style.opacity) m.el.style.opacity = '';
        if (m.small) { m.el.style.display = ''; m.el.style.transform = 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px)'; continue; }
        let k = 0;
        while (k < 8 && placed.some((q) => Math.hypot(q[0] - x, q[1] - y) < 40)) { const a = k * 1.1 - 0.6; x = p[0] + Math.cos(a) * 44; y = p[1] + Math.sin(a) * 44; k++; if (k > 5) { x = p[0] + Math.cos(a) * 80; y = p[1] + Math.sin(a) * 80; } }
        placed.push([x, y]);
        m.el.style.display = '';
        m.el.style.transform = 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px)';
      }
    }

    function setMarkers(list) {
      markersEl.innerHTML = '';
      markers = list.map((m) => {
        const el = document.createElement('button');
        el.className = 'marker ' + (m.cls || '');
        el.dataset.id = m.id;
        el.setAttribute('aria-label', m.label);
        el.innerHTML = '<span class="mk-in" style="--c:' + m.color + '">' + m.icon + '</span>' + (m.badge ? '<span class="mk-b">' + m.badge + '</span>' : '');
        el.addEventListener('click', (e) => { if (e.detail === 0) onMarker(m.id); });   // klávesnice (Enter/mezerník)
        markersEl.appendChild(el);
        return { ...m, el };
      });
      dirty = true;
    }
    function setArcs(a) { arcs = a; dirty = true; }

    function loop(t) {
      if (anim) {
        const k = Math.min(1, (t - anim.t0) / anim.dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const r = anim.ri(e); rot = [r[0], r[1], 0]; zoom = anim.z0 + (anim.z1 - anim.z0) * e; dirty = true;
        if (k >= 1) { anim = null; }
      } else if (Math.abs(vel[0]) > 0.01 || Math.abs(vel[1]) > 0.01) {
        rot[0] += vel[0]; rot[1] = clampLat(rot[1] + vel[1]); vel[0] *= 0.92; vel[1] *= 0.92; dirty = true;
      } else if (autoSpin && t - lastInteract > 4000) {
        rot[0] += 0.08; dirty = true;
      }
      if (dirty) draw();
      requestAnimationFrame(loop);
    }
    const clampLat = (v) => Math.max(-85, Math.min(85, v));

    function flyTo(lon, lat, z, dur) {
      const from = [-rot[0], -rot[1]], to = [lon, lat];
      const gi = d3.geoInterpolate(from, to);
      anim = { t0: performance.now(), dur: dur || 1100, ri: (e) => { const p = gi(e); return [-p[0], -p[1]]; }, z0: zoom, z1: z == null ? zoom : z };
      vel = [0, 0]; lastInteract = performance.now(); autoSpin = false; hideTip();
    }
    function setZoom(z) { zoom = Math.max(ZMIN, Math.min(ZMAX, z)); dirty = true; lastInteract = performance.now(); }

    function bind(opts) {
      const pts = new Map(); let start = null, pinch = null, moved = false;
      wrap.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.globe-ctrl, .g-ctrl')) return;
        if (e.isPrimary) { pts.clear(); pinch = null; }
        try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        anim = null; vel = [0, 0]; autoSpin = false; lastInteract = performance.now();
        if (pts.size === 1) { start = { x: e.clientX, y: e.clientY, t: performance.now(), target: e.target, lx: e.clientX, ly: e.clientY, lt: performance.now() }; moved = false; }
        if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: zoom }; moved = true; }
      });
      wrap.addEventListener('pointermove', (e) => {
        if (!pts.has(e.pointerId)) return;
        const prev = pts.get(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        lastInteract = performance.now();
        if (pts.size >= 2 && pinch) {
          const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
          setZoom(pinch.z * d / Math.max(10, pinch.d)); return;
        }
        if (!start) return;
        if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 7) moved = true;
        if (!moved) return;
        hideTip();
        const k = 180 / Math.PI / (baseR * zoom);
        const dx = (e.clientX - prev.x) * k, dy = (e.clientY - prev.y) * k;
        rot[0] += dx; rot[1] = clampLat(rot[1] - dy);
        const now = performance.now(), dt = Math.max(8, now - start.lt);
        const cap = (v) => Math.max(-2.5, Math.min(2.5, v));
        vel = [cap(dx * 8 / dt), cap(-dy * 8 / dt)]; start.lt = now;
        dirty = true;
      });
      const end = (e) => {
        if (!pts.has(e.pointerId)) return;
        pts.delete(e.pointerId);
        if (pts.size < 2) pinch = null;
        if (pts.size === 0) {
          if (start && !moved && performance.now() - start.t < 600) {
            vel = [0, 0];
            const mk = start.target.closest && start.target.closest('.marker');
            if (mk) onMarker(mk.dataset.id); else tapAt(e.clientX, e.clientY);
          } else if (performance.now() - (start ? start.lt : 0) > 80) vel = [0, 0];
          start = null;
        }
      };
      wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', end);
      wrap.addEventListener('wheel', (e) => { e.preventDefault(); setZoom(zoom * Math.exp(-e.deltaY * 0.0015)); autoSpin = false; }, { passive: false });
      window.addEventListener('resize', () => { resize(); });
      const q = (a, b) => wrap.querySelector(a) || wrap.querySelector(b);
      const zi = q('#zoom-in', '[data-g="in"]'), zo = q('#zoom-out', '[data-g="out"]'), zh = q('#zoom-home', '[data-g="home"]');
      if (zi) zi.addEventListener('click', () => { flyTo(-rot[0], -rot[1], Math.min(ZMAX, zoom * 1.6), 350); });
      if (zo) zo.addEventListener('click', () => { flyTo(-rot[0], -rot[1], Math.max(ZMIN, zoom / 1.6), 350); });
      if (zh) zh.addEventListener('click', () => { flyTo(15, 25, 1, 900); selectedCountry = null; hideTip(); });
    }

    function tapAt(x, y) {
      const r = canvas.getBoundingClientRect();
      const p = proj.invert([x - r.left, y - r.top]);
      if (!p || Math.hypot(x - r.left - cx, y - r.top - cy) > baseR * zoom) { selectedCountry = null; hideTip(); dirty = true; return; }
      const f = countries.find((c) => d3.geoContains(c, p));
      const seaTap = f ? null : seaAtScreen(x - r.left, y - r.top);
      if (onTap && onTap(p, f, seaTap) === true) { selectedCountry = f || null; dirty = true; return; }
      if (mode === 'tma' && litAt(p[0], p[1]) < 0.3 && !(f && litCountry(f) > 0.3)) {   // ve tmě nic nevidíš
        selectedCountry = null; dirty = true; showTip({ properties: { n: 'Zatím ve tmě', kindText: 'Obnov souvislosti a rozsvítíš to' } }, x - r.left, y - r.top); return;
      }
      selectedCountry = f || null; dirty = true;
      if (f) { pulseAt(x - r.left, y - r.top); showTip(f, x - r.left, y - r.top); onCountry(f); }
      else { const sea = seaAtScreen(x - r.left, y - r.top); if (sea) { pulseAt(x - r.left, y - r.top); showTip({ properties: { n: sea.n, kindText: SEA_KIND[sea.t] } }, x - r.left, y - r.top); } else hideTip(); onCountry(null, p, sea); }
    }
    function showTip(f, x, y) {
      const k = C.CONTINENTS[f.properties.k];
      tipEl.innerHTML = '<b>' + f.properties.n + '</b><span>' + (f.properties.kindText || (k ? k.n : '')) + '</span>';
      tipEl.style.left = Math.max(70, Math.min(W - 70, x)) + 'px'; tipEl.style.top = Math.max(30, y - 14) + 'px';
      tipEl.classList.remove('hidden');
      clearTimeout(showTip.t); showTip.t = setTimeout(hideTip, 2600);
    }
    function hideTip() { tipEl && tipEl.classList.add('hidden'); }
    function pulseAt(x, y) {
      if (!wrap || mode === 'tma') return;
      const el = document.createElement('span');
      el.className = 'g-pulse';
      el.style.left = x + 'px'; el.style.top = y + 'px';
      wrap.appendChild(el);
      setTimeout(() => el.remove(), 700);
    }
    function flyToPlace(name) {
      const f = byName.get(name);
      if (f && f.c) { selectedCountry = f; dirty = true; flyTo(f.c[0], f.c[1], 1.9, 1000); return true; }
      const sea = SEA_LIST.find((q) => q.n === name);
      if (sea) { selectedCountry = null; dirty = true; flyTo(sea.lon, sea.lat, 1.5, 1000); return true; }
      return false;
    }
    function placeCoords(name) {
      const f = byName.get(name);
      if (f && f.c) return f.c.slice();
      const sea = SEA_LIST.find((q) => q.n === name);
      if (sea) return [sea.lon, sea.lat];
      return null;
    }
    function pulseLonLat(lon, lat, cls) {
      const pt = proj([lon, lat]);
      if (!pt || !wrap || !visible(lon, lat, 0)) return;
      const el = document.createElement('span');
      el.className = 'g-pulse ' + (cls || 'g-pulse--gold');
      el.style.left = pt[0] + 'px'; el.style.top = pt[1] + 'px';
      wrap.appendChild(el);
      setTimeout(() => el.remove(), 800);
    }

    function init(opts) {
      opts = opts || {};
      wrap = opts.wrap || document.getElementById('globe-wrap'); canvas = wrap.querySelector('canvas');
      ctx = canvas.getContext('2d'); path = d3.geoPath(proj, ctx);
      lcv = document.createElement('canvas'); mcv = document.createElement('canvas'); lctx = lcv.getContext('2d'); mctx = mcv.getContext('2d');
      pathL = d3.geoPath(proj, lctx); pathM = d3.geoPath(proj, mctx);
      markersEl = wrap.querySelector('#markers, .g-markers'); tipEl = wrap.querySelector('#country-tip, .g-tip');
      onMarker = opts.onMarker || onMarker; onCountry = opts.onCountry || onCountry; onLight = opts.onLight || onLight; onTap = opts.onTap || onTap;
      if (opts.mode) mode = opts.mode === 'tma' ? 'tma' : 'svet';
      if (opts.autoSpin === false) autoSpin = false;
      resize(); bind(opts);
      if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('italic 14px "Fraunces"', 'Čeština'), document.fonts.load('650 12px "Instrument Sans"', 'Čeština'), document.fonts.load('italic 14px "Fraunces"', 'abc')]).then(() => { dirty = true; }).catch(() => {});
      if (window.ResizeObserver) new ResizeObserver(resize).observe(wrap);
      requestAnimationFrame(loop);
    }

    return {
      init, setMarkers, setTap(fn) { onTap = fn || null; },
      project(ll) { const p = proj(ll); const r = canvas.getBoundingClientRect(); return p && visible(ll[0], ll[1], 0) ? [r.left + p[0], r.top + p[1]] : null; }, setArcs, flyTo, flyToPlace, placeCoords, pulseLonLat, setLayer, get layer() { return layer; }, resize,
      get state() { return { rot: rot.slice(), zoom }; },
      countryCount: countries.length,
      stopSpin() { autoSpin = false; },
      setSeaLabels(on) { showSeas = !!on; dirty = true; },
      get seaCount() { return SEA_LIST.length; },
      markDirty() { dirty = true; },
      // světlo
      get mode() { return mode; }, setMode,
      lightUp, sunrise, setAmbient, setStation, resetLights, getLightState, setLightState, litAt,
      get ambient() { return L.amb.v; }
    };
  }
  window.createGlobe = createGlobe;
  window.Globe = createGlobe();
})();
