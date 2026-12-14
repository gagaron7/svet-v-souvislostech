/* Certifikát „Světelný atlas“ – kreslený na canvas (A4 na šířku). Na globu je vlastní síť hráče. */
window.Cert = (function () {
  function make(info) {
    const W = 1754, H = 1240, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    const SERIF = (w, s, it) => (it ? 'italic ' : '') + w + ' ' + s + 'px Fraunces, Georgia, serif';
    const SANS = (w, s) => w + ' ' + s + 'px "Instrument Sans", system-ui, sans-serif';
    const PAPER = '#f4ecda', P2 = 'rgba(244,236,218,.72)', P3 = 'rgba(244,236,218,.45)', EMBER = '#ff7b4f', SAND = '#e8c37a';
    const bg = x.createRadialGradient(W * 0.72, H * 0.38, 40, W * 0.6, H * 0.5, W * 0.8);
    bg.addColorStop(0, '#19303f'); bg.addColorStop(0.55, '#0d1822'); bg.addColorStop(1, '#05090d');
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { const sx = (Math.sin(i * 91.7) * 0.5 + 0.5) * W, sy = (Math.cos(i * 37.3) * 0.5 + 0.5) * H; x.fillStyle = 'rgba(244,236,218,' + (0.05 + (i % 7) * 0.025) + ')'; x.beginPath(); x.arc(sx, sy, (i % 3) * 0.6 + 0.6, 0, 7); x.fill(); }
    // globus se sítí hráče
    const gx = W - 470, gy = 520, gr = 330;
    try {
      const topo = window.WORLD, land = topojson.feature(topo, topo.objects.countries);
      const pr = d3.geoOrthographic().scale(gr).translate([gx, gy]).rotate([-20, -28]).clipAngle(90);
      const pa = d3.geoPath(pr, x);
      const g = x.createRadialGradient(gx - 120, gy - 140, 30, gx, gy, gr); g.addColorStop(0, '#1d4a5e'); g.addColorStop(1, '#0a1a24');
      x.beginPath(); pa({ type: 'Sphere' }); x.fillStyle = g; x.fill();
      x.beginPath(); pa(land); x.fillStyle = 'rgba(244,236,218,.16)'; x.fill(); x.strokeStyle = 'rgba(244,236,218,.22)'; x.lineWidth = 1; x.stroke();
      x.beginPath(); pa(d3.geoGraticule10()); x.strokeStyle = 'rgba(244,236,218,.06)'; x.stroke();
      x.lineCap = 'round';
      for (const a of info.arcs || []) {
        x.beginPath(); pa({ type: 'LineString', coordinates: [a.from, a.to] });
        x.strokeStyle = a.gold ? 'rgba(232,195,122,.35)' : 'rgba(255,123,79,.3)'; x.lineWidth = 9; x.stroke();
        x.strokeStyle = a.gold ? SAND : '#ffc4a0'; x.lineWidth = 2.4; x.stroke();
      }
      for (const p of info.points || []) {
        const q = pr([p[0], p[1]]); if (!q || d3.geoDistance([p[0], p[1]], [20, 28]) > Math.PI / 2) continue;
        const gp = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], 18); gp.addColorStop(0, '#fff'); gp.addColorStop(0.35, p[2] || EMBER); gp.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = gp; x.beginPath(); x.arc(q[0], q[1], 18, 0, 7); x.fill();
      }
      x.beginPath(); pa({ type: 'Sphere' }); x.strokeStyle = 'rgba(91,192,232,.5)'; x.lineWidth = 3; x.stroke();
    } catch (e) {}
    x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    x.fillStyle = P3; x.font = SANS('600', 24); x.fillText('S V Ě T   V   S O U V I S L O S T E C H   ·   S T A N I C E   A T L A S', 120, 150);
    x.fillStyle = PAPER; x.font = SERIF('400', 112); x.fillText('Certifikát', 116, 290);
    x.fillStyle = EMBER; x.font = SERIF('400', 50, true); x.fillText(info.rank || 'Kartograf souvislostí', 122, 360);
    x.fillStyle = P2; x.font = SANS('400', 32); x.fillText('Obnovenou síť atlasu předává', 122, 470);
    let size = 96; x.font = SERIF('500', size);
    while (x.measureText(info.name).width > 820 && size > 48) { size -= 6; x.font = SERIF('500', size); }
    x.fillStyle = PAPER; x.fillText(info.name, 118, 580);
    x.strokeStyle = EMBER; x.lineWidth = 3; x.beginPath(); x.moveTo(122, 610); x.lineTo(122 + Math.min(820, x.measureText(info.name).width), 610); x.stroke();
    const st = [[info.places, 'míst'], [info.concepts, 'pojmů'], [info.links, 'Křižovatek'], [info.deep, 'vrtů']];
    st.forEach((s, i) => { const bx = 122 + i * 200; x.fillStyle = PAPER; x.font = SERIF('500', 64); x.fillText(String(s[0]), bx, 730); x.fillStyle = P3; x.font = SANS('600', 22); x.fillText(s[1].toUpperCase(), bx + 2, 768); });
    // Nořina věta
    x.fillStyle = P2; x.font = SERIF('400', 30, true);
    const words = ('„' + (info.line || '') + '“ – Nora').split(' '); let line = '', y = 870;
    for (const w of words) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > 820) { x.fillText(line, 122, y); line = w; y += 42; } else line = t; }
    x.fillText(line, 122, y);
    x.fillStyle = P3; x.font = SANS('500', 24); x.fillText(info.school + ' · ' + info.date, 122, H - 110);
    x.strokeStyle = P3; x.lineWidth = 2; x.beginPath(); x.moveTo(W - 640, H - 120); x.lineTo(W - 180, H - 120); x.stroke();
    x.textAlign = 'center'; x.fillText('vedoucí výpravy', W - 410, H - 84);
    return c;
  }
  return { make };
})();
