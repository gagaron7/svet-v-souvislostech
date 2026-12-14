/* Kapitola 2 – Jídlo a světový obchod. Fakta: fakta-1-4.md, F2.1–F2.12 (2. kolo: bez roku 1912, banány „zhruba dva až tři týdny“). */
SVV.chapter({
  id: 2,
  t: 'Jídlo a světový obchod',
  sub: 'Kdo všechno stojí za tvou snídaní a kdo z ní co má.',
  color: '#e0b25e',
  icon: 'food',
  lat: 10,
  lon: -20,
  code: '2zndva',
  hyp: 'Stačí koupit férovou čokoládu a problém zmizí.',
  nora: { start: 'Tabulka čokolády. Nikdo z ní nevidí, co je před ní. Myslím, že stačí koupit tu férovou. Mám pravdu?', end: 'Férová značka je jedna z pák. Ale není jediná. Dostat se k příčině znamená pochopit, kdo dostane jakou část ceny a co víc váží: vzdálenost, nebo to, co jíš.', signal: 'Přišla zpráva z Hamburku. Je šedá. Nikdy jsem takovou neviděla. „Zjednodušené shrnutí: obchod je dobrý. Hotovo.“ Tohle jsem neposlala.' },
  tma: { start: 'Ve tmě svítí Pobřeží slonoviny jen slabě, jako by někdo zhasl cestu čokolády. Rozsvítíme ji po kouscích. Moje hypotéza: stačí koupit férovou čokoládu.', signal: 'Z Hamburku přišla zpráva ve tmě. Šedá. „Zjednodušené shrnutí: obchod je dobrý. Hotovo.“ Tohle jsem neposlala.' },
  light: { continents: ['SA'], oceans: ['Atlantský oceán', 'Guinejský záliv'] },
  brief: { t: 'Kdo všechno stojí za tvou snídaní?', q: ['Pěstitel dostane asi 6,6 % ceny čokolády. Co všechno by se muselo změnit, aby to bylo férovější?', 'Kdy dává smysl kupovat místní jídlo a kdy na tom pro klima tolik nezáleží?', 'Proč je riskantní, když skoro všechny banány na světě patří k jedné odrůdě?'] },
  xr: [['pestitel-cena', 'kakao-les', 'Nízký příjem tlačí farmáře rozšiřovat pole do lesa.'], ['co-jis', 'doprava-jidla', 'Co jíš, váží víc než to, kolik kilometrů jídlo ujelo.'], ['monokultura', 'tr4', 'Jedna odrůda znamená jednu slabinu vůči nemoci.'], ['kontejner', 'doprava-jidla', 'Levná námořní doprava dovezla banán za malou stopu.']]
});
SVV.concepts([
  ['kakao-puvod', 'Kakao z Ameriky', 'historie', 'Nejstarší doložené využití kakaa: asi před 5 300 lety v Ekvádoru.'],
  ['drobni-farmari', 'Drobní farmáři', 'lide', 'Asi 90 % kakaa pěstují drobní farmáři; v Ghaně ho od 1879 šířili afričtí farmáři.'],
  ['pestitel-cena', 'Podíl pěstitele', 'ekonomika', 'Pěstitel dostane asi 6,6 % ceny tabulky.'],
  ['detska-prace', 'Dětská práce', 'lide', '1,56 mil. dětí v dětské práci v kakaových oblastech (2018/19).'],
  ['kakao-les', 'Kakao a les', 'priroda', 'Pobřeží slonoviny ztratilo přes 85 % lesa od roku 1960.'],
  ['co-jis', 'Co jíš', 'priroda', 'Hovězí asi 100 kg CO₂e/kg, banán asi 0,9.'],
  ['doprava-jidla', 'Doprava jídla', 'ekonomika', 'Doprava je jen asi 6 % emisí potravin.'],
  ['monokultura', 'Monokultura', 'priroda', 'Cavendish tvoří 99 % vývozu banánů.'],
  ['tr4', 'Nemoc TR4', 'veda', 'Houba, kterou nelze z půdy odstranit; Kolumbie 2019, Peru 2021, Venezuela 2023.'],
  ['chladny-retezec', 'Chlazená cesta', 'veda', 'Banány plují zelené při 13,3 °C zhruba dva až tři týdny.'],
  ['kontejner', 'Kontejner', 'historie', '1956: nakládka zlevnila z 5,86 na 0,16 USD/t.'],
  ['more-obchod', 'Obchod po moři', 'ekonomika', 'Přes 80 % objemu obchodu zbožím se veze po moři.']
]);

SVV.mission({
  id: 'kakao',
  ch: 2,
  t: 'Cesta čokolády: kdo dostane kolik?',
  place: 'Pobřeží slonoviny · Ghana',
  lat: 7.5,
  lon: -5.5,
  lens: 'ekonomika',
  icon: 'food',
  light: { countries: ['Pobřeží slonoviny', 'Ghana'], r: 12 },
  nora: 'Kakao do Afriky přivezli Evropané a založili plantáže. Tohle aspoň vím jistě. … Vím?',
  zk: 'Čokoláda je sladká. Detaily budou zbytečně zdržovat.',
  steps: [
    { k: 'mytus', l: 'historie', txt: 'Kakao pochází z Ameriky: nejstarší doložené využití je asi 5 300 let staré.', more: 'Místo nálezu: Mayo-Chinchipe v Ekvádoru. Aztékové a Mayové používali kakaové boby i jako platidlo.', easy: 'Kakao pochází z Ameriky. V Ghaně ho později šířili hlavně afričtí drobní farmáři.', cards: [['Kakao do Afriky přivezli koloniální plantážníci a pěstovali ho na plantážích.', 'p', 'Polopravda. V Ghaně kakao od roku 1879 šířili afričtí drobní farmáři (Tetteh Quarshie). V Pobřeží slonoviny tlačila koloniální správa i nucenou prací. Velké plantáže s otroky byly na ostrovech São Tomé a Príncipe.'], ['Dnes asi 90 % kakaa pěstují drobní farmáři.', 'f', 'Fakt (ICCO). Je to 5–6 milionů farmářů, většinou na polích do asi 5 ha.'], ['Kakao pochází z Afriky.', 'm', 'Mýtus. Pochází z Horní Amazonie v Jižní Americe.']], h: ['Pozor na tvrzení, které je pravdivé jen zčásti.', 'Ghana a Pobřeží slonoviny mají jinou historii.', 'Plantáže s otroky byly na São Tomé, v Ghaně pěstovali drobní farmáři.'], w: { 'drobný farmář': 'Rodina, která hospodaří na malém poli, často jen pár hektarů.' }, gain: 'drobni-farmari' },
    { k: 'odhad', l: 'ekonomika', txt: 'Z ceny tabulky čokolády se platí výrobce, doprava, obchod i daně.', more: 'Pobřeží slonoviny a Ghana vypěstovaly v sezóně 2023/24 zhruba polovinu světového kakaa (48,6 %, ICCO).', easy: 'Pěstitel dostane z ceny čokolády jen malý kousek, méně než desetinu.', q: 'Kolik procent z ceny čokoládové tyčinky dostane pěstitel kakaa?', min: 0, max: 50, step: 0.5, unit: '%', ans: 6.6, tol: 3, fb: 'Asi 6,6 % (Cocoa Barometer). Ze 100 Kč za tabulku je to zhruba 6–7 Kč. Jen asi čtvrtina farmářů v Ghaně a Pobřeží slonoviny má příjem, ze kterého se dá důstojně žít.', h: ['Pěstitel je na začátku dlouhého řetězu.', 'Jeho podíl je malý.', 'Je to méně než 10 %.'], w: { 'living income': 'Příjem, ze kterého rodina zaplatí jídlo, bydlení, školu a zdraví.' }, gain: 'pestitel-cena' },
    { k: 'volba', l: 'lide', txt: 'V letech 2018/19 pracovalo v kakaových oblastech Pobřeží slonoviny a Ghany 1,56 mil. dětí v dětské práci. Hlavní příčinou je chudoba.', more: 'Šlo o děti ve věku 5–17 let. Z nich 1,48 mil. dělalo nebezpečnou práci (NORC 2020).', easy: 'Děti pracují hlavně kvůli chudobě rodin, takže pomáhá víc věcí najednou.', q: 'Co nejspíš nejvíc pomůže omezit dětskou práci?', o: [['Kombinace: vyšší příjem farmářů, dostupné školy a kontroly.', 1, 'Ano. Fairtrade (minimální cena a prémie 240 USD/t) pomáhá, ale sám celý problém nevyřeší.'], ['Kupovat jen čokoládu s férovou značkou a nic dalšího neměnit.', 0, 'Pomáhá to, ale studie neprokazují, že by to samo dětskou práci odstranilo.'], ['Zakázat dovoz kakaa ze všech oblastí, kde děti pracují.', 0, 'Rodiny by přišly o hlavní příjem a chudoba, hlavní příčina, by se prohloubila.']], h: ['Co je hlavní příčina dětské práce?', 'Chudoba. Které řešení míří na víc příčin najednou?', 'Hledej kombinaci příjmu, škol a kontrol.'], gain: 'detska-prace' }
  ],
  deep: [
    { k: 'obhajoba', l: 'ekonomika', txt: 'V dubnu 2024 stálo kakao na světovém trhu přes 11 000 USD/t. Farmáři v Pobřeží slonoviny dostávali asi 3 060 USD/t.', easy: 'Vyděl 3 060 číslem 11 000 a vynásob stem.', q: 'Kolik procent světové ceny zhruba dostal farmář?', min: 0, max: 100, step: 1, unit: '%', ans: 28, tol: 5, fb: '3 060 ÷ 11 000 ≈ 28 % (výpočet). Světová cena byla nad 11 000 USD, takže podíl byl spíš ještě menší.', why: 'Proč si myslíš, že je to tolik? Jedna věta.' },
    { k: 'quiz', l: 'ekonomika', txt: 'V dubnu 2024 cena kakaa na světovém trhu vystřelila nad 11 000 USD/t. Farmáři v Pobřeží slonoviny ale měli na sezónu pevnou cenu.', more: 'Pěstitelská cena na sezónu 2024/25: 1,8 mil. CFA/t (asi 3 060 USD).', easy: 'Farmáři měli cenu na celou sezónu danou předem.', q: 'Proč farmáři neměli z rekordní ceny hned prospěch?', o: [['Stát stanovuje pěstitelskou cenu předem, podle dřívějších prodejů.', 1, 'Ano. Dražší čokoláda nemusí znamenat víc peněz pro farmáře.'], ['Výkupci v roce 2024 skoro nic nekoupili a čekali, až kakao zlevní.', 0, 'Kakao se kupovalo dál. Cena farmářů byla pevná.'], ['Farmáři prodávají až hotovou čokoládu, a ta zdražila mnohem později.', 0, 'Farmáři prodávají kakaové boby, ne čokoládu.']] },
    { k: 'quiz', l: 'priroda', txt: 'Lesnatost Pobřeží slonoviny klesla z asi 12 mil. ha (1960) pod 3 mil. ha (2020).', more: 'Kakao je podle studie v Nature Food základní příčinou víc než 37 % ztráty lesa v chráněných oblastech.', easy: 'Nová kakaová pole vznikala na místě lesa.', q: 'Jak spolu souvisí nízká cena kakaa a les?', o: [['Chudí farmáři rozšiřují pole do lesa, aby vypěstovali víc.', 1, 'Přesně. Proto jde o cenu i o ochranu lesa najednou.'], ['Nízká cena les chrání, protože se nevyplatí zakládat pole.', 0, 'Je to naopak: s nízkou cenou farmáři potřebují víc úrody, a tak rozšiřují pole do lesa.'], ['Les kácejí hlavně továrny na čokoládu, které v něm stojí.', 0, 'Les mizel kvůli polím, ne továrnám.']] }
  ],
  sum: ['Kakao pochází z Ameriky; v Africe ho dnes pěstují hlavně drobní farmáři.', 'Pěstitel dostane asi 6,6 % ceny tabulky.', 'Dětská práce má kořen v chudobě; pomáhá kombinace opatření.'],
  src: [['ICCO – produkce kakaa 2023/24', 'https://www.icco.org/wp-content/uploads/Production_QBCS-LI-No.-2.pdf'], ['Nature Ecology & Evolution – původ kakaa', 'https://www.nature.com/articles/s41559-018-0697-x'], ['COCOBOD – příběh kakaa v Ghaně', 'https://cocobod.gh/cocoa-story'], ['NORC 2020 – dětská práce v kakau', 'https://www.norc.org/content/dam/norc-org/documents/standard-projects-pdf/NORC%202020%20Cocoa%20Report_English.pdf'], ['The Conversation – cena kakaa a čokolády', 'https://theconversation.com/the-cocoa-price-has-doubled-in-mere-months-but-it-shouldnt-add-much-to-the-price-of-chocolate-heres-why-226914'], ['EU REDD Facility – Pobřeží slonoviny', 'https://euredd.efi.int/countries/cote-ivoire/']]
});

SVV.mission({
  id: 'mistni-jidlo',
  ch: 2,
  t: 'Mýtus nebo fakt: místní jídlo?',
  place: 'Chýně · Ekvádor',
  lat: 49.8,
  lon: 15.5,
  lens: 'priroda',
  icon: 'climate',
  light: { countries: ['Česko', 'Ekvádor'], r: 9 },
  nora: 'Jablko z místního sadu je vždycky lepší pro klima než banán z druhého konce světa. To dá rozum.',
  zk: 'Daleko = špatně. Blízko = dobře. Hotovo.',
  steps: [
    { k: 'order', mode: 'tier', l: 'priroda', txt: 'Potraviny tvoří asi 26–34 % světových emisí skleníkových plynů.', more: 'Čísla u položek jsou světové průměry na kilogram (Our World in Data).', easy: 'Hovězí má největší stopu, banán dovezený lodí jednu z nejmenších.', q: 'Seřaď potraviny od největší po nejmenší klimatickou stopu na kilogram.', top: 'Největší stopa', bottom: 'Nejmenší stopa', items: [['Hovězí z české farmy', 3, 'asi 100 kg CO₂e'], ['Kuře z české farmy', 2, 'asi 10 kg CO₂e'], ['Banán z Ekvádoru (lodí)', 1, 'asi 0,9 kg CO₂e']], fb: 'Banán dovezený lodí má menší stopu než hovězí z české farmy, asi stokrát. Víc než vzdálenost záleží na tom, co jíš.', h: ['Co má větší stopu: maso, nebo ovoce?', 'Kráva vypouští metan a potřebuje hodně půdy.', 'Doprava lodí je jen malá část stopy.'], w: { 'CO₂e': 'Oxid uhličitý a jiné skleníkové plyny přepočtené na stejnou jednotku.' }, gain: 'co-jis' },
    { k: 'odhad', l: 'ekonomika', txt: 'Poore a Nemecek (2018) spočítali emise celého potravinového systému: 13,7 mld t CO₂e ročně.', easy: 'Doprava tvoří jen malý kousek emisí jídla, méně než desetinu.', q: 'Kolik procent emisí potravin připadá na jejich dopravu?', min: 0, max: 60, step: 1, unit: '%', ans: 6, tol: 4, fb: 'Asi 6 % (0,8 z 13,7 mld t). Letecky se veze jen 0,16 % „potravinových kilometrů“, ale na kilometr vyprodukuje letadlo asi 50× víc než loď.', h: ['Je to menší díl, než by člověk čekal.', 'Méně než desetina.', 'Asi 6 %.'], gain: 'doprava-jidla' },
    { k: 'mytus', l: 'priroda', txt: 'Tři tvrzení o jídle a dopravě.', easy: 'Doprava je jen malá část stopy jídla a většina zboží se vozí po moři.', cards: [['Místní jídlo je vždy lepší pro klima.', 'p', 'Polopravda. Doprava je jen asi 6 % emisí potravin. Výjimkou je jídlo dovezené letecky (třeba čerstvé bobule nebo chřest). Místní sezónní jídlo má smysl i pro čerstvost a místní pěstitele.'], ['Většinu zboží ze světa vozí letadla.', 'm', 'Mýtus. Přes 80 % objemu obchodu zbožím se veze po moři (UNCTAD).'], ['Hospodářská zvířata zabírají asi 77–80 % zemědělské půdy, ale dávají jen asi 18 % kalorií.', 'f', 'Fakt (Our World in Data).']], h: ['Slovo „vždy“ bývá podezřelé.', 'Jedno tvrzení platí jen někdy.', 'Letadlem se veze jen malá část jídla.'] }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: '1 kg hovězího má stopu asi 100 kg CO₂e, 1 kg banánů asi 0,86 kg CO₂e.', easy: 'Vyděl 100 číslem 0,86.', q: 'Kolik kg banánů má stejnou stopu jako 1 kg hovězího?', min: 10, max: 300, step: 1, unit: 'kg', ans: 116, tol: 15, fb: '100 ÷ 0,86 ≈ 116 kg banánů.', why: 'Jak jsi počítal{a}? Jedna věta.' }
  ],
  sum: ['Co jíš, váží víc než odkud to je: hovězí asi 100, banán asi 0,9 kg CO₂e/kg.', 'Doprava tvoří asi 6 % emisí potravin.', 'Výjimka: jídlo dovezené letecky.'],
  src: [['Poore & Nemecek 2018, Science', 'https://doi.org/10.1126/science.aaq0216'], ['Our World in Data – doprava jídla', 'https://ourworldindata.org/food-transport-by-mode'], ['Our World in Data – stopa potravin', 'https://ourworldindata.org/grapher/food-footprints'], ['Our World in Data – půda pro zemědělství', 'https://ourworldindata.org/global-land-for-agriculture']]
});

SVV.mission({
  id: 'banan',
  ch: 2,
  t: 'Banán v ohrožení',
  place: 'Ekvádor · Kolumbie · Peru',
  lat: -1.4,
  lon: -78.5,
  lens: 'priroda',
  icon: 'nature',
  light: { countries: ['Ekvádor', 'Kolumbie', 'Peru', 'Venezuela', 'Honduras'], r: 13 },
  nora: 'Banány jsou ohrožené, protože je lidé moc jedí. Logické, ne?',
  steps: [
    { k: 'quiz', l: 'priroda', txt: 'Odrůda Cavendish tvoří 99 % banánů na vývoz. Rostliny se množí odnožemi, jsou to klony.', more: 'Ekvádor vyvezl v roce 2023 6,2 mil. t banánů, asi 32 % světového vývozu (FAO).', easy: 'Skoro všechny banány na vývoz jsou klony jedné odrůdy, takže mají stejné slabiny.', q: 'Proč je pěstování jediné odrůdy riskantní?', o: [['Všechny rostliny mají stejnou slabinu, takže nemoc ohrozí celé pole.', 1, 'Ano. Takovému poli se říká monokultura. Nemoc, která zabije jednu rostlinu, ohrozí všechny.'], ['Jedna odrůda dozrává najednou, a tak se úroda nestihne sklidit.', 0, 'Sklizeň není hlavní problém. Riziko je stejná slabina vůči nemoci.'], ['Lidé chtějí pestřejší banány, a tak jedna odrůda přestane jít na odbyt.', 0, 'Spotřeba banány neohrožuje. Ohrožuje je nemoc.']], h: ['Co mají všechny banány Cavendish společné?', 'Jsou to klony.', 'Nemoc, která zabije jeden, zabije všechny.'], w: { monokultura: 'Pole nebo plantáž s jedinou plodinou či odrůdou.' }, gain: 'monokultura' },
    { k: 'order', mode: 'chain', l: 'historie', txt: 'Odrůdu Gros Michel zničila v 50. letech 20. století Panamská choroba. Nahradil ji Cavendish. Nová rasa houby, TR4, napadá i Cavendish.', more: 'Panamskou chorobu způsobuje houba Fusarium. Rasu TR4 nelze z půdy odstranit.', easy: 'Nejdřív zmizel Gros Michel, pak přišel Cavendish. TR4 se od roku 2019 šíří z Kolumbie dál.', q: 'Seřaď události od nejstarší.', top: 'Nejdřív', bottom: 'Nejpozději', items: [['Panamská choroba ničí Gros Michel (50. léta)', 1], ['Cavendish nahrazuje Gros Michel', 2], ['TR4 se objeví v Kolumbii (2019)', 3], ['TR4 v Peru (2021)', 4], ['TR4 ve Venezuele (2023)', 5]], fb: 'Stejný příběh se může opakovat. Pro vývoz zatím neexistuje plně náhradní odrůda.', h: ['Gros Michel byl dřív než Cavendish.', 'Pak následují roky 2019, 2021, 2023.', 'Kolumbie, potom Peru, potom Venezuela.'], gain: 'tr4' },
    { k: 'volba', l: 'veda', txt: 'Jsi ministr{a3} zemědělství v zemi, kam se blíží TR4.', easy: 'TR4 z půdy odstranit nejde a napadá právě Cavendish.', q: 'Co uděláš nejdřív?', o: [['Karanténa, šlechtění odolných odrůd a víc různých odrůd na polích.', 1, 'Rozmanitost odrůd je jako pojistka. Bez ní se spoléháme na štěstí.'], ['Postříkat zasažená pole a houbu z půdy během pár let odstranit.', 0, 'TR4 z půdy odstranit nejde.'], ['Pěstovat dál Cavendish, protože dosud nemocem vždycky odolal.', 0, 'TR4 napadá právě Cavendish.']], h: ['Dá se houba z půdy dostat?', 'Nedá. Co tedy zbývá?', 'Zastavit šíření a mít víc odrůd.'] }
  ],
  deep: [
    { k: 'obhajoba', l: 'ekonomika', txt: 'Ekvádor vyvezl v roce 2023 asi 6,2 mil. t banánů. Bylo to asi 32 % světového vývozu.', easy: '32 % je skoro třetina. Celek je tedy asi třikrát víc.', q: 'Kolik milionů tun banánů svět v roce 2023 vyvezl?', min: 0, max: 60, step: 0.5, unit: 'mil. t', ans: 19.3, tol: 2, fb: '6,2 ÷ 0,32 ≈ 19,4 mil. t (výpočet). FAO uvádí 19,3 mil. t.', why: 'Jak jsi odhadoval{a}? Jedna věta.' },
    { k: 'quiz', l: 'historie', txt: 'Pojem „banánová republika“ vymyslel spisovatel O. Henry podle Hondurasu (povídka vyšla 1901).', more: 'O. Henry žil v Hondurasu v exilu.', easy: 'Pojem popisoval zemi závislou na vývozu jedné plodiny.', q: 'Co pojem původně popisoval?', o: [['Zemi ovládanou vývozem jedné plodiny a firmami, které s ní obchodují.', 1, 'Ano. Závislost na jedné plodině je riziko pro přírodu i pro stát.'], ['Zemi, kde se banány pěstují hlavně pro vlastní obyvatele.', 0, 'Šlo o vývoz a moc, ne o jídelníček.'], ['Zemi, kde se banány dřív používaly místo peněz.', 0, 'Šlo o vývoz a moc, ne o platidlo.']] }
  ],
  sum: ['Cavendish tvoří 99 % vývozu banánů – monokultura.', 'TR4 se šíří Jižní Amerikou a z půdy nejde odstranit.', 'Rozmanitost odrůd je pojistka.'],
  src: [['FAO – banány, vývoz 2023', 'https://openknowledge.fao.org/server/api/core/bitstreams/1085e3ed-0f37-4e7d-848d-cdfe203be158/content'], ['Frontiers in Plant Science – TR4', 'https://www.frontiersin.org/journals/plant-science/articles/10.3389/fpls.2024.1397617/full'], ['USITC – banány', 'https://www.usitc.gov/publications/332/executive_briefings/ebot_decarlo_legrand_bananas.pdf']]
});

SVV.mission({
  id: 'snidane',
  ch: 2,
  t: 'Přes oceán v krabici',
  place: 'Guayaquil → Panama → Hamburk',
  lat: 9.1,
  lon: -79.7,
  lens: 'ekonomika',
  icon: 'economy',
  light: { countries: ['Ekvádor', 'Panama', 'Nizozemsko', 'Německo'], r: 10 },
  nora: 'Banán do Evropy prostě přiletí, ne? Jinak by se zkazil.',
  steps: [
    { k: 'najdi', l: 'ekonomika', txt: 'Banány z ekvádorského přístavu Guayaquil míří do Hamburku. Trasa je dlouhá přes 10 000 km.', more: 'Námořní trasa měří asi 11 000–12 000 km.', easy: 'Tichý oceán a Atlantik spojuje průplav ve Střední Americe, v Panamě.', q: 'Najdi průplav, kterým loď proplouvá z Tichého oceánu do Atlantiku.', at: [-79.7, 9.1], km: 600, fb: 'Panamský průplav. Ušetří plavbu kolem celé Jižní Ameriky.', h: ['Hledej úzké místo mezi Severní a Jižní Amerikou.', 'Je to ve Střední Americe.', 'Panama.'], gain: 'chladny-retezec' },
    { k: 'quiz', l: 'veda', txt: 'Banány se sklízejí zelené a plují v chlazených kontejnerech.', more: 'Sklízejí se asi po 9 měsících, plují při 13,3 °C a dozrávají až v Evropě v dozrávárnách.', easy: 'Loď z Ekvádoru pluje do Evropy několik týdnů.', q: 'Jak dlouho trvá cesta banánu z Ekvádoru do Evropy?', o: [['Zhruba dva až tři týdny.', 1, 'Ano. Proto pluje zelený a chlazený.'], ['Zhruba dva až tři dny.', 0, 'To by musel letět letadlem. Banány plují lodí.'], ['Zhruba dva až tři měsíce.', 0, 'Tolik to netrvá. Podle časopisu Fruitrop pluje loď z Ekvádoru do Hamburku 18–21 dnů.']], h: ['Loď je pomalejší než letadlo.', 'Je to víc než týden.', 'Zhruba dva až tři týdny.'], w: { 'dozrávárna': 'Sklad, kde banány dozrají při řízené teplotě a s plynem ethylenem.' } },
    { k: 'quiz', l: 'historie', txt: 'Nakládka zboží zlevnila díky kontejneru z 5,86 na 0,16 USD za tunu.', more: '26. 4. 1956 vyplula loď Ideal X z Newarku do Houstonu s 58 kontejnery.', easy: 'Spočítej 5,86 ÷ 0,16.', q: 'Kolikrát zlevnila nakládka díky kontejneru?', o: [['Asi 37×.', 1, '5,86 ÷ 0,16 ≈ 37. Levná doprava umožnila dnešní světový obchod.'], ['Asi 3×.', 0, 'Spočítej 5,86 ÷ 0,16.'], ['Asi 370×.', 0, 'Spočítej 5,86 ÷ 0,16.']], h: ['Vyděl starou cenu novou.', '5,86 ÷ 0,16.', 'Vyjde přes 30.'], gain: 'kontejner' }
  ],
  deep: [
    { k: 'zdroje', l: 'veda', txt: 'Dva zdroje uvádějí, jak dlouho pluje loď s banány do Evropy.', easy: 'Důvěryhodnější je zdroj, který popisuje přesně tu trasu, na kterou se ptáme.', a: ['BananaLink (britská organizace)', 'Cesta do Velké Británie a Evropy trvá 6–12 dní.'], b: ['Fruitrop (odborný časopis o ovoci)', 'Z Ekvádoru přes Panamský průplav: do Rotterdamu 15–19 dnů, do Hamburku 18–21 dnů.'], q: 'Kterému údaji věřit u banánů z Ekvádoru?', o: [['Spíš Fruitropu, protože uvádí konkrétní trasu z Ekvádoru a přístavy.', 1, 'Ano. BananaLink nejspíš mluví o jiných trasách nebo uvádí starší údaj. Bezpečně proto říkáme: zhruba dva až tři týdny.'], ['Spíš BananaLinku, protože kratší údaj bývá novější a lodě zrychlují.', 0, 'Nevíme, že je novější. Fruitrop popisuje přesnou trasu z Ekvádoru, proto je pro tuhle otázku přesnější.'], ['Žádnému, protože když se zdroje liší, nedá se zjistit vůbec nic.', 0, 'Dá se. Porovnáš, co přesně každý zdroj měří (jakou trasu) a jak je konkrétní.']] },
    { k: 'mytus', l: 'ekonomika', txt: 'Čísla o lodní dopravě.', easy: 'Po moři se veze přes 80 % obchodu, kontejnerové lodě jsou ale jen část flotily.', cards: [['Kontejnerové lodě vozí 80 % světového obchodu.', 'p', 'Polopravda. Přes 80 % objemu obchodu se veze po moři, ale všemi loděmi. Kontejnerové lodě tvoří jen 14 % kapacity flotily.'], ['Lodní doprava vypouští asi 2,9 % světových emisí (2018).', 'f', 'Fakt (IMO). Je to málo ve srovnání s potravinami celkem (26–34 %).']] }
  ],
  sum: ['Banán pluje přes Panamský průplav zhruba dva až tři týdny, zelený a chlazený.', 'Kontejner zlevnil nakládku asi 37×.', 'Přes 80 % objemu obchodu se veze po moři.'],
  src: [['UNCTAD – Review of Maritime Transport 2024', 'https://unctad.org/publication/review-maritime-transport-2024'], ['Fruitrop – banány z Ekvádoru', 'https://www.fruitrop.com/en/content/download/57650/1023771/version/8/file/F274+banana+in+ecuador+ANG.pdf'], ['BananaLink – vše o banánech', 'https://www.bananalink.org.uk/all-about-bananas/'], ['Sea History – Ideal X a kontejnery', 'https://seahistory.org/maritime-nation/global-trade/'], ['IMO – 4. studie skleníkových plynů', 'https://www.imo.org/en/ourwork/environment/pages/fourth-imo-greenhouse-gas-study-2020.aspx']]
});
