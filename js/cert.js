/* Certifikát – kreslený na canvas (A4 na šířku), ke stažení jako PNG nebo k tisku. */
window.Cert = (function () {
  function make(info) {
    const W = 1754, H = 1240, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    const F = (w, s) => `${w} ${s}px Georgia, 'Times New Roman', serif`;
    const S = (w, s) => `${w} ${s}px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`;
    // pozadí
    const bg = x.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#fffaf0'); bg.addColorStop(1, '#f3ead6');
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    // rám
    x.strokeStyle = '#0b3a6e'; x.lineWidth = 14; x.strokeRect(40, 40, W - 80, H - 80);
    x.strokeStyle = '#d4a63a'; x.lineWidth = 4; x.strokeRect(66, 66, W - 132, H - 132);
    // rohy
    x.fillStyle = '#d4a63a';
    [[66, 66], [W - 66, 66], [66, H - 66], [W - 66, H - 66]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 16, 0, Math.PI * 2); x.fill(); });
    // glóbus
    try {
      const topo = window.WORLD, land = topojson.feature(topo, topo.objects.countries);
      const pr = d3.geoOrthographic().scale(200).translate([W - 300, 330]).rotate([-15, -45]).clipAngle(90);
      const pa = d3.geoPath(pr, x);
      const g = x.createRadialGradient(W - 360, 270, 20, W - 300, 330, 200); g.addColorStop(0, '#5fa8ee'); g.addColorStop(1, '#174f9c');
      x.beginPath(); pa({ type: 'Sphere' }); x.fillStyle = g; x.fill();
      x.beginPath(); pa(land); x.fillStyle = '#8fcf7a'; x.fill(); x.strokeStyle = 'rgba(30,60,30,0.4)'; x.lineWidth = 1; x.stroke();
      x.beginPath(); pa(d3.geoGraticule10()); x.strokeStyle = 'rgba(255,255,255,0.18)'; x.stroke();
      x.beginPath(); pa({ type: 'Sphere' }); x.strokeStyle = '#0b3a6e'; x.lineWidth = 4; x.stroke();
      // síť souvislostí přes glóbus
      x.strokeStyle = '#ffd24a'; x.lineWidth = 3; x.setLineDash([10, 8]);
      (info.arcs || []).slice(0, 12).forEach((a) => { x.beginPath(); pa({ type: 'LineString', coordinates: [a.from, a.to] }); x.stroke(); });
      x.setLineDash([]);
    } catch (e) {}
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    x.fillStyle = '#0b3a6e'; x.font = S('700', 34); x.fillText('SVĚT V SOUVISLOSTECH: VÝPRAVA', 140, 190);
    x.fillStyle = '#1b2433'; x.font = F('700', 110); x.fillText('Certifikát', 136, 320);
    x.fillStyle = '#8a6a1c'; x.font = F('italic 400', 44); x.fillText('Průzkumník souvislostí', 142, 390);
    x.fillStyle = '#3a4456'; x.font = S('400', 34); x.fillText('Tento certifikát získává', 142, 520);
    // jméno
    let size = 104; x.font = F('700', size);
    while (x.measureText(info.name).width > W - 300 && size > 50) { size -= 6; x.font = F('700', size); }
    x.fillStyle = '#0b3a6e'; x.fillText(info.name, 140, 640);
    x.strokeStyle = '#d4a63a'; x.lineWidth = 3; x.beginPath(); x.moveTo(142, 670); x.lineTo(Math.min(W - 160, 160 + x.measureText(info.name).width), 670); x.stroke();
    x.fillStyle = '#3a4456'; x.font = S('400', 32);
    const lines = [`za splnění všech výprav a objevení ${info.concepts} pojmů a ${info.links} souvislostí`, `na cestě kolem planety Země (${info.missions} výprav, ${info.chapters} kapitol).`];
    lines.forEach((l, i) => x.fillText(l, 142, 740 + i * 46));
    // statistiky
    const stats = [['🌍', info.missions, 'výprav'], ['💡', info.concepts, 'pojmů'], ['🕸️', info.links, 'souvislostí'], ['⭐', info.stars, 'hvězd']];
    stats.forEach((s, i) => {
      const bx = 142 + i * 250, by = 860;
      x.fillStyle = '#ffffff'; roundRect(x, bx, by, 220, 120, 22); x.fill(); x.strokeStyle = '#e2d3ac'; x.lineWidth = 3; x.stroke();
      x.font = S('400', 40); x.textAlign = 'left'; x.fillStyle = '#000'; x.fillText(s[0], bx + 20, by + 72);
      x.font = S('800', 46); x.fillStyle = '#0b3a6e'; x.fillText(String(s[1]), bx + 82, by + 64);
      x.font = S('500', 24); x.fillStyle = '#5a6578'; x.fillText(s[2], bx + 84, by + 98);
    });
    x.font = S('400', 26); x.fillStyle = '#3a4456';
    x.fillText(`Hodnost: ${info.rank}`, 142, 1060);
    x.fillText(`${info.school} · ${info.date}`, 142, 1100);
    // podpis
    x.strokeStyle = '#3a4456'; x.lineWidth = 2; x.beginPath(); x.moveTo(W - 600, 1060); x.lineTo(W - 160, 1060); x.stroke();
    x.textAlign = 'center'; x.font = S('400', 24); x.fillText('podpis vyučujícího', W - 380, 1095);
    // pečeť
    const sx = W - 300, sy = 760;
    x.fillStyle = '#d4a63a'; x.beginPath();
    for (let i = 0; i < 48; i++) { const r = i % 2 ? 118 : 132, a = (i / 48) * Math.PI * 2; i ? x.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r) : x.moveTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); }
    x.closePath(); x.fill();
    x.fillStyle = '#0b3a6e'; x.beginPath(); x.arc(sx, sy, 100, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#fff3c8'; x.font = S('800', 26); x.fillText('MISTR', sx, sy - 12); x.fillText('SOUVISLOSTÍ', sx, sy + 22);
    x.font = S('400', 40); x.fillText('★ ★ ★', sx, sy + 70);
    return c;
  }
  function roundRect(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  return { make };
})();
