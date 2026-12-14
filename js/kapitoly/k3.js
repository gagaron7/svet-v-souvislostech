/* Kapitola 3 – Klima a ledovce. Fakta: fakta-1-4.md, F3.1–F3.15 (2. kolo: GLOF 3 624 jezer ve 3 povodích, Sikkim „lidé nedostali včasné varování“). */
SVV.chapter({
  id: 3, t: 'Klima a ledovce', sub: 'Led, moře, ostrovy a hory jsou jeden systém.', color: '#9fdcf0', icon: 'climate',
  lat: 40, lon: 0, code: '1ovvtwr',
  hyp: 'Led taje daleko, takže se nás to týká až později.',
  nora: {
    start: 'Dnešní kapitola je těžší. Neslibuju, že bude příjemná. Slibuju, že u každé špatné zprávy budeme hledat, kde se dá něco udělat. Můj tip: led taje daleko, takže se nás to týká až později.',
    end: 'Souvislosti ukázaly: daleko neznamená nezávisle. Led, moře a ostrovy jsou jeden systém. A přesto má smysl dělat věci – některé mají mnohem větší dopad než jiné.',
    signal: 'Dej mi minutu… Díval{a} ses na časová razítka uzlů z prvních dvou kapitol? Všechny jsou ze stejné minuty. Něco je vyčistilo.'
  },
  tma: {
    start: 'Na severu i na jihu je atlas pořád temný. Rozsvítíme led, moře i hory, jedno po druhém. Můj tip: led taje daleko, takže se nás to týká až později.',
    signal: 'Dej mi minutu… Uzly, které jsi rozsvítil{a}, mají všechny stejné časové razítko zhasnutí. Ze stejné minuty. Něco je vyčistilo.'
  },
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
  id: 'gronsko', ch: 3, t: 'Kostka ve sklenici – a pak Grónsko', place: 'Grónsko', lat: 72.0, lon: -40.0, lens: 'veda', icon: 'climate',
  light: { countries: ['Grónsko'], r: 16, oceans: ['Severní ledový oceán'] },
  nora: 'Když roztaje led v Arktidě, moře stoupne. To přece ví každý.',
  zk: 'Led taje. Moře stoupá. Víc vědět nepotřebuješ.',
  steps: [
    { k: 'quiz', l: 'veda', txt: 'Grónský ledový štít pokrývá asi 80 % ostrova a místy je silný přes 3 km. Kdyby celý roztál, hladina moří by stoupla asi o 7,4 m (NSIDC).', easy: 'Kostka ledu plave ve sklenici. Jiná kostka leží vedle na stole.', q: 'Proč roztání ledu na pevnině zvedne hladinu moře, ale roztání plovoucího ledu skoro ne?', o: [['Plovoucí led už vytlačuje vodu; led z pevniny přidá do oceánu novou vodu.', 1, 'Přesně. Kostka ve sklenici hladinu nezmění, led ze stolu ji zvedne.'], ['Plovoucí led je slaný, a proto neroztaje.', 0, 'Plovoucí led taje také. Rozdíl je, jestli už je ve vodě.'], ['Led na pevnině je těžší.', 0, 'Nejde o váhu kusu ledu, ale o to, jestli vodu do oceánu přidá.']], h: ['Co se stane s hladinou ve sklenici, když v ní roztaje kostka?', 'Nic, už vytlačovala vodu.', 'Led na souši zatím nevytlačoval nic.'], gain: 'pevninsky-led' },
    { k: 'odhad', l: 'priroda', txt: 'Hladina moří stoupá stále rychleji: v roce 1993 asi 2,1 mm za rok, v roce 2023 už 4,5 mm za rok (NASA).', easy: 'Hladina moří se zvedá. O kolik od roku 1880?', q: 'O kolik centimetrů stoupla průměrná hladina moří od roku 1880?', min: 0, max: 100, step: 1, unit: 'cm', ans: 22, tol: 5, fb: 'Asi o 21–24 cm. Projekce IPCC do roku 2100: 0,28–0,55 m při nízkých emisích až 0,63–1,01 m při velmi vysokých.', h: ['Je to míň než metr.', 'Je to víc než 10 cm.', 'Zhruba dvacet centimetrů.'], gain: 'hladina' },
    { k: 'mytus', l: 'veda', txt: 'Rozhodni o třech tvrzeních.', cards: [['Oteplení je jen 1 °C, nic hrozného.', 'm', 'Mýtus. Rok 2024 byl 1,55 ± 0,13 °C nad předindustriální úrovní, první rok nad 1,5 °C. Česko je o 2,3 °C teplejší než v roce 1961.'], ['V ledových jádrech z Antarktidy nebylo za 800 000 let CO₂ nikdy nad asi 300 ppm. Dnes je to asi 427 ppm.', 'f', 'Fakt (EPICA, NOAA 2025).'], ['Ve vzduchu na Everestu není kyslík.', 'm', 'Mýtus. Kyslík tvoří stále asi 21 % vzduchu, ale tlak je jen asi třetinový, takže v nádechu je méně molekul.']], h: ['Hledej čísla s rokem.', 'Dvě tvrzení zlehčují nebo přehánějí.', '1 °C už neplatí, rok 2024 byl 1,55 °C.'], gain: 'oteplení' }
  ],
  deep: [
    { k: 'order', mode: 'tier', l: 'veda', txt: 'Co přispělo k vzestupu hladiny v letech 2006–2018 (IPCC AR6)?', q: 'Seřaď podle podílu.', top: 'Největší podíl', bottom: 'Nejmenší podíl', items: [['Tepelná roztažnost oceánu', 3, '38,6 %'], ['Horské ledovce', 2, '17,3 %'], ['Grónsko', 2, '17,3 %'], ['Antarktida', 1, '10,2 %']], fb: 'Oceán se rozpíná, jak se zahřívá. Je to největší jednotlivá složka, ale tající led dohromady převládá.' }
  ],
  sum: ['Hladinu zvedá led z pevniny a rozpínání teplejšího oceánu.', 'Grónsko by přidalo asi 7,4 m; hladina už stoupla o 21–24 cm.', 'Rok 2024: 1,55 °C nad předindustriální úrovní.'],
  src: [['NSIDC – ledové štíty', 'https://nsidc.org/learn/parts-cryosphere/ice-sheets/ice-sheet-quick-facts'], ['NASA – rychlost vzestupu hladiny', 'https://sealevel.nasa.gov/news/280/rate-of-sea-level-rise-doubled-over-30-years-new-study-shows/'], ['WMO – rok 2024 nejteplejší', 'https://wmo.int/media/press-release/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level'], ['IPCC AR6 – kapitola 9', 'https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/'], ['NOAA – CO₂ Mauna Loa', 'https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_annmean_mlo.txt']]
});

SVV.mission({
  id: 'emise', ch: 3, t: 'Kdo za to může?', place: 'Čína · USA · Indie · Česko', lat: 35.0, lon: 103.0, lens: 'ekonomika', icon: 'bars',
  light: { countries: ['Čína', 'Spojené státy', 'Indie', 'Česko'], r: 14 },
  nora: 'Kdo vypouští nejvíc? To je přece jasné, jedno číslo a hotovo.',
  zk: 'Viník: jeden. Hotovo.',
  steps: [
    { k: 'quiz', l: 'ekonomika', txt: 'V roce 2025 lidé vypustili z fosilních paliv 38,1 mld t CO₂ (Global Carbon Budget).', easy: 'Která země dnes vypouští za rok nejvíc CO₂?', q: 'Která země vypouští dnes za rok nejvíc CO₂?', o: [['Čína: asi 32 %.', 1, 'Ano. Následují USA (13 %), Indie (8 %) a EU-27 (6 %).'], ['USA.', 0, 'USA jsou dnes druhé (13 %). Historicky ale vedou.'], ['Indie.', 0, 'Indie je třetí (8 %).']], h: ['Ptám se na jeden rok, ne na historii.', 'Je to země s obrovským průmyslem v Asii.', 'Čína.'], gain: 'kdo-emituje' },
    { k: 'order', mode: 'tier', l: 'lide', txt: 'Jiný pohled: kolik CO₂ vypustí průměrně jeden člověk za rok (2023, Our World in Data).', easy: 'Seřaď 3 země podle emisí na jednoho člověka.', q: 'Seřaď podle emisí CO₂ na člověka.', top: 'Nejvíc na člověka', bottom: 'Nejméně na člověka', items: [['USA', 4, '14,3 t'], ['Česko', 3, '7,7 t'], ['Svět průměrně', 2, '4,7 t'], ['Indie', 1, '2,1 t']], fb: 'Země s nejvíc lidmi nemusí mít nejvíc emisí na člověka. Průměrný Čech vypustí víc než průměrný člověk na světě.', h: ['Kde se nejvíc jezdí autem a topí?', 'Česko je nad světovým průměrem.', 'USA nahoře, Indie dole.'], gain: 'na-hlavu' },
    { k: 'quiz', l: 'lide', txt: 'Maledivy vypouštějí asi 0,003 % světových emisí. Za celou historii vypustily nejvíc CO₂ USA (23,3 %), EU (20,4 %) a Čína (15,8 %); celá Afrika 3,0 %.', easy: 'Malé země vypustily málo, ale změna klimatu je zasahuje silně.', q: 'Co je „klimatická spravedlnost“?', o: [['Otázka, kdo nese následky změny klimatu a kdo za ni nese odpovědnost a má pomoci platit.', 1, 'Ano. Bohaté země v roce 2022 poskytly 115,9 mld USD a na COP29 slíbily aspoň 300 mld USD ročně do roku 2035.'], ['Pravidlo, že každá země vypouští stejně.', 0, 'Země vypouštějí velmi různě.'], ['Soud o počasí.', 0, 'Jde o férové rozdělení odpovědnosti.']], h: ['Kdo vypustil málo, ale je hodně ohrožený?', 'Maledivy, Afrika…', 'Jde o rozdělení odpovědnosti a pomoci.'], gain: 'klimaticka-spravedlnost' }
  ],
  deep: [
    { k: 'quiz', l: 'lide', txt: 'Fond pro ztráty a škody: do června 2025 slíbeno 788,8 mil. USD, přijato 361 mil. USD. Obecný cíl financování je 300 mld USD ročně do roku 2035.', q: 'Je slib bohatých zemí splněný?', o: [['Částečně: obecný cíl 100 mld USD byl překročen (2022), ale fond pro ztráty a škody je řádově menší než potřeby.', 1, 'Ano. Neexistuje jediná odpověď; hodnotí se zdůvodnění s čísly.'], ['Ano, úplně.', 0, 'Fond ztrát a škod dostal zatím jen část slibů.'], ['Ne, nezaplatily nic.', 0, 'V roce 2022 šlo 115,9 mld USD.']] }
  ],
  sum: ['Dnes nejvíc vypouští Čína (32 %), historicky USA (23,3 %).', 'Na člověka: USA 14,3 t, ČR 7,7 t, Indie 2,1 t.', 'Spravedlnost se dá počítat různě: za rok, za historii, na člověka.'],
  src: [['Global Carbon Budget 2025', 'https://globalcarbonbudget.org/download/2392'], ['Our World in Data – kumulativní CO₂', 'https://ourworldindata.org/grapher/share-of-cumulative-co2'], ['Our World in Data – CO₂ na hlavu', 'https://ourworldindata.org/grapher/co-emissions-per-capita'], ['OECD – klimatické financování 2022', 'https://www.oecd.org/en/about/news/press-releases/2024/05/developed-countries-materially-surpassed-their-usd-100-billion-climate-finance-commitment-in-2022-oecd.html'], ['UNFCCC – COP29', 'https://unfccc.int/news/cop29-un-climate-conference-agrees-to-triple-finance-to-developing-countries-protecting-lives-and']]
});

SVV.mission({
  id: 'maledivy', ch: 3, t: 'Maledivy: mýtus nebo fakt?', place: 'Maledivy · Indický oceán', lat: 3.2, lon: 73.2, lens: 'priroda', icon: 'water',
  light: { countries: ['Indie', 'Srí Lanka'], r: 12, oceans: ['Indický oceán'] },
  nora: 'Maledivy do roku 2100 prostě zmizí pod vodou. Tak to píšou všude.',
  zk: 'Ostrovy zmizí. Konec příběhu.',
  steps: [
    { k: 'najdi', l: 'priroda', txt: 'Maledivy tvoří 1 192 ostrovů v 26 atolech. Průměrně leží 1,5 m nad mořem, přes 80 % plochy je níž než 1 m. Nejvyšší přírodní bod má 2,4 m (atol Addu).', easy: 'Maledivy jsou malé, nízké ostrovy v Indickém oceánu.', q: 'Najdi Maledivy na globu.', at: [73.2, 3.2], km: 700, fb: 'Leží v Indickém oceánu jihozápadně od Indie a Srí Lanky.', h: ['Hledej v Indickém oceánu.', 'Jihozápadně od Indie.', 'Kousek nad rovníkem.'], w: { 'atol': 'Prstenec korálových ostrovů kolem laguny.' } },
    { k: 'mytus', l: 'priroda', txt: 'Studie 709 ostrovů na 30 atolech (Duvat 2019): 73,1 % je plochou stabilních, 15,5 % roste a 11,4 % ubývá. Rozhodni o tvrzeních.', easy: 'U každého tvrzení vyber: fakt, mýtus, nebo polopravda (je to pravda jen zčásti).', cards: [['Všechny ostrovy Malediv zmizí do roku 2100.', 'm', 'Mýtus, zjednodušení. Ostrovy se často přizpůsobí, ale mohou přestat být obyvatelné.'], ['Pitnou vodu dává vrstva sladké vody 1–1,5 m pod ostrovem.', 'f', 'Fakt. Tzv. sladkovodní čočku ohrožuje zasolení mořskou vodou.'], ['Útesy chrání ostrovy před vlnami.', 'f', 'Fakt. Při 4. globálním bělení (2023–2025) bylo teplotním stresem zasaženo asi 84 % plochy útesů.'], ['Maledivy jsou velký znečišťovatel.', 'm', 'Mýtus. Vypouštějí asi 0,003 % světových emisí.']], h: ['Ověř silná slova jako „všechny“.', 'Vzpomeň si na studii atolů.', 'Většina ostrovů plochou drží, hrozí hlavně zasolení a vlny.'], gain: 'atol' },
    { k: 'quiz', l: 'priroda', txt: 'Korálové útesy pokrývají méně než 1 % mořského dna, ale žije na nich aspoň čtvrtina mořských druhů (NOAA, UNEP).', easy: 'Útesy jsou malé, ale žije na nich hodně druhů.', q: 'Co je pro obyvatele Malediv skutečná hrozba?', o: [['Přelévání vln, zasolení sladké vody a poškozené útesy.', 1, 'Ano. Ostrov nemusí zmizet, aby se na něm přestalo dát žít.'], ['Že ostrovy během pár let celé zmizí pod hladinou.', 0, 'Studie atolů ukazují, že plocha ostrovů většinou drží.'], ['Že se moře ochladí.', 0, 'Problém je naopak teplá voda, kvůli které korály blednou.']], h: ['Co potřebují lidé k životu na ostrově?', 'Pitnou vodu a ochranu před vlnami.', 'Co obojí ohrožuje?'], gain: 'utesy' }
  ],
  deep: [
    { k: 'quiz', l: 'lide', txt: 'Maledivy mají asi 0,003 % světových emisí, ale asi 4,8 t CO₂ na obyvatele (2025, Our World in Data).', q: 'Jak to, že obojí platí?', o: [['Země má málo obyvatel, takže celkově vypustí málo, i když na hlavu je to blízko světového průměru.', 1, 'Ano. Celkové emise = emise na hlavu × počet lidí.'], ['Jedno z čísel je chybně.', 0, 'Obě čísla sedí, měří jinou věc.'], ['Na Maledivách nikdo nežije.', 0, 'Žijí tam lidé, jen jich je málo.']] }
  ],
  sum: ['Maledivy leží průměrně 1,5 m nad mořem.', 'Hrozba: přelévání vln, zasolení čočky a bělení útesů.', 'Malý emitent, velký zasažený.'],
  src: [['World Bank – klimatický profil Malediv', 'https://climateknowledgeportal.worldbank.org/sites/default/files/country-profiles/15649-WB_Maldives%20Country%20Profile-WEB.pdf'], ['Duvat 2019 – ostrovy atolů', 'https://doi.org/10.1002/wcc.557'], ['Kench 2018 – Tuvalu', 'https://www.nature.com/articles/s41467-018-02954-1'], ['NOAA Coral Reef Watch – bělení', 'https://coralreefwatch.noaa.gov/satellite/research/coral_bleaching_report.php'], ['Maledivy – NDC 2020', 'https://unfccc.int/sites/default/files/NDC/2022-06/Maldives%20Nationally%20Determined%20Contribution%202020.pdf']]
});

SVV.mission({
  id: 'himalaj', ch: 3, t: 'Himálaj: vodárenská věž pro koho?', place: 'Himálaj · Indus · Ganga', lat: 28.0, lon: 84.0, lens: 'priroda', icon: 'peak',
  light: { countries: ['Nepál', 'Indie', 'Pákistán', 'Bangladéš', 'Bhútán', 'Čína'], r: 14 },
  nora: 'Himálajské ledovce živí všechny řeky Asie stejně. Roztají, a je po vodě.',
  steps: [
    { k: 'quiz', l: 'priroda', txt: 'Z hor Hindúkuše a Himálaje teče voda do 12 povodí v 16 zemích. V horách žije 240 mil. lidí a po proudu dalších 1,65 mld (ICIMOD 2023).', easy: 'Některé řeky mají víc vody z tání, jiné z deště.', q: 'Která řeka je nejvíc závislá na tání ledovců?', o: [['Indus: tání tvoří asi 40 % odtoku.', 1, 'Ano. Ganga má z tání méně než 10 %, Brahmaputra méně než 20 %. Rozhoduje u nich monzun.'], ['Ganga.', 0, 'Gangu živí hlavně monzunové deště, tání tvoří méně než 10 %.'], ['Brahmaputra.', 0, 'U Brahmaputry je tání méně než 20 %, víc dělá monzun.']], h: ['Kde prší víc: v Indii s monzunem, nebo v suchém Pákistánu?', 'Suchá oblast potřebuje víc vody z tání.', 'Indus protéká suchou nížinou.'], w: { 'monzun': 'Období silných dešťů, které přináší vítr od oceánu.' }, gain: 'vodarenska-vez' },
    { k: 'order', mode: 'chain', l: 'veda', txt: 'Ledovce v letech 2010–2019 ubývaly o 65 % rychleji než v letech 2000–2009. „Peak water“ Horního Indu se čeká kolem roku 2045 (± 17 let).', easy: 'Seřaď, co se děje s vodou z ledovce v čase.', q: 'Seřaď, jak se mění voda z tajícího ledovce.', top: 'Nejdřív', bottom: 'Nakonec', items: [['Ledovec taje rychleji', 1], ['Vody v řece přibývá', 2], ['Vrchol: nejvíc vody z tání („peak water“)', 3], ['Ledovec je menší, vody z tání ubývá', 4]], fb: 'Nejdřív vody přibývá, později ubývá. Farmáři u Indu se musí připravit na dobu po vrcholu.', h: ['Víc tání znamená zpočátku víc vody.', 'Pak přijde vrchol.', 'Menší ledovec dá méně vody.'], gain: 'monzun' },
    { k: 'order', mode: 'tier', l: 'lide', txt: 'Ve třech povodích Nepálu, Tibetu a Indie je 3 624 ledovcových jezer, 47 z nich je potenciálně nebezpečných. Při povodni v Sikkimu v říjnu 2023 lidé nedostali včasné varování.', easy: 'Seřaď 3 opatření od největšího dopadu na ochranu vesnic pod jezerem.', q: 'Seřaď opatření proti protržení ledovcového jezera podle dopadu.', top: 'Největší dopad', bottom: 'Nejmenší dopad', items: [['Varovný systém pro vesnice pod jezerem', 3, 'velký'], ['Snížit hladinu nebezpečného jezera', 3, 'velký'], ['Sázet stromy na svazích', 1, 'malý: pomáhá proti sesuvům, ne proti protržení']], fb: 'Varování zachraňuje životy. Hladina jezer Tsho Rolpa a Imja byla v minulosti snížena. Stromy pomáhají proti sesuvům, ale na protržení jezera nemají vliv.', h: ['Co pomůže lidem utéct včas?', 'Varování a menší objem vody v jezeře.', 'Stromy nepomohou proti vlně z jezera.'], gain: 'glof' }
  ],
  deep: [
    { k: 'odhad', l: 'veda', txt: 'Ze 3 624 ledovcových jezer je 47 potenciálně nebezpečných.', q: 'Kolik je to procent?', min: 0, max: 20, step: 0.1, unit: '%', ans: 1.3, tol: 0.4, fb: '47 ÷ 3 624 ≈ 1,3 %. Málo jezer, ale každé protržené může zničit vesnice. Malý počet rizikových jezer neznamená malé riziko.' }
  ],
  sum: ['Z Himálaje žije 1,65 mld lidí po proudu.', 'Indus má z tání asi 40 % vody, Ganga méně než 10 %.', 'Varovné systémy u ledovcových jezer zachraňují životy.'],
  src: [['ICIMOD – HI-WISE 2023', 'https://hkh.icimod.org/wp-content/uploads/sites/2/2023/07/Executive__Summary_HKH-WISE-Report.pdf'], ['Immerzeel 2020, Nature – vodárenské věže', 'https://www.nature.com/articles/s41586-019-1822-y'], ['ICIMOD/UNDP – ledovcová jezera', 'https://www.unoosa.org/documents/pdf/psa/activities/2024/UN-CostaRica/T5/01-Shrestha.pdf'], ['Reuters – jezero v Sikkimu (2023)', 'https://www.reuters.com/world/india/india-lake-that-flooded-was-poised-get-early-warning-system-2023-10-05/']]
});
