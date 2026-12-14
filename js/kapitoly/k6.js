/* Kapitola 6 – Energie a suroviny. Fakta: fakta-5-8.md, F6.1–F6.18 (2. kolo: Temelín asi 20 % (2024), Cínovec se zatím netěží, telefon „několik kWh ročně, méně než půl procenta“, bez „1 g lithia“). */
SVV.chapter({
  id: 6, t: 'Energie a suroviny', sub: 'Co je uvnitř mobilu a odkud bere Česko elektřinu.', color: '#e8c37a', icon: 'energy',
  lat: 0, lon: 20, code: 'axa928',
  hyp: 'Obnovitelné zdroje jsou čisté, žádný problém.',
  nora: {
    start: 'Jedna věc se mi líbí: obnovitelné zdroje jsou čisté a bez problému. Odškrtnuto.',
    end: 'Žádná volba není bez stopy. Rozdíl je v tom, jak velká stopa je a kde ji nesou lidé. Seřadili jsme to: topení a výroba elektřiny váží víc než nabíječka.',
    signal: 'Našla jsem podpis modulu Zkratka. Vidíš ho? Čti. N. Vítková. … Nechci o tom mluvit. Ještě ne.'
  },
  tma: {
    start: 'Rozsvítit atlas stojí energii. Tak se podíváme, odkud se bere. Moje hypotéza: obnovitelné zdroje jsou čisté a bez problému.',
    signal: 'V rozsvíceném atlasu je vidět i podpis modulu Zkratka. N. Vítková. … Nechci o tom mluvit. Ještě ne.'
  },
  light: { continents: ['AF', 'OC'], oceans: [] },
  brief: { t: 'Co je uvnitř tvého mobilu?', q: ['Odkud pocházejí kovy z baterie telefonu a kdo je zpracovává?', 'Proč je recyklace elektroniky důležitá, když se recykluje jen asi pětina?', 'Co v domácnosti spotřebuje nejvíc energie a co nejméně? Kde je největší páka?'] },
  xr: [['kobalt-kongo', 'rafinace-cina', 'Těží jedna země, zpracovává druhá: dodávky závisejí na dvou zemích.'], ['e-odpad', 'kobalt-kongo', 'Recyklace snižuje potřebu nového kobaltu.'], ['mix-cr', 'konec-uhli', 'Uhlí dává asi 35 % české elektřiny a má skončit do 2033.'], ['vytapeni', 'paka-energie', 'Topení je největší položka energie domácnosti.']]
});
SVV.concepts([
  ['lithium-tezba', 'Kdo těží lithium', 'ekonomika', 'Nejvíc Austrálie (82 700 t, 2024), pak Chile; Chile má největší zásoby.'],
  ['zasoby-tezba', 'Zásoby ≠ těžba', 'veda', 'Kolik se těží teď a kolik ho v zemi je, jsou dvě různá čísla.'],
  ['cinovec', 'Cínovec', 'ekonomika', 'Strategický projekt EU; k prosinci 2026 se posuzuje, lithium se zatím netěží.'],
  ['kobalt-kongo', 'Kobalt z Konga', 'lide', 'DR Kongo těží asi 75 % světového kobaltu (2024).'],
  ['rafinace-cina', 'Zpracování v Číně', 'ekonomika', 'Čína rafinuje zhruba 70–95 % baterkových surovin podle druhu.'],
  ['e-odpad', 'Elektroodpad', 'priroda', '62 mil. t (2022), doložitelně recyklováno jen asi 22 %.'],
  ['mix-cr', 'Elektřina v Česku', 'veda', '2024: jádro asi 40 %, uhlí asi 35 %, obnovitelné asi 17 %.'],
  ['sit', 'Společná síť', 'veda', 'Elektřina se v síti míchá; Temelín dodává asi pětinu české elektřiny.'],
  ['konec-uhli', 'Konec uhlí', 'historie', 'Národní plán: konec uhlí do 2033; nové bloky Dukovany kolem 2036.'],
  ['vytapeni', 'Vytápění', 'lide', 'Asi 69 % energie domácností jde na topení.'],
  ['paka-energie', 'Páka: teplo a elektrárny', 'ekonomika', 'Výroba elektřiny a tepla tvoří 34 % světových emisí.'],
  ['bez-elektriny', 'Lidé bez elektřiny', 'lide', 'Asi 730 mil. lidí (2024), 8 z 10 v subsaharské Africe.']
]);

SVV.mission({
  id: 'lithium', ch: 6, t: 'Lithium: bílé zlato v poušti', place: 'Atacama · Greenbushes · Cínovec', lat: -23.5, lon: -68.25, lens: 'ekonomika', icon: 'energy',
  light: { countries: ['Chile', 'Argentina', 'Bolívie', 'Austrálie'], r: 12 },
  nora: 'Nejvíc lithia na světě těží Chile. To ví každý, kdo slyšel o Atacamě.',
  zk: 'Lithium = Chile. Hotovo.',
  steps: [
    { k: 'quiz', l: 'ekonomika', txt: 'Lithium je v bateriích telefonů i elektromobilů. Svět ho v roce 2024 vytěžil asi 222 000 t (USGS).', easy: 'Která země lithia těží nejvíc?', q: 'Která země těžila v roce 2024 nejvíc lithia?', o: [['Austrálie: 82 700 t.', 1, 'Ano. Chile je druhé (48 900 t), Čína třetí. V Austrálii se lithium těží z horniny, v Chile se odpařuje ze solných jezer v poušti Atacama.'], ['Chile.', 0, 'Chile má největší zásoby, ale těží méně než Austrálie.'], ['Bolívie.', 0, 'Bolívie má velké zdroje, ale téměř netěží.']], h: ['Zásoby nejsou totéž co těžba.', 'Vítěz těží z horniny, ne ze solných jezer.', 'Austrálie.'], gain: 'lithium-tezba' },
    { k: 'mytus', l: 'veda', txt: 'USGS rozlišuje tři pojmy. Těžba je to, kolik se těží teď. Zásoby jsou to, co se vyplatí vytěžit (ve světě 37 mil. t). Zdroje jsou to, co v zemi celkem je (asi 150 mil. t).', easy: 'U každého tvrzení vyber: fakt, mýtus, nebo polopravda (je to pravda jen zčásti).', cards: [['Lithiový trojúhelník (Argentina, Bolívie, Chile) dodává většinu lithia.', 'm', 'Mýtus. Má asi 43 % světových zdrojů, ale Argentina zatím těží málo a Bolívie téměř vůbec.'], ['Chile má největší prokázané zásoby lithia (asi 9,2 mil. t).', 'f', 'Fakt (USGS).'], ['Česko má ve zdrojích asi 1,3 mil. t lithia.', 'f', 'Fakt (USGS). Hlavní ložisko je Cínovec v Krušných horách.']], h: ['Odlišuj těžbu a zdroje.', 'Bolívie má hodně, ale netěží.', 'Trojúhelník má zdroje, ne největší těžbu.'], gain: 'zasoby-tezba' },
    { k: 'najdi', l: 'ekonomika', txt: 'Evropská komise uznala těžbu lithia na Cínovci 25. 3. 2025 za strategický projekt. K prosinci 2026 se teprve posuzuje vliv na životní prostředí (EIA) a lithium se tam zatím netěží; těžba se plánuje kolem roku 2030.', easy: 'Cínovec je v Krušných horách na hranici s Německem.', q: 'Najdi Cínovec v Krušných horách.', at: [13.65, 50.73], km: 120, fb: 'Cínovec leží v Krušných horách u hranice s Německem.', h: ['Hledej na severu Česka.', 'Krušné hory tvoří hranici s Německem.', 'Přímo u hranice s Německem.'], gain: 'cinovec' }
  ],
  deep: [
    { k: 'odhad', l: 'veda', txt: 'Studie proveditelnosti počítá s asi 37 500 t uhličitanu lithného ročně, to je asi 7 000 t lithia (výpočet). Svět vytěžil v roce 2024 asi 222 000 t.', q: 'Kolik procent světové těžby by Cínovec dával?', min: 0, max: 30, step: 0.5, unit: '%', ans: 3, tol: 1, fb: '7 000 ÷ 222 000 ≈ 3 %. Světovou poptávku Cínovec nevyřeší, ale může být zdrojem pro evropské továrny. Plán závisí na posudku EIA a financování.' }
  ],
  sum: ['Nejvíc lithia těží Austrálie, největší zásoby má Chile.', 'Zásoby, zdroje a těžba jsou různá čísla.', 'Cínovec: strategický projekt, k prosinci 2026 se zatím netěží.'],
  src: [['USGS – Lithium 2026', 'https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf'], ['IEA – Global Critical Minerals Outlook 2024', 'https://www.iea.org/files/ee01701d-1d5c-4ba8-9df6-abeeac9de99a/GlobalCriticalMineralsOutlook2024.pdf'], ['EUR-Lex – strategické projekty (2025)', 'https://eur-lex.europa.eu/eli/dec/2025/840/oj/eng'], ['CENIA – EIA Cínovec', 'https://portal.cenia.cz/eiasea/detail/EIA_MZP536'], ['ČEZ – studie proveditelnosti Cínovec', 'https://www.cez.cz/en/media/press-releases/finalni-studie-proveditelnosti-je-hotova.-potvrdila-ze-projekt-tezby-a-zpracovani-lithia-je-realizovatelny.-do-konce-roku-bude-podana-eia-230527']]
});

SVV.mission({
  id: 'kobalt', ch: 6, t: 'Co je uvnitř mobilu', place: 'Kolwezi · Čína · Chýně', lat: -10.72, lon: 25.47, lens: 'lide', icon: 'people',
  light: { countries: ['DR Kongo', 'Čína', 'Indonésie'], r: 12 },
  nora: 'Každý mobil je z dětské práce. Kobalt přece těží děti.',
  zk: 'Mobil = vina. Hotovo.',
  steps: [
    { k: 'order', mode: 'chain', l: 'ekonomika', txt: 'Baterie běžného telefonu obsahuje zhruba 5–10 g kobaltu. DR Kongo těží asi 75 % světového kobaltu (2024), Čína zpracovává asi 78 % rafinovaného kobaltu (IEA).', easy: 'Seřaď cestu kobaltu do telefonu.', q: 'Seřaď cestu kobaltu.', top: 'Začátek', bottom: 'Konec', items: [['Důl v DR Kongu', 1], ['Zpracování (rafinace) v Číně', 2], ['Výroba baterie v továrně', 3], ['Telefon v Chýni', 4], ['Elektroodpad', 5]], fb: 'Světové baterie tak závisejí hlavně na dvou zemích: jedna těží, druhá zpracovává.', h: ['Začni v zemi.', 'Pak se kov musí vyčistit.', 'Na konci je starý telefon.'], gain: 'kobalt-kongo' },
    { k: 'mytus', l: 'lide', txt: 'Většinu kobaltu v Kongu těží velké průmyslové doly. Menší část se těží ručně, často v nebezpečných podmínkách; odhady se velmi liší (asi 2–30 % podle roku a zdroje).', easy: 'U každého tvrzení vyber: fakt, mýtus, nebo polopravda (je to pravda jen zčásti).', cards: [['Každý mobil je z dětské práce.', 'm', 'Mýtus. Většina kobaltu je z velkých dolů. Dětská práce je ale doložená, přesný počet dětí nikdo spolehlivě nezná.'], ['Čína kobaltu nejvíc těží.', 'm', 'Mýtus. Čína ho nejvíc zpracovává (asi 78 %), těží hlavně DR Kongo.'], ['Některé baterie (LFP) kobalt vůbec nemají.', 'f', 'Fakt. Používají železo a fosfor.']], h: ['Odlišuj těžbu a zpracování.', 'Pozor na slovo „každý“.', 'LFP baterie jsou bez kobaltu.'], gain: 'rafinace-cina' },
    { k: 'volba', l: 'priroda', txt: 'Svět vyprodukoval v roce 2022 62 mil. t elektroodpadu (7,8 kg na osobu). Doložitelně se recyklovalo jen asi 22 % (OSN, ITU).', easy: 'Jak omezit závislost na kobaltu z jedné země?', q: 'Co nejvíc sníží závislost na kobaltu z jedné země?', o: [['Recyklace elektroniky, baterie bez kobaltu a těžba i v dalších zemích.', 1, 'Ano. Největší jistota je nepotřebovat tolik nového kobaltu.'], ['Jen kontrolovat dětskou práci.', 0, 'Kontroly jsou důležité, ale závislost na jedné zemi samy nevyřeší.'], ['Kupovat telefon každý rok nový.', 0, 'To potřebu kobaltu zvyšuje.']], h: ['Odkud jinak získat kov?', 'Ze starých telefonů.', 'A nebo ho vůbec nepotřebovat.'], gain: 'e-odpad' }
  ],
  deep: [
    { k: 'quiz', l: 'lide', txt: 'V roce 2024 žilo asi 730 mil. lidí bez elektřiny, 8 z 10 z nich v subsaharské Africe (IEA). DR Kongo přitom těží většinu světového kobaltu.', q: 'Proč nemají lidé elektřinu, i když země má suroviny?', o: [['Chybějí investice a sítě, ne suroviny.', 1, 'Ano. Suroviny samy elektřinu nedají.'], ['Protože Afrika nemá suroviny.', 0, 'Právě naopak, DR Kongo má většinu kobaltu.'], ['Protože elektřinu nepotřebují.', 0, 'Elektřina je potřebná pro školy, nemocnice i práci.']] }
  ],
  sum: ['DR Kongo těží asi 75 % kobaltu, Čína ho zpracovává asi ze 78 %.', 'Dětská práce existuje, ale většina kobaltu je z velkých dolů.', 'Recykluje se jen asi pětina elektroodpadu.'],
  src: [['USGS – Cobalt 2026', 'https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-cobalt.pdf'], ['IEA – Global Critical Minerals Outlook 2025', 'https://www.iea.org/reports/global-critical-minerals-outlook-2025/executive-summary'], ['Wilson Center – kobaltové řetězce', 'https://www.wilsoncenter.org/sites/default/files/media/uploads/documents/TenSteps-CobaltChains.pdf'], ['ITU – Global E-waste Monitor 2024', 'https://www.itu.int/en/mediacentre/Pages/PR-2024-03-20-e-waste-recycling.aspx'], ['IEA – přístup k elektřině', 'https://www.iea.org/commentaries/access-to-electricity-stagnates-leaving-globally-730-million-in-the-dark']]
});

SVV.mission({
  id: 'energie-cz', ch: 6, t: 'Odkud bere Chýně elektřinu', place: 'Temelín · Dukovany · Chýně', lat: 49.18, lon: 14.37, lens: 'veda', icon: 'energy',
  light: { countries: ['Česko'], r: 8 },
  nora: 'Chýně dostává elektřinu z Temelína. Rovnou drátem až do zásuvky.',
  steps: [
    { k: 'order', mode: 'tier', l: 'veda', txt: 'Česko vyrobilo v roce 2024 asi 73,9 TWh elektřiny (ERÚ).', easy: 'Seřaď zdroje české elektřiny od největšího.', q: 'Seřaď zdroje české elektřiny (2024) od největšího podílu.', top: 'Největší podíl', bottom: 'Nejmenší podíl', items: [['Jádro', 4, 'asi 40 %'], ['Uhlí', 3, 'asi 35 %'], ['Obnovitelné zdroje', 2, 'asi 17 %'], ['Vítr', 1, 'asi 1 %']], fb: 'Jádro je největší, uhlí druhé. Ze slunce bylo asi 5 %, víc než z větru.', h: ['Temelín a Dukovany jsou jaderné.', 'Uhlí je druhé.', 'Vítr dává jen asi 1 %.'], gain: 'mix-cr' },
    { k: 'quiz', l: 'veda', txt: 'Temelín dodal v roce 2024 do sítě asi 15 TWh, Dukovany asi 14,7 TWh. Elektřina ze všech elektráren se ale míchá ve společné síti.', easy: 'Elektřina z různých elektráren teče do jedné společné sítě.', q: 'Odkud tedy bere elektřinu Chýně?', o: [['Ze společné sítě, do které posílají elektřinu všechny elektrárny; Temelín dodává asi pětinu české elektřiny.', 1, 'Přesně. Mluví se o „energetickém mixu“.'], ['Jen z Temelína, má tam vlastní drát.', 0, 'Elektřina se v síti míchá, nelze říct, že jde z jedné elektrárny.'], ['Z dovozu, protože Česko elektřinu nevyrábí.', 0, 'Česko je čistý vývozce elektřiny (2024: vývoz 22,0 TWh, dovoz 15,3 TWh).']], h: ['Má každý dům vlastní elektrárnu?', 'Elektrárny posílají proud do jedné sítě.', 'Mix ze společné sítě.'], w: { 'TWh': 'Terawatthodina, miliarda kilowatthodin.' }, gain: 'sit' },
    { k: 'mytus', l: 'historie', txt: 'Aktualizovaný národní plán počítá s koncem uhlí do roku 2033. Smlouva na dva nové jaderné bloky v Dukovanech byla podepsána 4. 6. 2025; první blok má jít do zkušebního provozu kolem roku 2036.', easy: 'U každého tvrzení vyber: fakt, mýtus, nebo polopravda (je to pravda jen zčásti).', cards: [['Česko musí elektřinu dovážet.', 'm', 'Mýtus. Je čistý vývozce (saldo 6,7 TWh v roce 2024). Dováží ale skoro všechen plyn a ropu.'], ['Mezi koncem uhlí (2033) a novými bloky (kolem 2036) vzniká mezera, kterou je potřeba plánovat.', 'f', 'Fakt. Mezeru mají pokrýt obnovitelné zdroje, plyn a dovoz.'], ['V Česku slunce nic nedá.', 'm', 'Mýtus. V roce 2024 asi 5 % elektřiny, víc než vítr.']], h: ['Pozor na tvrzení o dovozu.', 'Elektřinu vyvážíme, plyn a ropu dovážíme.', 'Slunce dalo asi 5 %.'], gain: 'konec-uhli' }
  ],
  deep: [
    { k: 'quiz', l: 'ekonomika', txt: 'Česko dováží asi 100 % zemního plynu (2023: Norsko 87,1 %) a asi 99 % ropy. Ruskou ropu přestalo brát v březnu 2025.', q: 'Co to znamená pro bezpečnost dodávek?', o: [['Elektřiny máme dost, ale paliva pro teplo a dopravu závisejí na dovozu.', 1, 'Ano. Energie není jen elektřina.'], ['Česko je úplně soběstačné.', 0, 'Plyn a ropu skoro celé dovážíme.'], ['Elektřina se vyrábí z ropy.', 0, 'V Česku hlavně z jádra a uhlí.']] }
  ],
  sum: ['2024: jádro asi 40 %, uhlí asi 35 %, obnovitelné asi 17 % elektřiny.', 'Elektřina se míchá ve společné síti; Temelín asi pětina.', 'Česko elektřinu vyváží, ale plyn a ropu dováží.'],
  src: [['ERÚ – Roční zpráva o elektřině 2024', 'https://eru.gov.cz/sites/default/files/obsah/prilohy/eruelektro2024.pdf'], ['oEnergetice – výroba jaderných elektráren 2024', 'https://oenergetice.cz/en/electricity/czech-nuclear-plants-cut-output-to-297-twh-last-year-plan-to-increase-it-this-year'], ['MPO – aktualizace energetického plánu', 'https://mpo.gov.cz/en/guidepost/for-the-media/press-releases/the-government-has-approved-the-update-of-the-national-energy-plan--it-lays-emphasis-on-the-development-of-nuclear-energy-and-renewables--285287'], ['Vláda ČR – smlouva Dukovany II', 'https://vlada.gov.cz/cz/media-centrum/aktualne/smlouva-mezi-elektrarnou-dukovany-ii-a-khnp-na-vystavbu-dvou-novych-jadernych-bloku-v-dukovanech-podepsana-220044/'], ['MPO – dovozní závislost', 'https://mpo.gov.cz/assets/cz/energetika/statistika/energeticke-bilance/2025/2/Dovozni_zavislost_2013-2023.pdf']]
});

SVV.mission({
  id: 'energie-paka', ch: 6, t: 'Brčko energetiky', place: 'Byt v Chýni a svět', lat: 50.06, lon: 14.23, lens: 'ekonomika', icon: 'target',
  light: { countries: ['Česko'], r: 8 },
  nora: 'Vytahuju nabíječku ze zásuvky. Tím šetřím nejvíc energie, ne?',
  zk: 'Nabíječka = plýtvání. Hotovo.',
  steps: [
    { k: 'order', mode: 'tier', l: 'lide', txt: 'Kam jde energie v české domácnosti (ČSÚ)?', easy: 'Seřaď 3 položky od největší spotřeby.', q: 'Seřaď podle spotřeby energie v domácnosti.', top: 'Největší', bottom: 'Nejmenší', items: [['Vytápění', 4, 'asi 69 %'], ['Ohřev vody', 3, 'asi 15–16 %'], ['Osvětlení a velké spotřebiče', 2, 'asi 7 %'], ['Dobíjení telefonu', 1, 'několik kWh ročně, méně než 0,5 % elektřiny']], fb: 'Největší část energie v bytě jde na topení. Zateplit dům nebo snížit teplotu pomůže víc než vytahování nabíječky.', h: ['V zimě se topí několik měsíců.', 'Telefon má malou baterku.', 'Topení nahoru, telefon dolů.'], gain: 'vytapeni' },
    { k: 'quiz', l: 'ekonomika', txt: 'Ve světě (IPCC, 2019) připadá na výrobu elektřiny a tepla 34 % emisí skleníkových plynů. Průmysl má 24 %, zemědělství a půda 22 %, doprava 15 % a přímo budovy 6 %.', easy: 'Co vypouští nejvíc skleníkových plynů?', q: 'Který sektor vypouští ve světě nejvíc skleníkových plynů?', o: [['Výroba elektřiny a tepla: 34 %.', 1, 'Ano. Uhlí dává pořád asi 34 % světové elektřiny (2024).'], ['Doprava.', 0, 'Doprava je 15 %.'], ['Budovy.', 0, 'Přímo budovy 6 %; po přičtení elektřiny a tepla 16 %.']], h: ['Kde se pálí nejvíc uhlí?', 'V elektrárnách a teplárnách.', 'Energetika, 34 %.'], gain: 'paka-energie' },
    { k: 'mytus', l: 'veda', txt: 'Rozhodni o tvrzeních.', cards: [['Elektřina = všechna energie.', 'm', 'Mýtus. Fosilní paliva dávají asi čtyři pětiny (80–87 %) světové energie, hlavně teplo a dopravu.'], ['Cena elektřiny z nových solárních elektráren klesla v letech 2010–2023 asi o 90 %.', 'f', 'Fakt (IRENA). Baterie zlevnily asi o 92 % (2010–2024).'], ['Elektromobil je kvůli baterii horší než auto na benzín.', 'm', 'Mýtus. V Evropě má za celý život asi o 66–69 % nižší emise (ICCT 2021); s uhelnou elektřinou je výhoda menší.']], h: ['Elektřina je jen část energie.', 'Solár hodně zlevnil.', 'Počítá se celý život auta.'], gain: 'bez-elektriny' }
  ],
  deep: [
    { k: 'quiz', l: 'veda', txt: 'Podíl budov na emisích je 6 % přímo, ale 16 %, když se jim přiřadí elektřina a teplo, které spotřebují.', q: 'Proč se čísla liší?', o: [['Emise z elektráren se jednou počítají elektrárně, podruhé tomu, kdo energii spotřebuje.', 1, 'Ano. Je to stejný svět, jen jiný způsob počítání.'], ['Jedno číslo je chybně.', 0, 'Obě platí, počítají jinak.'], ['Budovy mezitím přibyly.', 0, 'Jde o stejný rok 2019.']] }
  ],
  sum: ['Asi 69 % energie domácností jde na topení, telefon méně než 0,5 %.', 'Výroba elektřiny a tepla: 34 % světových emisí.', 'Elektřina je jen část energie; fosilní paliva dávají 80–87 %.'],
  src: [['ČSÚ – spotřeba energie domácností', 'https://csu.gov.cz/produkty/dve-tretiny-spotreby-energie-domacnosti-padnou-na-vytapeni'], ['IEA 4E – spotřeba mobilních zařízení', 'https://www.iea-4e.org/wp-content/uploads/2022/11/EDNA-Studies-Mobile-Devices-final.pdf'], ['IPCC AR6 WGIII – shrnutí', 'https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf'], ['Ember – Global Electricity Review 2025', 'https://ember-energy.org/latest-insights/global-electricity-review-2025/global-electricity-trends/'], ['IRENA – ceny obnovitelné energie 2023', 'https://www.irena.org/Publications/2024/Sep/Renewable-power-generation-costs-in-2023'], ['ICCT – životní cyklus aut', 'https://theicct.org/publication/a-global-comparison-of-the-life-cycle-greenhouse-gas-emissions-of-combustion-engine-and-electric-passenger-cars/']]
});
