// Ověření: každý popisek leží ve vodě (mimo polygony států) a má odstup od pevniny.
import fs from 'node:fs'; import vm from 'node:vm';
const ctx = { window: {}, self: {} }; ctx.window = ctx; vm.createContext(ctx);
const root = new URL('../', import.meta.url).pathname;
for (const f of ['js/vendor/d3-array.min.js','js/vendor/d3-geo.min.js','js/vendor/topojson-client.min.js','data/world.js','data/seas.js']) vm.runInContext(fs.readFileSync(root + f, 'utf8'), ctx);
const { d3, topojson, WORLD, SEAS } = ctx;
const feats = topojson.feature(WORLD, WORLD.objects.countries).features;
let bad = 0;
for (const s of SEAS) {
  const p = [s.lon, s.lat];
  const hit = feats.find((f) => d3.geoContains(f, p));
  // nejbližší pevnina (stupně) – hrubě přes body polygonů
  let dmin = 1e9, who = '';
  for (const f of feats) { const geo = d3.geoDistance; const c = f.geometry.coordinates;
    const walk = (a) => { if (typeof a[0] === 'number') { const d = geo(p, a) * 180 / Math.PI; if (d < dmin) { dmin = d; who = f.properties.n; } } else a.forEach(walk); };
    walk(c); }
  const flag = hit ? 'NA SOUŠI: ' + hit.properties.n : (dmin < 0.6 ? 'u břehu' : '');
  if (hit) bad++;
  console.log((s.n + ' ').padEnd(26, '.'), String(s.lon).padStart(7), String(s.lat).padStart(6), ' nejbližší', dmin.toFixed(1) + '° (' + who + ')', flag);
}
console.log('\nPopisků:', SEAS.length, ' na souši:', bad);
process.exit(bad ? 1 : 0);
