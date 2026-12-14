/* Kapitola 4 – Pralesy a lidé. Fakta: fakta-1-4.md, F4.1–F4.16 (2. kolo: Amazonka asi 220 000 m³/s, zhruba 15–20 %; bez „25 ze 119 léků“). */
SVV.chapter({
  id: 4,
  t: 'Pralesy a lidé',
  sub: 'Kdo prales obývá, co ho kácí a co ho opravdu chrání.',
  color: '#86cf8d',
  icon: 'nature',
  lat: -5,
  lon: -60,
  code: '19h0x0a',
  hyp: 'Stačí zakázat kácení a je vyřešeno.',
  nora: { start: 'Teď mám pocit, že už vím všechno. Tohle je prales: stačí zakázat kácení a je vyřešeno.', end: 'Tohle jsem odhadla špatně. A říkám to nahlas, protože to je nejlepší, co se může stát: někdo mi ukáže, co jsem přehlédla. Kdo prales obývá, co ho kácí a co se osvědčilo – to jsou tři věci, ne jedna.', signal: 'Podívej se nad Atlantik. Zlatý oblouk. Já ho nezakreslila. Míří do Tichého oceánu.' },
  tma: { start: 'Jižní Amerika je ve tmě skoro celá. Prales rozsvítíme od řeky. Mám pocit, že už vím všechno: stačí zakázat kácení a je vyřešeno.', signal: 'Nad Atlantikem se ve tmě rozsvítil zlatý oblouk. Já ho nezakreslila. Míří do Tichého oceánu.' },
  light: { continents: ['SA', 'EU'], oceans: ['Atlantský oceán'] },
  brief: { t: 'Komu patří prales?', q: ['Co kácí Amazonii nejvíc? Proč se tolik mluví o sóji?', 'Proč bývají území původních obyvatel nejlépe chráněným lesem? Stačí papírová práva?', 'Co z toho, co může udělat Evropa, má největší dopad?'] },
  xr: [['letajici-reky', 'bod-zlomu', 'Méně stromů znamená méně deště a les se blíží bodu zlomu.'], ['pastviny', 'eudr', 'Zákon chce, aby se do EU nedovážely výrobky z půdy odlesněné po roce 2020.'], ['domorodá-prava', 'satelity', 'Les chrání práva k půdě i kontroly z vesmíru.'], ['soja-krmivo', 'pastviny', 'Sója často nahrazuje dřívější pastviny a ty se posouvají do lesa.']]
});
SVV.concepts([
  ['amazonka', 'Amazonka', 'priroda', 'Asi 220 000 m³/s, zhruba 15–20 % říční vody tekoucí do oceánů.'],
  ['letajici-reky', 'Létající řeky', 'priroda', 'Stromy odpaří asi 20 mld t vody denně; vítr ji nese na jih Brazílie.'],
  ['bod-zlomu', 'Bod zlomu', 'veda', 'Při 20–25 % odlesnění se může prales měnit v savanu; dnes asi 17 % + 17 % degradováno.'],
  ['pastviny', 'Pastviny pro dobytek', 'ekonomika', '86 % odlesněné plochy Amazonie byly v roce 2021 pastviny.'],
  ['soja-krmivo', 'Sója jako krmivo', 'ekonomika', '77 % sóji na světě jde na krmivo; Brazílie vyváží 73 % sóji do Číny.'],
  ['kyslik-mytus', 'Mýtus o plicích planety', 'veda', 'Amazonie kyslík vyrobí i spotřebuje, čistý přínos je téměř nulový.'],
  ['domorodá-prava', 'Práva původních obyvatel', 'lide', 'Jen 5 % ztráty lesa (2000–2018) bylo v domorodých územích.'],
  ['yanomami-rtut', 'Rtuť a nelegální těžba', 'lide', 'Asi 20 000 nelegálních horníků (2022); rtuť u 84 % vyšetřených.'],
  ['satelity', 'Satelity a kontroly', 'veda', 'Kácení kleslo z 27 772 km² (2004) na 4 571 km² (2012).'],
  ['eudr', 'Zákon EU proti odlesňování', 'ekonomika', 'EUDR platí od 30. 12. 2026 pro velké a střední firmy.'],
  ['pozary', 'Sucho a požáry', 'priroda', 'Rok 2024: rekordní ztráta tropických pralesů, asi polovina kvůli požárům.'],
  ['leky-rostliny', 'Léky z rostlin', 'veda', 'Mnoho léků má původ v rostlinách, třeba chinin z kůry chinovníku.']
]);

SVV.mission({
  id: 'amazonie',
  ch: 4,
  t: 'Létající řeky a bod zlomu',
  place: 'Amazonie · São Paulo',
  lat: -3.4,
  lon: -62,
  lens: 'priroda',
  icon: 'nature',
  light: { countries: ['Brazílie', 'Peru', 'Kolumbie', 'Bolívie'], r: 16 },
  nora: 'Amazonie vyrábí 20 % kyslíku na světě. Plíce planety. Proto je důležitá. Ne?',
  zk: 'Prales = kyslík. Hotovo.',
  steps: [
    { k: 'mytus', l: 'veda', txt: 'Amazonka má průměrný průtok asi 220 000 m³/s, nejvíc ze všech řek.', more: 'To je zhruba 15–20 % říční vody, která teče do oceánů. Prales má asi 5,5 mil. km² a žije v něm zhruba každý desátý známý druh.', easy: 'Amazonie kyslík skoro celý sama spotřebuje. Důležitější jsou uhlík, déšť a druhy.', cards: [['Amazonie vyrábí 20 % kyslíku na světě – je to plíce planety.', 'm', 'Mýtus. Vyrobí asi 6–9 % kyslíku z fotosyntézy, ale skoro stejně ho sama spotřebuje. Důležitější jsou uhlík, déšť a druhy.'], ['Amazonka má největší průtok ze všech řek.', 'f', 'Fakt. Asi 220 000 m³/s (FAO).'], ['Když prales shoří, hlavní problém je, že zmizí kyslík.', 'm', 'Mýtus. Hlavní problém je uvolněný uhlík (CO₂) a ztráta vlhkosti.']], h: ['Pozor na slavná hesla.', '„Plíce planety“ je jen obraz.', 'Kyslík vyrobí i spotřebuje.'], gain: 'kyslik-mytus' },
    { k: 'quiz', l: 'priroda', txt: 'Stromy Amazonie odpaří asi 20 mld t vody denně. Vítr nese vlhkost daleko na jih Brazílie.', more: 'Podle jedné přehledové studie to může být až asi 70 % srážek v São Paulu v dané sezóně.', easy: 'Stromy pouštějí do vzduchu vodu a vítr ji nese daleko, kde z ní prší.', q: 'Co se stane s deštěm v Brazílii, když ubude pralesa?', o: [['Bude pršet méně, a to i daleko od pralesa.', 1, 'Ano. Bez stromů je vzduch sušší a sucho trpí farmy i města.'], ['Bude pršet víc, protože nad pastvinami vznikne víc mraků.', 0, 'Vlhkost do vzduchu dodávají právě stromy.'], ['Nic se nezmění, protože déšť přichází jen z oceánu.', 0, 'Amazonie si recyklací vlhkosti vytváří zhruba polovinu vlastních srážek.']], h: ['Odkud se bere vlhkost ve vzduchu nad pralesem?', 'Z listů, stromy „dýchají“ vodu.', 'Méně stromů = méně vlhkosti.'], w: { transpirace: 'Odpařování vody z listů rostlin.' }, gain: 'letajici-reky' },
    { k: 'odhad', l: 'veda', txt: 'Vědci varují, že při 20–25 % odlesnění se může prales začít měnit v savanu.', more: 'Lovejoy a Nobre 2018. Science Panel for the Amazon (2021): dalších asi 17 % lesa je degradováno.', easy: 'Přeměněno už je skoro tolik, kolik je spodní hranice bodu zlomu (20 %), jen o pár procent méně.', q: 'Kolik procent amazonského lesa už bylo přeměněno na jiné využití?', min: 0, max: 60, step: 1, unit: '%', ans: 17, tol: 4, fb: 'Asi 17 % a dalších 17 % je degradováno. Do spodní hranice bodu zlomu (20 %) zbývají jen asi 3 procentní body.', h: ['Je to méně než čtvrtina.', 'Blízko spodní hranice bodu zlomu.', 'Asi 17 %.'], gain: 'bod-zlomu' }
  ],
  deep: [
    { k: 'zdroje', l: 'veda', txt: 'Po požárech v Amazonii se šířila dvě tvrzení o kyslíku.', easy: 'Důvěryhodnější je zdroj, který vychází z měření a vysvětluje, jak věc funguje.', a: ['Příspěvek na sociální síti', 'Amazonie vyrábí 20 % kyslíku na světě, je to plíce planety.'], b: ['Vědci (shrnutí výzkumů)', 'Amazonie vyrobí asi 6–9 % kyslíku z fotosyntézy, ale skoro stejně ho sama spotřebuje.'], q: 'Kterému zdroji věřit víc a proč?', o: [['Vědcům, protože uvádějí rozpětí a vysvětlují, co se s kyslíkem děje.', 1, 'Ano. Hlavní problém požárů není kyslík, ale uvolněný uhlík a ztráta vlhkosti.'], ['Příspěvku, protože ho sdílelo hodně lidí a zní srozumitelně.', 0, 'Počet sdílení neříká nic o pravdivosti. Jednoduché tvrzení bývá zkratka.'], ['Oběma stejně, protože obě tvrzení mluví o tomtéž pralese.', 0, 'Mluví o stejném lese, ale jen jedno vychází z měření a vysvětluje souvislosti.']] },
    { k: 'quiz', l: 'veda', txt: 'Studie v Nature (Gatti 2021) zjistila, že jihovýchodní Amazonie už vypouští víc CO₂, než pohltí.', easy: 'Kde les hoří a vysychá, uvolňuje víc uhlíku, než stihne pohltit.', q: 'Proč?', o: [['Požáry, sucho a odlesňování: les uvolní víc uhlíku, než pohltí.', 1, 'Ano. Les může ztratit schopnost „vyrábět“ déšť a z pomocníka klimatu se stane zdroj emisí.'], ['Staré stromy přestaly růst, a tak už žádný uhlík nepřijímají.', 0, 'Rozhodují požáry, sucho a odlesnění.'], ['Lodní doprava po Amazonce vypouští víc CO₂ než celý les.', 0, 'Lodě nejsou hlavní příčina. Rozhodují požáry, sucho a odlesnění.']] }
  ],
  sum: ['„Plíce planety“ je mýtus; Amazonie je zásobárna uhlíku, vody a druhů.', 'Létající řeky nesou déšť až do São Paula.', 'Bod zlomu: 20–25 % odlesnění; dnes asi 17 %.'],
  src: [['FAO AQUASTAT – povodí Amazonky', 'https://openknowledge.fao.org/server/api/core/bitstreams/b8d766bb-e7c7-4857-9911-d09d9035cf4c/content'], ['FactCheck.org – kyslík z Amazonie', 'https://www.factcheck.org/2019/09/amazon-doesnt-produce-20-of-earths-oxygen/'], ['Revista Pesquisa FAPESP – létající řeky', 'https://revistapesquisa.fapesp.br/en/the-rainforest/'], ['Lovejoy & Nobre 2018 – bod zlomu', 'https://www.science.org/doi/10.1126/sciadv.aat2340'], ['Science Panel for the Amazon 2021', 'https://eng-briefs.sp-amazon.org/211101%20SPA%20AR21%20PB%20(English).pdf'], ['Gatti 2021, Nature', 'https://www.nature.com/articles/s41586-021-03629-6']]
});

SVV.mission({
  id: 'soja',
  ch: 4,
  t: 'Co kácí prales?',
  place: 'Pará · Mato Grosso · Rondônia',
  lat: -10.8,
  lon: -58,
  lens: 'ekonomika',
  icon: 'economy',
  light: { countries: ['Brazílie', 'Čína'], r: 14 },
  nora: 'Prales se kácí kvůli sóji. A tu sóju jí každé kuře v Česku. Jasná souvislost.',
  zk: 'Sója. Kuře. Viník nalezen.',
  steps: [
    { k: 'quiz', l: 'ekonomika', txt: 'Ve světě způsobilo zemědělství asi 90 % odlesňování v letech 2000–2018 (FAO).', more: 'V Amazonii sleduje využití vykácené půdy projekt MapBiomas.', easy: 'Na místě vykáceného pralesa je nejčastěji pastvina pro krávy.', q: 'Co je hlavní příčina kácení Amazonie?', o: [['Pastviny pro dobytek.', 1, 'Ano, asi 86 % odlesněné plochy (2021). U víc než 90 % případů je první využití pastvina. Přímo sója tvoří jen asi 1,4–9 %.'], ['Pole sóji na krmivo.', 0, 'Sója přímo zabírá jen malou část vykácené plochy.'], ['Nová města a silnice.', 0, 'Města tvoří malý podíl. Většinu zaberou pastviny.']], h: ['Co vidíš po vykácení: pole, nebo travnatou plochu?', 'Hlavně pastviny.', 'Hledej slovo „dobytek“.'], gain: 'pastviny' },
    { k: 'mytus', l: 'ekonomika', txt: 'Brazílie je největší vývozce sóji (98,8 mil. t v roce 2024).', more: 'Do Číny šlo 73 % té sóji. 77 % sóji na světě jde na krmivo zvířat, 7 % přímo lidem. Brazílie je také největší vývozce hovězího.', easy: 'Prales se kácí hlavně kvůli pastvinám a většina sóji jde na krmivo zvířat.', cards: [['Prales se kácí hlavně kvůli sóji.', 'm', 'Mýtus. Hlavně kvůli pastvinám (86 %). Sója ale často nahrazuje dřívější pastviny, a ty se posouvají dál do lesa.'], ['Češi jedí sóju z Amazonie v každém kuřeti.', 'p', 'Polopravda. Česko dovezlo v roce 2025 asi 429 000 t sójového šrotu, z Brazílie jen zhruba desetinu. Silnější je spojení přes hovězí a dovoz celé EU.'], ['Většinu sóji lidé nesnědí přímo.', 'f', 'Fakt. 77 % jde na krmivo.']], h: ['Která čísla znáš z předchozí otázky?', 'Kolik sóji do Česka jde z Brazílie?', 'Asi desetina, tedy ne „každé kuře“.'], gain: 'soja-krmivo' },
    { k: 'order', mode: 'tier', l: 'lide', txt: 'Co může udělat Evropa a člověk v Česku? Seřaď podle dopadu na kácení pralesa.', easy: 'Největší dopad mají pravidla pro celé obchodní řetězce a to, co jíme.', q: 'Seřaď kroky od největšího dopadu.', top: 'Největší dopad', bottom: 'Nejmenší dopad', items: [['Zákon EU: dovážet jen zboží z půdy neodlesněné po roce 2020', 3, 'velký'], ['Jíst méně hovězího', 3, 'velký'], ['Ptát se v obchodě, odkud jídlo pochází', 1, 'malý']], fb: 'Ptát se je užitečné, ale největší rozdíl dělá změna toho, co se jí, a pravidla pro celé řetězce dodavatelů. Dovoz EU tvořil v roce 2017 asi 16 % odlesnění spojeného s mezinárodním obchodem.', h: ['Co ovlivní nejvíc lidí a firem najednou?', 'Zákon platí pro všechny firmy.', 'Otázka v obchodě je dobrá, ale malá páka.'] }
  ],
  deep: [
    { k: 'obhajoba', l: 'ekonomika', txt: 'Česko dovezlo v roce 2025 428 976 t sójového šrotu, z Brazílie 40 758 t (UN Comtrade).', easy: 'Vyděl 40 758 číslem 428 976 a vynásob stem.', q: 'Kolik procent (podle množství) pocházelo z Brazílie?', min: 0, max: 60, step: 0.5, unit: '%', ans: 9.5, tol: 2, fb: '40 758 ÷ 428 976 ≈ 9,5 %. Podle hodnoty je to 8,8 %. Zhruba desetina.', why: 'Jak jsi počítal{a}? Jedna věta.' }
  ],
  sum: ['Amazonii kácejí hlavně pastviny (86 %), sója přímo jen malý díl.', 'Sója je hlavně krmivo; Brazílie ji vyváží hlavně do Číny.', 'Velké páky: méně hovězího a pravidla pro dovoz.'],
  src: [['MapBiomas – pastviny a odlesnění', 'https://old-brasil.mapbiomas.org/en/2024/10/03/mais-de-90-do-desmatamento-da-amazonia-e-para-abertura-de-pastagem/'], ['FAO – příčiny odlesňování', 'https://openknowledge.fao.org/server/api/core/bitstreams/bd269f93-875c-4134-a376-68ca17a3315f/content'], ['Our World in Data – sója', 'https://mojmir-owid.pages.dev/soy'], ['WWF – dopad spotřeby EU', 'https://www.wwf.de/fileadmin/fm-wwf/Publikationen-PDF/WWF-Report-Stepping-up-The-continuing-impact-of-EU-consumption-on-nature-worldwide-FullReport.pdf'], ['Trade Map – dovoz sójového šrotu do ČR', 'https://www.trademap.org/en/goods/trade-indicators/imports/c/203/c/000/p/230400/byPartner/direct/table']]
});

SVV.mission({
  id: 'yanomami',
  ch: 4,
  t: 'Kdo les chrání nejlíp?',
  place: 'Území Yanomamů · Roraima',
  lat: 2.5,
  lon: -64,
  lens: 'lide',
  icon: 'people',
  light: { countries: ['Brazílie', 'Venezuela'], r: 10 },
  nora: 'Les nejlíp ochrání, když v něm nikdo nebude. Prázdný les je bezpečný les.',
  steps: [
    { k: 'quiz', l: 'lide', txt: 'Projekt RAISG porovnal ztrátu lesa v letech 2000–2018 uvnitř domorodých území, v chráněných územích a mimo ně.', easy: 'Uvnitř domorodých území zmizelo jen málo lesa, většina zmizela mimo ně.', q: 'Kde se les v letech 2000–2018 kácel nejvíc?', o: [['Mimo domorodá i chráněná území.', 1, 'Ano, tam bylo 87,5 % ztráty lesa. Uvnitř domorodých území jen 5 %. Je to jejich domov a mají důvod ho hlídat.'], ['Uvnitř území původních obyvatel.', 0, 'Tam bylo jen 5 % ztráty lesa.'], ['V národních parcích a rezervacích.', 0, 'V chráněných územích 7,2 %. Většina byla mimo.']], h: ['Kdo má důvod les hlídat?', 'Ten, pro koho je domovem.', 'Uvnitř domorodých území bylo jen 5 % ztráty.'], gain: 'domorodá-prava' },
    { k: 'volba', l: 'lide', txt: 'V roce 2022 pracovalo na území Yanomamů asi 20 000 nelegálních horníků zlata.', more: 'Yanomamů žije asi 30 000 v největším domorodém území Brazílie. V lednu 2023 vyhlásila Brazílie zdravotní stav nouze (podvýživa, nemoci). Výzkum Fiocruz našel rtuť ve vlasech u 84 % z 287 vyšetřených lidí.', easy: 'Území je chráněné jen na papíře: nelegální těžba pokračuje, dokud ji nikdo nezastaví.', q: 'Co nejvíc pomůže Yanomamům?', o: [['Vymáhat zákon: kontroly, vyhnání nelegální těžby a zdravotní péče.', 1, 'Ano. Právo na půdu je silný nástroj, ale musí se vymáhat.'], ['Nechat vše, jak je, protože území už je chráněné zákonem.', 0, 'Papírová práva nestačí, když je nikdo nevymáhá.'], ['Přestěhovat Yanomamy do měst, kde je lepší lékařská péče.', 0, 'Tím by les ztratil ty, kdo ho chrání nejlépe, a lidé svůj domov.']], h: ['Je území chráněné? Ano. Funguje to?', 'Zákon platí, ale těžba pokračuje.', 'Chybí vymáhání.'], w: { 'rtuť': 'Jedovatý kov, kterým horníci oddělují zlato; dostává se do řek a ryb.' }, gain: 'yanomami-rtut' },
    { k: 'mytus', l: 'kultura', txt: 'Tři tvrzení o původních národech a lese.', easy: 'Původní obyvatelé les dobře znají. Kde mají právo k půdě, kácí se méně.', cards: [['Původní národy žijí jen z lovu, bez znalostí o lese.', 'm', 'Mýtus. Střídají pole podle chudé půdy, znají léčivé rostliny a jejich území drží asi 14 % uhlíku tropických lesů světa.'], ['Mnoho léků má původ v rostlinách, třeba chinin z kůry chinovníku z And.', 'f', 'Fakt. Přesný původ objevu chininu proti malárii je ale nejasný.'], ['Kde mají původní obyvatelé úřední právo k půdě, je odlesňování o třetinu až polovinu nižší.', 'f', 'Fakt (FAO a FILAC 2021, Bolívie, Brazílie, Kolumbie).']], h: ['Jedno tvrzení podceňuje lidi.', 'Hledej slovo „jen“.', 'Původní národy les dobře znají.'], gain: 'leky-rostliny' }
  ],
  deep: [
    { k: 'obhajoba', l: 'lide', txt: 'V letech 2000–2018 zmizelo mimo domorodá a chráněná území 87,5 % ztráty lesa, uvnitř domorodých území jen 5 %.', easy: 'Vyděl 87,5 číslem 5.', q: 'Kolikrát víc lesa zmizelo mimo tato území než uvnitř domorodých?', min: 0, max: 50, step: 0.5, unit: '×', ans: 17.5, tol: 2.5, fb: '87,5 ÷ 5 = 17,5krát (výpočet podle RAISG).', why: 'Co z toho čísla podle tebe plyne? Jedna věta.' },
    { k: 'quiz', l: 'lide', txt: 'Úřední („titulovaná“) domorodá území mají o třetinu až polovinu nižší odlesňování než podobné lesy.', easy: 'Kdo má jistotu, že les zůstane jeho, má důvod ho hlídat.', q: 'Proč asi?', o: [['Jistota, že půda patří komunitě, a hlídky, které les střeží.', 1, 'Ano. Kdo má jistotu, že les zůstane jeho, má důvod ho hlídat.'], ['V úředních územích prší víc, a tak tam les hůř hoří.', 0, 'S deštěm to nesouvisí.'], ['Úřední území mají méně stromů, a tak je tam méně co kácet.', 0, 'Právě naopak, srovnávají se podobné lesy.']] }
  ],
  sum: ['Jen 5 % ztráty lesa bylo v domorodých územích, 87,5 % mimo chráněná území.', 'Práva k půdě chrání les, ale musí se vymáhat (Yanomamové a rtuť).', 'Mnoho léků má původ v rostlinách, třeba chinin.'],
  src: [['RAISG – odlesňování 2000–2018', 'https://www.raisg.org/en/download/technical-note-deforestation-in-the-amazon-2000-2018/'], ['FAO – domorodé národy chrání lesy', 'https://www.fao.org/newsroom/detail/New-report-shows-Indigenous-and-Tribal-Peoples-best-guardians\'-of-forests/en'], ['Reuters – stav nouze u Yanomamů (2023)', 'https://www.reuters.com/world/americas/brazil-declares-emergency-over-deaths-yanomami-children-malnutrition-2023-01-22/'], ['Fiocruz – rtuť u Yanomamů', 'https://fiocruz.br/en/news/2024/04/yanomamis-nine-villages-harassed-illegal-mining-are-contaminated-mercury'], ['Kew – chinovník', 'https://www.kew.org/plants/cinchona-tree']]
});

SVV.mission({
  id: 'eudr',
  ch: 4,
  t: 'Satelity, zákony a obchod',
  place: 'São José dos Campos · Brusel',
  lat: -23.2,
  lon: -45.9,
  lens: 'veda',
  icon: 'eye',
  light: { countries: ['Brazílie', 'Belgie'], r: 10 },
  nora: 'Prales ochrání jen zákaz. Jednou ho vyhlásíš a máš hotovo navždy.',
  steps: [
    { k: 'quiz', l: 'veda', txt: 'Brazilský ústav INPE sleduje kácení Amazonie satelity (systém PRODES) od roku 1988.', easy: 'Satelity ukázaly, kde se kácí, a úřady pak mohly zasáhnout.', q: 'Co pomohlo v letech 2004–2012 snížit kácení o 84 %?', o: [['Satelitní sledování, kontroly a tresty za nelegální kácení.', 1, 'Ano. Kácení kleslo z 27 772 km² (2004) na 4 571 km² ročně (2012).'], ['Výsadba nových stromů na místech, kde se dřív kácelo.', 0, 'Výsadba kácení nesníží. Pomohly satelity a vymáhání zákona.'], ['Turisté a dobrovolníci, kteří les hlídali přímo na místě.', 0, 'Hlavní byly satelity a vymáhání zákona.']], h: ['Jak poznat, kde se kácí?', 'Dívat se z vesmíru.', 'Satelity a pokuty.'], gain: 'satelity' },
    { k: 'order', mode: 'chain', l: 'historie', txt: 'Ochrana pralesa nejde rovně. Seřaď roky podle časové osy PRODES.', easy: 'Kácení nejdřív kleslo, pak znovu rostlo a v roce 2025 bylo nejnižší od začátku měření.', q: 'Seřaď události od nejstarší.', top: 'Nejdřív', bottom: 'Nejpozději', items: [['2004: vrchol kácení, 27 772 km²', 1], ['2012: 4 571 km², o 84 % méně', 2], ['2019–2022: kácení znovu roste', 3], ['2025: 5 731 km², nejméně od začátku měření (1988)', 4]], fb: 'Úspěch ochrany není trvalý: závisí na zákonech, penězích a politice.', h: ['Začni rokem 2004.', 'Po poklesu přišel nový růst.', 'Rok 2025 je na konci.'] },
    { k: 'quiz', l: 'ekonomika', txt: 'Nařízení EU proti odlesňování (EUDR) platí k prosinci 2026 od 30. 12. 2026 pro velké a střední firmy.', more: 'Pro mikro a malé firmy platí od 30. 6. 2027. Týká se dobytka, kakaa, kávy, palmového oleje, kaučuku, sóji a dřeva.', easy: 'Firmy musí dokázat, že zboží nepochází z půdy vykácené po roce 2020.', q: 'Co musí firmy podle EUDR doložit?', o: [['Že zboží nepochází z půdy odlesněné po 31. 12. 2020.', 1, 'Ano. Kakao z kapitoly 2 i hovězí z této kapitoly patří mezi sledované komodity.'], ['Že zboží bylo vyrobeno v některé zemi Evropské unie.', 0, 'Zákon řeší původ z lesa, ne zemi výroby.'], ['Že zboží přijelo lodí, a ne letadlem ani kamionem.', 0, 'Jde o to, odkud zboží pochází.']], h: ['O čem je zákon?', 'O lese a původu zboží.', 'Rozhodné datum je konec roku 2020.'], gain: 'eudr' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Kácení Amazonie kleslo z 27 772 km² (2004) na 4 571 km² ročně (2012).', easy: '4 571 je asi šestina z 27 772. O kolik procent je to méně?', q: 'O kolik procent kácení kleslo?', min: 0, max: 100, step: 1, unit: '%', ans: 84, tol: 5, fb: '1 − 4 571 ÷ 27 772 ≈ 0,84, tedy o 84 % (PRODES).', why: 'Jak jsi odhadoval{a}? Jedna věta.' },
    { k: 'quiz', l: 'priroda', txt: 'V roce 2024 ztratily tropy rekordních 6,7 mil. ha primárního lesa. Asi polovinu způsobily požáry.', more: 'Bylo to o 80 % víc než v roce 2023.', easy: 'Asi polovinu ztráty lesa v roce 2024 způsobily požáry.', q: 'Proč ztráta lesa rostla, i když se v Amazonii kácelo méně?', o: [['Sucho a požáry zasahují les, i když se kácí méně.', 1, 'Ano. Proto je důležité klima i ochrana proti ohni.'], ['Satelity v roce 2024 viděly víc, protože se zlepšily.', 0, 'Satelity fungovaly i dřív. Ztrátu způsobily hlavně požáry.'], ['EUDR začal platit a firmy rychle kácely do zásoby.', 0, 'EUDR v roce 2024 ještě neplatil.']] }
  ],
  sum: ['Satelity a kontroly snížily kácení o 84 % (2004–2012).', 'Úspěch není trvalý: 2019–2022 kácení rostlo, 2025 nejméně od roku 1988.', 'EUDR platí od 30. 12. 2026 (stav k prosinci 2026).'],
  src: [['INPE – PRODES 2025', 'https://www.gov.br/inpe/pt-br/assuntos/ultimas-noticias/sistema-do-inpe-aponta-5-731-km2-de-desmatamento-na-amazonia-em-2025'], ['INPE – PRODES 2024 (technická nota)', 'https://data.inpe.br/biomasbr/wp-content/uploads/sites/3/2025/07/Nota_tecnica_PRODES_2024_consolidada.pdf'], ['Evropská komise – EUDR', 'https://environment.ec.europa.eu/topics/forests/eu-deforestation-regulation-eudr_en'], ['Evropská komise – EUDR 11. 12. 2026', 'https://environment.ec.europa.eu/news/commission-opens-new-eudr-repositories-help-firms-prepare-2026-12-11_en'], ['WRI – ztráta lesa 2024', 'https://www.wri.org/news/release-global-forest-loss-shatters-records-2024-fueled-massive-fires']]
});
