/* Kapitola 1 – Voda – zdroj všeho. Fakta: fakta-1-4.md, F1.1–F1.12 (stav 14. 12. 2026). */
SVV.chapter({
  id: 1,
  t: 'Voda – zdroj všeho',
  sub: 'Odkud se bere, kam teče a proč se o ni státy přou.',
  color: '#5bc0e8',
  icon: 'water',
  lat: 25,
  lon: 40,
  code: '2ice97',
  hyp: 'Přehrada dává elektřinu, takže je to prostě dobrý nápad.',
  nora: { start: 'Začneme u vody. Všechno, co jíš, pěstuješ nebo vyrábíš, ji potřebuje. A podle mě je to jednoduché: přehrada dává elektřinu, takže je to dobrý nápad. Zapiš si to. Za chvíli se k tomu vrátíme.', end: 'Říkal jsem, že přehrada = dobře. Revize hypotézy: je to složitější. Dává elektřinu, bere řece bahno a rozhoduje o tom, kolik vody dostanou sousedé. Dobře, že sis to vyzkoušel{a} sám{a2}.', signal: 'Čekej. Něco se rozsvítilo mezi Aralem a Českem… a zhaslo. Přišla zpráva z Pobřeží slonoviny: vymazali tam cestu jedné tabulky čokolády.' },
  tma: { start: 'Atlas je pořád skoro tmavý. Svítí jen naše stanice. Začneme u vody: každé místo, které pochopíš, se rozsvítí. Moje první hypotéza: přehrada dává elektřinu, takže je to dobrý nápad.', signal: 'Na chvíli se rozsvítila nit mezi Aralem a Českem… a zase zhasla. Ze tmy přišla zpráva z Pobřeží slonoviny: vymazali tam cestu jedné tabulky čokolády.' },
  light: { continents: ['AF'], oceans: ['Středozemní moře', 'Rudé moře'] },
  brief: { t: 'Komu patří voda?', q: ['Má Etiopie právo postavit přehradu, i když se Egypt bojí o vodu? Jak by vypadala férová dohoda?', 'Aral: šlo o jednu chybu, nebo o řetěz rozhodnutí? Dá se to napravit?', 'Co ušetří víc vody: kratší sprcha, nebo méně vyhozeného jídla? Proč?'] },
  xr: [['sdilena-reka', 'dohoda-voda', 'Řeka, kterou sdílí víc států, potřebuje společná pravidla.'], ['zavlazovani', 'zemedelstvi-voda', 'Zavlažování polí je největší odběr sladké vody.'], ['hovezi-voda', 'paka-voda', 'Co jíme, rozhoduje o vodě víc než kohoutek.'], ['gerd', 'sdilena-reka', 'Přehrada nahoře na řece ovlivňuje státy dole.']]
});
SVV.concepts([
  ['sdilena-reka', 'Sdílená řeka', 'lide', 'Nil teče přes 11 států; kdo je nahoře, ovlivňuje ty dole.'],
  ['gerd', 'Přehrada a elektřina', 'veda', 'GERD (2025): 5 150 MW pro Etiopii, kde 56 % lidí nemá základní elektřinu.'],
  ['dohoda-voda', 'Dohoda o vodě', 'lide', 'Jen 43 ze 153 zemí má funkční dohody pro většinu sdílených vod (2024).'],
  ['zavlazovani', 'Zavlažování', 'ekonomika', 'Odvod řek na pole způsobil asi 90 % poklesu přítoku do Aralu.'],
  ['aral-prach', 'Prach z vyschlého dna', 'lide', 'Z dna Aralu fouká prach se solemi a pesticidy.'],
  ['kokaral', 'Obnova: hráz Kokaral', 'veda', 'Severní Aral se po roce 2005 částečně zotavil.'],
  ['vodni-stopa', 'Vodní stopa', 'veda', 'Všechna voda potřebná k výrobě: zelená, modrá a šedá.'],
  ['hovezi-voda', 'Voda v hovězím', 'priroda', '15 400 l/kg, z toho asi 94 % dešťová voda.'],
  ['vzacnost-vody', 'Kde voda chybí', 'lide', 'Litr modré vody váží víc tam, kde je jí málo (Egypt asi 560 m³ na osobu a rok).'],
  ['zemedelstvi-voda', 'Zemědělství pije nejvíc', 'ekonomika', '72 % světových odběrů sladké vody (2022).'],
  ['paka-voda', 'Páka: pole a talíř', 'ekonomika', 'Největší úspory vody jsou v zavlažování a v jídle.'],
  ['plytvani', 'Plýtvání jídlem', 'lide', 'Asi třetina jídla se ztratí nebo vyhodí; v ČR asi 60 kg na člověka a rok v domácnostech.']
]);

SVV.mission({
  id: 'nil',
  ch: 1,
  t: 'Nil: kdo potřebuje stejnou řeku?',
  place: 'Egypt · Súdán · Etiopie',
  lat: 15.6,
  lon: 32.5,
  lens: 'lide',
  icon: 'water',
  light: { countries: ['Egypt', 'Súdán', 'Etiopie', 'Jižní Súdán', 'Uganda'], r: 14 },
  nora: 'Nil teče přes jedenáct států. Moje hypotéza: kdo má přehradu, ten má vodu. Ověř mi to.',
  zk: 'Zjednodušené shrnutí: Přehrada = elektřina = dobře. Hotovo.',
  steps: [
    { k: 'najdi', l: 'priroda', txt: 'Povodí Nilu sdílí 11 států.', more: 'Nil je dlouhý asi 6 700 km. Asi 95 % Egypťanů žije v údolí a deltě Nilu, tedy zhruba na 5 % území státu.', easy: 'Bílý a Modrý Nil se slévají v Súdánu, ve městě Chartúm.', q: 'Najdi na globu místo, kde se slévá Bílý a Modrý Nil.', at: [32.5, 15.6], km: 700, fb: 'Je to Chartúm v Súdánu. Modrý Nil přitéká z Etiopie (od Tanského jezera), Bílý od Viktoriina jezera.', h: ['Hledej ve východní Africe, jižně od Egypta.', 'Je to hlavní město Súdánu.', 'Chartúm, hlavní město Súdánu, leží přímo na soutoku obou řek.'], w: { 'povodí': 'Území, ze kterého voda stéká do jedné řeky.' }, gain: 'sdilena-reka' },
    { k: 'quiz', l: 'ekonomika', txt: 'Etiopie v září 2025 otevřela na Modrém Nilu přehradu GERD, největší vodní elektrárnu Afriky.', more: 'Výkon přehrady je 5 150 MW. Asi 56 % Etiopanů nemělo v lednu 2025 základní přístup k elektřině.', easy: 'Egypt má vodu skoro jen z Nilu a Modrý Nil, na kterém přehrada stojí, mu přináší velkou část vody.', q: 'Proč Egypt trvá na dohodě o plnění a provozu přehrady GERD?', o: [['Egypt má vodu skoro jen z Nilu a velkou část mu přináší Modrý Nil.', 1, 'Přesně. Egypt bere asi 97 % obnovitelné vody z Nilu a Modrý Nil dodává asi 59 % ročního průtoku. Na osobu má Egypt jen asi 560 m³ vody za rok.'], ['Egypt chce, aby elektřinu z přehrady prodávala hlavně egyptská firma.', 0, 'Elektřina je hlavně pro Etiopii. Egyptu jde o vodu.'], ['Egypt se bojí, že přehrada zastaví lodní dopravu po celém Nilu.', 0, 'O lodích spor není. Jde o to, kolik vody poteče dolů.']], h: ['Podívej se, odkud Nil teče a kam.', 'Egypt je skoro celý poušť. Odkud bere vodu?', 'Z Nilu: asi 97 % obnovitelné vody.'], w: { 'obnovitelná voda': 'Voda, která se každý rok doplní deštěm a řekami.' }, gain: 'gerd' },
    { k: 'volba', l: 'lide', txt: 'Na světě je 310 povodí řek a jezer, která sdílí víc států.', more: 'K tomu 468 podzemních vodonosných systémů. V roce 2024 mělo jen 43 ze 153 zemí funkční dohody pro aspoň 90 % svých sdílených vod.', easy: 'Kdo je na řece nahoře, ovlivňuje ty dole. Proto státy potřebují společná pravidla a data.', q: 'Jaká dohoda by nejlépe snížila napětí na Nilu?', o: [['Společná pravidla pro plnění nádrže a suchá léta a sdílená data o průtoku.', 1, 'Kdo je na řece nahoře, ovlivňuje ty dole. Proto se státy dohadují o plnění nádrže a o suchých letech.'], ['Etiopie přehradu zavře a Egypt jí za to zaplatí ztracenou elektřinu.', 0, 'Etiopie by přišla o elektřinu, kterou potřebuje: 56 % Etiopanů nemá ani základní přístup. Spor by se jen přesunul.'], ['Egypt začne dovážet víc obilí, a o vodě už se proto jednat nemusí.', 0, 'Dovoz obilí pomáhá, ale Egypt má 97 % vody z Nilu. Závislost na řece trvá.']], h: ['Kdo z dohody musí něco mít?', 'Etiopie chce elektřinu, Egypt a Súdán stálý průtok.', 'Hledej možnost, kde vyhrávají obě strany.'], gain: 'dohoda-voda' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Podle dohody z roku 1959 má Egypt nárok na 55,5 mld m³ nilské vody ročně. V září 2026 měl asi 109,5 mil. obyvatel (CAPMAS).', easy: 'Vyděl množství vody počtem lidí: 55,5 miliardy ÷ asi 110 milionů.', q: 'Kolik m³ vody z Nilu to dělá na jednoho obyvatele za rok?', min: 100, max: 2000, step: 10, unit: 'm³', ans: 507, tol: 60, fb: '55,5 mld ÷ 109,5 mil. ≈ 507 m³ na člověka. Hranice „nedostatku vody“ je 1 000 m³ na osobu a rok.', why: 'Jak jsi počítal{a}? Napiš to jednou větou.' },
    { k: 'zdroje', l: 'lide', txt: 'V říjnu 2025 se Egypt a Etiopie přely o záplavy v Súdánu.', easy: 'Když se přou dvě strany, potřebuješ třetí, nezávislý zdroj, třeba měření průtoku.', a: ['Egyptská vláda', 'Provoz přehrady GERD zhoršil záplavy v Súdánu.'], b: ['Etiopská vláda', 'Záplavy způsobil Bílý Nil, ne přehrada.'], q: 'Jak s takovými dvěma zdroji naložit?', o: [['Oba jsou stranou sporu, takže je potřeba nezávislé měření průtoku.', 1, 'Ano. Jde o spor, ne o ověřený fakt. Rozhodnout by mohla společná data o průtoku a závazná pravidla provozu přehrady.'], ['Věřit Egyptu, protože leží po proudu a záplavy vidí zblízka.', 0, 'Egypt je strana sporu. Poloha po proudu z něj nedělá nezávislý zdroj.'], ['Věřit Etiopii, protože přehradu postavila a zná ji nejlépe.', 0, 'Stavitel je také strana sporu. Rozhodnout mají data o průtoku.']] }
  ],
  sum: ['Nil sdílí 11 států a Egypt má asi 97 % vody z něj.', 'GERD dává Etiopii elektřinu, ale mění průtok pro státy dole.', 'Sdílené řeky potřebují společná pravidla a data.'],
  src: [['Nile Basin Initiative – stav povodí', 'https://nilebasin.org/en/action-area/state-basin-monitoring'], ['Reuters – otevření GERD (9. 9. 2025)', 'https://www.reuters.com/sustainability/boards-policy-regulation/ethiopia-opens-africas-largest-hydroelectric-dam-egyptian-protest-2025-09-09/'], ['FPRI – spor o GERD (2025)', 'https://www.fpri.org/article/2025/10/the-gerd-dispute-lessons-for-water-governance-and-the-future-of-the-nile-basin/'], ['UN-Water – přeshraniční vody', 'https://www.unwater.org/water-facts/transboundary-waters'], ['Egypt Today – počet obyvatel (CAPMAS 2026)', 'https://www.egypttoday.com/Article/1/149579/Egypt%E2%80%99s-domestic-population-reaches-109-5-Million-CAPMAS']]
});

SVV.mission({
  id: 'aral',
  ch: 1,
  t: 'Aral: řetěz příčin a následků',
  place: 'Kazachstán · Uzbekistán',
  lat: 45,
  lon: 60,
  lens: 'priroda',
  icon: 'water',
  light: { countries: ['Kazachstán', 'Uzbekistán', 'Turkmenistán'], r: 12 },
  nora: 'Aral? Prostě jedna špatná sovětská chyba. Aspoň tak jsem to vždycky slyšela.',
  zk: 'Příčina: jedna. Viník: jeden. Řešení: jedno.',
  steps: [
    { k: 'quiz', l: 'priroda', txt: 'Aralské jezero ztratilo od 60. let podle NASA 88 % plochy.', more: 'V roce 1960 bylo čtvrtým největším jezerem světa (asi 68 000 km²). Ztratilo také 92 % objemu.', easy: 'Řeky, které do Aralu tekly, lidé odvedli na pole s bavlnou.', q: 'Co bylo hlavní příčinou?', o: [['Lidé odvedli vodu z přítoků na zavlažování polí, hlavně bavlny.', 1, 'Ano. Řeky Amudarja a Syrdarja se odvedly na pole. Zavlažování podle Světové banky způsobilo asi 90 % poklesu přítoku.'], ['Oteplování zvýšilo výpar a jezero se během let samo vypařilo.', 0, 'Klima vysvětluje asi 10 % poklesu přítoku. Hlavní byl odběr vody.'], ['Pod dnem jezera se otevřely trhliny a voda odtekla do podzemí.', 0, 'Tak to nebylo. Voda zmizela na polích.']], h: ['Co se stane s vanou, když ubíráš vodu a nedoléváš?', 'Řeky tekly do jezera. Kam je lidé odvedli?', 'Na pole.'], w: { 'zavlažování': 'Přivádění vody na pole kanály nebo trubkami.' }, gain: 'zavlazovani' },
    { k: 'order', mode: 'chain', l: 'lide', txt: 'Bavlna zabírala asi 61 % orné půdy Uzbekistánu.', more: 'Zavlažovala se ale i rýže a obilí. V roce 1960 se v Aralu ulovilo asi 40 000 t ryb ročně a rybolov živil asi 60 000 lidí.', easy: 'Nejdřív lidé vzali vodu z řek, pak se jezero zmenšilo a nakonec přišly potíže pro lidi.', q: 'Seřaď řetěz od příčiny k následkům.', top: 'Příčina', bottom: 'Následek', items: [['Řeky Amudarja a Syrdarja se odvedou na pole', 1], ['Do jezera přitéká mnohem méně vody', 2], ['Jezero ztratí 88 % plochy', 3], ['Rybolov končí, lidé přicházejí o práci', 4], ['Z vyschlého dna fouká prach se solemi a pesticidy', 5]], fb: 'Jedno rozhodnutí spustilo celý řetěz: méně vody, mizející jezero, konec rybolovu a prach, který škodí zdraví (dýchací potíže, chudokrevnost, ledviny).', h: ['Začni tím, co udělali lidé.', 'Nejdřív zmizí voda, potom ryby.', 'Prach přijde až z vyschlého dna, tedy na konci.'], gain: 'aral-prach' },
    { k: 'mytus', l: 'veda', txt: 'Zkratka posílá tři krátká tvrzení. Rozhodni u každého: fakt, mýtus, nebo polopravda?', easy: 'Aral nevysušila jen bavlna. Severní část se po stavbě hráze zčásti vrátila, východ jižní části ale vyschl úplně.', cards: [['Aral vysušila jen bavlna.', 'p', 'Polopravda. Hlavní příčinou bylo zavlažování: bavlna, ale i rýže a obilí. Asi 10 % připadá na klima.'], ['Zmizelé jezero se nedá vůbec napravit.', 'm', 'Mýtus. Po stavbě hráze Kokaral (2005) se severní Aral částečně zotavil: úlovek 695 t (2005), asi 6 000 t (2016). Jih ale ne.'], ['Východní část jižního Aralu v roce 2014 úplně vyschla.', 'f', 'Fakt (NASA). Na jejím místě je poušť Aralkum.']], h: ['Pozor na slova jako „jen“ a „vůbec“.', 'Jedno tvrzení je pravdivé, ale neúplné.', 'Kokaral pomohl severu, takže „vůbec“ neplatí.'], gain: 'kokaral' }
  ],
  deep: [
    { k: 'obhajoba', l: 'priroda', txt: 'Aralské jezero mělo v roce 1960 asi 68 000 km² a od té doby ztratilo 88 % plochy.', easy: 'Zbylo 12 % plochy. Spočítej 12 % z 68 000.', q: 'Kolik km² plochy jezeru zhruba zbylo?', min: 0, max: 30000, step: 100, unit: 'km²', ans: 8200, tol: 1200, fb: '68 000 × 0,12 ≈ 8 200 km² (výpočet).', why: 'Jak jsi na to přišel{a}? Jedna věta.' },
    { k: 'quiz', l: 'veda', txt: 'Čadské jezero v Africe ztratilo od 60. let přes 90 % plochy.', easy: 'U Čadského jezera vědci jako hlavní příčinu uvádějí méně srážek.', q: 'Je příčina stejná jako u Aralu?', o: [['Ne, u Čadského jezera hlavně ubylo srážek.', 1, 'Ano. Podíl zavlažování je menší a odhady jsou sporné. Stejný výsledek může mít různé příčiny, vědci je rozlišují měřením.'], ['Ano, i Čadské jezero vysušilo zavlažování bavlny.', 0, 'U Čadského jezera hrají hlavní roli menší srážky.'], ['Ano, obě jezera vypila rychle rostoucí města.', 0, 'Ani u jednoho jezera to nebyla hlavně města.']] },
    { k: 'quiz', l: 'priroda', txt: 'Hráz Kokaral (2005) rozdělila zbytek jezera na sever a jih.', easy: 'Hráz udrží vodu jen tam, kam nějaká přitéká. Na sever teče Syrdarja.', q: 'Proč pomohla jen severu?', o: [['Na sever ještě teče Syrdarja, do jihu skoro nic.', 1, 'Přesně. Do jihu Amudarja téměř nedoteče. Hráz udrží vodu jen tam, kam ještě nějaká přitéká.'], ['Jih je hlubší, a tak se tam voda vypařuje pomaleji.', 0, 'Rozhodující je přítok, ne hloubka.'], ['Na jihu nikdo nežije, a tak se tam nic nechránilo.', 0, 'U jižního Aralu leží třeba Mujnak. Problém je chybějící přítok.']] }
  ],
  sum: ['Aral zmizel hlavně kvůli zavlažování (asi 90 % poklesu přítoku).', 'Následky: konec rybolovu a prach se solemi a pesticidy.', 'Hráz Kokaral ukázala, že část škod jde napravit.'],
  src: [['NASA Earth Observatory – The Shrinking Aral Sea', 'https://science.nasa.gov/earth/earth-observatory/the-shrinking-aral-sea-recovers-46685/'], ['NASA – Aral ztrácí východní lalok (2014)', 'https://science.nasa.gov/earth/earth-observatory/the-aral-sea-loses-its-eastern-lobe-84437/'], ['Světová banka – bavlna a Aral', 'https://documents1.worldbank.org/curated/en/433771484052748191/pdf/111790-WP-PUBLIC-Did-the-Desire-for-Cotton-Self-Sufficiency-Lead-to-the-Aral-Sea-Environmental-Disaster-CASESTUD.pdf'], ['Eurasianet – návrat severního Aralu', 'https://eurasianet.org/kazakhstan-measuring-the-northern-arals-comeback']]
});

SVV.mission({
  id: 'virtualni-voda',
  ch: 1,
  t: 'Zelená, modrá a šedá voda',
  place: 'Česko a svět na talíři',
  lat: 50.06,
  lon: 14.23,
  lens: 'veda',
  icon: 'science',
  light: { countries: ['Česko'], r: 8 },
  nora: 'Hamburger spotřebuje 2 400 litrů vody. To zní hrozivě. Ale jaké vody?',
  steps: [
    { k: 'quiz', l: 'veda', txt: 'Vodní stopa sčítá všechnu vodu potřebnou k výrobě věci. Na Zemi je jen 2,5 % vody sladké.', more: 'Ze sladké vody je 68,7 % v ledu a sněhu, 30,1 % pod zemí a asi 1,2 % na povrchu (USGS).', easy: 'Zelená voda je déšť v půdě, modrá voda je z řek a podzemí, šedá voda ředí znečištění.', q: 'Která voda se ve vodní stopě nazývá „zelená“?', o: [['Dešťová voda v půdě, kterou využijí rostliny.', 1, 'Ano. Modrá je voda z řek a podzemí, šedá je voda potřebná k naředění znečištění.'], ['Voda z řek, jezer a studní, kterou čerpáme.', 0, 'To je modrá voda.'], ['Voda potřebná k naředění znečištěné vody.', 0, 'To je šedá voda.']], h: ['Zelená jako rostliny.', 'Odkud mají rostliny na poli vodu, když je nikdo nezalévá?', 'Z deště, který vsákne do půdy.'], w: { 'vodní stopa': 'Součet vody potřebné k výrobě věci nebo jídla.' }, gain: 'vodni-stopa' },
    { k: 'odhad', l: 'priroda', txt: 'Kilogram hovězího má vodní stopu asi 15 400 litrů (světový průměr).', more: 'Hamburger se 150 g hovězího má asi 2 400 litrů (Water Footprint Network).', easy: 'Kráva jí trávu a krmivo, které roste hlavně z deště. Dešťová voda proto tvoří skoro všechno.', q: 'Kolik procent vodní stopy hovězího tvoří zelená (dešťová) voda?', min: 0, max: 100, step: 1, unit: '%', ans: 94, tol: 8, fb: 'Asi 94 % je dešťová voda, 4 % modrá a 3 % šedá. Většina „vody v mase“ je déšť, který spadl na pastvinu a pole s krmivem. Nejde o vodu z kohoutku.', h: ['Kde roste to, co kráva jí?', 'Pastviny a pole s krmivem většinou nikdo nezalévá.', 'Je to přes 90 %.'], gain: 'hovezi-voda' },
    { k: 'quiz', l: 'lide', txt: 'Problém nastává tam, kde se bere modrá voda z řek a podzemí a pak chybí jinde: ve Střední Asii, v Egyptě nebo v Indii.', easy: 'Egypt má na jednoho člověka tak málo vody, že je pod hranicí nedostatku.', q: 'Proč je litr modré vody v Egyptě „vzácnější“ než v Česku?', o: [['V Egyptě je obnovitelné vody na člověka málo, pod hranicí nedostatku.', 1, 'Ano. Egypt má asi 560 m³ na osobu a rok, hranice nedostatku je 1 000 m³. Voda se hodnotí podle toho, odkud se bere a kde chybí.'], ['Voda v Egyptě je slanější, a proto se hůř upravuje na pitnou.', 0, 'Nil je sladkovodní řeka. Jde o množství.'], ['V Egyptě je tepleji, a tak se tam spotřebuje víc vody na mytí.', 0, 'Rozhoduje, kolik vody země vůbec má.']], h: ['Vzpomeň si na Nil.', 'Kolik vody má Egypt na jednoho člověka?', 'Méně, než je hranice nedostatku vody.'], gain: 'vzacnost-vody' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Bavlněné tričko má vodní stopu asi 2 700 litrů, kilogram hovězího asi 15 400 litrů.', easy: 'Vyděl 15 400 číslem 2 700.', q: 'Kolika tričkům odpovídá vodní stopa jednoho kilogramu hovězího?', min: 0, max: 20, step: 0.1, unit: 'triček', ans: 5.7, tol: 0.8, fb: '15 400 ÷ 2 700 ≈ 5,7 trička (výpočet, světové průměry).', why: 'Jak jsi odhadoval{a}? Jedna věta.' },
    { k: 'quiz', l: 'veda', txt: 'Bavlněné tričko (250 g) má vodní stopu asi 2 700 l. Kratší sprcha ušetří řádově desítky litrů.', easy: 'Tričko má vodní stopu tisíce litrů, kratší sprcha ušetří desítky litrů.', q: 'Co ušetří víc vody: nosit tričko déle místo nového, nebo jednou kratší sprcha?', o: [['Nosit tričko déle, protože jedno tričko jsou tisíce litrů.', 1, 'Správně. Sprcha je dobrý zvyk, ale řádově jde o desítky litrů, ne tisíce.'], ['Kratší sprcha, protože voda z kohoutku je ta skutečná spotřeba.', 0, 'Voda z kohoutku je vidět, ale ve věcech a jídle je jí řádově víc.'], ['Obojí ušetří zhruba stejně, jen pokaždé jinou vodu.', 0, 'Rozdíl je řádový: tisíce litrů proti desítkám.']] },
    { k: 'quiz', l: 'ekonomika', txt: 'Egypt byl v sezóně 2024/25 největším dovozcem pšenice na světě.', more: 'Dovezl 12,5 mil. t pšenice (USDA).', easy: 'Když země dováží obilí, nemusí vodu na jeho pěstování brát ze svých řek.', q: 'Jak to souvisí s vodou?', o: [['Spolu s obilím dováží i vodu, kterou jeho pěstování spotřebovalo.', 1, 'Ano, tomu se říká virtuální voda. Egypt tak šetří vlastní vodu z Nilu.'], ['Pšenice v Egyptě neroste, protože tam v zimě bývá mráz.', 0, 'Problém je voda, ne zima.'], ['Nijak, protože obilí roste skoro bez zalévání a deště.', 0, 'Obilí potřebuje hodně vody.']] }
  ],
  sum: ['Vodní stopa má tři barvy: zelenou (déšť), modrou (řeky, podzemí) a šedou.', 'Asi 94 % vody v hovězím je dešťová voda.', 'Škodí hlavně modrá voda brána tam, kde jí je málo.'],
  src: [['USGS – Where is Earth’s water?', 'https://www.usgs.gov/water-science-school/science/where-earths-water'], ['Water Footprint Network – hovězí', 'https://tools.waterfootprint.org/product-gallery/details.php?product=3'], ['Water Footprint Network – tričko', 'https://tools.waterfootprint.org/product-gallery/details.php?product=16'], ['USDA – Egypt, obilí (2024/25)', 'https://www.fas.usda.gov/data/egypt-grain-and-feed-update-7']]
});

SVV.mission({
  id: 'voda-paka',
  ch: 1,
  t: 'Co šetří nejvíc vody?',
  place: 'Pole, talíř a koupelna',
  lat: 30.5,
  lon: 31,
  lens: 'ekonomika',
  icon: 'target',
  light: { countries: ['Egypt', 'Česko'], r: 10 },
  nora: 'Zavírám kohoutek, když si čistím zuby. Tím jsem pro vodu udělala maximum. Nebo ne?',
  steps: [
    { k: 'quiz', l: 'ekonomika', txt: 'Lidé odebírají sladkou vodu z řek, jezer a podzemí pro pole, továrny a domácnosti.', easy: 'Nejvíc sladké vody na světě spotřebují pole: skoro tři čtvrtiny.', q: 'Kam jde většina světových odběrů sladké vody?', o: [['Do zemědělství, hlavně na zavlažování polí.', 1, 'Ano, asi 72 % (FAO AQUASTAT, 2022). Zbylých 28 % připadá na průmysl a domácnosti.'], ['Do domácností, hlavně na mytí a splachování.', 0, 'Domácnosti jsou jen část zbylých 28 %.'], ['Do průmyslu, hlavně do továren na zboží.', 0, 'Průmysl je druhý, zemědělství daleko první.']], h: ['Co potřebuje nejvíc vody: rostliny, nebo lidé?', 'Pole se v suchých oblastech zavlažují.', 'Je to zemědělství, skoro tři čtvrtiny.'], gain: 'zemedelstvi-voda' },
    { k: 'order', mode: 'tier', l: 'ekonomika', txt: 'Páka znamená: co má největší dopad. Pořadí, které vypadá logicky, nemusí být správné.', easy: 'Největší dopad mají změny na polích a v jídle, nejmenší zavírání kohoutku.', q: 'Seřaď kroky od největšího po nejmenší dopad na spotřebu vody.', top: 'Největší dopad', bottom: 'Nejmenší dopad', items: [['Kapková závlaha místo záplavové (na poli ušetří 30–50 % vody)', 3, 'velký'], ['Neplýtvat jídlem (ztratí se nebo vyhodí asi třetina jídla)', 3, 'velký'], ['Jíst méně hovězího', 3, 'velký'], ['Nosit oblečení déle', 2, 'střední'], ['Zavírat kohoutek při čištění zubů', 1, 'malý']], fb: '72 % vody jde do zemědělství, takže největší změny jsou na polích a v tom, co jíme. Kohoutek je dobrý zvyk, ale řádově o dvě až tři třídy menší (odhad).', h: ['Kde se spotřebuje 72 % vody?', 'Ve výrobě jídla.', 'Nahoru dej kroky, které mění jídlo nebo pole.'], gain: 'paka-voda' },
    { k: 'quiz', l: 'lide', txt: 'Ve světě se v obchodech, stravování a domácnostech vyplýtvá 19 % jídla (UNEP, 2022).', more: 'Dalších asi 13 % se ztratí už mezi sklizní a obchodem (FAO).', easy: 'Česká domácnost vyhodí na jednoho člověka za rok desítky kilogramů jídla.', q: 'Kolik jídla vyhodí v Česku domácnosti průměrně na jednoho člověka za rok?', o: [['Asi 60 kg.', 1, 'Ano: 652 455 t za rok 2022, tedy asi 60 kg na člověka. S jídlem se vyhodí i voda a půda, které se do něj vložily.'], ['Asi 6 kg.', 0, 'Je to asi desetkrát víc.'], ['Asi 600 kg.', 0, 'To je desetkrát víc, než ukazují data.']], h: ['Je to víc než pár kilo.', 'Je to desítky kilogramů.', 'Asi 60 kg.'], gain: 'plytvani' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Záplavová závlaha má účinnost asi 60 % (40 % vody se ztratí), kapková asi 90 % (orientačně, FAO).', easy: 'Spočítej 60 ÷ 90. Tolik vody stačí oproti dřívějšku.', q: 'O kolik procent méně vody stačí na stejnou úrodu při přechodu z 60 % na 90 % účinnosti?', min: 0, max: 80, step: 1, unit: '%', ans: 33, tol: 5, fb: '60 / 90 ≈ 0,67, tedy asi o třetinu méně vody (zhruba 33 %).', why: 'Jak jsi počítal{a}? Jedna věta.' }
  ],
  sum: ['Zemědělství bere 72 % odběrů sladké vody.', 'Největší páky: závlaha, plýtvání jídlem a skladba jídla.', 'Kohoutek je dobrý zvyk, ale malá páka.'],
  src: [['FAO – zemědělství a voda', 'https://www.fao.org/family-farming/detail/en/c/1755241/'], ['FAO – účinnost závlahy', 'https://www.fao.org/4/T7202E/t7202e08.htm'], ['UNEP – Food Waste Index 2024', 'https://www.unep.org/en/news-and-stories/press-release/world-squanders-over-1-billion-meals-day-un-report'], ['Evropská komise – plýtvání jídlem v ČR', 'https://ec.europa.eu/food/safety/food_waste/eu-food-loss-waste-prevention-hub/memberstatepage/show/CZ']]
});
