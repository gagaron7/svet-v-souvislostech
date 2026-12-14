/* Kapitola 5 – Oceány a plasty. Fakta: fakta-5-8.md, F5.1–F5.15 (2. kolo: obaly „zhruba dvě pětiny“ odpadu, brčka „odhadem několik setin procenta“, bez 7 100, mikroplasty „odhadem víc než polovina z textilu a pneumatik“, rybolov „zhruba třetina“). */
SVV.chapter({
  id: 5,
  t: 'Oceány a plasty',
  sub: 'Co v moři opravdu váží nejvíc – a co jen nejvíc vidíme.',
  color: '#5bc0e8',
  icon: 'water',
  lat: 20,
  lon: -150,
  code: '6z6k1y',
  hyp: 'Plast je největší problém moří. Když se bude třídit, vyřeší se to.',
  nora: { start: 'Řekla bych, že plast je největší problém moří. Takže když budeme třídit, vyřešíme to.', end: 'Třídit má smysl. Jenže když se podíváš na poměr, není to ta největší páka. Nejvíc váží objem výroby, sítě a opakované použití. A korálům víc škodí teplá voda než plast. Proto je důležité poznat, co má největší dopad.', signal: 'Ta spojnice z moře… nekončí v moři. Podívej, kam míří. Je to nějaké malé město u Prahy.' },
  tma: { start: 'Tichý oceán je nejtemnější místo atlasu. Rozsvítíme ho kousek po kousku. Řekla bych, že plast je největší problém moří a třídění ho vyřeší.', signal: 'Nit z moře ve tmě nekončí v moři. Míří k malému městu u Prahy.' },
  light: { oceans: ['Tichý oceán', 'Severní moře', 'Korálové moře'], continents: ['OC'] },
  brief: { t: 'Kam odplave tvůj odpad?', q: ['Proč je plast v oceánu problém i pro nás, i když Evropa do moře pustí jen malou část?', 'Co má větší dopad: zákaz brček, nebo vratné lahve a méně obalů? Proč se víc mluví o brčkách?', 'Co korálům škodí nejvíc a co s tím může udělat Česko?'] },
  xr: [['skvrna-site', 'paka-plast', 'Největší díl hmotnosti v moři dělají věci, o kterých se mluví málo.'], ['reky-asie', 'cesta-labe', 'Plast do moře nesou řeky; tam, kde chybí sběr, je ho nejvíc.'], ['beleni', 'oceán-teplo', 'Oceán pohlcuje teplo a korály blednou.'], ['vratne', 'paka-plast', 'Opakované použití je silnější páka než výměna materiálu.']]
});
SVV.concepts([
  ['skvrna-site', 'Skvrna a sítě', 'priroda', 'Tichomořská skvrna: asi 1,6 mil. km², aspoň 46 % hmotnosti tvoří rybářské sítě.'],
  ['mikroplasty', 'Mikroplasty', 'veda', '94 % kusů ve skvrně, ale jen 8 % hmotnosti.'],
  ['vyroba-plastu', 'Výroba plastu', 'ekonomika', '234 mil. t (2000) → 460 mil. t (2019); recykluje se jen 9 %.'],
  ['reky-asie', 'Řeky nesou plast', 'lide', 'Přes 1 000 řek dodává 80 % plastu z řek; Asie asi 81 %, Evropa 0,6 %.'],
  ['cesta-labe', 'Vltava → Labe → moře', 'priroda', 'Labe odnáší do Severního moře odhadem stovky tun plastu ročně.'],
  ['trideni-cr', 'Třídění v Česku', 'lide', '2024: 18,1 kg plastových obalů na obyvatele, recyklace 53 %.'],
  ['paka-plast', 'Páka: obaly a výroba', 'ekonomika', 'Obaly tvoří zhruba dvě pětiny plastového odpadu; brčka odhadem několik setin procenta.'],
  ['vratne', 'Vratné lahve', 'ekonomika', 'Vratná láhev používaná mnohokrát vyhrává, ať je ze skla, nebo z plastu.'],
  ['beleni', 'Bělení korálů', 'priroda', '2023–2025 zasáhlo bělení 84,4 % plochy útesů světa.'],
  ['oceán-teplo', 'Oceán a teplo', 'veda', 'Oceán pohlcuje asi 90 % přebytečného tepla a asi čtvrtinu lidských emisí CO₂.'],
  ['prelov', 'Přelov ryb', 'priroda', 'Zhruba třetina hodnocených populací mořských ryb je nadměrně lovená.'],
  ['plast-klima', 'Plast a klima', 'veda', 'Plasty: kolem 3 % světových emisí, asi 90 % z výroby.']
]);

SVV.mission({
  id: 'skvrna',
  ch: 5,
  t: 'Polévka, ostrov, nebo něco jiného?',
  place: 'Severní Tichý oceán',
  lat: 35,
  lon: -145,
  lens: 'priroda',
  icon: 'water',
  light: { countries: [], r: 18, oceans: ['Tichý oceán'] },
  nora: 'V Tichém oceánu plave ostrov z odpadků. Dá se po něm prý skoro chodit.',
  zk: 'Ostrov z plastu. Viník: brčka. Hotovo.',
  steps: [
    { k: 'najdi', l: 'priroda', txt: 'Oceán má velké kruhové proudy. Lehké plovoucí věci stahují do svého středu.', easy: 'Skvrna leží v Tichém oceánu mezi Havajskými ostrovy a Kalifornií.', q: 'Najdi oblast Velké tichomořské odpadkové skvrny (mezi Havají a Kalifornií).', at: [-145, 35], km: 1500, fb: 'Skvrna leží v severním Tichém oceánu, kolem 35° severní šířky.', h: ['Je to v Tichém oceánu na severní polokouli.', 'Mezi Havajskými ostrovy a pobřežím Kalifornie.', 'Kolem 35° s. š. a 145° z. d.'], w: { gyre: 'Obří kruhový mořský proud.' } },
    { k: 'mytus', l: 'veda', txt: 'Skvrna má podle studie Lebreton (2018) asi 1,6 mil. km², zhruba 20× Česko.', more: 'Obsahuje odhadem 79 000 t plastu (rozsah 45 000–129 000 t) a asi 1,8 bilionu kusů.', easy: 'Skvrna není ostrov, ale řídce rozptýlený plast: hodně malých kousků a těžké rybářské sítě.', cards: [['Skvrna je pevný ostrov z odpadků.', 'm', 'Mýtus. Plast je rozptýlený na obří ploše, spíš řídká polévka.'], ['Skvrnu je dobře vidět ze satelitu.', 'm', 'Mýtus. Plast je řídce rozptýlený, ze satelitu vidět není.'], ['Aspoň 46 % hmotnosti skvrny tvoří opuštěné rybářské sítě.', 'f', 'Fakt. U velkých kusů je to dokonce 86 %.'], ['Mikroplasty tvoří 94 % kusů ve skvrně.', 'f', 'Fakt. Ale jen 8 % hmotnosti.']], h: ['Viděl{a} bys řídce rozptýlený plast z vesmíru?', 'Kusů je hodně malých, kil je víc velkých.', 'Sítě jsou těžké.'], gain: 'skvrna-site' },
    { k: 'quiz', l: 'veda', txt: 'Mikroplasty tvoří 94 % kusů, ale jen 8 % hmotnosti.', more: 'Odhadem víc než polovina primárních mikroplastů pochází z praní syntetického oblečení a z otěru pneumatik (IUCN 2017, model).', easy: 'Malých kousků je nejvíc, ale váží málo. Většinu hmotnosti tvoří velké věci, třeba sítě.', q: 'Co z toho plyne pro úklid oceánu?', o: [['Vylovit sítě a hlavně plast do moře vůbec nepouštět.', 1, 'Ano. Úklid velkých věcí (sítí) odstraní většinu hmotnosti, ale mikroplasty zůstanou. Prevence je silnější páka než úklid.'], ['Vylovit hlavně mikroplasty, protože jich je nejvíc kusů.', 0, 'Mikroplasty tvoří jen 8 % hmotnosti a skoro nejdou vylovit.'], ['Neuklízet vůbec, protože se plast v moři brzy rozloží.', 0, 'Plast se rozpadá jen na menší kousky a sítě zabíjejí zvířata. Jejich vylovení pomáhá.']], h: ['Co váží víc: kousky, nebo sítě?', 'Sítě se dají vylovit, mikroplasty těžko.', 'Nejlepší je plast do moře vůbec nepustit.'], gain: 'mikroplasty' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Odhadem 79 000 t plastu na ploše 1,6 mil. km².', easy: 'Převeď 79 000 t na kilogramy (79 000 000 kg) a vyděl 1 600 000.', q: 'Kolik kg plastu připadá průměrně na 1 km²?', min: 1, max: 500, step: 1, unit: 'kg', ans: 49, tol: 8, fb: '79 000 000 kg ÷ 1 600 000 km² ≈ 49 kg na km² (výpočet). I tak je to problém: zvířata kusy jedí, sítě je zamotávají a mikroplasty se dostávají do potravin.', why: 'Jak jsi počítal{a}? Jedna věta.' }
  ],
  sum: ['Skvrna není ostrov, ale rozptýlená „polévka“ na ploše asi 1,6 mil. km².', 'Nejvíc váží opuštěné sítě (aspoň 46 %).', 'Mikroplasty: hodně kusů, málo hmotnosti; řešení je prevence.'],
  src: [['Lebreton 2018, Scientific Reports', 'https://www.nature.com/articles/s41598-018-22939-w'], ['National Geographic – skvrna', 'https://www.nationalgeographic.com/science/article/great-pacific-garbage-patch-plastics-environment'], ['IUCN 2017 – primární mikroplasty', 'https://portals.iucn.org/library/efiles/documents/2017-002-En.pdf'], ['Water Research 2017 – mikroplasty v řekách', 'https://doi.org/10.1016/j.watres.2017.10.011']]
});

SVV.mission({
  id: 'vltava',
  ch: 5,
  t: 'Z Chýně až do Severního moře',
  place: 'Vltava · Labe · Severní moře',
  lat: 53.87,
  lon: 8.72,
  lens: 'lide',
  icon: 'pin',
  light: { countries: ['Česko', 'Německo'], r: 9, oceans: ['Severní moře'] },
  nora: 'Česko nemá moře, takže s plastem v moři nemá nic společného.',
  steps: [
    { k: 'order', mode: 'chain', l: 'priroda', txt: 'Česko leží na rozvodí tří moří. Vltava patří k povodí Severního moře.', easy: 'Vltava se u Mělníka vlévá do Labe a Labe teče přes Německo do Severního moře.', q: 'Seřaď cestu PET láhve, kterou někdo vyhodí do Vltavy.', top: 'Start', bottom: 'Cíl', items: [['Vltava v Praze', 1], ['Soutok s Labem u Mělníka', 2], ['Labe přes Německo, kolem Hamburku', 3], ['Ústí Labe u Cuxhavenu', 4], ['Severní moře', 5]], fb: 'Labe ústí do Severního moře u Cuxhavenu; Hamburk leží asi 100 km proti proudu. Odpad z řeky může doplavat až do moře.', h: ['Vltava teče na sever.', 'U Mělníka se vlévá do Labe.', 'Labe ústí do moře až za Hamburkem.'], gain: 'cesta-labe' },
    { k: 'quiz', l: 'lide', txt: 'Plast z řek do moří nese přes 1 000 řek, celkem odhadem 0,8–2,7 mil. t za rok (Meijer 2021).', more: 'Největší jednotlivý zdroj je řeka Pasig na Filipínách (6,43 %).', easy: 'Evropa má dobrý sběr odpadu, takže z jejích řek jde do moře méně než 1 % plastu.', q: 'Jaký podíl plastu, který řeky nesou do moří, pochází z Evropy?', o: [['Asi 0,6 %.', 1, 'Ano, asi 0,6 % (Asie asi 81 %). Evropa má sběr odpadů, takže se do řek dostane málo plastu. Nejde o hledání viníka, ale o to udržet dobrý sběr a spotřebovávat méně.'], ['Asi 16 %.', 0, 'Evropa je pod 1 %.'], ['Asi 50 %.', 0, 'Mnohem méně. Nejvíc je z malých městských řek v Asii.']], h: ['Kde chybí sběr odpadu nejvíc?', 'Většina je z Asie.', 'Evropa je pod jedním procentem.'], gain: 'reky-asie' },
    { k: 'mytus', l: 'lide', txt: 'Průměrný obyvatel Česka vytvořil v roce 2022 asi 134 kg odpadu z obalů (Eurostat).', more: 'V roce 2024 vytřídil 18,1 kg plastových obalů; recyklovalo se 53 % plastových obalů (EKO-KOM).', easy: 'K prosinci 2026 v Česku záloha na PET láhve není a mezinárodní smlouva o plastech také ne.', cards: [['Labe odnáší do Severního moře odhadem stovky tun plastu ročně.', 'f', 'Fakt, ale přesné číslo se podle metody liší i desetinásobně.'], ['V Česku se k prosinci 2026 platí záloha na PET láhve.', 'm', 'Mýtus. K prosinci 2026 záloha na PET v Česku není; zálohují se jen vratné skleněné lahve.'], ['Mezinárodní smlouva o plastech už platí.', 'm', 'Mýtus. K prosinci 2026 dohoda není; jednání v srpnu 2025 skončilo bez dohody.']], h: ['Pozor na tvrzení o zákonech a smlouvách.', 'Co platí k prosinci 2026?', 'Záloha na PET ani smlouva zatím nejsou.'], gain: 'trideni-cr' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Labe odnese odhadem 0,3–1,2 t plastu denně (Hereon, sám zdroj píše, že skutečnost bude výrazně vyšší).', easy: 'Vynásob 1,2 × 365.', q: 'Kolik tun za rok to dělá při horním odhadu 1,2 t denně?', min: 0, max: 1000, step: 5, unit: 't', ans: 438, tol: 30, fb: '1,2 × 365 ≈ 438 t za rok. Do oceánu celosvětově proteče asi 1,7 mil. t za rok (OECD), takže Labe je řádově setiny procenta. Hlavní česká páka je spotřeba a recyklace.', why: 'Jak jsi počítal{a}? Jedna věta.' }
  ],
  sum: ['Vltava → Labe → Severní moře u Cuxhavenu.', 'Evropa dodává asi 0,6 % plastu z řek, Asie asi 81 %.', 'K prosinci 2026: v Česku záloha na PET není, smlouva o plastech také ne.'],
  src: [['Meijer 2021, Science Advances – řeky a plast', 'https://www.science.org/doi/10.1126/sciadv.aaz5803'], ['Hereon – plast v Labi', 'https://www.hereon.de/communication_media/news/099310/index.php.en'], ['EKO-KOM – výsledky 2024', 'https://www.ekokom.cz/wp-content/uploads/2025/05/TZ_Vysledky_web_2024-1.pdf'], ['UNEP – jednání o smlouvě INC-5.3', 'https://www.unep.org/en/inc-plastic-pollution/sessions/third-part-fifth-session'], ['Ekonomický deník – záloha na PET (9/2026)', 'https://ekonomickydenik.cz/cerveny-odmita-zalohy-pet-plechovek-digitalni-system/']]
});

SVV.mission({
  id: 'brcko',
  ch: 5,
  t: 'Brčko, nebo láhev?',
  place: 'Obchod, kuchyň a továrna',
  lat: 50.06,
  lon: 14.23,
  lens: 'ekonomika',
  icon: 'target',
  light: { countries: ['Česko'], r: 8 },
  nora: 'Zakázali jsme brčka. Oceány jsou zachráněné. Můžu jít domů?',
  zk: 'Brčko = problém. Bez brčka = vyřešeno.',
  steps: [
    { k: 'order', mode: 'tier', l: 'ekonomika', txt: 'Světová výroba plastu se zdvojnásobila na 460 mil. t (2019).', more: 'V roce 2000 to bylo 234 mil. t. Recykluje se jen 9 % plastového odpadu.', easy: 'Obaly tvoří velkou část plastového odpadu, brčka jen nepatrnou.', q: 'Seřaď od největšího po nejmenší dopad na plastové znečištění.', top: 'Největší dopad', bottom: 'Nejmenší dopad', items: [['Obaly celkem (zhruba dvě pětiny plastového odpadu)', 3, 'velký'], ['PET láhve na nápoje (asi 10 % výroby plastů)', 2, 'střední'], ['Brčka (odhadem několik setin procenta plastu v moři)', 1, 'malý']], fb: 'Brčko je vidět a každý ho drží v ruce, proto o něm slyšíme. Váhově jsou důležitější obaly, sítě a to, kolik plastu celkově vyrobíme.', h: ['Čím lehčí věc, tím menší podíl hmotnosti.', 'Co je v obchodě nejčastěji? Obaly.', 'Brčka patří dolů.'], gain: 'paka-plast' },
    { k: 'volba', l: 'ekonomika', txt: 'Vratná skleněná láhev 0,5 l překoná jednorázový PET asi po 3 použitích.', more: 'Jednorázová skleněná láhev je těžká a její výroba i doprava mají horší stopu než PET.', easy: 'Nejlepší je láhev, která se vrátí a použije se mnohokrát.', q: 'Kupuješ pití na celý rok. Co má nejmenší dopad?', o: [['Vratná láhev, pokud se opravdu použije mnohokrát.', 1, 'Ano. Vratná láhev používaná mnohokrát je lepší než jednorázová, ať je ze skla, nebo z plastu.'], ['Jednorázové skleněné lahve, protože sklo se dá recyklovat.', 0, 'Jednorázové sklo je těžké a má větší stopu než PET.'], ['Jednorázové PET lahve, pokud je všechny poctivě vytřídím.', 0, 'Třídění pomáhá, ale opakované použití je silnější páka.']], h: ['Je rozhodující materiál, nebo počet použití?', 'Počet použití.', 'Vratná láhev použitá mnohokrát.'], gain: 'vratne' },
    { k: 'mytus', l: 'veda', txt: 'Tři tvrzení o taškách a plastu.', easy: 'Látková taška pomůže, jen když ji použiješ mnohokrát. Plast se v moři jen rozpadá na menší kousky.', cards: [['Látková taška je vždy ekologičtější než igelitka.', 'p', 'Polopravda. Musí se použít mnohokrát (podle toho, co se měří, řádově desítky až tisíce krát). Rozhoduje, jak často ji opravdu použiješ.'], ['Plasty vytvářejí kolem 3 % světových emisí skleníkových plynů, hlavně při výrobě.', 'f', 'Fakt (OECD 2019: asi 90 % emisí z výroby).'], ['Plast se v oceánu rozloží na neškodné látky.', 'm', 'Mýtus. Rozpadá se na menší kousky; trvá to desítky až stovky let.']], h: ['Pozor na „vždy“.', 'Rozpadnout se neznamená zmizet.', 'Taška musí sloužit dlouho.'], gain: 'plast-klima' }
  ],
  deep: [
    { k: 'zdroje', l: 'ekonomika', txt: 'Dva zdroje uvádějí, kolik plastu svět vyrábí za rok.', easy: 'Oba zdroje dávají podobné číslo, kolem 400–460 mil. t. Liší se rok a způsob počítání.', a: ['OECD', '460 mil. t plastu v roce 2019.'], b: ['Plastics Europe (sdružení výrobců plastů)', '413,8 mil. t v roce 2023 (předběžně).'], q: 'Co je na tomhle srovnání nejdůležitější?', o: [['Zdroje počítají různě (OECD i recyklovaný plast), řád je ale stejný.', 1, 'Ano. Oba zdroje dávají stejný řád: asi 400–460 mil. t za rok.'], ['Výroba plastu po roce 2019 rychle klesla, jak ukazuje nižší číslo.', 0, 'To z rozdílu vyvodit nejde: čísla jsou z jiných let a počítají se jinou metodou.'], ['Sdružení výrobců píše vždy nepravdu, a tak jeho číslo neplatí.', 0, 'Zájem zdroje je dobré znát, ale číslo je třeba posoudit podle metody. Řád obou čísel je stejný.']] },
    { k: 'quiz', l: 'ekonomika', txt: 'Vratný PET může být podle německého úřadu UBA lepší než vratné sklo.', easy: 'Rozhoduje váha láhve, vzdálenost a kolikrát se použije.', q: 'Proč by lehčí vratná láhev mohla vyhrát nad vratným sklem?', o: [['Je lehčí, takže doprava spotřebuje méně energie.', 1, 'Ano. Rozhoduje váha, vzdálenost a počet cyklů.'], ['Plast se umyje rychleji, a tak se ušetří voda.', 0, 'Mytí není hlavní rozdíl. Rozhoduje váha, vzdálenost a počet cyklů.'], ['Plast je vždy lepší než sklo, ať jde o cokoli.', 0, 'Neplatí to vždy. Rozhodují podmínky.']] }
  ],
  sum: ['Obaly tvoří zhruba dvě pětiny plastového odpadu; brčka odhadem několik setin procenta.', 'Vratná láhev použitá mnohokrát je lepší než jednorázová.', 'Největší páka: méně plastu celkem a opakované použití.'],
  src: [['OECD – Global Plastics Outlook (PDF)', 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/02/global-plastics-outlook_a653d1c9/de747aef-en.pdf'], ['AP – brčka v oceánu', 'https://apnews.com/article/c1b6f8666138441d9af6054d8c096086'], ['Zero Waste Europe / Reloop – vratné obaly', 'https://zerowasteeurope.eu/wp-content/uploads/2020/12/zwe_reloop_executive-summary_reusable-vs-single-use-packaging_-a-review-of-environmental-impact_en.pdf'], ['Umweltbundesamt – vratné lahve', 'https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/mehrwegflaschen-sind-umweltfreundlicher-als'], ['Videnskab.dk – kritika čísla u tašek', 'https://videnskab.dk/naturvidenskab/skal-stofposen-bruges-7-100-gange-for-at-vaere-mere-miljoevenlig-end-plastikposen/']]
});

SVV.mission({
  id: 'bariera',
  ch: 5,
  t: 'Útes v horké vodě',
  place: 'Velký bariérový útes',
  lat: -18.3,
  lon: 147.7,
  lens: 'priroda',
  icon: 'nature',
  light: { countries: ['Austrálie'], r: 12, oceans: ['Korálové moře'] },
  nora: 'Korálům škodí hlavně plast. Když uklidíme moře, útes bude v pořádku.',
  steps: [
    { k: 'najdi', l: 'priroda', txt: 'Velký bariérový útes je dlouhý asi 2 300 km.', more: 'Rozloha chráněného území je 344 400 km² a útes tvoří asi 2 900 útesů.', easy: 'Útes leží u severovýchodního pobřeží Austrálie.', q: 'Najdi Velký bariérový útes.', at: [147.7, -18.3], km: 900, fb: 'Leží u severovýchodního pobřeží Austrálie v Korálovém moři.', h: ['Hledej u Austrálie.', 'Na severovýchodním pobřeží.', 'V Korálovém moři.'] },
    { k: 'order', mode: 'chain', l: 'veda', txt: 'Korály jsou živočichové, kteří žijí ve spolupráci s řasami. Oceán pohlcuje asi 90 % přebytečného tepla ze skleníkového jevu.', easy: 'Teplo z CO₂ ohřeje moře, korály v horké vodě zblednou a část z nich umře.', q: 'Seřaď řetěz od příčiny po následek.', top: 'Příčina', bottom: 'Následek', items: [['Spalování uhlí, ropy a plynu zvyšuje CO₂', 1], ['Oceán pohltí většinu přebytečného tepla', 2], ['Voda u útesu je příliš teplá', 3], ['Korály vyloučí barevné řasy a zblednou', 4], ['Když horko trvá, část korálů umře', 5]], fb: 'Hlavní hrozbou útesu je oteplení moře, ne plast. Bělení 2023–2025 zasáhlo 84,4 % plochy útesů světa.', h: ['Začni u příčiny oteplení.', 'Teplo jde do oceánu.', 'Bělení je až předposlední krok.'], gain: 'beleni' },
    { k: 'quiz', l: 'priroda', txt: 'Po bělení v roce 2024 klesl pokryv živými korály na severu útesu z 39,8 % na 30,0 %.', more: 'Na jihu klesl na 26,9 %. Byl to největší roční pokles od začátku měření (1986).', easy: 'Na severu útesu stále žije asi 30 % korálů. Útes je oslabený, ne mrtvý.', q: 'Je Velký bariérový útes „mrtvý“?', o: [['Ne, je zraněný: korály se mohou obnovit, ale pomalu.', 1, 'Ano. Většina sledovaných útesů má stále 10–50 % pokryv. Obnova trvá roky až desetiletí a potřebuje chladnější moře.'], ['Ano, útes je mrtvý a korály už se nikdy neobnoví.', 0, 'Většina útesů má pořád 10–50 % pokryv korály.'], ['Ne, útesu se nic nestalo, pokles byl jen chyba měření.', 0, 'Pokles byl skutečný a největší od začátku měření.']], h: ['Je 30 % živých korálů nula?', 'Útes je oslabený, ne mrtvý.', 'Korály se mohou obnovit, ale pomalu.'], gain: 'oceán-teplo' }
  ],
  deep: [
    { k: 'obhajoba', l: 'priroda', txt: 'Na severu Velkého bariérového útesu klesl po bělení v roce 2024 pokryv živými korály z 39,8 % na 30,0 %.', easy: 'Ubylo asi 10 bodů ze 40. Kolik je to procent ze 40?', q: 'O kolik procent živých korálů na severu ubylo?', min: 0, max: 100, step: 1, unit: '%', ans: 25, tol: 4, fb: '(39,8 − 30,0) ÷ 39,8 ≈ 25 % (výpočet). Zmizela asi čtvrtina živých korálů.', why: 'Jak jsi počítal{a}? Jedna věta.' },
    { k: 'quiz', l: 'priroda', txt: 'Podle FAO (2025) je zhruba třetina hodnocených populací mořských ryb nadměrně lovená. Podle množství úlovku ale asi tři čtvrtiny ryb pocházejí z udržitelně lovených populací.', more: 'Nadměrně lovených je 35–38 % hodnocených populací.', easy: 'Jedno číslo počítá populace ryb, druhé tuny úlovku.', q: 'Jak je možné, že platí obojí?', o: [['Velké populace se loví udržitelněji, malých přelovených je víc.', 1, 'Ano. Záleží, co počítáš: populace, nebo tuny ryb.'], ['Jedno z čísel je chybné, protože si navzájem odporují.', 0, 'Obě čísla platí, měří jinou věc.'], ['Čísla jsou z různých let, a proto si odporují.', 0, 'Obě čísla jsou ze stejného hodnocení. Jde o dvě metody počítání.']] }
  ],
  sum: ['Útes nejvíc ohrožuje oteplení moře (bělení), ne plast.', 'Bělení 2023–2025 zasáhlo 84,4 % útesů světa.', 'Útes je zraněný, ne mrtvý; obnova trvá roky.'],
  src: [['NOAA Coral Reef Watch – 4. globální bělení', 'https://coralreefwatch.noaa.gov/satellite/research/coral_bleaching_report.php'], ['AIMS – stav útesu 2024/25', 'https://www.aims.gov.au/monitoring-great-barrier-reef/gbr-condition-summary-2024-25'], ['GBRMPA – fakta o útesu', 'https://www.gbrmpa.gov.au/learn/fascinating-facts-about-great-barrier-reef'], ['UNESCO-IOC – stav oceánu 2024', 'https://www.ioc.unesco.org/en/articles/state-ocean-report-2024-date-knowledge-ocean-action'], ['FAO – stav rybích populací (2025)', 'https://openknowledge.fao.org/server/api/core/bitstreams/85cda2c5-0383-404a-b5c9-4c610bbe164f/content']]
});
