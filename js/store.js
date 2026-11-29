/* Ukládací vrstva. Hra volá jen SaveStore.load() / SaveStore.save(state) / SaveStore.clear().
   Teď: localStorage v zařízení. Později lze přidat FirebaseStore se stejným rozhraním
   (přihlášení přes Google + Firestore dokument users/{uid}) a jen přepnout window.SaveStore. */
(function () {
  const KEY = 'svv-vyprava-v1';
  const LocalStore = {
    kind: 'local',
    async load() {
      try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; }
    },
    async save(state) {
      try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
    },
    async clear() { try { localStorage.removeItem(KEY); } catch (e) {} }
  };
  /* Kostra pro budoucí Firebase (neaktivní):
  const FirebaseStore = {
    kind: 'google',
    async load() { const u = auth.currentUser; if (!u) return LocalStore.load(); const d = await getDoc(doc(db, 'users', u.uid)); return d.exists() ? d.data().state : LocalStore.load(); },
    async save(state) { await LocalStore.save(state); const u = auth.currentUser; if (u) await setDoc(doc(db, 'users', u.uid), { state, updated: Date.now() }); return true; },
    async clear() { await LocalStore.clear(); }
  }; */
  window.SaveStore = LocalStore;

  /* Kód postupu: krátký řetězec Crockford Base32 s kontrolním součtem. */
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

  /* stav -> kód. Pořadí misí = pořadí v CONTENT.MISSIONS (nové mise přidávat jen na konec kapitol? ne – kód nese id pořadí, proto nové mise přidávejte na konec seznamu). */
  function encode(state, missions) {
    const bytes = [1, (state.unlocked & 15) | ((state.codeUsed ? 1 : 0) << 4), state.avatar & 255];
    const n = missions.length; bytes.push(n);
    let cur = 0, k = 0;
    missions.forEach((m) => { const st = (state.done[m.id] || 0) & 3; cur |= st << (k * 2); k++; if (k === 4) { bytes.push(cur); cur = 0; k = 0; } });
    if (k) bytes.push(cur);
    const name = new TextEncoder().encode((state.name || '').slice(0, 20));
    for (const b of name.slice(0, 40)) bytes.push(b);
    bytes.push(crc(bytes));
    return b32enc(bytes).match(/.{1,4}/g).join('-');
  }
  function decode(code, missions) {
    const bytes = b32dec(code || '');
    if (!bytes || bytes.length < 6) return null;
    const body = bytes.slice(0, -1);
    // b32 může přidat nulový bajt navíc – zkusíme i kratší variantu
    let ok = crc(body) === bytes[bytes.length - 1];
    let use = body;
    if (!ok && bytes.length > 6) { const b2 = bytes.slice(0, -2); if (crc(b2) === bytes[bytes.length - 2]) { ok = true; use = b2; } }
    if (!ok || use[0] !== 1) return null;
    const unlocked = use[1] & 15, codeUsed = !!(use[1] & 16), avatar = use[2], n = use[3];
    const nb = Math.ceil(n / 4); const done = {};
    for (let i = 0; i < n; i++) { const st = (use[4 + (i >> 2)] >> ((i & 3) * 2)) & 3; if (st && missions[i]) done[missions[i].id] = st; }
    let name = '';
    try { name = new TextDecoder().decode(new Uint8Array(use.slice(4 + nb))); } catch (e) { return null; }
    return { unlocked: Math.max(1, unlocked), codeUsed, avatar, done, name };
  }
  window.ProgressCode = { encode, decode };
})();
