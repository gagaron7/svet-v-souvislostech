/* Svět v souvislostech: Výprava – společný slovníček.
   Doplní k zastávkám vysvětlení pojmů (klepnutí na podtržené slovo v textu zastávky), které v kapitolách chybí.
   Načítá se po k1–k8. Zastávka může mít vlastní vysvětlení (st.w) – to se nepřepisuje. Nejvýš 3 pojmy na zastávku. */
(function () {
  const G = [
    ['emis', 'Emise jsou plyny, které se při výrobě, dopravě nebo topení dostanou do vzduchu.'],
    ['skleníkov', 'Skleníkové plyny (třeba oxid uhličitý) zadržují v ovzduší teplo, podobně jako sklo ve skleníku.'],
    ['mikroplast', 'Mikroplasty jsou drobné kousky plastu, menší než 5 milimetrů.'],
    ['odlesň', 'Odlesňování je kácení lesů, aby na jejich místě vznikla pole, pastviny nebo města.'],
    ['kulminovala', 'Kulminovat znamená dosáhnout nejvyššího bodu, tady nejvyšší hladiny řeky.'],
    ['rozvodnic', 'Rozvodnice je pomyslná čára, od které voda stéká na jednu nebo na druhou stranu.'],
    ['rozvodí', 'Rozvodí je oblast, ze které voda stéká do určitého moře.'],
    ['polarograf', 'Polarografie je chemická metoda, kterou se měří, jaké látky jsou v roztoku.'],
    ['hydrogelov', 'Hydrogelové čočky jsou měkké kontaktní čočky, které obsahují hodně vody.'],
    ['vodonosn', 'Vodonosná vrstva je podzemní vrstva hornin, ve které je voda.'],
    ['delta', 'Delta je místo, kde se řeka před ústím do moře rozdělí na mnoho ramen.'],
    ['bělení', 'Při bělení korál v horké vodě přijde o barevné řasy, se kterými žije, a zesvětlá.'],
    ['dovoz', 'Dovoz je zboží, které země kupuje z ciziny. Opakem je vývoz.'],
    ['vývoz', 'Vývoz je zboží, které země prodává do ciziny. Opakem je dovoz.'],
    ['plantáž', 'Plantáž je velké pole, na kterém se pěstuje jedna plodina na prodej.'],
    ['koloniál', 'Koloniální je z doby, kdy evropské státy ovládaly území v jiných světadílech.'],
    ['fosilní', 'Fosilní paliva jsou uhlí, ropa a zemní plyn.'],
    ['elektroodpad', 'Elektroodpad jsou vysloužilé přístroje na elektřinu nebo baterie, třeba telefony.'],
    ['komunální', 'Komunální odpad je běžný odpad z domácností, třeba z popelnice.'],
    ['recykl', 'Recyklace je znovu zpracování odpadu na nový materiál.'],
    ['kontejner', 'Kontejner je velká ocelová bedna stejné velikosti, kterou lze překládat z lodi na vlak nebo kamion.'],
    ['uprchl', 'Uprchlík je člověk, který musel opustit domov kvůli válce nebo pronásledování.'],
    ['migra', 'Migrace je stěhování lidí do jiné země nebo do jiné části země.'],
    ['megaměst', 'Megaměsto je obrovské město s mnoha miliony obyvatel.'],
    ['slum', 'Slum je čtvrť s přeplněnými příbytky, kde často chybí voda nebo kanalizace.'],
    ['model', 'Model je odhad spočítaný z dat a výpočtů, ne přímé měření.'],
    ['USGS', 'USGS je americká státní geologická služba.'],
    ['IPCC', 'IPCC je panel vědců OSN, který shrnuje poznatky o změně klimatu.'],
    ['ICCO', 'ICCO je mezinárodní organizace pro kakao.'],
    ['FAO', 'FAO je organizace OSN pro výživu a zemědělství.'],
    ['ČSÚ', 'ČSÚ je Český statistický úřad.']
  ];
  const rx = G.map(([k, d]) => [k, d, new RegExp('(^|[^\\p{L}])' + k, 'iu')]);
  for (const m of window.CONTENT.MISSIONS) {
    for (const st of [...m.steps, ...m.deep]) {
      const t = [st.txt, st.q, st.easy].filter(Boolean).join(' '); const have = st.w || {}; let n = Object.keys(have).length;
      const hits = rx.filter(([k, , r]) => r.test(t) && !have[k]).map(([k, d, r]) => [t.search(r), k, d]).sort((a, b) => a[0] - b[0]);
      for (const [, k, d] of hits) { if (n >= 3) break; (st.w = st.w || {})[k] = d; n++; }
    }
  }
})();
