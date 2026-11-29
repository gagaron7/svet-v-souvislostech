/* Obsah hry „Svět v souvislostech: Výprava“.
   Každá mise: kroky (otázka + vysvětlení), každý krok odkryje jeden pojem a jednu perspektivu (čočku).
   Nové mise se přidávají sem – stačí vyplnit "steps" a odstranit "stub: true". */
window.CONTENT = (function () {
  const LENSES = {
    priroda:   { n: 'Příroda',   e: '🌿', c: '#34c27a' },
    historie:  { n: 'Historie',  e: '🏛️', c: '#e0a43a' },
    lide:      { n: 'Lidé',      e: '🧑‍🤝‍🧑', c: '#ff7aa8' },
    ekonomika: { n: 'Ekonomika', e: '💰', c: '#4aa8ff' },
    kultura:   { n: 'Kultura',   e: '🎭', c: '#b48cff' },
    veda:      { n: 'Věda a technika', e: '🔬', c: '#2fd0d0' }
  };

  const CONTINENTS = {
    EU: { n: 'Evropa', c: '#7fb77e', lat: 52, lon: 14, fact: 'Evropa je druhý nejmenší kontinent, ale žije tu zhruba každý desátý člověk na Zemi. Leží tu i Česko – a obec Chýně kousek od Prahy.' },
    AS: { n: 'Asie', c: '#e6b35a', lat: 40, lon: 90, fact: 'Asie je největší a nejlidnatější kontinent – žije tu víc než polovina lidstva. Je tu nejvyšší hora světa Mount Everest.' },
    AF: { n: 'Afrika', c: '#d98a5b', lat: 5, lon: 20, fact: 'V Africe se podle vědců objevili první lidé našeho druhu. Je tu největší horká poušť – Sahara – a řeka Nil.' },
    NA: { n: 'Severní Amerika', c: '#8fb6d9', lat: 48, lon: -100, fact: 'K Severní Americe patří i Střední Amerika a Karibik. Patří k ní také Grónsko – největší ostrov světa.' },
    SA: { n: 'Jižní Amerika', c: '#9ccc65', lat: -15, lon: -60, fact: 'Jižní Ameriku protíná Amazonka, řeka s největším průtokem na světě, a obklopuje ji největší deštný prales.' },
    OC: { n: 'Austrálie a Oceánie', c: '#f0c86e', lat: -25, lon: 135, fact: 'Oceánie jsou tisíce ostrovů v Tichém oceánu. U Austrálie leží Velký bariérový útes, největší stavba vytvořená živými organismy.' },
    AN: { n: 'Antarktida', c: '#e8f1f8', lat: -82, lon: 0, fact: 'Antarktida je nejchladnější, nejsušší a největrnější kontinent. Její led ukrývá většinu sladké vody na Zemi.' },
    RU: { n: 'Rusko (Evropa i Asie)', c: '#b7c48a', lat: 60, lon: 90, fact: 'Rusko je největší stát světa a leží ve dvou kontinentech – v Evropě i v Asii. Hranici tvoří pohoří Ural.' }
  };

  /* Pojmy – uzly mapy souvislostí */
  const CONCEPTS = {
    // Kapitola 1 – Voda
    'reka-zivot':   { n: 'Řeka jako zdroj života', e: '🏞️', l: 'priroda', d: 'Kolem řek vznikaly první civilizace. Řeka dává vodu na pití i na pole, ryby a cestu pro lodě.' },
    'urodna-puda':  { n: 'Úrodné bahno', e: '🌾', l: 'historie', d: 'Záplavy Nilu přinášely černé úrodné bahno. Staří Egypťané podle něj nazývali svou zemi Kemet – Černá země.' },
    'prehrada':     { n: 'Přehrada', e: '🧱', l: 'veda', d: 'Přehrada zadrží vodu, vyrábí elektřinu a chrání před povodněmi. Zároveň ale mění řeku pod sebou – zadržuje i bahno a ryby.' },
    'sdilena-reka': { n: 'Sdílená řeka', e: '🤝', l: 'lide', d: 'Více než 300 řek a jezer na světě sdílí dva nebo více států. Aby nevznikaly spory, potřebují se dohodnout.' },
    'zavlazovani':  { n: 'Zavlažování', e: '💧', l: 'priroda', d: 'Přivádění vody na pole. Díky němu roste jídlo i v suchých oblastech, ale řekám a jezerům může vodu vzít.' },
    'bavlna':       { n: 'Bavlna', e: '👕', l: 'ekonomika', d: 'Rostlina, ze které se vyrábí látky na trička a džíny. Potřebuje hodně slunce a hodně vody.' },
    'ekokatastrofa':{ n: 'Ekologická katastrofa', e: '⚠️', l: 'lide', d: 'Velké poškození přírody, které dopadne i na lidi – na jejich zdraví, práci a domovy. Příklad: vysychání Aralského jezera.' },
    'obnova':       { n: 'Obnova přírody', e: '🌱', l: 'priroda', d: 'Příroda se umí zčásti vzpamatovat, když jí lidé pomohou. Severní Aral se díky hrázi Kokaral znovu zaplnil rybami.' },
    'sladka-voda':  { n: 'Vzácná sladká voda', e: '🚰', l: 'priroda', d: 'Jen asi 2,5 % vody na Zemi je sladká a většina z ní je zamrzlá v ledovcích. Zhruba 70 % sladké vody, kterou lidé odebírají, spotřebuje zemědělství.' },
    'virtualni-voda':{ n: 'Virtuální voda', e: '🍔', l: 'ekonomika', d: 'Voda „schovaná“ ve výrobku – ta, která se spotřebovala na jeho výrobu. Hamburger s hovězím potřebuje asi 2 400 litrů vody.' },
    'vodni-stopa':  { n: 'Vodní stopa', e: '👣', l: 'lide', d: 'Kolik vody spotřebuje člověk, rodina nebo stát – včetně vody schované v jídle a věcech, které kupují.' },
    'obchod-vodou': { n: 'Dovoz jídla = dovoz vody', e: '🚢', l: 'ekonomika', d: 'Země, kde je málo vody, mohou dovážet jídlo. Tím vlastně „dovážejí“ vodu, kterou by jinak musely spotřebovat na polích.' },
    // Kapitola 2 – Jídlo a obchod
    'tropicka-plodina': { n: 'Tropická plodina', e: '🌴', l: 'priroda', d: 'Plodiny jako kakao, banány nebo káva rostou jen v teplých a vlhkých oblastech blízko rovníku.' },
    'kolonie':      { n: 'Kolonie', e: '⛵', l: 'historie', d: 'Území ovládané cizí, často vzdálenou zemí. Evropské státy v minulosti ovládly velkou část světa a zakládaly tam plantáže pro své trhy.' },
    'hodnotovy-retezec': { n: 'Cesta výrobku', e: '🔗', l: 'ekonomika', d: 'Řetěz lidí a firem od pole až do obchodu: pěstitel, výkupce, doprava, továrna, obchod. Každý si vezme část ceny.' },
    'ferovy-obchod':{ n: 'Férový obchod', e: '⚖️', l: 'lide', d: 'Obchod, kde pěstitelé dostávají spravedlivou cenu a pracují v dobrých podmínkách – bez dětské práce. Pozná se třeba podle značky Fairtrade.' },
    'monokultura':  { n: 'Monokultura', e: '🍌', l: 'priroda', d: 'Velké pole nebo plantáž jediné plodiny. Je efektivní, ale zranitelná – jedna nemoc nebo škůdce může zničit všechno.' },
    'logistika':    { n: 'Chladná cesta', e: '❄️', l: 'veda', d: 'Banány se sklízejí zelené, plují lodí v chladu a dozrávají až v Evropě v dozrávárnách. Plánovat takovou cestu je logistika.' },
    'nadnarodni-firma': { n: 'Nadnárodní firma', e: '🏢', l: 'historie', d: 'Firma, která podniká v mnoha zemích. Může přinést práci, ale když má příliš velkou moc, může ovlivňovat i vlády.' },
    'rozmanitost':  { n: 'Rozmanitost', e: '🧺', l: 'ekonomika', d: 'Nesázet všechno na jednu kartu. Země i farmy s více plodinami a obory lépe zvládnou nemoc, sucho nebo pád cen.' },
    'kontejner':    { n: 'Kontejner', e: '📦', l: 'veda', d: 'Kovová krabice stejné velikosti, kterou v roce 1956 začal používat Malcolm McLean. Zlevnila dopravu a umožnila dnešní světový obchod.' },
    'mistni-produkt': { n: 'Místní produkt', e: '🥕', l: 'kultura', d: 'Jídlo vypěstované blízko – třeba cukr z české cukrové řepy nebo jablka z místního sadu.' },
    'globalizace':  { n: 'Globalizace', e: '🌐', l: 'ekonomika', d: 'Propojování světa obchodem, cestováním a informacemi. Tvoje snídaně pochází z několika kontinentů.' },
    'sezonnost':    { n: 'Sezónnost', e: '🍎', l: 'kultura', d: 'Jíst to, co právě dozrálo poblíž. Kratší cesta jídla znamená méně dopravy.' },
    // Kapitola 3 – Klima a ledovce
    'pevninsky-led':{ n: 'Pevninský led', e: '🧊', l: 'priroda', d: 'Ledovce na pevnině, například v Grónsku a Antarktidě. Když roztají, přidají do oceánu novou vodu a hladina stoupne.' },
    'ledove-jadro': { n: 'Ledové jádro', e: '🧪', l: 'veda', d: 'Dlouhý válec ledu vyvrtaný z ledovce. Bublinky vzduchu v něm vědcům prozradí, jaké bylo podnebí před tisíci lety.' },
    'sklenikovy-efekt': { n: 'Skleníkový efekt', e: '🌡️', l: 'veda', d: 'Plyny jako oxid uhličitý zadržují teplo u Země jako peřina. Lidé jich pálením uhlí, ropy a plynu přidali, a proto se Země oteplila o víc než 1 °C.' },
    'tradicni-zivot': { n: 'Tradiční způsob života', e: '🛷', l: 'kultura', d: 'Inuité v Grónsku tradičně lovili na mořském ledu. Když se mění příroda, mění se i jejich kultura a živobytí.' },
    'hladina-more': { n: 'Stoupající hladina moří', e: '🌊', l: 'priroda', d: 'Tající pevninský led a teplejší (a proto objemnější) voda zvedají hladinu oceánů. Ohrožuje to nízko položené ostrovy a pobřeží.' },
    'koralovy-utes':{ n: 'Korálový útes', e: '🪸', l: 'priroda', d: 'Útes, který stavějí drobní živočichové – korálnatci. Chrání pobřeží před vlnami a je domovem obrovského množství ryb.' },
    'hlas-malych':  { n: 'Hlas malých zemí', e: '📢', l: 'kultura', d: 'Malé státy se musí ozvat, aby je svět slyšel. Maledivská vláda proto v roce 2009 zasedala pod vodou.' },
    'klimaticka-spravedlnost': { n: 'Klimatická spravedlnost', e: '⚖️', l: 'lide', d: 'Myšlenka, že země, které vypustily nejvíc skleníkových plynů, by měly víc pomáhat těm, které změna klimatu nejvíc ohrožuje.' },
    'tektonika':    { n: 'Pohyb zemských desek', e: '🏔️', l: 'veda', d: 'Povrch Země tvoří desky, které se pomalu pohybují. Srážka indické a euroasijské desky vytvořila Himálaj.' },
    'vodarenska-vez': { n: 'Vodárenská věž Asie', e: '🗻', l: 'priroda', d: 'Ledovce a sníh Himálaje napájejí velké řeky. Na vodě z těchto hor závisí přes miliardu lidí.' },
    'prizpusobeni': { n: 'Přizpůsobení', e: '🧗', l: 'lide', d: 'Lidé se umí přizpůsobit náročnému prostředí – Šerpové například vysoké nadmořské výšce s řídkým vzduchem.' },
    'adaptace':     { n: 'Adaptace na změnu klimatu', e: '🛟', l: 'lide', d: 'Připravit se na změny, které už přicházejí: šetřit vodou, varovat před povodněmi, sázet stromy.' }
  };

  /* Souvislosti napříč misemi – objeví se, až hráč zná oba pojmy */
  const CROSS = [
    ['bavlna', 'vodni-stopa', 'Bavlněné tričko má vodní stopu kolem 2 500 litrů.'],
    ['zavlazovani', 'sladka-voda', 'Zemědělství spotřebuje nejvíc sladké vody, kterou lidé odebírají.'],
    ['sdilena-reka', 'obchod-vodou', 'Egypt patří k největším dovozcům obilí – šetří tím vodu z Nilu.'],
    ['monokultura', 'bavlna', 'Bavlna u Aralu i banány v Ekvádoru: obrovská pole jediné plodiny.'],
    ['kontejner', 'logistika', 'Chladírenské kontejnery vozí banány přes oceán.'],
    ['tropicka-plodina', 'globalizace', 'Bez světového obchodu by u nás nebyla čokoláda ani banány.'],
    ['hodnotovy-retezec', 'globalizace', 'Cesta výrobku často vede přes několik kontinentů.'],
    ['kolonie', 'nadnarodni-firma', 'Plantáže a velké firmy: kdo vlastní půdu, má moc.'],
    ['virtualni-voda', 'tropicka-plodina', 'Kakao patří k plodinám s velkou vodní stopou – kilogram čokolády skrývá tisíce litrů vody.'],
    ['mistni-produkt', 'sezonnost', 'Místní jídlo v sezóně cestuje nejkratší cestu.'],
    ['sladka-voda', 'pevninsky-led', 'Většina sladké vody na Zemi je zamrzlá v ledovcích.'],
    ['vodarenska-vez', 'reka-zivot', 'Řeky z hor živí pole a města v nížinách – stejně jako Nil v Egyptě.'],
    ['vodarenska-vez', 'sdilena-reka', 'Řeky z Himálaje tečou přes několik států, které se musí dohodnout.'],
    ['klimaticka-spravedlnost', 'ferovy-obchod', 'Obojí hledá spravedlnost mezi bohatými a chudými zeměmi.'],
    ['adaptace', 'obnova', 'Lidé umí škody napravovat i se na změny připravit.'],
    ['koralovy-utes', 'hladina-more', 'Zdravé útesy brzdí vlny a pomáhají chránit ostrovy před mořem.'],
    ['sklenikovy-efekt', 'kontejner', 'Lodní doprava spaluje palivo a přispívá ke skleníkovým plynům.'],
    ['prehrada', 'adaptace', 'Nádrže na vodu pomáhají přečkat sucha – ale mění řeky.'],
    ['ekokatastrofa', 'sklenikovy-efekt', 'Lidská činnost dokáže změnit krajinu i podnebí.'],
    ['tradicni-zivot', 'prizpusobeni', 'Inuité i Šerpové žijí v drsné přírodě díky tradičním znalostem.'],
    ['urodna-puda', 'monokultura', 'Půda potřebuje péči – když se pořád pěstuje jedna plodina, slábne.']
  ];

  /* Kapitoly (≈ 2 vyučovací hodiny na kapitolu) */
  const CHAPTERS = [
    { id: 1, n: 'Voda – zdroj všeho', e: '💧', c: '#3aa0ff', code: '2ice97',
      checkpoint: { t: 'Komu patří voda?', q: ['Má Etiopie právo postavit přehradu, i když se Egypt bojí o vodu? Jak by vypadala férová dohoda?', 'Kdo nese odpovědnost za vysychání Aralského jezera – a dá se to napravit?', 'Kde se v tvém obědě skrývá nejvíc virtuální vody?'] },
      sources: ['UN-Water – Transboundary waters (unwater.org)', 'FAO AQUASTAT – využití vody v zemědělství (fao.org)', 'Water Footprint Network – vodní stopa potravin (waterfootprint.org)', 'USGS – Where is Earth’s water? (usgs.gov)', 'NASA Earth Observatory – The Shrinking Aral Sea', 'UNESCO – Nubijské památky, záchrana Abú Simbel'] },
    { id: 2, n: 'Jídlo a světový obchod', e: '🍫', c: '#c47a3a', code: '2zndva',
      checkpoint: { t: 'Kdo všechno stojí za tvou snídaní?', q: ['Kolik lidí a zemí se podílí na jedné tabulce čokolády?', 'Je férové, že pěstitel dostane z ceny nejméně? Co by se dalo změnit?', 'Kdy dává smysl kupovat místní jídlo a kdy dovozové?'] },
      sources: ['ICCO – Mezinárodní organizace pro kakao (icco.org)', 'FAO – statistiky produkce plodin (FAOSTAT)', 'UNCTAD – Review of Maritime Transport', 'Fairtrade International (fairtrade.net)', 'ILO – Mezinárodní organizace práce, dětská práce'] },
    { id: 3, n: 'Klima a ledovce', e: '🧊', c: '#5fd0e6', code: '1ovvtwr',
      checkpoint: { t: 'Kdo za změnu klimatu může a kdo ji odnese?', q: ['Proč tání ledu v Grónsku ohrožuje Maledivy na druhém konci světa?', 'Co je klimatická spravedlnost? Souhlasíš s ní?', 'Na co se může připravit naše obec?'] },
      sources: ['NASA – Climate Change: Vital Signs (climate.nasa.gov)', 'NSIDC – Národní datové centrum pro sníh a led (nsidc.org)', 'IPCC – shrnutí pro politiky (ipcc.ch)', 'ICIMOD – Himálajské ledovce (icimod.org)', 'OSN – Maledivy a stoupání hladiny moří'] },
    { id: 4, n: 'Pralesy a lidé', e: '🌳', c: '#2fae5a', code: '19h0x0a',
      checkpoint: { t: 'Komu patří prales?', q: ['Jak souvisí hamburger v Evropě s pralesem v Brazílii?', 'Proč jsou území původních obyvatel často nejlépe chráněným lesem?'] },
      sources: ['FAO – Global Forest Resources Assessment', 'WWF – Amazonie', 'Survival International – původní národy'] },
    { id: 5, n: 'Oceány a plasty', e: '🐋', c: '#2c6fd6', code: '6z6k1y',
      checkpoint: { t: 'Kam odplave tvůj odpad?', q: ['Proč je plast v oceánu problém i pro nás?', 'Co můžeme udělat ve škole a v obci?'] },
      sources: ['UNEP – znečištění plasty', 'NOAA – Marine Debris Program', 'EKO-KOM – třídění odpadu v ČR'] },
    { id: 6, n: 'Energie a suroviny', e: '🔋', c: '#f0b429', code: 'axa928',
      checkpoint: { t: 'Co je uvnitř tvého mobilu?', q: ['Odkud pocházejí suroviny pro telefony a baterie?', 'Proč je recyklace elektroniky důležitá?'] },
      sources: ['USGS – Mineral Commodity Summaries', 'Mezinárodní energetická agentura (iea.org)', 'ERÚ – energetika v ČR'] },
    { id: 7, n: 'Města, migrace a kultury', e: '🏙️', c: '#e05d8a', code: '67clit',
      checkpoint: { t: 'Proč lidé odcházejí a jak spolu žijeme?', q: ['Proč se lidé stěhují do měst nebo do jiných zemí?', 'Co nás spojuje, i když máme různé kultury a náboženství?'] },
      sources: ['OSN – World Urbanization Prospects', 'UNHCR – uprchlíci a migrace', 'ČSÚ – obyvatelstvo'] },
    { id: 8, n: 'Česko ve světě – finále', e: '🇨🇿', c: '#c43b3b', code: '',
      checkpoint: { t: 'Velká mapa souvislostí', q: ['Které souvislosti z celého pololetí tě nejvíc překvapily?', 'Jak je Chýně propojená se světem?'] },
      sources: ['ČSÚ – Statistická ročenka', 'Český hydrometeorologický ústav (chmi.cz)'] }
  ];

  const M = [];
  const add = (m) => M.push(m);

  /* ---------------- KAPITOLA 1: VODA ---------------- */
  add({ id: 'nil', ch: 1, t: 'Nil – řeka, která stvořila civilizaci', place: 'Egypt, údolí Nilu', lat: 25.7, lon: 32.6, k: 'AF', e: '🏺',
    intro: 'Letíš nad Saharou. Všude kolem je písek – a najednou se pod tebou objeví úzký zelený pruh. To je Nil.',
    steps: [
      { l: 'priroda', txt: 'Nil je jedna z nejdelších řek světa – měří zhruba 6 600 km a jeho povodí zasahuje do 11 zemí. Egypt je přitom skoro celý poušť.',
        q: 'Kde podle tebe žije většina obyvatel Egypta?',
        o: [['Rovnoměrně po celé zemi', 0, 'V poušti by to bylo těžké – bez vody nevyroste jídlo.'],
            ['Podél Nilu a v jeho deltě u moře', 1, 'Přesně! Naprostá většina Egypťanů žije na úzkém pásu podél řeky a v deltě – tedy jen na malé části území své země.'],
            ['Hlavně vysoko v horách', 0, 'Egypt nemá mnoho hor a v těch, které má, je sucho. Lidé táhnou tam, kde je voda.']],
        gain: 'reka-zivot' },
      { l: 'historie', txt: 'Před stavbou velkých přehrad se Nil každé léto rozlil. Voda přinesla z dalekých hor černé bahno. Staří Egypťané podle záplav dělili rok na tři období: záplavy, setí a sklizeň.',
        q: 'Proč byly každoroční záplavy pro staré Egypťany dobrou zprávou?',
        o: [['Voda odplavila nepřátele', 0, 'Kdepak. Záplavy byly důležité hlavně pro jídlo.'],
            ['Bahno pole zavlažilo a pohnojilo', 1, 'Ano! Bez záplav by v poušti nevyrostlo obilí – a bez obilí by nevznikla jedna z nejstarších civilizací světa. Egypťané své zemi říkali Kemet – „Černá země“ – podle barvy bahna.'],
            ['Lidé se mohli koupat', 0, 'Koupat se mohli i jindy. Záplavy přinášely něco mnohem cennějšího.']],
        gain: 'urodna-puda' },
      { l: 'veda', type: 'volba', txt: 'V roce 1970 Egypt dokončil Asuánskou přehradu. Zastavila záplavy, vyrábí elektřinu a pole se dají zavlažovat celý rok. Jenže úrodné bahno teď zůstává v nádrži. A kvůli nádrži musely být rozřezány a přestěhovány výš i starověké chrámy Abú Simbel – pomáhal s tím celý svět přes UNESCO.',
        q: 'Jsi egyptský zemědělec a bahno už nepřichází. Co uděláš?',
        o: [['Koupím umělá hnojiva', 1, 'Tak to udělala většina farmářů. Úroda zůstala, ale hnojiva stojí peníze a část z nich se splaví do vody.'],
            ['Budu sklízet víckrát za rok díky zavlažování', 1, 'Díky stálé vodě to jde – to je velká výhoda přehrady. Půda bez bahna ale potřebuje víc péče.'],
            ['Odstěhuji se do města', 1, 'Mnoho lidí odešlo do měst, třeba do Káhiry. I to je souvislost: změna v přírodě mění, kde a jak lidé žijí.']],
        gain: 'prehrada' },
      { l: 'lide', txt: 'Nil nepatří jen Egyptu. Modrý Nil pramení v Etiopii, která na něm postavila obrovskou přehradu, aby měla elektřinu pro miliony lidí bez proudu. Egypt se bojí, že k němu doteče méně vody.',
        q: 'Co je nejlepší cesta, když o jednu řeku stojí víc zemí?',
        o: [['Kdo je na řece výš, ten rozhoduje', 0, 'To by vedlo ke sporům – země po proudu by mohly zůstat bez vody.'],
            ['Dohoda, jak vodu sdílet – třeba jak rychle plnit nádrž', 1, 'Ano. Sdílené řeky potřebují dohody. Na světě je přes 300 řek a jezer, které sdílí dva nebo více států.'],
            ['Postavit ještě víc přehrad', 0, 'Další přehrady by spor spíš zhoršily. Potřeba je domluva.']],
        gain: 'sdilena-reka' }
    ],
    link: { a: 'urodna-puda', b: 'prehrada', q: 'Jak spolu souvisí Asuánská přehrada a úrodnost egyptských polí?',
      o: [['Přehrada zadržuje bahno, které dřív pole hnojilo', 1], ['Přehrada vyrábí nové bahno', 0], ['Nijak spolu nesouvisí', 0]] },
    links: [['reka-zivot', 'urodna-puda', 'Řeka přináší vodu i živiny'], ['urodna-puda', 'prehrada', 'Přehrada zadržuje bahno'], ['prehrada', 'sdilena-reka', 'Přehrada nahoře mění vodu pro sousedy dole'], ['reka-zivot', 'sdilena-reka', 'Jedna řeka, mnoho zemí']],
    sum: ['Egypt existuje díky Nilu – lidé žijí tam, kde je voda.', 'Přehrada přinesla elektřinu i stálou vodu, ale vzala polím bahno.', 'Sdílená řeka vyžaduje dohodu mezi státy.'] });

  add({ id: 'aral', ch: 1, t: 'Aralské jezero – moře, které zmizelo', place: 'Kazachstán a Uzbekistán', lat: 45, lon: 60, k: 'AS', e: '🚢',
    intro: 'Jsi ve městě Mujnak v Uzbekistánu. Kdysi to byl rybářský přístav. Dnes tu stojí rezavé lodě – uprostřed pouště.',
    steps: [
      { l: 'priroda', txt: 'Aralské jezero bývalo čtvrtým největším jezerem světa. Napájely ho dvě velké řeky – Amudarja a Syrdarja.',
        q: 'Lodě stojí v poušti. Co se asi stalo?',
        o: [['Lodě sem přivezli turisté jako atrakci', 0, 'Ne – lodě tu kdysi opravdu plavaly. Voda odešla.'],
            ['Voda z řek se začala odvádět jinam, a jezero vysychalo', 1, 'Ano. Od 60. let 20. století se voda z obou řek odváděla kanály na pole. Do jezera jí dotékalo čím dál méně.'],
            ['Jezero zamrzlo a led odnesl vítr', 0, 'Zima tu sice bývá, ale jezero by po zimě zase roztálo.']],
        gain: 'zavlazovani' },
      { l: 'historie', txt: 'Oblast tehdy patřila Sovětskému svazu. Plánovači rozhodli, že poušť promění v obří pole bavlny – „bílého zlata“. Bavlna potřebuje hodně slunce a hodně vody.',
        q: 'Proč zrovna bavlna?',
        o: [['Protože skoro nepotřebuje vodu', 0, 'Naopak – bavlna patří k plodinám, které spotřebují hodně vody.'],
            ['Dala se výhodně prodat a vyrobit z ní látky', 1, 'Přesně. Bavlna přinášela peníze. Zaplatilo za to ale jezero.'],
            ['Protože se dá jíst', 0, 'Bavlna se pěstuje kvůli vláknům na látky, ne jako jídlo.']],
        gain: 'bavlna' },
      { l: 'lide', txt: 'Jezero se zmenšilo zhruba o 90 %. Ryby vymřely a rybáři přišli o práci. Z vyschlého dna zvedá vítr prach se solí a zbytky chemikálií z polí.',
        q: 'Jaké dopady to mělo na lidi? Vyber nejúplnější odpověď.',
        o: [['Jen to, že nejsou ryby', 0, 'Ryby jsou jen začátek řetězu. Zkus to znovu.'],
            ['Ztráta práce, horší zdraví i drsnější počasí', 1, 'Ano – je to řetěz souvislostí. Bez velkého jezera jsou léta teplejší a zimy studenější, prach škodí plicím a mnoho lidí odešlo.'],
            ['Žádné – jezero bylo od lidí daleko', 0, 'Kolem jezera žily statisíce lidí. Dopady byly velké.']],
        gain: 'ekokatastrofa' },
      { l: 'priroda', txt: 'V roce 2005 postavil Kazachstán hráz Kokaral. Ta oddělila severní část jezera, ve které se začala hromadit voda ze Syrdarji.',
        q: 'Co se podle tebe stalo v Severním Aralu?',
        o: [['Nic – už bylo pozdě', 0, 'Dobrá zpráva: pozdě nebylo. Zkus jinou odpověď.'],
            ['Hladina stoupla a ryby i rybáři se vrátili', 1, 'Ano! Severní Aral se částečně vzpamatoval. Velké chyby se dají aspoň zčásti napravit. Jižní část ale zůstává z velké části vyschlá.'],
            ['Celé jezero se znovu zaplnilo', 0, 'Ne celé – jižní a největší část zůstává z velké části vyschlá.']],
        gain: 'obnova' }
    ],
    link: { a: 'bavlna', b: 'zavlazovani', q: 'Jak souvisí tričko ve tvé skříni s Aralským jezerem?',
      o: [['Bavlna potřebuje hodně vody – zavlažování bavlníkových polí vysušilo jezero', 1], ['Trička se vyrábějí z ryb z jezera', 0], ['Nijak, tričko je z Česka', 0]] },
    links: [['zavlazovani', 'bavlna', 'Pole bavlny potřebovala vodu z řek'], ['zavlazovani', 'ekokatastrofa', 'Odebraná voda chyběla jezeru'], ['ekokatastrofa', 'obnova', 'Hráz Kokaral pomohla severní části']],
    sum: ['Voda z řek šla na pole bavlny a jezero vysychalo.', 'Ztráta jezera zasáhla práci, zdraví i počasí.', 'Hráz Kokaral ukazuje, že přírodě se dá pomoci.'] });

  add({ id: 'virtualni-voda', ch: 1, t: 'Kolik vody sníš? Virtuální voda', place: 'Tvoje kuchyně, Chýně', lat: 50.06, lon: 14.23, k: 'EU', e: '🍽️',
    intro: 'Napiješ se ze sklenice – to jsou asi 2 decilitry. Jenže kolik vody je schované v jídle, které sníš k obědu?',
    steps: [
      { l: 'priroda', txt: 'Na Zemi je spousta vody, ale jen asi 2,5 % je sladká. A většina sladké vody je zamrzlá v ledovcích a sněhu.',
        q: 'Na co lidé spotřebují nejvíc sladké vody, kterou odeberou z řek a podzemí?',
        o: [['Na pití', 0, 'Pití je nejdůležitější, ale je to jen malá část.'],
            ['Na zemědělství – pěstování jídla', 1, 'Ano, zhruba 70 %. Většina vody, kterou lidé odeberou, zalévá pole.'],
            ['Na mytí aut', 0, 'To je jen kapka v moři.']],
        gain: 'sladka-voda' },
      { l: 'ekonomika', txt: 'Vodě, která se spotřebovala na výrobu jídla nebo věci, se říká virtuální voda. Nevidíš ji, ale je ve výrobku „schovaná“.',
        q: 'Která z těchto věcí potřebovala k výrobě nejvíc vody?',
        o: [['1 jablko', 0, 'Jablko potřebuje asi 125 litrů. To není málo – ale jedna věc je mnohem „žíznivější“.'],
            ['1 šálek kávy', 0, 'Šálek kávy potřebuje asi 130 litrů – hlavně na pěstování kávovníku.'],
            ['1 hamburger s hovězím', 1, 'Ano – asi 2 400 litrů! Krávy jedí krmivo, které se musí vypěstovat, a pijí vodu celý život.']],
        gain: 'virtualni-voda' },
      { l: 'lide', type: 'volba', txt: 'Bavlněné tričko potřebuje k výrobě zhruba 2 500 litrů vody – často v zemích, kde vody není nazbyt. A asi třetina jídla na světě se ztratí nebo vyhodí.',
        q: 'Co můžeš udělat ty?',
        o: [['Nosit oblečení déle, opravovat ho a měnit s kamarády', 1, 'Výborně – každé tričko, které se nemusí vyrobit, šetří tisíce litrů vody.'],
            ['Neplýtvat jídlem', 1, 'Ano! Vyhozené jídlo = vyhozená virtuální voda.'],
            ['Zavírat kohoutek při čištění zubů', 1, 'Dobrý zvyk! Ale pozor – v jídle a oblečení je schováno mnohem víc vody než v kohoutku.']],
        gain: 'vodni-stopa' },
      { l: 'ekonomika', txt: 'Země, kde je málo vody, někdy dovážejí jídlo, aby nemusely tolik zavlažovat.',
        q: 'Proč může být pro pouštní zemi výhodné dovážet obilí?',
        o: [['Protože obilí roste nejlépe v poušti', 0, 'V poušti roste obilí jen s velkým zavlažováním.'],
            ['Ušetří tím svou vzácnou vodu', 1, 'Ano – s obilím vlastně „dovezou“ i vodu, která byla potřeba k jeho vypěstování.'],
            ['Protože dovoz nic nestojí', 0, 'Dovoz stojí peníze. Výhoda je jinde.']],
        gain: 'obchod-vodou' }
    ],
    link: { a: 'sladka-voda', b: 'virtualni-voda', q: 'Proč je důležité znát virtuální vodu, když je sladké vody tak málo?',
      o: [['Ukazuje, kde se ve skutečnosti spotřebuje nejvíc vody – v jídle a výrobcích', 1], ['Protože virtuální voda je slaná', 0], ['Protože ji můžeme pít', 0]] },
    links: [['sladka-voda', 'virtualni-voda', 'Většina vody se skrývá v jídle'], ['virtualni-voda', 'vodni-stopa', 'Naše nákupy = naše vodní stopa'], ['virtualni-voda', 'obchod-vodou', 'S jídlem se „vozí“ i voda']],
    sum: ['Sladké vody je jen asi 2,5 % a většinu spotřebuje zemědělství.', 'V jídle a věcech je schovaná virtuální voda.', 'Svými nákupy ovlivňuješ vodu na druhém konci světa.'] });

  /* ---------------- KAPITOLA 2: JÍDLO A OBCHOD ---------------- */
  add({ id: 'kakao', ch: 2, t: 'Cesta čokolády', place: 'Pobřeží slonoviny', lat: 6.8, lon: -5.3, k: 'AF', e: '🍫',
    intro: 'Rozbalíš čokoládu. Než se k tobě dostala, urazila tisíce kilometrů. Vydej se tam, kde roste kakao.',
    steps: [
      { l: 'priroda', txt: 'Kakaovník roste jen v teplých a vlhkých oblastech blízko rovníku. Jeho plody rostou přímo na kmeni a uvnitř jsou boby obalené sladkou dužinou.',
        q: 'Kde se dnes pěstuje nejvíc kakaa?',
        o: [['V západní Africe – hlavně v Pobřeží slonoviny a Ghaně', 1, 'Ano, tyto dvě země dohromady vypěstují víc než polovinu kakaa na světě.'],
            ['V Česku', 0, 'U nás je na kakaovník moc zima – potřebuje tropy.'],
            ['Na Sibiři', 0, 'Tam je na kakaovník ještě větší zima než u nás.']],
        gain: 'tropicka-plodina' },
      { l: 'historie', txt: 'Kakaovník původně pochází z Ameriky. Mayové a Aztékové z něj připravovali hořký nápoj a Aztékové používali kakaové boby dokonce jako peníze.',
        q: 'Jak se kakao dostalo do Afriky?',
        o: [['Rostlo tam odjakživa', 0, 'Kakaovník pochází z Ameriky – do Afriky ho museli dovézt lidé.'],
            ['Přivezli ho Evropané v době kolonií a zakládali plantáže', 1, 'Ano. V 19. a 20. století ovládaly evropské státy velkou část Afriky a zakládaly tam plantáže plodin pro evropské trhy.'],
            ['Semena přenesli ptáci přes oceán', 0, 'Atlantský oceán je pro ptáky s boby příliš daleko.']],
        gain: 'kolonie' },
      { l: 'ekonomika', txt: 'Pěstitel prodá boby výkupci. Ty se pak lodí dopraví do Evropy, kde se v továrně zpracují na čokoládu, zabalí a dovezou do obchodu.',
        q: 'Kdo podle tebe dostane z ceny tabulky čokolády nejmenší díl?',
        o: [['Obchod, kde čokoládu koupíš', 0, 'Obchody si berou poměrně velký díl. Nejméně dostane někdo jiný.'],
            ['Pěstitel kakaa', 1, 'Bohužel ano. Pěstitelé dostanou jen malý zlomek ceny – většina zůstane výrobcům, obchodům a dopravě.'],
            ['Továrna na čokoládu', 0, 'Výrobci čokolády patří k těm, kdo vydělají nejvíc.']],
        gain: 'hodnotovy-retezec' },
      { l: 'lide', type: 'volba', txt: 'Na některých kakaových farmách musí kvůli chudobě pomáhat i děti – místo toho, aby chodily do školy. Organizace, státy i firmy se to snaží změnit.',
        q: 'Co by podle tebe pomohlo nejvíc?',
        o: [['Férová cena pro pěstitele (např. značka Fairtrade)', 1, 'Když rodina vydělá dost, děti nemusí pracovat a můžou do školy.'],
            ['Kontroly farem a víc škol na venkově', 1, 'Ano – kontroly i dostupné školy pomáhají. Nejlépe funguje kombinace.'],
            ['Kupovat čokoládu s ověřeným původem', 1, 'I ty jako zákazník můžeš svým nákupem dát firmám signál.']],
        gain: 'ferovy-obchod' }
    ],
    link: { a: 'kolonie', b: 'tropicka-plodina', q: 'Proč se kakao z Ameriky pěstuje hlavně v Africe?',
      o: [['Koloniální státy zakládaly plantáže v podobném tropickém podnebí', 1], ['Protože v Americe kakao vyhynulo', 0], ['Protože Afrika je studená', 0]] },
    links: [['tropicka-plodina', 'kolonie', 'Plantáže v tropech zakládaly kolonie'], ['hodnotovy-retezec', 'ferovy-obchod', 'Férová cena pro první článek řetězu'], ['tropicka-plodina', 'hodnotovy-retezec', 'Z tropů až do obchodu']],
    sum: ['Kakao pochází z Ameriky, dnes roste hlavně v západní Africe.', 'Cestu do Afriky mu otevřely kolonie.', 'Pěstitel dostane nejmenší díl – férový obchod to chce změnit.'] });

  add({ id: 'banan', ch: 2, t: 'Banán – ovoce, které cestuje', place: 'Ekvádor', lat: -1.5, lon: -79.5, k: 'SA', e: '🍌',
    intro: 'Banán je jedno z nejoblíbenějších ovocí v Česku – a přitom u nás vůbec neroste. Letíš do Ekvádoru, největšího vývozce banánů na světě.',
    steps: [
      { l: 'priroda', txt: 'Banánovník není strom, ale obří bylina. Většina banánů v obchodech patří k jediné odrůdě – Cavendish. Rostliny jsou si skoro identické, protože se množí odnožemi.',
        q: 'Proč je riskantní pěstovat všude jedinou odrůdu?',
        o: [['Jedna nemoc může zničit všechny rostliny najednou', 1, 'Ano. Přesně to se stalo v polovině 20. století odrůdě Gros Michel, kterou zničila Panamská choroba. Dnes ohrožuje nová forma té nemoci i Cavendish.'],
            ['Banány pak chutnají moc sladce', 0, 'Chuť není ten problém. Jde o zranitelnost.'],
            ['Riskantní to vůbec není', 0, 'Je – když jsou všechny rostliny stejné, mají i stejné slabiny.']],
        gain: 'monokultura' },
      { l: 'veda', txt: 'Banány se trhají zelené a plují lodí v chladu kolem 13 °C. V Evropě pak dozrávají ve speciálních dozrávárnách.',
        q: 'Proč se banány netrhají zralé?',
        o: [['Zelené jsou těžší, takže se víc vydělá', 0, 'O váhu nejde. Rozhoduje čas.'],
            ['Cesta trvá dlouho – zralé by se cestou zkazily', 1, 'Ano. Cesta lodí z Jižní Ameriky do Evropy trvá zhruba dva až tři týdny.'],
            ['Protože zralé banány neplavou', 0, 'Banány jedou v kontejnerech, ne po vodě. Rozhoduje čas.']],
        gain: 'logistika' },
      { l: 'historie', txt: 'Na začátku 20. století vlastnily americké ovocné firmy v některých zemích Střední Ameriky obrovské plantáže, železnice i přístavy. Měly takovou moc, že ovlivňovaly i vlády. Těmto státům se posměšně říkalo „banánové republiky“.',
        q: 'Co je na tom problematické?',
        o: [['Firma tak může mít větší moc než lidé, kteří v zemi žijí', 1, 'Přesně. Když o zemi rozhoduje firma kvůli zisku, hlas obyvatel se ztrácí.'],
            ['Nic, firmy přinesly banány', 0, 'Firmy přinesly i práci – ale jejich moc byla příliš velká.'],
            ['Že banány byly moc levné', 0, 'Cena není jádro problému. Jde o moc.']],
        gain: 'nadnarodni-firma' },
      { l: 'ekonomika', type: 'volba', txt: 'V Ekvádoru se banány živí velké množství rodin. Když ale ceny banánů spadnou nebo přijde nemoc, celá země to pocítí.',
        q: 'Jsi ministr nebo ministryně zemědělství Ekvádoru. Co uděláš?',
        o: [['Podpořím pěstování dalších plodin, třeba kakaa a kávy', 1, 'Rozmanitost chrání zemi před nemocemi i pádem cen.'],
            ['Podpořím turistiku a jiná odvětví', 1, 'Ekvádor má třeba Galapágy a Andy. Víc oborů = menší závislost.'],
            ['Budeme pěstovat ještě víc banánů', 1, 'Krátkodobě to přinese peníze, ale riziko roste – všechna vejce v jednom košíku.']],
        gain: 'rozmanitost' }
    ],
    link: { a: 'monokultura', b: 'rozmanitost', q: 'Jak spolu souvisí monokultura a rozmanitost?',
      o: [['Rozmanitost chrání před riziky, kterým je monokultura vystavená', 1], ['Jsou to dvě slova pro totéž', 0], ['Monokultura je druh rozmanitosti', 0]] },
    links: [['monokultura', 'rozmanitost', 'Víc druhů = menší riziko'], ['logistika', 'monokultura', 'Stejné banány se dobře skladují a převážejí'], ['nadnarodni-firma', 'monokultura', 'Obří plantáže velkých firem']],
    sum: ['Skoro všechny banány v obchodech jsou jedna odrůda – je to zranitelné.', 'Banány cestují zelené a dozrávají až v Evropě.', 'Velké firmy měly kdysi větší moc než vlády.'] });

  add({ id: 'snidane', ch: 2, t: 'Snídaně ze čtyř kontinentů', place: 'Přístav Hamburk, Německo', lat: 53.55, lon: 9.97, k: 'EU', e: '📦',
    intro: 'Tvoje snídaně: kakao, banán, chléb s máslem a čaj s cukrem. Spousta zboží pro Česko připlouvá do přístavu Hamburk a odtud pokračuje vlakem nebo kamionem.',
    steps: [
      { l: 'veda', txt: 'V roce 1956 začal Američan Malcolm McLean vozit zboží v kovových krabicích stejné velikosti – kontejnerech.',
        q: 'Proč kontejner změnil celý svět?',
        o: [['Nakládání bylo rychlejší a doprava mnohem levnější', 1, 'Ano. Jeřáb přeloží kontejner z lodi na vlak nebo kamion za pár minut. Dnes se po moři přepraví zhruba 80 % zboží světového obchodu.'],
            ['Protože kontejnery jsou hezky barevné', 0, 'Barevné jsou, ale to svět nezměnilo.'],
            ['Protože v něm zboží nemusí mít obal', 0, 'Zboží uvnitř obaly má. Výhoda je jinde.']],
        gain: 'kontejner' },
      { l: 'kultura', txt: 'Cukr může být z cukrové třtiny z tropů, nebo z cukrové řepy, která roste i u nás.',
        q: 'Z čeho se vyrábí cukr v Česku?',
        o: [['Z cukrové třtiny z českých polí', 0, 'Třtina potřebuje tropické teplo – u nás neroste.'],
            ['Z cukrové řepy z českých polí', 1, 'Ano! Česko má dlouhou tradici pěstování řepy a cukrovarů.'],
            ['Z kakaa', 0, 'Kakao je hořké – cukr se do čokolády naopak přidává.']],
        gain: 'mistni-produkt' },
      { l: 'ekonomika', txt: 'Čaj se pěstuje hlavně v Asii a Africe – největšími pěstiteli jsou Čína, Indie a Keňa. Káva nejčastěji pochází z Brazílie.',
        q: 'Proč si nemůžeme všechno vypěstovat doma?',
        o: [['Každé místo má jiné podnebí a půdu, proto spolu země obchodují', 1, 'Přesně. Obchodem se svět propojuje – tomu se říká globalizace.'],
            ['Protože je to zakázané', 0, 'Zakázané to není – čaj ale v našem podnebí venku dobře neroste.'],
            ['Protože Češi neumí pěstovat', 0, 'Umí! Pěstujeme obilí, řepu, jablka, chmel… Jen ne tropické plodiny.']],
        gain: 'globalizace' },
      { l: 'kultura', type: 'volba', txt: 'Banán z Ekvádoru urazil do Česka přes 10 000 km. Jablko z místního sadu jen pár kilometrů.',
        q: 'Co si dáš ke svačině?',
        o: [['Jablko z místního sadu', 1, 'Krátká cesta, méně dopravy a podpora místních pěstitelů.'],
            ['Banán', 1, 'Banán je skvělá svačina – a teď víš, kolik lidí a kilometrů za ním stojí.'],
            ['Podle sezóny – místní ovoce, když dozraje, a dovozové jako zpestření', 1, 'Chytré! Tomu se říká jíst sezónně.']],
        gain: 'sezonnost' }
    ],
    link: { a: 'kontejner', b: 'globalizace', q: 'Jak kontejner souvisí s tím, že máš na snídani jídlo ze čtyř kontinentů?',
      o: [['Levná a rychlá doprava v kontejnerech umožnila světový obchod', 1], ['Kontejnery se vyrábějí z kakaa', 0], ['Nesouvisí, jídlo se vozí letadly', 0]] },
    links: [['kontejner', 'globalizace', 'Levná doprava propojila svět'], ['mistni-produkt', 'globalizace', 'Místní i dovozové jídlo na jednom stole'], ['sezonnost', 'mistni-produkt', 'Místní jídlo v sezóně']],
    sum: ['Kontejner zlevnil dopravu a propojil svět.', 'Některé jídlo vypěstujeme doma, jiné jen v tropech.', 'Výběrem svačiny rozhoduješ o délce cesty jídla.'] });

  /* ---------------- KAPITOLA 3: KLIMA A LEDOVCE ---------------- */
  add({ id: 'gronsko', ch: 3, t: 'Grónsko – led, který taje', place: 'Grónsko', lat: 72, lon: -40, k: 'NA', e: '🧊',
    intro: 'Přistáváš na největším ostrově světa. Skoro celý ho pokrývá led – místy silný přes 3 kilometry.',
    steps: [
      { l: 'priroda', txt: 'Kdyby roztál všechen led Grónska, hladina světových moří by stoupla zhruba o 7 metrů. Když ale roztaje led, který plave na moři, hladina se skoro nezmění.',
        q: 'Proč je v tom rozdíl?',
        o: [['Led na pevnině přidá do oceánu novou vodu, mořský led už v moři plave', 1, 'Přesně – jako kostka ledu ve sklenici: když roztaje, sklenice nepřeteče. Když ale do sklenice přidáš led ze stolu, hladina stoupne.'],
            ['Mořský led je slaný, a proto neroztaje', 0, 'Mořský led taje taky. Rozdíl je v tom, kde led leží.'],
            ['Žádný rozdíl není', 0, 'Rozdíl je – a velký. Zkus si představit sklenici s ledem.']],
        gain: 'pevninsky-led' },
      { l: 'veda', txt: 'Vědci do ledu vrtají a vytahují dlouhé válce – ledová jádra. Jsou v nich uvězněné drobné bublinky vzduchu staré tisíce let.',
        q: 'Co se z ledových jader dá zjistit?',
        o: [['Jak se jmenovali první Vikingové v Grónsku', 0, 'To led neprozradí – na to jsou historické prameny.'],
            ['Jaké bylo kdysi podnebí a kolik bylo ve vzduchu oxidu uhličitého', 1, 'Ano. Led je jako archiv: vrstva po vrstvě ukazuje, jak se podnebí měnilo.'],
            ['Kolik ryb žilo v moři', 0, 'Bublinky obsahují vzduch, ne informace o rybách.']],
        gain: 'ledove-jadro' },
      { l: 'veda', txt: 'Oxid uhličitý a další skleníkové plyny zadržují teplo u Země jako peřina. Od doby, kdy lidé začali ve velkém pálit uhlí, ropu a plyn, jich ve vzduchu rychle přibývá.',
        q: 'Co se proto děje s průměrnou teplotou Země?',
        o: [['Klesá', 0, 'Víc „peřiny“ znamená víc tepla, ne méně.'],
            ['Stoupá – od 19. století už o víc než 1 °C', 1, 'Ano. Vypadá to jako málo, ale pro celou planetu je to hodně: tají ledovce, mění se srážky a častější jsou vlny veder.'],
            ['Nemění se', 0, 'Měření z celého světa ukazují, že se Země otepluje.']],
        gain: 'sklenikovy-efekt' },
      { l: 'kultura', txt: 'V Grónsku žijí Inuité. Tradičně lovili tuleně na mořském ledu a cestovali na psích spřeženích.',
        q: 'Jak jim změna klimatu mění život?',
        o: [['Mořský led je tenčí a nebezpečnější – mění se lov i cestování', 1, 'Ano. Tradiční znalosti o ledu, předávané po generace, přestávají někdy platit.'],
            ['Nijak, Inuité žijí ve městech', 0, 'Mnozí ano, ale i tam se mění příroda a s ní tradice.'],
            ['Mají víc tuleňů', 0, 'Spíš naopak – bez ledu je lov těžší.']],
        gain: 'tradicni-zivot' }
    ],
    link: { a: 'sklenikovy-efekt', b: 'pevninsky-led', q: 'Jak souvisí spalování uhlí a ropy s táním Grónska?',
      o: [['Skleníkové plyny oteplují Zemi a teplo rozpouští pevninský led', 1], ['Uhlí se těží pod ledem', 0], ['Nijak, led taje jen v létě', 0]] },
    links: [['sklenikovy-efekt', 'pevninsky-led', 'Teplo rozpouští led'], ['ledove-jadro', 'sklenikovy-efekt', 'Led je archiv podnebí'], ['pevninsky-led', 'tradicni-zivot', 'Mění se led, mění se život']],
    sum: ['Pevninský led zvedá hladinu moří, plovoucí skoro ne.', 'Ledová jádra jsou archiv podnebí.', 'Skleníkové plyny oteplují Zemi – i to mění život Inuitů.'] });

  add({ id: 'maledivy', ch: 3, t: 'Maledivy – ostrovy proti moři', place: 'Maledivy', lat: 3.2, lon: 73.2, k: 'AS', e: '🏝️',
    intro: 'Tyrkysové moře, bílý písek, korálové ostrůvky. Maledivy patří k nejníže položeným zemím světa.',
    steps: [
      { l: 'priroda', txt: 'Maledivy tvoří zhruba 1 200 malých ostrovů. Většina z nich leží jen asi metr nad mořem.',
        q: 'Co pro ně znamená stoupající hladina moře?',
        o: [['Víc pláží pro turisty', 0, 'Naopak – pláže a ostrovy ubývají.'],
            ['Hrozí zaplavení ostrovů a slaná voda v zásobách pitné vody', 1, 'Ano. Moře může zasolit podzemní vodu i půdu. Pro zemi metr nad mořem je každý centimetr důležitý.'],
            ['Nic, ostrovy plavou', 0, 'Ostrovy neplavou – stojí na korálových útesech.']],
        gain: 'hladina-more' },
      { l: 'priroda', txt: 'Ostrovy leží na atolech – prstencích korálových útesů kolem laguny. Korály jsou drobní živočichové, kteří si stavějí vápenaté „domečky“.',
        q: 'Proč jsou korálové útesy pro ostrovy důležité?',
        o: [['Chrání pobřeží před vlnami a dávají domov rybám', 1, 'Ano. Útes funguje jako vlnolam a je jedno z nejbohatších míst života v moři. Když se moře příliš ohřeje, korály blednou a mohou odumřít.'],
            ['Jsou to jen hezké kameny', 0, 'Korály jsou živé! A ostrovy chrání.'],
            ['Vyrábějí sladkou vodu', 0, 'To neumí – ale chrání pobřeží a dávají domov rybám.']],
        gain: 'koralovy-utes' },
      { l: 'kultura', txt: 'V roce 2009 uspořádala vláda Malediv zasedání pod vodou. Ministři v potápěčských oblecích podepsali výzvu k ochraně klimatu.',
        q: 'Proč to udělali?',
        o: [['Aby upoutali pozornost světa – jde jim o přežití', 1, 'Přesně. Malá země musí být vynalézavá, aby ji svět slyšel.'],
            ['Protože v budově nefungovala klimatizace', 0, 'Kdepak, šlo o vzkaz celému světu.'],
            ['Byl to jen trénink potápění', 0, 'Šlo o mnohem víc – o vzkaz světu.']],
        gain: 'hlas-malych' },
      { l: 'lide', type: 'volba', txt: 'Maledivy vypouštějí jen nepatrnou část skleníkových plynů. Nejvíc jich za posledních 150 let vypustily velké průmyslové země.',
        q: 'Co je podle tebe spravedlivé?',
        o: [['Kdo víc znečistil, má víc pomáhat', 1, 'Tomu se říká klimatická spravedlnost. Bohaté země například přispívají do fondů, které pomáhají zranitelným státům.'],
            ['Všichni by měli přispět stejně', 1, 'Přispět musí všichni – ale země mají různé možnosti i různý podíl na problému. O tom se na klimatických konferencích vedou velké debaty.'],
            ['Ať si každá země poradí sama', 1, 'Malá země moře sama nezastaví. Klima je společné – proto se o něm jedná společně.']],
        gain: 'klimaticka-spravedlnost' }
    ],
    link: { a: 'hladina-more', b: 'klimaticka-spravedlnost', q: 'Proč se Maledivy dovolávají spravedlnosti?',
      o: [['Moře je ohrožuje kvůli plynům, které vypustily hlavně jiné země', 1], ['Protože chtějí víc turistů', 0], ['Protože vypouštějí nejvíc plynů', 0]] },
    links: [['hladina-more', 'klimaticka-spravedlnost', 'Ohrožení nejvíc ti, kdo znečistili nejméně'], ['koralovy-utes', 'hladina-more', 'Útes chrání ostrovy'], ['hlas-malych', 'klimaticka-spravedlnost', 'Malé země bojují o slyšení']],
    sum: ['Maledivy leží jen asi metr nad mořem.', 'Korálové útesy chrání ostrovy, ale trpí teplou vodou.', 'Klimatická spravedlnost: kdo víc znečistil, víc pomáhá.'] });

  add({ id: 'himalaj', ch: 3, t: 'Himálaj – vodárenská věž Asie', place: 'Nepál, Mount Everest', lat: 27.99, lon: 86.93, k: 'AS', e: '🏔️',
    intro: 'Stojíš pod nejvyšší horou světa. Mount Everest měří 8 849 metrů.',
    steps: [
      { l: 'veda', txt: 'Himálaj vznikl srážkou dvou zemských desek – indická deska se tlačí do euroasijské. Proto hory pořád nepatrně rostou. Na vrcholu Everestu jsou vápence se zkamenělinami mořských živočichů.',
        q: 'Jak se mohly mořské zkameněliny dostat na vrchol hory?',
        o: [['Horniny vznikly kdysi na dně moře a srážka desek je vyzvedla', 1, 'Ano! Za miliony let se mořské dno zvedlo až do výšky přes 8 kilometrů.'],
            ['Přinesli je horolezci', 0, 'Horolezci si nosí jídlo, ne zkameněliny. Vysvětlení je geologické.'],
            ['Moře kdysi sahalo až do 8 km výšky', 0, 'Moře tak vysoko nesahalo – to hora se zvedla.']],
        gain: 'tektonika' },
      { l: 'priroda', txt: 'Ledovcům a sněhu Himálaje se říká „vodárenská věž Asie“. Voda z hor napájí velké řeky – Indus, Gangu nebo Brahmaputru.',
        q: 'Kolik lidí asi závisí na vodě z řek, které pramení v Himálaji a okolních horách?',
        o: [['Několik tisíc', 0, 'Mnohem víc – podél těchto řek leží jedny z nejlidnatějších oblastí světa.'],
            ['Více než miliarda', 1, 'Ano. Podél těchto řek žijí stovky milionů lidí v Indii, Pákistánu, Bangladéši, Číně a dalších zemích.'],
            ['Nikdo – řeky napájí jen déšť', 0, 'Déšť pomáhá, ale tající sníh a led drží řeky živé hlavně v suchých měsících.']],
        gain: 'vodarenska-vez' },
      { l: 'lide', txt: 'Šerpové jsou horský národ z Nepálu. Jejich těla jsou přizpůsobená životu ve velké výšce a mnozí pracují jako horští průvodci.',
        q: 'Proč se vysoko v horách hůř dýchá?',
        o: [['Vzduch je řidší – v každém nádechu je méně kyslíku', 1, 'Přesně. Na vrcholu Everestu je v každém nádechu jen asi třetina kyslíku oproti nížině.'],
            ['Je tam moc kouře z ohňů', 0, 'Kouř to není. Jde o tlak vzduchu.'],
            ['Kvůli zimě zamrzají plíce', 0, 'Zima je nepříjemná, ale hlavní důvod je řídký vzduch.']],
        gain: 'prizpusobeni' },
      { l: 'lide', type: 'volba', txt: 'Himálajské ledovce se zmenšují. Nejdřív může vody v řekách přibýt, později ubude. Pod ledovci se tvoří jezera, která se mohou náhle protrhnout.',
        q: 'Jsi starosta nebo starostka horské vesnice. Co navrhneš?',
        o: [['Jímat dešťovou vodu a šetřit s ní', 1, 'Zásoby vody pomohou v suchých měsících, až bude ledovcové vody méně.'],
            ['Varovný systém před povodní z ledovcového jezera', 1, 'Výborně – senzory a sirény už v některých údolích Himálaje fungují a dávají lidem čas utéct.'],
            ['Sázet stromy na svazích', 1, 'Stromy drží půdu a vodu v krajině. To pomáhá proti sesuvům.']],
        gain: 'adaptace' }
    ],
    link: { a: 'vodarenska-vez', b: 'adaptace', q: 'Proč se lidé v údolích pod Himálajem musí připravovat na změny?',
      o: [['Zmenšující se ledovce změní, kolik vody poteče v řekách', 1], ['Protože hory přestanou růst', 0], ['Kvůli turistům', 0]] },
    links: [['tektonika', 'vodarenska-vez', 'Vysoké hory zachytí sníh a led'], ['vodarenska-vez', 'adaptace', 'Méně ledu = nutnost se připravit'], ['prizpusobeni', 'tektonika', 'Život ve výšce, kterou vytvořily desky']],
    sum: ['Himálaj vytvořila srážka zemských desek.', 'Voda z hor živí přes miliardu lidí.', 'Lidé se přizpůsobují – výšce i měnícímu se klimatu.'] });

  /* ---------------- KAPITOLY 4–8: připravované výpravy (osnova) ---------------- */
  const stub = (id, ch, t, place, lat, lon, k, e, teaser) => add({ id, ch, t, place, lat, lon, k, e, stub: true, teaser });
  stub('amazonie', 4, 'Amazonie – plíce i srdce planety', 'Brazílie, Amazonie', -3.4, -62, 'SA', '🦜', 'Největší deštný prales světa si sám vyrábí déšť a žije v něm zhruba každý desátý známý druh zvířat a rostlin.');
  stub('yanomami', 4, 'Lidé pralesa', 'Brazílie a Venezuela', 2.5, -64, 'SA', '🏹', 'Původní obyvatelé pralesa znají tisíce rostlin. Jejich území patří k nejlépe zachovaným lesům.');
  stub('soja', 4, 'Hamburger a prales', 'Brazílie, Mato Grosso', -12.6, -55.7, 'SA', '🐄', 'Hlavní příčinou kácení Amazonie jsou pastviny pro dobytek a pole sóji, která se používá i jako krmivo v Evropě.');
  stub('skvrna', 5, 'Odpadková skvrna v Tichém oceánu', 'Severní Tichý oceán', 32, -145, 'OC', '🧴', 'Není to ostrov z odpadků, ale „polévka“ drobných kousků plastu, kterou drží mořské proudy.');
  stub('bariera', 5, 'Velký bariérový útes', 'Austrálie', -18.3, 147.7, 'OC', '🐠', 'Největší stavba vytvořená živými organismy – a co se s ní děje, když se moře ohřívá.');
  stub('vltava', 5, 'Z Chýně až do Severního moře', 'Labe, Hamburk', 53.9, 8.7, 'EU', '♻️', 'Vltava teče do Labe a Labe do Severního moře. Kam doplave odpad, který skončí v řece?');
  stub('lithium', 6, 'Lithium – bílé zlato', 'Chile, poušť Atacama', -23.5, -68.2, 'SA', '🔋', 'Lithiový trojúhelník v Andách – a proč se o lithium zajímá i Cínovec v Krušných horách.');
  stub('kobalt', 6, 'Co je uvnitř mobilu', 'DR Kongo', -10.7, 25.5, 'AF', '📱', 'Většina kobaltu pro baterie pochází z jedné země. Kdo ho těží a jak by se dalo pomoct?');
  stub('energie-cz', 6, 'Odkud bere Chýně elektřinu', 'Česko, Temelín', 49.18, 14.37, 'EU', '⚡', 'Jádro, uhlí, slunce i voda – jak se v Česku vyrábí elektřina a co se mění.');
  stub('lagos', 7, 'Megaměsto Lagos', 'Nigérie', 6.5, 3.4, 'AF', '🏙️', 'Od roku 2007 žije ve městech víc než polovina lidstva. Jak se žije ve městě, které rychle roste?');
  stub('migrace', 7, 'Češi v Americe', 'USA, Texas', 29.7, -96.8, 'NA', '🧳', 'V 19. století odešly do Ameriky desetitisíce Čechů. Proč lidé opouštějí domov?');
  stub('jeruzalem', 7, 'Jeruzalém – město tří náboženství', 'Jeruzalém', 31.78, 35.23, 'AS', '🕊️', 'Svaté místo pro židy, křesťany i muslimy. Jak spolu mohou žít lidé různé víry?');
  stub('praha', 8, 'Praha a Vltava', 'Praha', 50.087, 14.42, 'EU', '🌉', 'Karlův most, Vltava a povodně – jak se řeka propisuje do dějin města.');
  stub('chyne', 8, 'Chýně – moje místo na mapě', 'Chýně', 50.06, 14.23, 'EU', '🏡', 'Jak je naše obec propojená se světem: voda, jídlo, energie, lidé.');
  stub('cesi-svet', 8, 'Češi, kteří změnili svět', 'Česko', 49.8, 15.5, 'EU', '💡', 'Kontaktní čočky Otty Wichterleho, slovo „robot“ bratří Čapků a cesty Hanzelky a Zikmunda.');

  const RANKS = [
    [0, 'Nováček', '🎒'], [80, 'Stopař', '🧭'], [250, 'Průzkumník', '🔭'], [500, 'Navigátor', '🗺️'], [800, 'Mistr souvislostí', '🌍']
  ];

  const AVATARS = ['🧭', '🦉', '🦊', '🐢', '🐬', '🦅', '🐘', '🦒', '🐧', '🦋', '🐙', '🚀'];

  return { LENSES, CONTINENTS, CONCEPTS, CROSS, CHAPTERS, MISSIONS: M, RANKS, AVATARS, MASTER: 'vztgwy' };
})();
