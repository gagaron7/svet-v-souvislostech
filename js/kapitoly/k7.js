/* Kapitola 7 – Města, migrace a kultury. Fakta: fakta-5-8.md, F7.1–F7.13 (citlivá témata neutrálně; remitence „odhadem“; skupiny vysídlených nesčítat). */
SVV.chapter({
  id: 7,
  t: 'Města, migrace a kultury',
  sub: 'Proč lidé odcházejí, kam míří a jak spolu žijí.',
  color: '#ef90ab',
  icon: 'city',
  lat: 25,
  lon: 20,
  code: '67clit',
  hyp: 'Lidé se stěhují za penězi. Jednoduché.',
  nora: { start: 'Lidé se stěhují za penězi. To je věc, kterou vím od dětství.', end: 'Pořád jedna z příčin. Ale ne jediná. Lidi táhne i vytlačuje: práce, půda, válka, bydlení. A světová města jsou sítě stejně jako Atlas.', confess: 'Chci, abys to slyšel{a} ode mě. Zkratku jsem zapnula já. Chtěli jsme jednu větu. Jedno číslo. Jednu vinu. A já nechtěla vysvětlovat, že to tak nejde. Bylo to pohodlné. Proto v atlasu zhasly spojnice, kterým se nechtělo vysvětlovat.', signal: 'Zítra je slyšení. Rada chce jednu větu. Ukážeme jim mapu?' },
  tma: { start: 'Města v noci svítí sama. Atlas ale ne: musíme pochopit, proč lidé přicházejí a odcházejí. Moje hypotéza: stěhují se za penězi.', signal: 'Zítra je slyšení. Rada chce jednu větu. Ukážeme jim rozsvícený svět?' },
  light: { continents: ['NA', 'AS', 'AF'], oceans: ['Středozemní moře'] },
  brief: { t: 'Proč lidé odcházejí a jak spolu žijeme?', q: ['Proč se lidé stěhují do měst nebo do jiných zemí? Najdete aspoň tři různé důvody?', 'Kam míří většina uprchlíků a proč?', 'Co nás spojuje, i když máme různé kultury a náboženství?'] },
  xr: [['push-pull', 'cesi-texas', 'Půda, práce i tlaky doma: stejné síly jako dnes.'], ['suburbanizace', 'push-pull', 'I stěhování z velkého města do jeho okolí má své „táhne“ a „tlačí“.'], ['uprchlici-sousede', 'cizinci-cr', 'Česko je soused v širším smyslu: hostí nejvíc Ukrajinců na obyvatele v EU.'], ['mesta-site', 'slumy', 'Rychlý růst města bez bytů a služeb vede ke slumům.']]
});
SVV.concepts([
  ['mesta-site', 'Města rostou', 'lide', 'OSN 2025: 45 % lidí ve městech, 36 % v městečkách; Lagos asi 12,8 mil.'],
  ['push-pull', 'Táhne a tlačí', 'lide', 'Do měst lidi táhne práce a škola, z venkova je tlačí chudoba a málo půdy.'],
  ['slumy', 'Slumy', 'lide', '2022: 1,12 mld lidí, asi čtvrtina městského obyvatelstva.'],
  ['mesta-klima', 'Města a klima', 'priroda', 'Města (spotřební pohled): 67–72 % emisí, zastavěná plocha 0,5–0,6 % souše.'],
  ['cesi-texas', 'Češi v Americe', 'historie', 'Do roku 1914 odešlo do USA asi 350 000 lidí z Čech a Moravy.'],
  ['suburbanizace', 'Z města do okolí', 'lide', 'Rychlý růst obcí v okolí velkých českých měst díky vnitřní migraci.'],
  ['migranti-prace', 'Migrace za prací', 'ekonomika', '62 % mezinárodních migrantů jsou pracovníci; odhadem 685 mld USD remitencí (2024).'],
  ['jeruzalem-mista', 'Tři víry na 1 km²', 'kultura', 'Staré Město Jeruzaléma: asi 0,9 km², čtyři čtvrti, svatá místa tří náboženství.'],
  ['nabozenstvi', 'Náboženství světa', 'kultura', 'Pew 2020: křesťané 28,8 %, muslimové 25,6 %, bez vyznání 24,2 %, hinduisté 14,9 %.'],
  ['jazyky', 'Jazyky', 'kultura', 'Asi 7 000 jazyků, zhruba 40–45 % ohrožených.'],
  ['uprchlici-sousede', 'Uprchlíci u sousedů', 'lide', '65 % uprchlíků je v sousedních zemích (UNHCR, konec 2025).'],
  ['cizinci-cr', 'Cizinci v Česku', 'lide', '10 % obyvatel (2024); nejvíc Ukrajinci, Slováci, Vietnamci.']
]);

SVV.mission({
  id: 'lagos',
  ch: 7,
  t: 'Megaměsto Lagos',
  place: 'Lagos · Nigérie',
  lat: 6.52,
  lon: 3.38,
  lens: 'lide',
  icon: 'city',
  light: { countries: ['Nigérie', 'Egypt', 'DR Kongo'], r: 12 },
  nora: 'Lagos je největší město Afriky a většina lidí žije v megaměstech. To aspoň vím.',
  zk: 'Město = peníze. Hotovo.',
  steps: [
    { k: 'quiz', l: 'lide', txt: 'Lagos má podle OSN (2025) asi 12,8 mil. obyvatel.', more: 'V roce 2050 má mít 16,2 mil. Městské obyvatelstvo subsaharské Afriky se má do roku 2050 víc než zdvojnásobit (asi 575 → 1 256 mil.).', easy: 'Do měst lidi táhne práce a škola, z venkova je vytlačuje chudoba.', q: 'Proč se lidé stěhují do měst?', o: [['Ve městě je práce a škola, na venkově chudoba a málo půdy.', 1, 'Ano. Ve městě táhne práce a služby, z venkova tlačí chudoba. Když přijde moc lidí naráz, město nestíhá stavět byty, vodu a dopravu.'], ['Hlavně kvůli zábavě, obchodům a nočnímu životu ve městě.', 0, 'Hlavní důvody jsou práce, škola a nedostatek příležitostí na venkově.'], ['Venkovské vesnice se ruší, a tak se lidé musí stěhovat.', 0, 'Tak to není. Jde o příležitosti a chudobu.']], h: ['Co lidi „táhne“ a co je „tlačí“?', 'Ve městě je víc práce a škol.', 'Na venkově chybí půda a práce.'], w: { urbanizace: 'Růst podílu lidí, kteří žijí ve městech.' }, gain: 'push-pull' },
    { k: 'mytus', l: 'lide', txt: 'Podle OSN (2025) je největší město světa Jakarta (asi 42 mil.).', more: 'Následují Dháka (asi 37 mil.) a Tokio (asi 33 mil.). 96 % měst má méně než 1 milion obyvatel.', easy: 'Největší africké město je Káhira. Většina měst má pod milion obyvatel a ve slumech žije asi čtvrtina lidí ve městech.', cards: [['Lagos je největší město Afriky.', 'm', 'Mýtus. Největší je Káhira, jediná mezi 10 největšími městy světa mimo Asii. Lagos je 26. na světě.'], ['Většina lidí na světě žije v megaměstech.', 'm', 'Mýtus. 96 % měst má pod milion obyvatel; většina lidí ve městech žije v malých a středních městech.'], ['Ve slumech žilo v roce 2022 asi 1,12 mld lidí, asi čtvrtina lidí ve městech.', 'f', 'Fakt (OSN). Slum ale není celé město; vedle sebe často bydlí bohatí i chudí.']], h: ['Které africké město je největší?', 'Káhira.', 'Megaměst je málo, malých měst hodně.'], gain: 'mesta-site' },
    { k: 'order', mode: 'chain', l: 'lide', txt: 'Jak vzniká slum? Seřaď kroky.', easy: 'Málo práce na venkově, pak stěhování, město nestíhá stavět a vznikají slumy.', q: 'Seřaď řetěz od příčiny k následku.', top: 'Příčina', bottom: 'Následek', items: [['Na venkově je málo práce', 1], ['Lidé se stěhují do města', 2], ['Město roste rychleji než byty, voda a doprava', 3], ['Část lidí bydlí neformálně ve slumech', 4]], fb: 'Města musí rychle stavět vodu, školy a dopravu. Kde to nestíhají, vznikají slumy.', h: ['Začni na venkově.', 'Pak stěhování.', 'Slum je až důsledek.'], gain: 'slumy' }
  ],
  deep: [
    { k: 'zdroje', l: 'veda', txt: 'Dvě čísla OSN o tom, kolik lidí žije ve městech.', easy: 'Obě čísla jsou správná. Každé používá jinou definici města.', a: ['OSN, národní definice měst (2018)', 'Ve městech žije 55 % lidí.'], b: ['OSN, nová jednotná definice (2025)', 'Ve městech žije 45 % lidí, dalších 36 % v městečkách.'], q: 'Proč se čísla liší?', o: [['Každé počítá město jinak: podle států, nebo podle velikosti a hustoty.', 1, 'Ano. Obě čísla jsou správná, měří něco jiného. Vždy se ptej, jak zdroj město definuje.'], ['Mezi roky 2018 a 2025 se hodně lidí odstěhovalo z měst.', 0, 'Nejde o stěhování, ale o definici.'], ['Novější číslo je vždy správné, a starší je tedy chybné.', 0, 'Obě platí, měří něco jiného. Nové není automaticky pravdivější.']] },
    { k: 'quiz', l: 'priroda', txt: 'Podle IPCC odpovídají města za 67–72 % emisí CO₂ a metanu, i když zabírají jen malý kousek souše.', more: 'Zastavěná plocha je 0,5–0,6 % souše. Jde o spotřební pohled: počítají se i emise z výroby zboží, které města spotřebují.', easy: 'Ve městech žije hodně lidí a spotřebuje se tam většina zboží.', q: 'Co z toho plyne?', o: [['Ve městech se rozhoduje o klimatu, protože se tam spotřebuje většina zboží.', 1, 'Ano. Spotřební pohled započítává i emise z výroby zboží, které města spotřebují.'], ['Města zabírají málo místa, a proto na jejich emisích nezáleží.', 0, 'Záleží: na malé ploše vzniká většina emisí.'], ['Venkov nevypouští skoro nic, a tak stačí řešit jen města.', 0, 'Venkov vypouští také, jen méně v součtu.']] }
  ],
  sum: ['Do měst lidi táhne práce a škola, z venkova tlačí chudoba.', 'Lagos má asi 12,8 mil.; největší africké město je Káhira.', 'Rychlý růst bez bytů a vody vede ke slumům (1,12 mld lidí).'],
  src: [['OSN – World Urbanization Prospects 2025', 'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_wup2025_summary_of_results_final.pdf'], ['OSN – World Cities in 2025', 'https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_data-booklet_world_cities_in_2025.pdf'], ['OSN – SDG 11 (slumy)', 'https://unstats.un.org/sdgs/report/2024/Goal-11/'], ['IPCC AR6 – kapitola 8 (města)', 'https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_Chapter08.pdf'], ['AfDB – urbanizace Afriky 2025', 'https://afdb-umdf.org/media/pages/publications/africa-s-urbanization-dynamics-2025-eng/0de7d67577-1748821721/africa_s_urbanization_dynamics_2025_en.pdf']]
});

SVV.mission({
  id: 'migrace',
  ch: 7,
  t: 'Češi v Americe',
  place: 'Česko · Texas · okolí velkých měst',
  lat: 31.8,
  lon: -97.1,
  lens: 'historie',
  icon: 'history',
  light: { countries: ['Spojené státy', 'Česko'], r: 12 },
  nora: 'Češi nikdy neemigrovali. U nás se jen přistěhovávají cizinci.',
  steps: [
    { k: 'volba', l: 'historie', txt: 'Z Čech a Moravy odešlo do USA do roku 1914 asi 350 000 lidí.', more: 'V Texasu se první Češi usazují od 50. let 19. století.', easy: 'Lidi do Texasu táhla levná půda a z domova je vytlačovaly povinnosti a tlaky.', q: 'Co bylo hlavním důvodem odchodu Čechů do Texasu?', o: [['Víc důvodů: levná půda, branná povinnost a tlaky doma.', 1, 'Ano. Lidi táhla levná půda a vytlačovala branná povinnost a politické a náboženské tlaky doma. Jediná příčina to nebyla.'], ['Hlavně vysoké platy v amerických továrnách.', 0, 'Do Texasu lidé šli hlavně za půdou. Šlo i o brannou povinnost a tlaky doma.'], ['Hlavně cestování a poznávání nové země na pár let.', 0, 'Šlo o stěhování natrvalo, ne o cestování.']], h: ['Co potřebuje farmář?', 'Půdu. A co ho vytlačilo z domova?', 'Více důvodů najednou.'], gain: 'cesi-texas' },
    { k: 'odhad', l: 'historie', txt: 'Podle amerického sčítání (ACS 2020) uvádí české předky v Texasu víc lidí než v kterémkoli jiném státě USA.', easy: 'České předky uvádí v Texasu necelých 200 000 lidí.', q: 'Kolik obyvatel Texasu uvádí české předky?', min: 0, max: 1000000, step: 1000, unit: 'lidí', ans: 193058, tol: 40000, fb: 'Asi 193 000 lidí. Mýtus „Češi nikdy neemigrovali“ neplatí: odešly stovky tisíc lidí.', h: ['Je to víc než sto tisíc.', 'Méně než půl milionu.', 'Asi 190 tisíc.'] },
    { k: 'quiz', l: 'lide', txt: 'Okolí velkých českých měst, hlavně Prahy a Brna, se za posledních dvacet let výrazně rozrostlo (ČSÚ).', more: 'Mnoho obcí v zázemí velkých měst znásobilo počet obyvatel díky stěhování mladých rodin za dostupnějším bydlením.', easy: 'Většina nových obyvatel v okolí velkých měst se přistěhovala z města v rámci Česka.', q: 'Jaký druh migrace ukazuje rychlý růst okolí velkých měst?', o: [['Vnitřní migraci: lidé se stěhují z Prahy do okolí.', 1, 'Ano, říká se tomu suburbanizace. Jako v Texasu i tady lidé hledají dostupné bydlení a místo pro rodinu.'], ['Mezinárodní migraci: lidé přicházejí za prací z ciziny.', 0, 'Většina nových obyvatel přišla z Česka, hlavně z Prahy.'], ['Žádnou: obyvatel přibylo hlavně narozením dětí.', 0, 'Tak rychlý růst způsobilo hlavně stěhování.']], h: ['Odkud se lidé do okolí velkých měst stěhují?', 'Hlavně z velkých měst v Česku.', 'Vnitřní migrace.'], w: { suburbanizace: 'Stěhování z velkého města do jeho okolí.' }, gain: 'suburbanizace' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'V roce 2020 žilo na světě asi 281 mil. mezinárodních migrantů z přibližně 7,8 mld. lidí (IOM).', easy: 'Vyděl 281 milionů počtem 7 800 milionů a vynásob stem.', q: 'Kolik procent světové populace žije mimo zemi narození?', min: 0, max: 20, step: 0.2, unit: '%', ans: 3.6, tol: 0.6, fb: '281 ÷ 7 800 ≈ 3,6 %. Většina lidí zůstává ve své zemi.', why: 'Jak jsi počítal{a}? Jedna věta.' },
    { k: 'quiz', l: 'ekonomika', txt: 'Na světě žilo v roce 2020 asi 281 mil. mezinárodních migrantů, 3,6 % lidí (IOM).', more: 'Migranti poslali domů odhadem 685 mld USD (2024, Světová banka).', easy: 'Mimo zemi narození žije jen asi 3,6 % lidí. Většinou jde o pracovníky.', q: 'Co z toho platí?', o: [['Většina migrantů jsou pracovníci a domů posílají velké částky.', 1, 'Ano, 62 % jsou pracovníci. Peníze poslané domů (odhadem 685 mld USD, 2024) jsou víc než zahraniční investice a rozvojová pomoc dohromady (odhad Světové banky).'], ['Většina lidí na světě žije mimo zemi, kde se narodila.', 0, 'Jen asi 3,6 %.'], ['Většina migrantů jsou uprchlíci, kteří domů nic neposílají.', 0, '62 % migrantů jsou pracovníci a posílají domů odhadem 685 mld USD ročně.']] }
  ],
  sum: ['Do USA odešlo do 1914 asi 350 000 lidí z Čech a Moravy.', 'Důvodů bylo víc: půda, branná povinnost, tlaky doma.', 'Okolí velkých českých měst roste díky vnitřní migraci.'],
  src: [['Texas State Historical Association – Češi', 'https://www.tshaonline.org/handbook/entries/czechs'], ['Odborný odhad emigrace (ZČU)', 'https://hdl.handle.net/11025/9485'], ['ČSÚ – obyvatelstvo obcí 1. 1. 2025', 'https://csu.gov.cz/docs/107508/14c8ceab-3376-874e-eb28-22b7c5889655/1300722503.pdf'], ['IOM – World Migration Report 2024', 'https://worldmigrationreport.iom.int/what-we-do/world-migration-report-2024/chapter-2/introduction'], ['Světová banka – remitence 2024', 'https://blogs.worldbank.org/en/peoplemove/in-2024--remittance-flows-to-low--and-middle-income-countries-ar']]
});

SVV.mission({
  id: 'jeruzalem',
  ch: 7,
  t: 'Jeruzalém – město tří náboženství',
  place: 'Jeruzalém · Staré Město',
  lat: 31.78,
  lon: 35.23,
  lens: 'kultura',
  icon: 'culture',
  light: { countries: ['Izrael', 'Jordánsko', 'Egypt'], r: 8 },
  nora: 'Každé svaté město patří jedné víře. Tak to přece bývá.',
  zk: 'Jedno město. Jedna víra. Hotovo.',
  steps: [
    { k: 'quiz', l: 'kultura', txt: 'Staré Město Jeruzaléma má asi 0,9 km² a čtyři čtvrti: muslimskou, křesťanskou, arménskou a židovskou.', more: 'Žije v něm asi 35 000 obyvatel. Od roku 1981 je na seznamu UNESCO. Politický status města je mezinárodně sporný; hra se soustředí na místa a soužití.', easy: 'Na ploše menší než 1 km² leží svatá místa judaismu, křesťanství a islámu.', q: 'Co dělá Staré Město Jeruzaléma výjimečným?', o: [['Na ploše menší než 1 km² jsou svatá místa tří náboženství.', 1, 'Ano. Lidé různé víry jsou tu sousedé a sdílejí malý prostor.'], ['Je to největší historické město světa podle rozlohy.', 0, 'Staré Město je velmi malé, asi 0,9 km².'], ['Žijí v něm lidé jen jedné víry, kteří spravují svatá místa.', 0, 'Jsou tam čtyři čtvrti a svatá místa tří náboženství.']], h: ['Kolik náboženství tu má svatá místa?', 'Tři.', 'A to na ploše menší než 1 km².'], gain: 'jeruzalem-mista' },
    { k: 'order', mode: 'chain', l: 'kultura', txt: 'Svatá místa: Západní zeď, Chrámová hora s Dómem skály a mešitou al-Aksá, Bazilika Božího hrobu. Seřaď je podle toho, ke kterému náboženství patří, v pořadí judaismus, křesťanství, islám.', easy: 'Západní zeď je svatá pro židy, Bazilika Božího hrobu pro křesťany, Dóm skály a mešita al-Aksá pro muslimy.', q: 'Seřaď místa: nahoře judaismus, uprostřed křesťanství, dole islám.', top: 'Judaismus', bottom: 'Islám', items: [['Západní zeď', 1], ['Bazilika Božího hrobu', 2], ['Dóm skály a mešita al-Aksá', 3]], fb: 'Západní zeď je svatá pro židy, Bazilika Božího hrobu pro křesťany, Dóm skály a mešita al-Aksá pro muslimy. Žádné náboženství není lepší ani horší.', h: ['Bazilika je křesťanský kostel.', 'Mešita patří islámu.', 'Západní zeď je pro židy.'] },
    { k: 'mytus', l: 'kultura', txt: 'Podle Pew Research (2020) tvoří křesťané asi 28,8 % světové populace.', more: 'Muslimové 25,6 %, lidé bez vyznání 24,2 %, hinduisté 14,9 %.', easy: 'Většina muslimů žije v Asii, jazyků je na světě asi 7 000 a lidé bez vyznání tvoří asi čtvrtinu světa.', cards: [['Muslimové jsou hlavně Arabové.', 'm', 'Mýtus. 59 % muslimů žije v Asii a Tichomoří; nejvíc jich má Indonésie. Blízký východ a severní Afrika asi 20 %.'], ['Na světě se mluví asi 7 000 jazyky a zhruba 40–45 % z nich je ohrožených.', 'f', 'Fakt (Ethnologue, UNESCO).'], ['Lidé bez vyznání jsou asi čtvrtina světa.', 'f', 'Fakt (Pew 2020: 24,2 %).']], h: ['Kde leží Indonésie?', 'V Asii.', 'Jazyků je kolem sedmi tisíc.'], gain: 'nabozenstvi' }
  ],
  deep: [
    { k: 'obhajoba', l: 'kultura', txt: 'Křesťané 28,8 %, muslimové 25,6 %, bez vyznání 24,2 %, hinduisté 14,9 % (Pew 2020).', easy: 'Sečti 28,8 + 25,6 + 24,2 + 14,9.', q: 'Kolik procent světa tvoří tyto čtyři skupiny dohromady?', min: 50, max: 100, step: 0.5, unit: '%', ans: 93.5, tol: 1, fb: '28,8 + 25,6 + 24,2 + 14,9 = 93,5 %. Zbytek tvoří další náboženství, například buddhisté a židé.', why: 'Kdo podle tebe tvoří zbytek? Jedna věta.' }
  ],
  sum: ['Staré Město Jeruzaléma: asi 0,9 km², čtyři čtvrti, svatá místa tří náboženství.', 'Hra popisuje místa a soužití, politický spor nerozhoduje.', '59 % muslimů žije v Asii a Tichomoří; jazyků je asi 7 000.'],
  src: [['UNESCO – Staré Město Jeruzaléma', 'https://whc.unesco.org/en/list/148/'], ['Jerusalem Institute – mapování Starého Města', 'https://jerusaleminstitute.org.il/en/publications/old-city-mapping-project/'], ['Pew Research – náboženství světa (2025)', 'https://www.pewresearch.org/wp-content/uploads/sites/20/2025/06/PR_2025.06.09_global-religious-change_report.pdf'], ['Pew – muslimská populace', 'https://www.pewresearch.org/religion/2025/06/09/muslim-population-change/'], ['Ethnologue – 28. vydání', 'https://www.ethnologue.com/ethnoblog/welcome-28th-edition/']]
});

SVV.mission({
  id: 'uprchlici',
  ch: 7,
  t: 'Kdo hostí uprchlíky?',
  place: 'Uganda · Turecko · Česko',
  lat: 1.3,
  lon: 32.3,
  lens: 'lide',
  icon: 'shield',
  light: { countries: ['Uganda', 'Turecko', 'Kolumbie', 'Německo', 'Írán', 'Čad', 'Pákistán', 'Ukrajina', 'Česko'], r: 14 },
  nora: 'Většina uprchlíků míří do Evropy. To vidím ve zprávách pořád.',
  steps: [
    { k: 'quiz', l: 'lide', txt: 'Podle UNHCR bylo na konci roku 2025 asi 117,8 mil. lidí nuceně vysídleno, asi 1 ze 70 lidí.', more: 'Z toho 68,7 mil. jsou vnitřně vysídlení, kteří nepřekročili hranici svého státu.', easy: 'Většina uprchlíků zůstává v sousední zemi, blízko domova.', q: 'Kde žije většina uprchlíků?', o: [['V sousedních zemích, často s nízkým a středním příjmem.', 1, 'Ano: 65 % v sousedních zemích a 68 % v zemích s nízkým a středním příjmem. Lidé utíkají co nejblíž, protože doufají, že se vrátí.'], ['V Evropě, protože tam míří většina lidí na útěku.', 0, 'Mezi největší hostitele patří Německo, ale většina uprchlíků je v sousedních zemích.'], ['V nejbohatších zemích světa, které mají nejvíc místa.', 0, '68 % je v zemích s nízkým a středním příjmem.']], h: ['Kam bys šel{a}, kdyby u vás byla válka?', 'Co nejblíž, k sousedům.', 'Sousední země.'], gain: 'uprchlici-sousede' },
    { k: 'mytus', l: 'lide', txt: 'K 31. 12. 2024 žilo v Česku 1 094 089 cizinců, 10,0 % obyvatel (ČSÚ).', more: 'Nejvíc Ukrajinců (589 456), pak Slováků (121 471) a Vietnamců (69 015).', easy: 'Cizinci tvoří v Česku asi desetinu obyvatel a většina migrantů ve světě jsou pracovníci.', cards: [['Cizinci tvoří v Česku většinu obyvatel.', 'm', 'Mýtus. Je to 10,0 % (2024).'], ['Česko má nejvyšší podíl lidí s dočasnou ochranou z Ukrajiny v EU: 36 na 1 000 obyvatel (2025).', 'f', 'Fakt (Eurostat). Ukazuje, že i malá země může hostit hodně lidí.'], ['Migranti jsou hlavně uprchlíci.', 'm', 'Mýtus. 62 % mezinárodních migrantů jsou pracovníci.']], h: ['Kolik je 10 %?', 'Desetina, ne většina.', 'Většina migrantů migruje za prací.'], gain: 'cizinci-cr' },
    { k: 'najdi', l: 'lide', txt: 'Mezi největší hostitelské země uprchlíků patří Kolumbie, Německo, Turecko, Uganda, Írán, Čad a Pákistán (UNHCR).', easy: 'Uganda je ve východní Africe u Viktoriina jezera.', q: 'Najdi Ugandu, jednu z největších hostitelských zemí.', at: [32.3, 1.3], km: 600, fb: 'Uganda leží ve východní Africe u Viktoriina jezera.', h: ['Hledej ve východní Africe.', 'U Viktoriina jezera.', 'Na rovníku.'], gain: 'migranti-prace' }
  ],
  deep: [
    { k: 'zdroje', l: 'lide', txt: 'Dva statistické úřady uvádějí, kolik Ukrajinců žije v Česku.', easy: 'ČSÚ počítá všechny Ukrajince s pobytem, Eurostat jen lidi s dočasnou ochranou.', a: ['ČSÚ (Český statistický úřad), k 31. 12. 2024', '589 456 Ukrajinců, všichni legálně pobývající.'], b: ['Eurostat (statistický úřad EU), k 31. 12. 2025', '393 055 lidí s dočasnou ochranou.'], q: 'Je to rozpor?', o: [['Ne, každý úřad počítá jinou skupinu lidí.', 1, 'Ano. ČSÚ počítá všechny legálně pobývající, Eurostat jen lidi s dočasnou ochranou. Vždy se ptej, co přesně číslo počítá.'], ['Ano, jeden z úřadů se spletl o skoro 200 000 lidí.', 0, 'Obě čísla platí, počítají jiné skupiny.'], ['Ano, rozdíl ukazuje, kolik lidí za rok odešlo.', 0, 'Rozdíl je hlavně v definici. Z těchto dvou čísel odchody zjistit nejde.']] }
  ],
  sum: ['65 % uprchlíků je v sousedních zemích.', 'Cizinci tvoří v Česku 10 % obyvatel (2024).', 'Většina mezinárodních migrantů migruje za prací.'],
  src: [['UNHCR – Global Trends 2025', 'https://www.unhcr.org/global-trends'], ['ČSÚ – cizinci v Česku', 'https://csu.gov.cz/produkty/jeden-z-deseti-obyvatel-ceska-je-cizinec'], ['Eurostat – dočasná ochrana (2026)', 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260210-1'], ['ILO – migrace za prací', 'https://www.ilo.org/resource/news/global-labour-migration-increases-five-million']]
});
