/* Kapitola 7 – Města, migrace a kultury. Fakta: fakta-5-8.md, F7.1–F7.13 (citlivá témata neutrálně; remitence „odhadem“; skupiny vysídlených nesčítat). */
SVV.chapter({
  id: 7, t: 'Města, migrace a kultury', sub: 'Proč lidé odcházejí, kam míří a jak spolu žijí.', color: '#ef90ab', icon: 'city',
  lat: 25, lon: 20, code: '67clit',
  hyp: 'Lidé se stěhují za penězi. Jednoduché.',
  nora: {
    start: 'Lidé se stěhují za penězi. To je věc, kterou vím od dětství.',
    end: 'Pořád jedna z příčin. Ale ne jediná. Lidi táhne i vytlačuje: práce, půda, válka, bydlení. A světová města jsou sítě stejně jako Atlas.',
    confess: 'Chci, abys to slyšel{a} ode mě. Zkratku jsem zapnula já. Chtěli jsme jednu větu. Jedno číslo. Jednu vinu. A já nechtěla vysvětlovat, že to tak nejde. Bylo to pohodlné. Proto v atlasu zhasly spojnice, kterým se nechtělo vysvětlovat.',
    signal: 'Zítra je slyšení. Rada chce jednu větu. Ukážeme jim mapu?'
  },
  tma: {
    start: 'Města v noci svítí sama. Atlas ale ne: musíme pochopit, proč lidé přicházejí a odcházejí. Moje hypotéza: stěhují se za penězi.',
    signal: 'Zítra je slyšení. Rada chce jednu větu. Ukážeme jim rozsvícený svět?'
  },
  light: { continents: ['NA', 'AS', 'AF'], oceans: ['Středozemní moře'] },
  brief: { t: 'Proč lidé odcházejí a jak spolu žijeme?', q: ['Proč se lidé stěhují do měst nebo do jiných zemí? Najdete aspoň tři různé důvody?', 'Kam míří většina uprchlíků a proč?', 'Co nás spojuje, i když máme různé kultury a náboženství?'] },
  xr: [['push-pull', 'cesi-texas', 'Půda, práce i tlaky doma: stejné síly jako dnes.'], ['suburbanizace', 'push-pull', 'I stěhování z Prahy do Chýně má své „táhne“ a „tlačí“.'], ['uprchlici-sousede', 'cizinci-cr', 'Česko je soused v širším smyslu: hostí nejvíc Ukrajinců na obyvatele v EU.'], ['mesta-site', 'slumy', 'Rychlý růst města bez bytů a služeb vede ke slumům.']]
});
SVV.concepts([
  ['mesta-site', 'Města rostou', 'lide', 'OSN 2025: 45 % lidí ve městech, 36 % v městečkách; Lagos asi 12,8 mil.'],
  ['push-pull', 'Táhne a tlačí', 'lide', 'Do měst lidi táhne práce a škola, z venkova je tlačí chudoba a málo půdy.'],
  ['slumy', 'Slumy', 'lide', '2022: 1,12 mld lidí, asi čtvrtina městského obyvatelstva.'],
  ['mesta-klima', 'Města a klima', 'priroda', 'Města (spotřební pohled): 67–72 % emisí, zastavěná plocha 0,5–0,6 % souše.'],
  ['cesi-texas', 'Češi v Americe', 'historie', 'Do roku 1914 odešlo do USA asi 350 000 lidí z Čech a Moravy.'],
  ['suburbanizace', 'Z Prahy do okolí', 'lide', 'Chýně: 637 obyvatel (2001) → 4 965 (2025); městem od 5. 5. 2023.'],
  ['migranti-prace', 'Migrace za prací', 'ekonomika', '62 % mezinárodních migrantů jsou pracovníci; odhadem 685 mld USD remitencí (2024).'],
  ['jeruzalem-mista', 'Tři víry na 1 km²', 'kultura', 'Staré Město Jeruzaléma: asi 0,9 km², čtyři čtvrti, svatá místa tří náboženství.'],
  ['nabozenstvi', 'Náboženství světa', 'kultura', 'Pew 2020: křesťané 28,8 %, muslimové 25,6 %, bez vyznání 24,2 %, hinduisté 14,9 %.'],
  ['jazyky', 'Jazyky', 'kultura', 'Asi 7 000 jazyků, zhruba 40–45 % ohrožených.'],
  ['uprchlici-sousede', 'Uprchlíci u sousedů', 'lide', '65 % uprchlíků je v sousedních zemích (UNHCR, konec 2025).'],
  ['cizinci-cr', 'Cizinci v Česku', 'lide', '10 % obyvatel (2024); nejvíc Ukrajinci, Slováci, Vietnamci.']
]);

SVV.mission({
  id: 'lagos', ch: 7, t: 'Megaměsto Lagos', place: 'Lagos · Nigérie', lat: 6.52, lon: 3.38, lens: 'lide', icon: 'city',
  light: { countries: ['Nigérie', 'Egypt', 'DR Kongo'], r: 12 },
  nora: 'Lagos je největší město Afriky a většina lidí žije v megaměstech. To aspoň vím.',
  zk: 'Město = peníze. Hotovo.',
  steps: [
    { k: 'quiz', l: 'lide', txt: 'Lagos má podle OSN (2025) asi 12,8 mil. obyvatel a v roce 2050 má mít 16,2 mil. Městské obyvatelstvo subsaharské Afriky se má do roku 2050 víc než zdvojnásobit (asi 575 → 1 256 mil.).', easy: 'Proč lidé přicházejí do měst?', q: 'Proč se lidé stěhují do měst?', o: [['Ve městě táhne práce a služby (škola, nemocnice), z venkova tlačí chudoba a málo půdy.', 1, 'Ano. Když přijde moc lidí naráz, město nestíhá stavět byty, vodu a dopravu.'], ['Jen kvůli zábavě.', 0, 'Hlavní důvody jsou práce, škola a nedostatek příležitostí na venkově.'], ['Protože na venkově je zakázané bydlet.', 0, 'Nic takového. Jde o příležitosti.']], h: ['Co lidi „táhne“ a co je „tlačí“?', 'Ve městě je víc práce a škol.', 'Na venkově chybí půda a práce.'], w: { 'urbanizace': 'Růst podílu lidí, kteří žijí ve městech.' }, gain: 'push-pull' },
    { k: 'mytus', l: 'lide', txt: 'OSN (2025): největší města světa jsou Jakarta (asi 42 mil.), Dháka (asi 37 mil.) a Tokio (asi 33 mil.). 96 % měst má méně než 1 milion obyvatel.', easy: 'U každého tvrzení vyber: fakt, mýtus, nebo polopravda (je to pravda jen zčásti).', cards: [['Lagos je největší město Afriky.', 'm', 'Mýtus. Největší je Káhira, jediná mezi 10 největšími městy světa mimo Asii. Lagos je 26. na světě.'], ['Většina lidí na světě žije v megaměstech.', 'm', 'Mýtus. 96 % měst má pod milion obyvatel; většina lidí ve městech žije v malých a středních městech.'], ['Ve slumech žilo v roce 2022 asi 1,12 mld lidí, asi čtvrtina lidí ve městech.', 'f', 'Fakt (OSN). Slum ale není celé město; vedle sebe často bydlí bohatí i chudí.']], h: ['Které africké město je největší?', 'Káhira.', 'Megaměst je málo, malých měst hodně.'], gain: 'mesta-site' },
    { k: 'order', mode: 'chain', l: 'lide', txt: 'Jak vzniká slum? Seřaď kroky.', easy: 'Seřaď, co se stane, když město roste moc rychle.', q: 'Seřaď řetěz od příčiny k následku.', top: 'Příčina', bottom: 'Následek', items: [['Na venkově je málo práce', 1], ['Lidé se stěhují do města', 2], ['Město roste rychleji než byty, voda a doprava', 3], ['Část lidí bydlí neformálně ve slumech', 4]], fb: 'Města musí rychle stavět vodu, školy a dopravu. Kde to nestíhají, vznikají slumy.', h: ['Začni na venkově.', 'Pak stěhování.', 'Slum je až důsledek.'], gain: 'slumy' }
  ],
  deep: [
    { k: 'quiz', l: 'veda', txt: 'Podle OSN žije ve městech 45 % lidí (jednotná definice, 2025), podle starší metodiky (národní definice) už v roce 2018 55 %.', q: 'Proč se čísla liší?', o: [['Jiná definice města: jednotná podle velikosti a hustoty vs. definice jednotlivých států.', 1, 'Ano. Obě čísla jsou správná, měří něco jiného.'], ['Lidé se z měst stěhují pryč.', 0, 'Nejde o stěhování, ale o definici.'], ['Jedno z čísel je chybně.', 0, 'Obě platí.']] },
    { k: 'quiz', l: 'priroda', txt: 'Podle IPCC odpovídají města (spotřební pohled) za 67–72 % emisí CO₂ a metanu, ale zastavěná plocha je jen 0,5–0,6 % souše.', q: 'Co z toho plyne?', o: [['Ve městech se rozhoduje o klimatu: žije tam hodně lidí a spotřebovává se tam většina zboží.', 1, 'Ano. Spotřební pohled započítává i emise z výroby zboží, které města spotřebují.'], ['Města by se měla zbourat.', 0, 'Ve městech žije většina lidí, jde o to, jak se v nich žije.'], ['Venkov nevypouští nic.', 0, 'Vypouští, ale méně v součtu.']] }
  ],
  sum: ['Do měst lidi táhne práce a škola, z venkova tlačí chudoba.', 'Lagos má asi 12,8 mil.; největší africké město je Káhira.', 'Rychlý růst bez bytů a vody vede ke slumům (1,12 mld lidí).'],
  src: [['OSN – World Urbanization Prospects 2025', 'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_wup2025_summary_of_results_final.pdf'], ['OSN – World Cities in 2025', 'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_data-booklet_world_cities_in_2025.pdf'], ['OSN – SDG 11 (slumy)', 'https://unstats.un.org/sdgs/report/2024/Goal-11/'], ['IPCC AR6 – kapitola 8 (města)', 'https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_Chapter08.pdf'], ['AfDB – urbanizace Afriky 2025', 'https://afdb-umdf.org/media/pages/publications/africa-s-urbanization-dynamics-2025-eng/0de7d67577-1748821721/africa_s_urbanization_dynamics_2025_en.pdf']]
});

SVV.mission({
  id: 'migrace', ch: 7, t: 'Češi v Americe', place: 'Praha · Texas · Chýně', lat: 31.8, lon: -97.1, lens: 'historie', icon: 'history',
  light: { countries: ['Spojené státy', 'Česko'], r: 12 },
  nora: 'Češi nikdy neemigrovali. U nás se jen přistěhovávají cizinci.',
  steps: [
    { k: 'volba', l: 'historie', txt: 'Z Čech a Moravy odešlo do USA do roku 1914 asi 350 000 lidí. V Texasu se první Češi usazují od 50. let 19. století.', easy: 'Proč odcházeli Češi v 19. století do Ameriky?', q: 'Co bylo hlavním důvodem odchodu Čechů do Texasu?', o: [['Víc důvodů najednou: levná půda, branná povinnost a politické a náboženské tlaky.', 1, 'Ano. Lidi táhla půda a vytlačovaly tlaky doma. Jediná příčina to nebyla.'], ['Jen peníze.', 0, 'Peníze a půda hrály roli, ale ne samy. Šlo i o brannou povinnost a tlaky doma.'], ['Turistika.', 0, 'Šlo o stěhování natrvalo, ne o cestování.']], h: ['Co potřebuje farmář?', 'Půdu. A co ho vytlačilo z domova?', 'Více důvodů najednou.'], gain: 'cesi-texas' },
    { k: 'odhad', l: 'historie', txt: 'Podle amerického sčítání (ACS 2020) uvádí české předky v Texasu víc lidí než v kterémkoli jiném státě USA.', easy: 'Kolik Texasanů má české předky?', q: 'Kolik obyvatel Texasu uvádí české předky?', min: 0, max: 1000000, step: 1000, unit: 'lidí', ans: 193058, tol: 40000, fb: 'Asi 193 000 lidí. Mýtus „Češi nikdy neemigrovali“ neplatí: odešly stovky tisíc lidí.', h: ['Je to víc než sto tisíc.', 'Méně než půl milionu.', 'Asi 190 tisíc.'] },
    { k: 'quiz', l: 'lide', txt: 'Chýně měla 637 obyvatel v roce 2001, 2 006 v roce 2011, 4 681 v roce 2021 a 4 965 k 1. 1. 2025 (ČSÚ). Městem je od 5. 5. 2023.', easy: 'Chýně za pár let hodně vyrostla. Odkud lidé přišli?', q: 'Jaký druh migrace ukazuje růst Chýně?', o: [['Vnitřní migraci: lidé se stěhují z Prahy a jiných míst do okolí (suburbanizace).', 1, 'Ano. Jako v Texasu i tady lidé hledají dostupné bydlení a místo pro rodinu.'], ['Mezinárodní migraci za prací.', 0, 'Většina nových obyvatel přišla z Česka, hlavně z Prahy.'], ['Žádnou, lidé se tu jen narodili.', 0, 'Tak rychlý růst způsobilo hlavně stěhování.']], h: ['Odkud se lidé do Chýně stěhují?', 'Hlavně z Prahy.', 'Vnitřní migrace.'], w: { 'suburbanizace': 'Stěhování z velkého města do jeho okolí.' }, gain: 'suburbanizace' }
  ],
  deep: [
    { k: 'odhad', l: 'veda', txt: 'Chýně: 637 obyvatel (2001) a 4 965 obyvatel (1. 1. 2025).', q: 'Kolikrát vzrostl počet obyvatel?', min: 1, max: 20, step: 0.1, unit: '×', ans: 7.8, tol: 0.5, fb: '4 965 ÷ 637 ≈ 7,8× za 24 let. Obec musí zajistit školy, dopravu i vodu.' },
    { k: 'quiz', l: 'ekonomika', txt: 'Na světě žilo v roce 2020 asi 281 mil. mezinárodních migrantů, 3,6 % lidí (IOM). Migranti poslali domů odhadem 685 mld USD (2024, Světová banka).', q: 'Co z toho platí?', o: [['Většina mezinárodních migrantů (62 %) jsou pracovníci a jejich peníze domů jsou víc než zahraniční investice a rozvojová pomoc dohromady.', 1, 'Ano (odhad Světové banky pro rok 2024).'], ['Většina lidí na světě žije mimo zemi narození.', 0, 'Jen asi 3,6 %.'], ['Migranti posílají domů jen drobné.', 0, 'Odhadem 685 mld USD ročně.']] }
  ],
  sum: ['Do USA odešlo do 1914 asi 350 000 lidí z Čech a Moravy.', 'Důvodů bylo víc: půda, branná povinnost, tlaky doma.', 'Chýně roste díky vnitřní migraci z Prahy.'],
  src: [['Texas State Historical Association – Češi', 'https://www.tshaonline.org/handbook/entries/czechs'], ['Odborný odhad emigrace (ZČU)', 'https://hdl.handle.net/11025/9485'], ['ČSÚ – obyvatelstvo obcí 1. 1. 2025', 'https://csu.gov.cz/docs/107508/14c8ceab-3376-874e-eb28-22b7c5889655/1300722503.pdf'], ['Wikipedie – Chýně', 'https://cs.wikipedia.org/wiki/Ch%C3%BDn%C4%9B'], ['IOM – World Migration Report 2024', 'https://worldmigrationreport.iom.int/what-we-do/world-migration-report-2024/chapter-2/introduction'], ['Světová banka – remitence 2024', 'https://blogs.worldbank.org/en/peoplemove/in-2024--remittance-flows-to-low--and-middle-income-countries-ar']]
});

SVV.mission({
  id: 'jeruzalem', ch: 7, t: 'Jeruzalém – město tří náboženství', place: 'Jeruzalém · Staré Město', lat: 31.78, lon: 35.23, lens: 'kultura', icon: 'culture',
  light: { countries: ['Izrael', 'Jordánsko', 'Egypt'], r: 8 },
  nora: 'Každé svaté město patří jedné víře. Tak to přece bývá.',
  zk: 'Jedno město. Jedna víra. Hotovo.',
  steps: [
    { k: 'quiz', l: 'kultura', txt: 'Staré Město Jeruzaléma má asi 0,9 km², čtyři čtvrti (muslimskou, křesťanskou, arménskou a židovskou) a asi 35 000 obyvatel. Od roku 1981 je na seznamu UNESCO. Politický status města je mezinárodně sporný; hra se soustředí na místa a soužití.', easy: 'Na malém místě jsou svatá místa tří náboženství.', q: 'Co dělá Staré Město Jeruzaléma výjimečným?', o: [['Na ploše menší než 1 km² leží svatá místa judaismu, křesťanství a islámu.', 1, 'Ano. Lidé různé víry jsou tu sousedé a sdílejí malý prostor.'], ['Je to největší město světa.', 0, 'Staré Město je velmi malé, asi 0,9 km².'], ['Žije tam jen jedna víra.', 0, 'Jsou tam čtyři čtvrti a svatá místa tří náboženství.']], h: ['Kolik náboženství tu má svatá místa?', 'Tři.', 'A to na ploše menší než 1 km².'], gain: 'jeruzalem-mista' },
    { k: 'order', mode: 'chain', l: 'kultura', txt: 'Svatá místa: Západní zeď, Chrámová hora s Dómem skály a mešitou al-Aksá, Bazilika Božího hrobu. Seřaď je podle toho, ke kterému náboženství patří, v pořadí judaismus, křesťanství, islám.', easy: 'Přiřaď: judaismus, křesťanství, islám.', q: 'Seřaď místa: nahoře judaismus, uprostřed křesťanství, dole islám.', top: 'Judaismus', bottom: 'Islám', items: [['Západní zeď', 1], ['Bazilika Božího hrobu', 2], ['Dóm skály a mešita al-Aksá', 3]], fb: 'Západní zeď je svatá pro židy, Bazilika Božího hrobu pro křesťany, Dóm skály a mešita al-Aksá pro muslimy. Žádné náboženství není lepší ani horší.', h: ['Bazilika je křesťanský kostel.', 'Mešita patří islámu.', 'Západní zeď je pro židy.'] },
    { k: 'mytus', l: 'kultura', txt: 'Pew Research (2020): křesťané 28,8 %, muslimové 25,6 %, lidé bez vyznání 24,2 %, hinduisté 14,9 % světové populace.', easy: 'U každého tvrzení vyber: fakt, mýtus, nebo polopravda (je to pravda jen zčásti).', cards: [['Muslimové jsou hlavně Arabové.', 'm', 'Mýtus. 59 % muslimů žije v Asii a Tichomoří; nejvíc jich má Indonésie. Blízký východ a severní Afrika asi 20 %.'], ['Na světě se mluví asi 7 000 jazyky a zhruba 40–45 % z nich je ohrožených.', 'f', 'Fakt (Ethnologue, UNESCO).'], ['Lidé bez vyznání jsou asi čtvrtina světa.', 'f', 'Fakt (Pew 2020: 24,2 %).']], h: ['Kde leží Indonésie?', 'V Asii.', 'Jazyků je kolem sedmi tisíc.'], gain: 'nabozenstvi' }
  ],
  deep: [
    { k: 'odhad', l: 'kultura', txt: 'Křesťané 28,8 %, muslimové 25,6 %, bez vyznání 24,2 %, hinduisté 14,9 % (Pew 2020).', q: 'Kolik procent světa tvoří tyto čtyři skupiny dohromady?', min: 50, max: 100, step: 0.5, unit: '%', ans: 93.5, tol: 1, fb: '28,8 + 25,6 + 24,2 + 14,9 = 93,5 %. Zbytek tvoří další náboženství, například buddhisté a židé.' }
  ],
  sum: ['Staré Město Jeruzaléma: asi 0,9 km², čtyři čtvrti, svatá místa tří náboženství.', 'Hra popisuje místa a soužití, politický spor nerozhoduje.', '59 % muslimů žije v Asii a Tichomoří; jazyků je asi 7 000.'],
  src: [['UNESCO – Staré Město Jeruzaléma', 'https://whc.unesco.org/en/list/148/'], ['Jerusalem Institute – mapování Starého Města', 'https://jerusaleminstitute.org.il/en/publications/old-city-mapping-project/'], ['Pew Research – náboženství světa (2025)', 'https://www.pewresearch.org/wp-content/uploads/sites/20/2025/06/PR_2025.06.09_global-religious-change_report.pdf'], ['Pew – muslimská populace', 'https://www.pewresearch.org/religion/2025/06/09/muslim-population-change/'], ['Ethnologue – 28. vydání', 'https://www.ethnologue.com/ethnoblog/welcome-28th-edition/']]
});

SVV.mission({
  id: 'uprchlici', ch: 7, t: 'Kdo hostí uprchlíky?', place: 'Uganda · Turecko · Česko', lat: 1.3, lon: 32.3, lens: 'lide', icon: 'shield',
  light: { countries: ['Uganda', 'Turecko', 'Kolumbie', 'Německo', 'Írán', 'Čad', 'Pákistán', 'Ukrajina', 'Česko'], r: 14 },
  nora: 'Většina uprchlíků míří do Evropy. To vidím ve zprávách pořád.',
  steps: [
    { k: 'quiz', l: 'lide', txt: 'UNHCR (konec 2025): asi 117,8 mil. lidí bylo nuceně vysídleno, asi 1 ze 70 lidí. Z toho 68,7 mil. jsou vnitřně vysídlení, kteří nepřekročili hranici svého státu.', easy: 'Kam utíkají lidé před válkou?', q: 'Kde žije většina uprchlíků?', o: [['V sousedních zemích (65 %) a v zemích s nízkým a středním příjmem (68 %).', 1, 'Ano. Lidé utíkají co nejblíž, protože doufají, že se vrátí. Do Evropy se dostane jen menší část.'], ['V Evropě.', 0, 'Mezi největší hostitele patří Německo, ale většina uprchlíků je v sousedních zemích.'], ['V nejbohatších zemích světa.', 0, '68 % je v zemích s nízkým a středním příjmem.']], h: ['Kam bys šel{a}, kdyby u vás byla válka?', 'Co nejblíž, k sousedům.', 'Sousední země.'], gain: 'uprchlici-sousede' },
    { k: 'mytus', l: 'lide', txt: 'K 31. 12. 2024 žilo v Česku 1 094 089 cizinců, 10,0 % obyvatel (ČSÚ). Nejvíc Ukrajinců (589 456), pak Slováků (121 471) a Vietnamců (69 015).', easy: 'U každého tvrzení vyber: fakt, mýtus, nebo polopravda (je to pravda jen zčásti).', cards: [['Cizinci tvoří v Česku většinu obyvatel.', 'm', 'Mýtus. Je to 10,0 % (2024).'], ['Česko má nejvyšší podíl lidí s dočasnou ochranou z Ukrajiny v EU: 36 na 1 000 obyvatel (2025).', 'f', 'Fakt (Eurostat). Ukazuje, že i malá země může hostit hodně lidí.'], ['Migranti jsou hlavně uprchlíci.', 'm', 'Mýtus. 62 % mezinárodních migrantů jsou pracovníci.']], h: ['Kolik je 10 %?', 'Desetina, ne většina.', 'Většina migrantů migruje za prací.'], gain: 'cizinci-cr' },
    { k: 'najdi', l: 'lide', txt: 'Mezi největší hostitelské země uprchlíků patří Kolumbie, Německo, Turecko, Uganda, Írán, Čad a Pákistán (UNHCR).', easy: 'Uganda je ve východní Africe.', q: 'Najdi Ugandu, jednu z největších hostitelských zemí.', at: [32.3, 1.3], km: 600, fb: 'Uganda leží ve východní Africe u Viktoriina jezera.', h: ['Hledej ve východní Africe.', 'U Viktoriina jezera.', 'Na rovníku.'], gain: 'migranti-prace' }
  ],
  deep: [
    { k: 'quiz', l: 'lide', txt: 'V Česku žilo k 31. 12. 2024 589 456 Ukrajinců (ČSÚ, všichni legálně pobývající). Eurostat uvádí k 31. 12. 2025 393 055 lidí s dočasnou ochranou.', q: 'Je to rozpor?', o: [['Ne. Jiné definice: ČSÚ počítá všechny legálně pobývající, Eurostat jen dočasnou ochranu.', 1, 'Ano. Vždy se ptej, co přesně číslo počítá.'], ['Ano, jedno číslo je chybně.', 0, 'Obě čísla platí, počítají jiné skupiny.'], ['Ano, lidé odešli.', 0, 'Rozdíl je hlavně v definici.']] }
  ],
  sum: ['65 % uprchlíků je v sousedních zemích.', 'Cizinci tvoří v Česku 10 % obyvatel (2024).', 'Většina mezinárodních migrantů migruje za prací.'],
  src: [['UNHCR – Global Trends 2025', 'https://www.unhcr.org/global-trends'], ['ČSÚ – cizinci v Česku', 'https://csu.gov.cz/produkty/jeden-z-deseti-obyvatel-ceska-je-cizinec'], ['Eurostat – dočasná ochrana (2026)', 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260210-1'], ['ILO – migrace za prací', 'https://www.ilo.org/resource/news/global-labour-migration-increases-five-million']]
});
