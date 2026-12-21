/* Ukládací vrstva (beta).
   SaveStore  – postup hráče (localStorage 'svv-vyprava-v2'; převod ze 'svv-vyprava-v1').
   DataStore  – záznamy pro učitele: hlášení chyb (reports), použité nápovědy (hints), vlastní vysvětlení (notes).
   ProgressCode – přenosný kód postupu (verze 2; umí načíst i kódy verze 1).
   Vše běží jen v zařízení. Rozhraní je připravené na Firebase: stačí místo LocalAdapter
   podstrčit adaptér se stejnými metodami (add / list / clear), viz FirebaseAdapter níže (neaktivní). */
(function () {
  const C = window.CONTENT;
  const KEY = 'svv-vyprava-v2', KEY1 = 'svv-vyprava-v1';
  const read = (k) => { try { const s = localStorage.getItem(k); return s ? JSON.parse(s) : null; } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

  function fresh() {
    return { v: 2, name: '', avatar: 0, gender: 'n', level: 'zaklad', textMode: 'full', done: {}, deep: {}, xr: {}, brief: {}, unlocked: 1, codeUsed: false,
      concepts: {}, prog: {}, lights: null, muted: false, created: Date.now(), onboard: 0, signals: {}, ends: {}, finale: null, migrated: 0, plan: 'hodiny', links: {}, compass: { zvedavost: 0, souvislosti: 0, argumentace: 0, otevrenost: 0 }, journal: [] };
  }
  // převod uloženého postupu verze 1: hvězdičky → splněno (binárně), pojmy se znovu odkryjí z kroků splněných misí
  function migrate1(o) {
    const s = fresh();
    s.name = o.name || ''; s.avatar = (o.avatar | 0) % C.AVATARS.length; s.unlocked = Math.max(1, Math.min(8, o.unlocked | 0 || 1));
    s.codeUsed = !!o.codeUsed; s.muted = !!o.muted; s.created = o.created || Date.now(); s.onboard = 1; s.migrated = 1;
    for (const id of Object.keys(o.done || {})) if ((o.done[id] | 0) > 0) markDone(s, id);
    return s;
  }
  function markDone(s, id) {
    const m = C.MISSIONS.find((x) => x.id === id); if (!m) return;
    s.done[id] = 1; m.steps.forEach((st) => { if (st.gain) s.concepts[st.gain] = 1; });
  }
  const LocalStore = {
    kind: 'local',
    async load() {
      const s = read(KEY); if (s && s.v === 2) return { ...fresh(), ...s };
      const o = read(KEY1); if (o && o.name) return migrate1(o);
      return null;
    },
    async save(state) { return write(KEY, state); },
    async clear() { try { localStorage.removeItem(KEY); localStorage.removeItem(KEY1); } catch (e) {} }
  };
  window.SaveStore = LocalStore;
  window.SaveStore.fresh = fresh; window.SaveStore.markDone = markDone; window.SaveStore.migrate1 = migrate1;

  /* ---------- DataStore: záznamy pro učitele ---------- */
  const LocalAdapter = {
    kind: 'local',
    key: (col) => 'svv-data-' + col,
    async add(col, doc) { const a = read(this.key(col)) || []; doc.id = doc.id || (Date.now().toString(36) + Math.random().toString(36).slice(2, 7)); a.push(doc); if (a.length > 5000) a.splice(0, a.length - 5000); write(this.key(col), a); return doc.id; },
    async list(col) { return read(this.key(col)) || []; },
    async clear(col) { try { localStorage.removeItem(this.key(col)); } catch (e) {} }
  };
  /* FirebaseAdapter (neaktivní kostra; projekt se zakládá až se svolením školy):
  const FirebaseAdapter = {
    kind: 'firebase',
    async add(col, doc) { await LocalAdapter.add(col, doc); return (await addDoc(collection(db, 'classes', CLASS_ID, col), doc)).id; },
    async list(col) { const q = await getDocs(collection(db, 'classes', CLASS_ID, col)); return q.docs.map((d) => ({ id: d.id, ...d.data() })); },
    async clear(col) { await LocalAdapter.clear(col); }
  }; */
  const VERSION = 'v3.0';
  window.DataStore = {
    adapter: LocalAdapter, version: VERSION,
    report(r) { return this.adapter.add('reports', { ts: new Date().toISOString(), app: VERSION, ...r }); },
    hint(h) { return this.adapter.add('hints', { ts: new Date().toISOString(), ...h }); },
    note(n) { return this.adapter.add('notes', { ts: new Date().toISOString(), ...n }); },
    compass(c) { return this.adapter.add('compass', { ts: new Date().toISOString(), ...c }); },
    list(col) { return this.adapter.list(col); },
    clear(col) { return this.adapter.clear(col); }
  };

  /* ---------- Kód postupu: Crockford Base32 s kontrolním součtem ---------- */
  const ALPH = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  function b32enc(bytes) {
    let out = '', buf = 0, bits = 0;
    for (const b of bytes) { buf = (buf << 8) | b; bits += 8; while (bits >= 5) { out += ALPH[(buf >> (bits - 5)) & 31]; bits -= 5; } buf &= 0xff; }
    if (bits > 0) out += ALPH[(buf << (5 - bits)) & 31];
    return out;
  }
  function b32dec(str) {
    const s = str.toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
    const out = []; let buf = 0, bits = 0;
    for (const ch of s) { const v = ALPH.indexOf(ch); if (v < 0) return null; buf = (buf << 5) | v; bits += 5; if (bits >= 8) { out.push((buf >> (bits - 8)) & 255); bits -= 8; } buf &= 0xff; }
    return out;
  }
  const crc = (arr) => { let x = 0x5a; for (const b of arr) { x = ((x << 1) | (x >> 7)) & 255; x ^= b; } return x; };
  const GEN = ['m', 'f', 'n'];
  // verze 2: [2, unlocked|codeUsed, avatar, gender|level, n, bity (splněno, vrt) po misích, bajt Křižovatek, jméno…, crc]
  function encode(state) {
    const M = C.MISSIONS, lv = ['zaklad', 'vyzva', 'expert'].indexOf(state.level);
    const bytes = [2, (state.unlocked & 15) | ((state.codeUsed ? 1 : 0) << 4), state.avatar & 255, (Math.max(0, GEN.indexOf(state.gender)) & 3) | ((Math.max(0, lv) & 3) << 2), M.length];
    let cur = 0, k = 0;
    M.forEach((m) => { const st = (state.done[m.id] ? 1 : 0) | (state.deep[m.id] ? 2 : 0); cur |= st << (k * 2); k++; if (k === 4) { bytes.push(cur); cur = 0; k = 0; } });
    if (k) bytes.push(cur);
    let xb = 0; for (let i = 1; i <= 8; i++) if (state.xr[i]) xb |= 1 << (i - 1); bytes.push(xb);
    for (const b of new TextEncoder().encode((state.name || '').slice(0, 20)).slice(0, 40)) bytes.push(b);
    bytes.push(crc(bytes));
    return b32enc(bytes).match(/.{1,4}/g).join('-');
  }
  function check(bytes) {
    if (!bytes || bytes.length < 6) return null;
    const body = bytes.slice(0, -1);
    if (crc(body) === bytes[bytes.length - 1]) return body;
    if (bytes.length > 6) { const b2 = bytes.slice(0, -2); if (crc(b2) === bytes[bytes.length - 2]) return b2; }
    return null;
  }
  function decode(code) {
    const use = check(b32dec(code || '')); if (!use) return null;
    const td = (arr) => { try { return new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(arr)); } catch (e) { return null; } };
    if (use[0] === 1) {                                         // starý kód verze 1: 2 bity hvězd na misi v pořadí V1_ORDER
      const n = use[3], nb = Math.ceil(n / 4), done = {};
      for (let i = 0; i < n; i++) { const st = (use[4 + (i >> 2)] >> ((i & 3) * 2)) & 3; const id = C.V1_ORDER[i]; if (st && id) done[id] = st; }
      const name = td(use.slice(4 + nb)); if (name == null) return null;
      return migrate1({ name, avatar: use[2], unlocked: use[1] & 15, codeUsed: !!(use[1] & 16), done });
    }
    if (use[0] !== 2) return null;
    const s = fresh(); s.onboard = 1;
    s.unlocked = Math.max(1, use[1] & 15); s.codeUsed = !!(use[1] & 16); s.avatar = use[2] % C.AVATARS.length;
    s.gender = GEN[use[3] & 3] || 'n'; s.level = ['zaklad', 'vyzva', 'expert'][(use[3] >> 2) & 3] || 'zaklad';
    const n = use[4], nb = Math.ceil(n / 4);
    for (let i = 0; i < n; i++) { const st = (use[5 + (i >> 2)] >> ((i & 3) * 2)) & 3; const m = C.MISSIONS[i]; if (!m) continue; if (st & 1) markDone(s, m.id); if (st & 2) s.deep[m.id] = 1; }
    const xb = use[5 + nb]; for (let i = 1; i <= 8; i++) if (xb & (1 << (i - 1))) s.xr[i] = 1;
    const name = td(use.slice(6 + nb)); if (name == null) return null; s.name = name;
    return s;
  }
  window.ProgressCode = { encode, decode };
})();
