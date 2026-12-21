/* Svět v souvislostech: Výprava – obsah (beta).
   Jádro: čočky, kontinenty, hodnosti, registr. Kapitoly jsou v js/kapitoly/k1.js … k8.js a volají SVV.chapter / SVV.mission.
   Fakta: výhradně z podkladů svv-team/fakta-1-4.md a fakta-5-8.md (ověřeno, s odkazy). Nic nevymýšlet.
   Formát mise:
   { id, ch, t, place, lat, lon, lens, icon, light:{countries, r}, nora, zk, steps:[krok], deep:[krok], sum:[3 body], src:[[název, url]] }
   Krok: { k:'quiz'|'volba'|'order'|'odhad'|'mytus'|'najdi', l:čočka, txt, easy, q, ..., h:[směr, zúžení, ukaž], w:{pojem:vysvětlení}, gain:'id pojmu' }
     quiz/volba: o:[[text, 1|0, zpětná vazba]]
     order: items:[[text, váha 1–3 nebo pořadí]], mode:'tier'|'chain', top, bottom, fb
     odhad: min, max, step, unit, ans, tol (absolutní), fb
     mytus: cards:[[výrok, 'f'|'m'|'p', vysvětlení]]
     najdi: at:[lon, lat], km, fb  */
window.CONTENT = (function () {
  const LENSES = {
    priroda: { n: 'Příroda', c: '#86cf8d', icon: 'nature' },
    historie: { n: 'Historie', c: '#e0b25e', icon: 'history' },
    lide: { n: 'Lidé', c: '#ef90ab', icon: 'people' },
    ekonomika: { n: 'Ekonomika', c: '#75a9ee', icon: 'economy' },
    kultura: { n: 'Kultura', c: '#b79cf0', icon: 'culture' },
    veda: { n: 'Věda a technika', c: '#4ec9cc', icon: 'science' }
  };
  const CONTINENTS = {
    EU: { n: 'Evropa', c: '#7fb77e', lat: 52, lon: 14 },
    AS: { n: 'Asie', c: '#e6b35a', lat: 40, lon: 90 },
    AF: { n: 'Afrika', c: '#d98a5b', lat: 5, lon: 20 },
    NA: { n: 'Severní Amerika', c: '#8fb6d9', lat: 48, lon: -100 },
    SA: { n: 'Jižní Amerika', c: '#9ccc65', lat: -15, lon: -60 },
    OC: { n: 'Austrálie a Oceánie', c: '#f0c86e', lat: -25, lon: 135 },
    AN: { n: 'Antarktida', c: '#e8f1f8', lat: -82, lon: 0 },
    RU: { n: 'Rusko', c: '#b7c48a', lat: 60, lon: 90 }
  };
  // hodnost podle počtu rozsvícených souvislostí (design-pribeh §2.3)
  const RANKS = [[0, 'Cestovatel', 'compass'], [10, 'Analytik', 'search'], [26, 'Terénní analytik', 'pin'], [46, 'Koordinátor', 'network'], [70, 'Kartograf souvislostí', 'atlas']];
  const AVATARS = ['compass', 'globe', 'atlas', 'peak', 'water', 'nature', 'spark', 'network', 'pin', 'target', 'shield', 'science'];
  // pořadí misí v kódu postupu verze 1 (kvůli převodu starých kódů)
  const V1_ORDER = ['nil', 'aral', 'virtualni-voda', 'kakao', 'banan', 'snidane', 'gronsko', 'maledivy', 'himalaj', 'amazonie', 'yanomami', 'soja', 'skvrna', 'bariera', 'vltava', 'lithium', 'kobalt', 'energie-cz', 'lagos', 'migrace', 'jeruzalem', 'praha', 'chyne', 'cesi-svet'];
  const CONCEPTS = {}, CROSS = [], CHAPTERS = [], MISSIONS = [];
  return {
    LENSES, CONTINENTS, RANKS, AVATARS, V1_ORDER, CONCEPTS, CROSS, CHAPTERS, MISSIONS,
    MASTER: 'vztgwy',
    HOME: { lat: 49.82, lon: 15.47, n: 'Česko' }
  };
})();
window.SVV = {
  chapter(ch) { ch.missions = []; window.CONTENT.CHAPTERS[ch.id - 1] = ch; return ch; },
  concepts(list) { list.forEach(([id, n, l, d]) => { window.CONTENT.CONCEPTS[id] = { id, n, l, d }; }); },
  cross(list) { list.forEach(([a, b, t]) => window.CONTENT.CROSS.push({ a, b, t })); },
  mission(m) { const C = window.CONTENT; m.steps = m.steps || []; m.deep = m.deep || []; C.MISSIONS.push(m); const ch = C.CHAPTERS[m.ch - 1]; if (ch) ch.missions.push(m.id); return m; }
};
