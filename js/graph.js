/* Mapa souvislostí: silově rozložený graf objevených pojmů (SVG), s posunem a zoomem. */
window.Graph = (function () {
  const C = window.CONTENT;
  const NS = 'http://www.w3.org/2000/svg';
  const pos = {}; // stabilní pozice mezi otevřeními
  function hash(s) { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) | 0; return x; }

  function layout(nodes, edges) {
    const chs = [...new Set(nodes.map((n) => n.ch))];
    nodes.forEach((n) => {
      if (pos[n.id]) { n.x = pos[n.id].x; n.y = pos[n.id].y; return; }
      const ci = chs.indexOf(n.ch), ang = (ci / Math.max(1, chs.length)) * Math.PI * 2 - Math.PI / 2;
      const h = hash(n.id);
      n.x = Math.cos(ang) * 180 + ((h & 255) - 128) * 0.6; n.y = Math.sin(ang) * 180 + (((h >> 8) & 255) - 128) * 0.6;
    });
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    for (let it = 0; it < 320; it++) {
      const alpha = 1 - it / 320;
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j]; let dx = a.x - b.x, dy = a.y - b.y; let d2 = dx * dx + dy * dy || 1; const d = Math.sqrt(d2);
        const f = Math.min(50, 26000 / d2) * alpha; dx /= d; dy /= d;
        a.x += dx * f; a.y += dy * f; b.x -= dx * f; b.y -= dy * f;
      }
      for (const e of edges) {
        const a = byId[e.a], b = byId[e.b]; if (!a || !b) continue;
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, want = e.cross ? 190 : 120;
        const f = (d - want) * 0.04 * alpha; a.x += dx / d * f; a.y += dy / d * f; b.x -= dx / d * f; b.y -= dy / d * f;
      }
      for (const n of nodes) { const ci = chs.indexOf(n.ch), ang = (ci / Math.max(1, chs.length)) * Math.PI * 2 - Math.PI / 2, R = chs.length > 1 ? 120 + chs.length * 40 : 0; n.x += (Math.cos(ang) * R - n.x) * 0.03 * alpha; n.y += (Math.sin(ang) * R - n.y) * 0.03 * alpha; }
    }
    // rozstrčení překryvů (kolize)
    for (let it = 0; it < 60; it++) for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j]; const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1, min = 96;
      if (d < min) { const f = (min - d) / 2; a.x += dx / d * f; a.y += dy / d * f; b.x -= dx / d * f; b.y -= dy / d * f; }
    }
    nodes.forEach((n) => { pos[n.id] = { x: n.x, y: n.y }; });
  }

  function render(container, data, onPick) {
    container.innerHTML = '';
    const { nodes, edges, fresh } = data;
    if (!nodes.length) {
      container.innerHTML = '<div class="graph-empty">' + window.Icons.svg('network', { size: 44 }) + '<p class="sv-title">Síť je zatím prázdná.</p><p class="sv-body">Dokonči první misi na glóbu. Každý objevený pojem se tu objeví jako uzel světla a propojí se s dalšími – i z úplně jiných koutů světa.</p></div>';
      return;
    }
    layout(nodes, edges);
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodes.forEach((n) => { minX = Math.min(minX, n.x); minY = Math.min(minY, n.y); maxX = Math.max(maxX, n.x); maxY = Math.max(maxY, n.y); });
    const pad = 70; let vb = [minX - pad, minY - pad, maxX - minX + pad * 2, maxY - minY + pad * 2];
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'graph');
    const setVB = () => svg.setAttribute('viewBox', vb.map((v) => v.toFixed(1)).join(' '));
    setVB();
    const gE = document.createElementNS(NS, 'g'), gN = document.createElementNS(NS, 'g');
    svg.appendChild(gE); svg.appendChild(gN);
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    for (const e of edges) {
      const a = byId[e.a], b = byId[e.b]; if (!a || !b) continue;
      const l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', a.x); l.setAttribute('y1', a.y); l.setAttribute('x2', b.x); l.setAttribute('y2', b.y);
      l.setAttribute('class', 'edge' + (e.cross ? ' cross' : '') + (e.fresh ? ' fresh' : ''));
      l.dataset.a = e.a; l.dataset.b = e.b;
      gE.appendChild(l);
    }
    for (const n of nodes) {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'node' + (fresh && fresh.has(n.id) ? ' fresh' : ''));
      g.setAttribute('transform', `translate(${n.x.toFixed(1)},${n.y.toFixed(1)})`);
      g.dataset.id = n.id;
      const lens = C.LENSES[n.l];
      g.innerHTML = `<circle r="25" class="nb" style="stroke:${lens.c}"></circle><g style="color:${lens.c}">${window.Icons.svg(lens.icon, { size: 22 }).replace('<svg', '<svg x="-11" y="-11"')}</g>${label(n.n)}`;
      gN.appendChild(g);
    }
    container.appendChild(svg);
    const zc = document.createElement('div'); zc.className = 'graph-ctrl';
    zc.innerHTML = window.UI.iconBtn({ icon: 'plus', label: 'Přiblížit síť' }).replace('<button', '<button data-z="in"') + window.UI.iconBtn({ icon: 'minus', label: 'Oddálit síť' }).replace('<button', '<button data-z="out"') + window.UI.iconBtn({ icon: 'target', label: 'Celá síť' }).replace('<button', '<button data-z="fit"');
    container.appendChild(zc);
    const vb0 = vb.slice();
    if (data.focus && data.focus.length > 2 && data.focus.length < nodes.length) {   // začni přiblížený na poslední kapitolu
      const f = nodes.filter((n) => data.focus.includes(n.id));
      let a = Infinity, b2 = Infinity, c = -Infinity, d = -Infinity; f.forEach((n) => { a = Math.min(a, n.x); b2 = Math.min(b2, n.y); c = Math.max(c, n.x); d = Math.max(d, n.y); });
      const r = container.getBoundingClientRect(), asp = (r.width || 1) / (r.height || 1);
      let w = c - a + 200, h = d - b2 + 200; if (w / h < asp) w = h * asp; else h = w / asp;
      vb = [(a + c) / 2 - w / 2, (b2 + d) / 2 - h / 2, w, h]; setVB();
    }
    zc.onclick = (e) => { const b = e.target.closest('[data-z]'); if (!b) return; if (b.dataset.z === 'fit') { vb = vb0.slice(); setVB(); } else zoomTo(vb.slice(), b.dataset.z === 'in' ? 0.7 : 1.4); };

    // posun / zoom / výběr
    const pts = new Map(); let st = null, pinch = null, moved = false;
    const toSvg = (dx, dy) => { const r = svg.getBoundingClientRect(); const s = Math.max(vb[2] / r.width, vb[3] / r.height); return [dx * s, dy * s]; };
    svg.addEventListener('pointerdown', (e) => {
      if (e.isPrimary) { pts.clear(); pinch = null; }
      try { svg.setPointerCapture(e.pointerId); } catch (_) {}
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) { st = { x: e.clientX, y: e.clientY, target: e.target }; moved = false; }
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), vb: vb.slice() }; moved = true; }
    });
    svg.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return; const p = pts.get(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size >= 2) { const [a, b] = [...pts.values()]; const k = pinch.d / Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)); zoomTo(pinch.vb, k); return; }
      if (!st) return; if (Math.hypot(e.clientX - st.x, e.clientY - st.y) > 6) moved = true; if (!moved) return;
      const [dx, dy] = toSvg(e.clientX - p.x, e.clientY - p.y); vb[0] -= dx; vb[1] -= dy; setVB();
    });
    const end = (e) => {
      pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
      if (pts.size === 0 && st && !moved) { const g = st.target.closest && st.target.closest('.node'); pick(g ? g.dataset.id : null); }
      if (pts.size === 0) st = null;
    };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    svg.addEventListener('wheel', (e) => { e.preventDefault(); zoomTo(vb.slice(), Math.exp(e.deltaY * 0.0015)); }, { passive: false });
    function zoomTo(base, k) {
      k = Math.max(0.25, Math.min(4, k)); const cxv = base[0] + base[2] / 2, cyv = base[1] + base[3] / 2;
      vb = [cxv - base[2] * k / 2, cyv - base[3] * k / 2, base[2] * k, base[3] * k]; setVB();
    }
    function pick(id) {
      svg.querySelectorAll('.node').forEach((g) => g.classList.toggle('sel', g.dataset.id === id));
      svg.querySelectorAll('.edge').forEach((l) => l.classList.toggle('hl', !!id && (l.dataset.a === id || l.dataset.b === id)));
      svg.classList.toggle('picking', !!id);
      onPick && onPick(id);
    }
    return { pick };
  }
  function label(t) {
    const w = t.split(' ');
    if (t.length <= 13 || w.length < 2) return `<text class="nl" y="42">${esc(t)}</text>`;
    let best = 1, bd = 1e9;
    for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < bd) { bd = d; best = i; } }
    return `<text class="nl" y="42"><tspan x="0">${esc(w.slice(0, best).join(' '))}</tspan><tspan x="0" dy="13">${esc(w.slice(best).join(' '))}</tspan></text>`;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  return { render };
})();
