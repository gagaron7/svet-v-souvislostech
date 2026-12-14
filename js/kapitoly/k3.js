/* Kapitola 3 – Klima a ledovce. Fakta: fakta-1-4.md, F3.1–F3.15 (2. kolo: GLOF 3 624 jezer ve 3 povodích, Sikkim „lidé nedostali včasné varování“). */
SVV.chapter({
  id: 3,
  t: 'Klima a ledovce',
  sub: 'Led, moře, ostrovy a hory jsou jeden systém.',
  color: '#9fdcf0',
  icon: 'climate',
  lat: 40,
  lon: 0,
  code: '1ovvtwr',
  hyp: 'Led taje daleko, takže se nás to týká až později.',
  nora: { start: 'Dnešní kapitola je těžší. Neslibuju, že bude příjemná. Slibuju, že u každé špatné zprávy budeme hledat, kde se dá něco udělat. Můj tip: led taje daleko, takže se nás to týká až později.', end: 'Souvislosti ukázaly: daleko neznamená nezávisle. Led, moře a ostrovy jsou jeden systém. A přesto má smysl dělat věci – některé mají mnohem větší dopad než jiné.', signal: 'Dej mi minutu… Díval{a} ses na časová razítka uzlů z prvních dvou kapitol? Všechny jsou ze stejné minuty. Něco je vyčistilo.' },
  tma: { start: 'Na severu i na jihu je atlas pořád temný. Rozsvítíme led, moře i hory, jedno po druhém. Můj tip: led taje daleko, takže se nás to týká až později.', signal: 'Dej mi minutu… Uzly, které jsi rozsvítil{a}, mají všechny stejné časové razítko zhasnutí. Ze stejné minuty. Něco je vyčistilo.' },
  light: { continents: ['NA', 'AN', 'AS'], oceans: ['Indický oceán', 'Severní ledový oceán'] },
  brief: { t: 'Kdo za změnu klimatu může a kdo ji odnese?', q: ['Proč tání ledu v Grónsku ohrožuje Maledivy, i když Maledivy vypouštějí jen 0,003 % emisí?', 'Co je spravedlivější počítat: roční emise, emise za celou historii, nebo emise na člověka?', 'Které kroky mají velký dopad a které malý? Seřaďte je.'] },
  xr: [['pevninsky-led', 'hladina', 'Led na pevnině přidává vodu do oceánu.'], ['hladina', 'atol', 'Vyšší hladina znamená víc přelévání vln a zasolení.'], ['kdo-emituje', 'klimaticka-spravedlnost', 'Kdo vypouští nejvíc, nemusí být ten nejvíc zasažený.'], ['vodarenska-vez', 'glof', 'Tající ledovce plní jezera, která se mohou protrhnout.']]
});
SVV.concepts([
  ['pevninsky-led', 'Led na pevnině', 'veda', 'Grónský štít: přes 3 km tlustý; roztání = +7,4 m hladiny.'],
  ['hladina', 'Stoupající hladina', 'priroda', 'Od roku 1880 +21–24 cm; 2023 už 4,5 mm za rok.'],
  ['oteplení', 'Oteplení', 'veda', '2024: 1,55 ± 0,13 °C nad předindustriální úrovní (WMO).'],
  ['kdo-emituje', 'Kdo vypouští CO₂', 'ekonomika', 'Dnes Čína 32 %, historicky USA 23,3 %.'],
  ['na-hlavu', 'Emise na člověka', 'lide', 'USA 14,3 t, ČR 7,7 t, Indie 2,1 t (2023).'],
  ['klimaticka-spravedlnost', 'Klimatická spravedlnost', 'lide', 'Kdo nese následky, a kdo za ně platí.'],
  ['atol', 'Atoly a sladká čočka', 'priroda', 'Maledivy: průměrně 1,5 m nad mořem; pitná voda v čočce pod ostrovem.'],
  ['utesy', 'Korálové útesy', 'priroda', 'Pod 1 % mořského dna, aspoň 25 % mořských druhů; 84 % zasaženo bělením.'],
  ['vodarenska-vez', 'Vodárenská věž Asie', 'priroda', 'Z Himálaje žije 240 mil. lidí v horách a 1,65 mld po proudu.'],
  ['monzun', 'Monzun', 'priroda', 'Gangu a Brahmaputru živí hlavně monzunové deště, Indus víc tání.'],
  ['glof', 'Protržené ledovcové jezero', 'veda', 'Ze 3 624 jezer ve třech povodích je 47 potenciálně nebezpečných.'],
  ['velke-kroky', 'Velké kroky', 'lide', 'Bez auta asi 2,4 t CO₂e za rok, jeden zpáteční let přes Atlantik asi 1,6 t.']
]);

SVV.mission({
  id: 'gronsko',
  ch: 3,
  t: 'Kostka ve sklenici – a pak Grónsko',
  place: 'Grónsko',
  lat: 72,
  lon: -40,
  lens: 'veda',
  icon: 'climate',
  light: { countries: ['Grónsko'], r: 16, oceans: ['Severní ledový oceán'] },
  nora: 'Když roztaje led v Arktidě, moře stoupne. To přece ví každý.',
  zk: 'Led taje. Moře stoupá. Víc vědět nepotřebuješ.',
  steps: [
    { k: 'quiz', l: 'veda', txt: 'Kdyby celý grónský ledový štít roztál, hladina moří by stoupla asi o 7,4 m (NSIDC).', more: 'Štít pokrývá asi 80 % ostrova a místy je silný přes 3 km.', easy: 'Kostka ve sklenici už vodu vytlačuje. Kostka ze stolu do sklenice vodu přidá.', q: 'Proč roztání ledu na pevnině zvedne hladinu moře, ale roztání plovoucího ledu skoro ne?', o: [['Plovoucí led už vytlačuje vodu, led z pevniny přidá vodu novou.', 1, 'Přesně. Kostka ve sklenici hladinu nezmění, led ze stolu ji zvedne.'], ['Plovoucí led je ze slané vody, a proto při tání zabere méně místa.', 0, 'Rozdíl není ve slanosti, ale v tom, jestli už led je ve vodě.'], ['Led na pevnině je mnohem těžší, a proto vytlačí víc vody.', 0, 'Nejde o váhu kusu ledu, ale o to, jestli vodu do oceánu přidá.']], h: ['Co se stane s hladinou ve sklenici, když v ní roztaje kostka?', 'Nic, už vytlačovala vodu.', 'Led na souši zatím nevytlačoval nic.'], gain: 'pevninsky-led' },
    { k: 'odhad', l: 'priroda', txt: 'Hladina moří stoupá stále rychleji: v roce 2023 už o 4,5 mm za rok (NASA).', more: 'V roce 1993 to bylo asi 2,1 mm za rok.', easy: 'Od roku 1880 stoupla hladina moří o něco přes 20 cm.', q: 'O kolik centimetrů stoupla průměrná hladina moří od roku 1880?', min: 0, max: 100, step: 1, unit: 'cm', ans: 22, tol: 5, fb: 'Asi o 21–24 cm. Projekce IPCC do roku 2100: 0,28–0,55 m při nízkých emisích až 0,63–1,01 m při velmi vysokých.', h: ['Je to míň než metr.', 'Je to víc než 10 cm.', 'Zhruba dvacet centimetrů.'], gain: 'hladina' },
    { k: 'mytus', l: 'veda', txt: 'Tři tvrzení o teple, CO₂ a vzduchu.', easy: 'Rok 2024 byl o víc než 1,5 °C teplejší než před průmyslem, CO₂ je nejvýš za 800 000 let a kyslík je i na Everestu.', cards: [['Oteplení je jen 1 °C, nic hrozného.', 'm', 'Mýtus. Rok 2024 byl 1,55 ± 0,13 °C nad předindustriální úrovní, první rok nad 1,5 °C. Česko je o 2,3 °C teplejší než v roce 1961.'], ['V ledových jádrech z Antarktidy nebylo za 800 000 let CO₂ nikdy nad asi 300 ppm. Dnes je to asi 427 ppm.', 'f', 'Fakt (EPICA, NOAA 2025).'], ['Ve vzduchu na Everestu není kyslík.', 'm', 'Mýtus. Kyslík tvoří stále asi 21 % vzduchu, ale tlak je jen asi třetinový, takže v nádechu je méně molekul.']], h: ['Hledej čísla s rokem.', 'Dvě tvrzení zlehčují nebo přehánějí.', '1 °C už neplatí, rok 2024 byl 1,55 °C.'], gain: 'oteplení' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Celý grónský štít by zvedl hladinu moří asi o 7,4 m. Od roku 1880 hladina stoupla asi o 22 cm.', easy: 'Převeď 7,4 m na centimetry (740 cm) a vyděl 22.', q: 'Kolikrát víc je 7,4 m než 22 cm?', min: 0, max: 100, step: 1, unit: '×', ans: 34, tol: 5, fb: '740 ÷ 22 ≈ 34krát (výpočet). Grónsko nemusí roztát celé, ale i jeho malá část je hodně vody.', why: 'Jak jsi počítal{a}? Jedna věta.' },
    { k: 'order', mode: 'tier', l: 'veda', txt: 'Co přispělo k vzestupu hladiny v letech 2006–2018 (IPCC AR6)?', easy: 'Největší jednotlivá složka je rozpínání teplého oceánu, nejmenší Antarktida.', q: 'Seřaď podle podílu.', top: 'Největší podíl', bottom: 'Nejmenší podíl', items: [['Tepelná roztažnost oceánu', 3, '38,6 %'], ['Horské ledovce', 2, '17,3 %'], ['Grónsko', 2, '17,3 %'], ['Antarktida', 1, '10,2 %']], fb: 'Oceán se rozpíná, jak se zahřívá. Je to největší jednotlivá složka, ale tající led dohromady převládá.' }
  ],
  sum: ['Hladinu zvedá led z pevniny a rozpínání teplejšího oceánu.', 'Grónsko by přidalo asi 7,4 m; hladina už stoupla o 21–24 cm.', 'Rok 2024: 1,55 °C nad předindustriální úrovní.'],
  src: [['NSIDC – ledové štíty', 'https://nsidc.org/learn/parts-cryosphere/ice-sheets/ice-sheet-quick-facts'], ['NASA – rychlost vzestupu hladiny', 'https://sealevel.nasa.gov/news/280/rate-of-sea-level-rise-doubled-over-30-years-new-study-shows/'], ['WMO – rok 2024 nejteplejší', 'https://wmo.int/media/press-release/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level'], ['IPCC AR6 – kapitola 9', 'https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/'], ['NOAA – CO₂ Mauna Loa', 'https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_annmean_mlo.txt']]
});

SVV.mission({
  id: 'emise',
  ch: 3,
  t: 'Kdo za to může?',
  place: 'Čína · USA · Indie · Česko',
  lat: 35,
  lon: 103,
  lens: 'ekonomika',
  icon: 'bars',
  light: { countries: ['Čína', 'Spojené státy', 'Indie', 'Česko'], r: 14 },
  nora: 'Kdo vypouští nejvíc? To je přece jasné, jedno číslo a hotovo.',
  zk: 'Viník: jeden. Hotovo.',
  steps: [
    { k: 'quiz', l: 'ekonomika', txt: 'V roce 2025 lidé vypustili z fosilních paliv 38,1 mld t CO₂ (Global Carbon Budget).', easy: 'Nejvíc CO₂ za rok dnes vypouští Čína, asi třetinu světových emisí.', q: 'Která země vypouští dnes za rok nejvíc CO₂?', o: [['Čína.', 1, 'Ano, asi 32 %. Následují USA (13 %), Indie (8 %) a EU-27 (6 %).'], ['USA.', 0, 'USA jsou dnes druhé (13 %). Historicky ale vedou.'], ['Indie.', 0, 'Indie je třetí (8 %).']], h: ['Ptám se na jeden rok, ne na historii.', 'Je to země s obrovským průmyslem v Asii.', 'Čína.'], gain: 'kdo-emituje' },
    { k: 'order', mode: 'tier', l: 'lide', txt: 'Jiný pohled: kolik CO₂ vypustí průměrně jeden člověk za rok.', more: 'Data za rok 2023 (Our World in Data).', easy: 'Průměrný Američan vypustí nejvíc, průměrný obyvatel Indie nejméně.', q: 'Seřaď podle emisí CO₂ na člověka.', top: 'Nejvíc na člověka', bottom: 'Nejméně na člověka', items: [['USA', 4, '14,3 t'], ['Česko', 3, '7,7 t'], ['Svět průměrně', 2, '4,7 t'], ['Indie', 1, '2,1 t']], fb: 'Země s nejvíc lidmi nemusí mít nejvíc emisí na člověka. Průměrný Čech vypustí víc než průměrný člověk na světě.', h: ['Kde se nejvíc jezdí autem a topí?', 'Česko je nad světovým průměrem.', 'USA nahoře, Indie dole.'], gain: 'na-hlavu' },
    { k: 'quiz', l: 'lide', txt: 'Maledivy vypouštějí jen asi 0,003 % světových emisí, změna klimatu je ale zasahuje silně.', more: 'Za celou historii vypustily nejvíc CO₂ USA (23,3 %), EU (20,4 %) a Čína (15,8 %); celá Afrika 3,0 %.', easy: 'Malé chudé země vypustily málo, ale změna klimatu je zasahuje silně.', q: 'Co je „klimatická spravedlnost“?', o: [['Otázka, kdo nese následky změny klimatu a kdo má pomoci je platit.', 1, 'Ano. Bohaté země v roce 2022 poskytly 115,9 mld USD a na COP29 slíbily aspoň 300 mld USD ročně do roku 2035.'], ['Pravidlo, že každá země smí vypustit stejné množství CO₂ ročně.', 0, 'Takové pravidlo neexistuje a země vypouštějí velmi různě.'], ['Soud, který rozhoduje, kdo zaplatí škody po každé bouřce.', 0, 'Nejde o soud za jednotlivé bouřky, ale o férové rozdělení odpovědnosti.']], h: ['Kdo vypustil málo, ale je hodně ohrožený?', 'Maledivy, Afrika…', 'Jde o rozdělení odpovědnosti a pomoci.'], gain: 'klimaticka-spravedlnost' }
  ],
  deep: [
    { k: 'zdroje', l: 'veda', txt: 'Dva zdroje uvádějí, kolik CO₂ vypustil v roce 2023 průměrný Čech.', easy: 'Oba zdroje jsou za stejný rok a oba jsou důvěryhodné. Liší se způsob výpočtu.', a: ['Our World in Data', 'Asi 7,7 t CO₂ na osobu.'], b: ['Světová banka', '7,88 t CO₂ na osobu (bez lesů a využití půdy).'], q: 'Proč se čísla liší?', o: [['Každý zdroj počítá trochu jinou metodou, závěr je ale stejný.', 1, 'Ano. Rozdíl dává metodika. Oba zdroje ukazují, že Česko je nad průměrem EU (asi 5,5 t) i světa (asi 4,7 t).'], ['Jeden z nich se spletl, a tak je potřeba vybrat ten správný.', 0, 'Oba jsou důvěryhodné. Liší se způsob výpočtu, ne pravdivost.'], ['Čísla jsou z různých let, a proto se od sebe trochu liší.', 0, 'Oba údaje jsou za rok 2023. Rozdíl dává metodika.']] },
    { k: 'quiz', l: 'lide', txt: 'Fond pro ztráty a škody: do června 2025 slíbeno 788,8 mil. USD, přijato 361 mil. USD.', more: 'Obecný cíl financování je 300 mld USD ročně do roku 2035. V roce 2022 poskytly bohaté země 115,9 mld USD.', easy: 'Do fondu přišla necelá polovina slíbených peněz, starší obecný cíl ale splněn byl.', q: 'Je slib bohatých zemí splněný?', o: [['Částečně: obecný cíl splnily, fond pro ztráty a škody dostal jen část.', 1, 'Ano. Obecný cíl 100 mld USD byl v roce 2022 překročen, ale fond pro ztráty a škody je řádově menší než potřeby. Hodnotí se zdůvodnění s čísly.'], ['Ano, úplně: všechny slíbené peníze už do fondů dorazily.', 0, 'Fond pro ztráty a škody dostal zatím jen část slibů (361 z 788,8 mil. USD).'], ['Ne, bohaté země zatím na klima nezaplatily skoro nic.', 0, 'V roce 2022 šlo 115,9 mld USD.']] }
  ],
  sum: ['Dnes nejvíc vypouští Čína (32 %), historicky USA (23,3 %).', 'Na člověka: USA 14,3 t, ČR 7,7 t, Indie 2,1 t.', 'Spravedlnost se dá počítat různě: za rok, za historii, na člověka.'],
  src: [['Global Carbon Budget 2025', 'https://globalcarbonbudget.org/download/2392'], ['Our World in Data – kumulativní CO₂', 'https://ourworldindata.org/grapher/share-of-cumulative-co2'], ['Our World in Data – CO₂ na hlavu', 'https://ourworldindata.org/grapher/co-emissions-per-capita'], ['OECD – klimatické financování 2022', 'https://www.oecd.org/en/about/news/press-releases/2024/05/developed-countries-materially-surpassed-their-usd-100-billion-climate-finance-commitment-in-2022-oecd.html'], ['UNFCCC – COP29', 'https://unfccc.int/news/cop29-un-climate-conference-agrees-to-triple-finance-to-developing-countries-protecting-lives-and']]
});

SVV.mission({
  id: 'maledivy',
  ch: 3,
  t: 'Maledivy: mýtus nebo fakt?',
  place: 'Maledivy · Indický oceán',
  lat: 3.2,
  lon: 73.2,
  lens: 'priroda',
  icon: 'water',
  light: { countries: ['Indie', 'Srí Lanka'], r: 12, oceans: ['Indický oceán'] },
  nora: 'Maledivy do roku 2100 prostě zmizí pod vodou. Tak to píšou všude.',
  zk: 'Ostrovy zmizí. Konec příběhu.',
  steps: [
    { k: 'najdi', l: 'priroda', txt: 'Maledivy leží průměrně jen 1,5 m nad mořem.', more: 'Tvoří je 1 192 ostrovů v 26 atolech. Přes 80 % plochy je níž než 1 m. Nejvyšší přírodní bod má 2,4 m (atol Addu).', easy: 'Maledivy leží v Indickém oceánu jihozápadně od Indie.', q: 'Najdi Maledivy na globu.', at: [73.2, 3.2], km: 700, fb: 'Leží v Indickém oceánu jihozápadně od Indie a Srí Lanky.', h: ['Hledej v Indickém oceánu.', 'Jihozápadně od Indie.', 'Kousek nad rovníkem.'], w: { atol: 'Prstenec korálových ostrovů kolem laguny.' } },
    { k: 'mytus', l: 'priroda', txt: 'Studie 709 ostrovů na 30 atolech zjistila, že většina ostrovů je plochou stabilní.', more: 'Duvat 2019: 73,1 % ostrovů je plochou stabilních, 15,5 % roste a 11,4 % ubývá.', easy: 'Většina ostrovů zatím nemizí. Pitnou vodu mají v tenké vrstvě pod ostrovem a útesy je chrání před vlnami.', cards: [['Všechny ostrovy Malediv zmizí do roku 2100.', 'm', 'Mýtus, zjednodušení. Ostrovy se často přizpůsobí, ale mohou přestat být obyvatelné.'], ['Pitnou vodu dává vrstva sladké vody 1–1,5 m pod ostrovem.', 'f', 'Fakt. Tzv. sladkovodní čočku ohrožuje zasolení mořskou vodou.'], ['Útesy chrání ostrovy před vlnami.', 'f', 'Fakt. Při 4. globálním bělení (2023–2025) bylo teplotním stresem zasaženo asi 84 % plochy útesů.'], ['Maledivy jsou velký znečišťovatel.', 'm', 'Mýtus. Vypouštějí asi 0,003 % světových emisí.']], h: ['Ověř silná slova jako „všechny“.', 'Vzpomeň si na studii atolů.', 'Většina ostrovů plochou drží, hrozí hlavně zasolení a vlny.'], gain: 'atol' },
    { k: 'quiz', l: 'priroda', txt: 'Korálové útesy pokrývají méně než 1 % mořského dna, ale žije na nich aspoň čtvrtina mořských druhů.', more: 'Zdroje: NOAA, UNEP.', easy: 'Ostrov nemusí zmizet, aby se na něm přestalo dát žít: hrozí slaná voda a slabší útesy.', q: 'Co je pro obyvatele Malediv skutečná hrozba?', o: [['Přelévání vln, zasolení sladké vody a poškozené útesy.', 1, 'Ano. Ostrov nemusí zmizet, aby se na něm přestalo dát žít.'], ['Že ostrovy během několika let celé zmizí pod hladinou.', 0, 'Studie atolů ukazují, že plocha ostrovů většinou drží.'], ['Že se moře kolem ostrovů ochladí a útesy přestanou růst.', 0, 'Problém je naopak teplá voda, kvůli které korály blednou.']], h: ['Co potřebují lidé k životu na ostrově?', 'Pitnou vodu a ochranu před vlnami.', 'Co obojí ohrožuje?'], gain: 'utesy' }
  ],
  deep: [
    { k: 'obhajoba', l: 'priroda', txt: 'Studie 709 ostrovů na Maledivách a v okolí zjistila, že 11,4 % z nich ubývá.', easy: '11,4 % je o něco víc než desetina. Desetina ze 709 je asi 71.', q: 'Kolik ostrovů ze 709 ubývá?', min: 0, max: 400, step: 1, unit: 'ostrovů', ans: 81, tol: 10, fb: '709 × 0,114 ≈ 81 ostrovů (výpočet podle studie Duvat 2019). Většina ostrovů je ale plochou stabilní.', why: 'Jak jsi odhadoval{a}? Jedna věta.' },
    { k: 'quiz', l: 'lide', txt: 'Maledivy mají asi 0,003 % světových emisí, ale asi 4,8 t CO₂ na obyvatele (2025, Our World in Data).', easy: 'Celkové emise = emise na jednoho člověka × počet lidí. Maledivy mají málo lidí.', q: 'Jak to, že obojí platí?', o: [['Země má málo obyvatel, takže celkem vypustí málo, i když na hlavu ne.', 1, 'Ano. Celkové emise = emise na hlavu × počet lidí.'], ['Jedno z čísel je chybné, protože obě nemohou platit zároveň.', 0, 'Obě čísla sedí, měří jinou věc.'], ['Maledivy mají hodně továren, ale skoro žádná auta.', 0, 'Rozhoduje počet lidí: celkové emise = emise na hlavu × počet obyvatel.']] }
  ],
  sum: ['Maledivy leží průměrně 1,5 m nad mořem.', 'Hrozba: přelévání vln, zasolení čočky a bělení útesů.', 'Malý emitent, velký zasažený.'],
  src: [['World Bank – klimatický profil Malediv', 'https://climateknowledgeportal.worldbank.org/sites/default/files/country-profiles/15649-WB_Maldives%20Country%20Profile-WEB.pdf'], ['Duvat 2019 – ostrovy atolů', 'https://doi.org/10.1002/wcc.557'], ['Kench 2018 – Tuvalu', 'https://www.nature.com/articles/s41467-018-02954-1'], ['NOAA Coral Reef Watch – bělení', 'https://coralreefwatch.noaa.gov/satellite/research/coral_bleaching_report.php'], ['Maledivy – NDC 2020', 'https://unfccc.int/sites/default/files/NDC/2022-06/Maldives%20Nationally%20Determined%20Contribution%202020.pdf']]
});

SVV.mission({
  id: 'himalaj',
  ch: 3,
  t: 'Himálaj: vodárenská věž pro koho?',
  place: 'Himálaj · Indus · Ganga',
  lat: 28,
  lon: 84,
  lens: 'priroda',
  icon: 'peak',
  light: { countries: ['Nepál', 'Indie', 'Pákistán', 'Bangladéš', 'Bhútán', 'Čína'], r: 14 },
  nora: 'Himálajské ledovce živí všechny řeky Asie stejně. Roztají, a je po vodě.',
  steps: [
    { k: 'quiz', l: 'priroda', txt: 'Z hor Hindúkuše a Himálaje teče voda do 12 povodí v 16 zemích.', more: 'V horách žije 240 mil. lidí a po proudu dalších 1,65 mld (ICIMOD 2023).', easy: 'Gangu a Brahmaputru živí hlavně monzunové deště, Indus hodně tání ledovců.', q: 'Která řeka je nejvíc závislá na tání ledovců?', o: [['Indus.', 1, 'Ano. Tání tvoří asi 40 % odtoku Indu. Ganga má z tání méně než 10 %, Brahmaputra méně než 20 %. Rozhoduje u nich monzun.'], ['Ganga.', 0, 'Gangu živí hlavně monzunové deště, tání tvoří méně než 10 %.'], ['Brahmaputra.', 0, 'U Brahmaputry je tání méně než 20 %, víc dělá monzun.']], h: ['Kde prší víc: v Indii s monzunem, nebo v suchém Pákistánu?', 'Suchá oblast potřebuje víc vody z tání.', 'Indus protéká suchou nížinou.'], w: { monzun: 'Období silných dešťů, které přináší vítr od oceánu.' }, gain: 'vodarenska-vez' },
    { k: 'order', mode: 'chain', l: 'veda', txt: 'Ledovce v letech 2010–2019 ubývaly o 65 % rychleji než v letech 2000–2009.', more: 'Vrchol vody z tání („peak water“) Horního Indu se čeká kolem roku 2045 (± 17 let).', easy: 'Když ledovec taje rychleji, vody v řece nejdřív přibývá a pak ubývá.', q: 'Seřaď, jak se mění voda z tajícího ledovce.', top: 'Nejdřív', bottom: 'Nakonec', items: [['Ledovec taje rychleji', 1], ['Vody v řece přibývá', 2], ['Vrchol: nejvíc vody z tání („peak water“)', 3], ['Ledovec je menší, vody z tání ubývá', 4]], fb: 'Nejdřív vody přibývá, později ubývá. Farmáři u Indu se musí připravit na dobu po vrcholu.', h: ['Víc tání znamená zpočátku víc vody.', 'Pak přijde vrchol.', 'Menší ledovec dá méně vody.'], gain: 'monzun' },
    { k: 'order', mode: 'tier', l: 'lide', txt: 'Ve třech povodích Nepálu, Tibetu a Indie je 47 potenciálně nebezpečných ledovcových jezer. Při povodni v Sikkimu v říjnu 2023 lidé nedostali včasné varování.', more: 'Ledovcových jezer je tam celkem 3 624.', easy: 'Proti protržení jezera pomáhá varování a snížení hladiny, stromy na svazích ne.', q: 'Seřaď opatření proti protržení ledovcového jezera podle dopadu.', top: 'Největší dopad', bottom: 'Nejmenší dopad', items: [['Varovný systém pro vesnice pod jezerem', 3, 'velký'], ['Snížit hladinu nebezpečného jezera', 3, 'velký'], ['Sázet stromy na svazích', 1, 'malý: pomáhá proti sesuvům, ne proti protržení']], fb: 'Varování zachraňuje životy. Hladina jezer Tsho Rolpa a Imja byla v minulosti snížena. Stromy pomáhají proti sesuvům, ale na protržení jezera nemají vliv.', h: ['Co pomůže lidem utéct včas?', 'Varování a menší objem vody v jezeře.', 'Stromy nepomohou proti vlně z jezera.'], gain: 'glof' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Ze 3 624 ledovcových jezer je 47 potenciálně nebezpečných.', easy: 'Vyděl 47 číslem 3 624 a vynásob stem.', q: 'Kolik je to procent?', min: 0, max: 20, step: 0.1, unit: '%', ans: 1.3, tol: 0.4, fb: '47 ÷ 3 624 ≈ 1,3 %. Málo jezer, ale každé protržené může zničit vesnice. Malý počet rizikových jezer neznamená malé riziko.', why: 'Jak jsi počítal{a}? Jedna věta.' }
  ],
  sum: ['Z Himálaje žije 1,65 mld lidí po proudu.', 'Indus má z tání asi 40 % vody, Ganga méně než 10 %.', 'Varovné systémy u ledovcových jezer zachraňují životy.'],
  src: [['ICIMOD – HI-WISE 2023', 'https://hkh.icimod.org/wp-content/uploads/sites/2/2023/07/Executive__Summary_HKH-WISE-Report.pdf'], ['Immerzeel 2020, Nature – vodárenské věže', 'https://www.nature.com/articles/s41586-019-1822-y'], ['ICIMOD/UNDP – ledovcová jezera', 'https://www.unoosa.org/documents/pdf/psa/activities/2024/UN-CostaRica/T5/01-Shrestha.pdf'], ['Reuters – jezero v Sikkimu (2023)', 'https://www.reuters.com/world/india/india-lake-that-flooded-was-poised-get-early-warning-system-2023-10-05/']]
});
