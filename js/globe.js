/* Interaktivní glóbus: ortografická projekce d3-geo na canvasu, značky misí jako HTML tlačítka. */
window.Globe = (function () {
  const C = window.CONTENT;
  const topo = window.WORLD;
  const countries = topojson.feature(topo, topo.objects.countries).features;
  const borders = topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b);
  const graticule = d3.geoGraticule10();
  const sphere = { type: 'Sphere' };
  countries.forEach((f) => { f.c = d3.geoCentroid(f); f.a = d3.geoArea(f); });

  let canvas, ctx, wrap, markersEl, tipEl, dpr = 1, W = 0, H = 0;
  let rot = [-15, -30, 0], zoom = 1, baseR = 200, cx = 0, cy = 0;
  const proj = d3.geoOrthographic().clipAngle(90).precision(0.6);
  let path = d3.geoPath(proj);
  let markers = [], arcs = [], selectedCountry = null, onMarker = () => {}, onCountry = () => {};
  let dirty = true, anim = null, autoSpin = true, vel = [0, 0], lastInteract = 0;
  const ZMIN = 0.8, ZMAX = 7;

  function contColor(k, alpha) { const c = (C.CONTINENTS[k] || C.CONTINENTS.AS).c; return c; }

  function resize() {
    const r = wrap.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(50, r.width); H = Math.max(50, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    baseR = H > W * 1.3 ? Math.min(W * 0.47, H * 0.4) : Math.min(W, H) * 0.42;
    cx = W / 2; cy = H / 2 + (W < 600 ? -4 : 0);
    dirty = true;
  }

  function draw() {
    const R = baseR * zoom;
    proj.scale(R).translate([cx, cy]).rotate(rot);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    // atmosféra
    const glow = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.18);
    glow.addColorStop(0, 'rgba(110,190,255,0.55)'); glow.addColorStop(1, 'rgba(110,190,255,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2); ctx.fill();
    // oceán
    const sea = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    sea.addColorStop(0, '#3d8fe0'); sea.addColorStop(0.7, '#1c5bb0'); sea.addColorStop(1, '#123f86');
    ctx.beginPath(); path(sphere); ctx.fillStyle = sea; ctx.fill();
    // síť
    ctx.beginPath(); path(graticule); ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 0.7; ctx.stroke();
    // pevniny
    for (const f of countries) {
      ctx.beginPath(); path(f);
      ctx.fillStyle = f === selectedCountry ? '#fff3b0' : contColor(f.properties.k);
      ctx.fill();
    }
    ctx.beginPath(); path(borders); ctx.strokeStyle = 'rgba(40,60,40,0.35)'; ctx.lineWidth = zoom > 2 ? 0.8 : 0.5; ctx.stroke();
    if (selectedCountry) { ctx.beginPath(); path(selectedCountry); ctx.strokeStyle = '#ffb300'; ctx.lineWidth = 2; ctx.stroke(); }
    // souvislosti – oblouky
    if (arcs.length) {
      ctx.save(); ctx.lineCap = 'round';
      for (const a of arcs) {
        ctx.beginPath(); path({ type: 'LineString', coordinates: [a.from, a.to] });
        ctx.strokeStyle = 'rgba(255,215,90,0.25)'; ctx.lineWidth = 6; ctx.stroke();
        ctx.strokeStyle = 'rgba(255,230,140,0.95)'; ctx.lineWidth = 1.8; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();
    }
    // 3D stínování
    const sh = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.45, R * 0.05, cx, cy, R * 1.02);
    sh.addColorStop(0, 'rgba(255,255,255,0.22)'); sh.addColorStop(0.45, 'rgba(255,255,255,0)'); sh.addColorStop(0.85, 'rgba(0,10,40,0.18)'); sh.addColorStop(1, 'rgba(0,10,40,0.5)');
    ctx.beginPath(); path(sphere); ctx.fillStyle = sh; ctx.fill();
    // popisky kontinentů
    if (zoom < 2.6) {
      ctx.font = '600 ' + Math.round(12 + zoom * 2) + 'px system-ui, -apple-system, Segoe UI, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const k in C.CONTINENTS) {
        if (k === 'RU') continue;
        const c = C.CONTINENTS[k]; if (!visible(c.lon, c.lat, 0.25)) continue;
        const p = proj([c.lon, c.lat]);
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(10,30,60,0.55)'; ctx.strokeText(c.n, p[0], p[1]);
        ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fillText(c.n, p[0], p[1]);
      }
    } else if (zoom >= 3) {
      ctx.font = '600 12px system-ui, -apple-system, Segoe UI, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const f of countries) {
        const c = f.c; if (f.a * zoom * zoom < 0.012 || !visible(c[0], c[1], 0.3)) continue;
        const p = proj(c);
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.strokeText(f.properties.n, p[0], p[1]);
        ctx.fillStyle = '#1d2b3a'; ctx.fillText(f.properties.n, p[0], p[1]);
      }
    }
    placeMarkers();
    dirty = false;
  }

  function visible(lon, lat, margin) {
    const r = d3.geoRotation(rot)([lon, lat]);
    // úhlová vzdálenost od středu pohledu
    const d = d3.geoDistance([0, 0], r);
    return d < Math.PI / 2 - (margin || 0);
  }

  function placeMarkers() {
    const placed = [];
    for (const m of markers) {
      const vis = visible(m.lon, m.lat, 0.05);
      if (!vis) { if (m.el.style.display !== 'none') m.el.style.display = 'none'; continue; }
      let p = proj([m.lon, m.lat]), x = p[0], y = p[1];
      if (m.small) { m.el.style.display = ''; m.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; continue; }
      // rozestoupení překrývajících se značek
      let k = 0;
      while (k < 8 && placed.some((q) => Math.hypot(q[0] - x, q[1] - y) < 40)) { const a = k * 1.1 - 0.6; x = p[0] + Math.cos(a) * 44; y = p[1] + Math.sin(a) * 44; k++; if (k > 5) { x = p[0] + Math.cos(a) * 80; y = p[1] + Math.sin(a) * 80; } }
      placed.push([x, y]);
      m.el.style.display = '';
      m.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
  }

  function setMarkers(list) {
    markersEl.innerHTML = '';
    markers = list.map((m) => {
      const el = document.createElement('button');
      el.className = 'marker ' + (m.cls || '');
      el.dataset.id = m.id;
      el.setAttribute('aria-label', m.label);
      el.innerHTML = `<span class="mk-in" style="--c:${m.color}">${m.icon}</span>${m.badge ? `<span class="mk-b">${m.badge}</span>` : ''}`;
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

  function bind() {
    const pts = new Map(); let start = null, pinch = null, moved = false;
    wrap.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.globe-ctrl')) return;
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
    wrap.querySelector('#zoom-in').addEventListener('click', () => { flyTo(-rot[0], -rot[1], Math.min(ZMAX, zoom * 1.6), 350); });
    wrap.querySelector('#zoom-out').addEventListener('click', () => { flyTo(-rot[0], -rot[1], Math.max(ZMIN, zoom / 1.6), 350); });
    wrap.querySelector('#zoom-home').addEventListener('click', () => { flyTo(15, 25, 1, 900); selectedCountry = null; hideTip(); });
  }

  function tapAt(x, y) {
    const r = canvas.getBoundingClientRect();
    const p = proj.invert([x - r.left, y - r.top]);
    if (!p || Math.hypot(x - r.left - cx, y - r.top - cy) > baseR * zoom) { selectedCountry = null; hideTip(); dirty = true; return; }
    const f = countries.find((c) => d3.geoContains(c, p));
    selectedCountry = f || null; dirty = true;
    if (f) { showTip(f, x - r.left, y - r.top); onCountry(f); } else { hideTip(); onCountry(null, p); }
  }
  function showTip(f, x, y) {
    const k = C.CONTINENTS[f.properties.k];
    tipEl.innerHTML = `<b>${f.properties.n}</b><span>${k ? k.n : ''}</span>`;
    tipEl.style.left = Math.max(70, Math.min(W - 70, x)) + 'px'; tipEl.style.top = Math.max(30, y - 14) + 'px';
    tipEl.classList.remove('hidden');
    clearTimeout(showTip.t); showTip.t = setTimeout(hideTip, 2600);
  }
  function hideTip() { tipEl && tipEl.classList.add('hidden'); }

  function init(opts) {
    wrap = document.getElementById('globe-wrap'); canvas = document.getElementById('globe'); ctx = canvas.getContext("2d"); path = d3.geoPath(proj, ctx);
    markersEl = document.getElementById('markers'); tipEl = document.getElementById('country-tip');
    onMarker = opts.onMarker || onMarker; onCountry = opts.onCountry || onCountry;
    resize(); bind();
    if (window.ResizeObserver) new ResizeObserver(resize).observe(wrap);
    requestAnimationFrame(loop);
  }

  return {
    init, setMarkers, setArcs, flyTo, resize,
    get state() { return { rot: rot.slice(), zoom }; },
    countryCount: countries.length,
    stopSpin() { autoSpin = false; },
    markDirty() { dirty = true; }
  };
})();
