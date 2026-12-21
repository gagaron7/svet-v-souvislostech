/* Kapitola 8 – Česko ve světě (finále). Fakta: fakta-5-8.md, F8.1–F8.16 (2. kolo: bez počtu obětí 2002, Chýně městem od 5. 5. 2023, bez toho, kam teče chýňský potok). */
SVV.chapter({
  id: 8,
  t: 'Česko ve světě – finále',
  sub: 'Česko v síti vody, jídla, energie a lidí. A velká mapa souvislostí.',
  color: '#ff7b4f',
  icon: 'atlas',
  lat: 50,
  lon: 14,
  code: '',
  hyp: 'Česko je malé; svět se nás skoro netýká.',
  nora: { start: 'Poslední kapitola. Jedno místo čeká na závěrečné propojení: Česko. Poslední uzel nesedí v žádném atlasu – je to tvůj.', before: 'Řeknou ti: jednu větu. Neodpovídej větou. Ukaž mapu. A pak jim řekni, kam by sáhli nejdřív.', end: 'Atlas zůstane zapnutý. Klamné zkratky tě už nezmátnou. A víš, co je zvláštní? Svět zůstal stejně složitý. Jenom ti teď dává smysl.', signal: 'Poslední signál: první nový uzel není v atlasu žádného místa. Je to zadání pro vás. Co byste do atlasu přidali?' },
  tma: { start: 'Svět skoro celý svítí. Jen Česko zůstalo slabé. Až ji rozsvítíš, přijde úsvit.', end: 'Podívej: úsvit. Atlas svítí celý a Klamné zkratky tě už nezmátnou. Svět zůstal stejně složitý. Jenom ti teď dává smysl.' },
  light: { continents: ['EU', 'RU', 'AN'], oceans: ['Baltské moře', 'Černé moře'] },
  brief: { t: 'Velká mapa souvislostí', q: ['Které souvislosti z celého pololetí vás nejvíc překvapily?', 'Jak je naše město a Česko propojené se světem: voda, jídlo, energie, lidé?', 'Rada chce jednu větu. Co jí ukážete místo ní – a kam by měla sáhnout nejdřív?'] },
  xr: [['tri-more', 'cesta-labe', 'Většina Čech patří přes Vltavu a Labe k povodí Severního moře.'], ['chyne-sit', 'suburbanizace', 'Okolí velkých českých měst roste díky vnitřní migraci.'], ['emise-cr', 'paka-energie', 'Česko má víc emisí na osobu než EU; páka je v energetice.'], ['retez-energie', 'beleni', 'Co spalujeme u nás, mění moře na druhém konci světa.']]
});
SVV.concepts([
  ['tri-more', 'Rozvodí tří moří', 'priroda', 'Labe do Severního, Odra do Baltského, Morava přes Dunaj do Černého moře.'],
  ['karluv-most', 'Karlův most a povodně', 'historie', '1357–1402; povodeň 1890 strhla tři oblouky, v roce 2002 most vydržel.'],
  ['povodne', 'Povodně a oteplení', 'priroda', '2002 i 2024 škody kolem 70 mld. Kč; oteplení riziko zvyšuje, jednu povodeň mu přičíst nejde.'],
  ['chyne-sit', 'Česko v síti světa', 'lide', 'Jídlo, energie, odpad a emise propojují každé české město se světem.'],
  ['jidlo-cr', 'Jídlo Česka', 'ekonomika', 'Zhruba ze čtyř pětin (78 %) soběstačné v základních potravinách.'],
  ['emise-cr', 'Emise Česka', 'priroda', 'Česko asi 7,7 t CO₂ na osobu, EU asi 5,5 t, svět asi 4,7 t (2023).'],
  ['odpady-cr', 'Odpad Česka', 'lide', '536,9 kg komunálního odpadu na osobu (2023), 42 % na skládku.'],
  ['wichterle', 'Měkké čočky', 'veda', 'Wichterle vyrobil první měkké hydrogelové čočky na Štědrý den 1961.'],
  ['robot', 'Slovo robot', 'kultura', 'Vymyslel Josef Čapek, Karel ho použil v R.U.R. (1920).'],
  ['hz', 'Hanzelka a Zikmund', 'historie', '1947–1950: 44 zemí, 111 000 km.'],
  ['retez-energie', 'Řetěz: energie → útes', 'veda', 'Spalování → CO₂ → teplejší oceán → bělení korálů.'],
  ['velka-paka', 'Velká páka', 'ekonomika', 'Co má největší dopad: energie, jídlo, opakované použití.']
]);

SVV.mission({
  id: 'praha',
  ch: 8,
  t: 'Praha a Vltava: řeka v dějinách',
  place: 'Praha · Karlův most',
  lat: 50.0865,
  lon: 14.4114,
  lens: 'historie',
  icon: 'history',
  light: { countries: ['Česko'], r: 6 },
  nora: 'Povodně u nás přišly až se změnou klimatu. Dřív nebyly.',
  steps: [
    { k: 'order', mode: 'chain', l: 'historie', txt: 'Základní kámen Karlova mostu byl položen v roce 1357.', more: 'Most byl dokončen v roce 1402. V září 1890 vory a dřevo podemlely pilíře a zřítily se tři oblouky; oprava skončila v listopadu 1892.', easy: 'Most se začal stavět ve 14. století, povodeň ho poškodila v roce 1890 a další velké povodně přišly v letech 2002 a 2024.', q: 'Seřaď události od nejstarší.', top: 'Nejdřív', bottom: 'Nejpozději', items: [['1357: začíná stavba Karlova mostu', 1], ['1402: most je dokončen', 2], ['1890: povodeň strhne tři oblouky', 3], ['2002: velká povodeň, most vydrží', 4], ['2024: povodně v Jeseníkách a na severní Moravě', 5]], fb: 'Velké povodně byly i v minulosti. Řeka se propisuje do dějin města.', h: ['Stavba trvala skoro 50 let.', 'Povodeň s vory byla v 19. století.', '2002 a 2024 jsou na konci.'], gain: 'karluv-most' },
    { k: 'quiz', l: 'priroda', txt: 'Česko leží na rozvodí tří moří.', more: 'Rozvodnice se setkávají u vrchu Klepý na Králickém Sněžníku.', easy: 'Vltava se vlévá do Labe a Labe teče do Severního moře.', q: 'Do kterého moře teče voda z Vltavy?', o: [['Do Severního moře.', 1, 'Ano, přes Labe. Odra teče do Baltského moře a Morava přes Dunaj do Černého.'], ['Do Černého moře.', 0, 'Tam teče Morava přes Dunaj.'], ['Do Baltského moře.', 0, 'Tam teče Odra.']], h: ['Vltava se vlévá do Labe.', 'Labe teče přes Německo.', 'Ústí u Cuxhavenu do Severního moře.'], gain: 'tri-more' },
    { k: 'mytus', l: 'priroda', txt: 'Povodně v září 2024 způsobily škody odhadem 69,9 mld. Kč.', more: 'Povodeň 2002: Vltava v Praze kulminovala 14. 8. 2002 průtokem 5 160 m³/s, přímé škody asi 73 mld. Kč. Na Švýcárně v Jeseníkách napršelo v září 2024 704,2 mm za šest dní. Česko je od roku 1961 asi o 2 °C teplejší.', easy: 'Velké povodně byly i dřív. Rok 2024 byl v Česku nejteplejší od roku 1961 a škody snižují předpovědi i krajina.', cards: [['Povodně přišly až se změnou klimatu.', 'm', 'Mýtus. Velké povodně byly i v letech 1890 a 2002. Oteplení riziko extrémních srážek zvyšuje, ale jednu povodeň mu přičíst nejde.'], ['Rok 2024 byl v Česku nejteplejší od roku 1961 (10,3 °C).', 'f', 'Fakt (ČHMÚ).'], ['O škodách rozhodují i předpovědi a krajina, která zadrží vodu.', 'f', 'Fakt. Protipovodňová opatření a předpovědi snižují škody.']], h: ['Kdy byla povodeň, která strhla most?', '1890.', 'Riziko roste, ale povodně tu byly vždy.'], gain: 'povodne' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Na stanici Švýcárna napršelo 15. 9. 2024 za jeden den 385,6 mm, za 11.–16. 9. celkem 704,2 mm.', easy: 'Vyděl 385,6 číslem 704,2 a vynásob stem.', q: 'Kolik procent šestidenního úhrnu spadlo za jediný den?', min: 0, max: 100, step: 1, unit: '%', ans: 55, tol: 5, fb: '385,6 ÷ 704,2 ≈ 55 % (výpočet). Víc než polovina šestidenního úhrnu spadla za jediný den.', why: 'Jak jsi počítal{a}? Jedna věta.' }
  ],
  sum: ['Karlův most přežil povodeň 2002, ale v roce 1890 se zřítily tři oblouky.', 'Vltava teče přes Labe do Severního moře; Česko je na rozvodí tří moří.', 'Oteplení zvyšuje riziko povodní, jednu povodeň mu přičíst nejde.'],
  src: [['ČSÚ – voda z Česka teče do tří moří', 'https://statistikaamy.csu.gov.cz/voda-z-ceska-tece-do-tri-mori'], ['Muzeum Karlova mostu – oprava po 1890', 'https://www.muzeumkarlovamostu.cz/cz/karluv-most/oprava-karlova-mostu/oprava-karlova-mostu-po-povodni-r-1890'], ['Povodí Vltavy – povodňová zpráva 2002', 'https://www.dibavod.cz/data/povodnove_zpravy/vltava/vltava_08_2002.pdf'], ['MŽP – vyhodnocení povodně 2024', 'https://mzp.gov.cz/system/files/2026-02/OOV_03_3_Tejkalova_Vyhodnoceni_povodne_2024_20260223.pdf'], ['ČHMÚ – teplota a srážky 2024', 'https://www.chmi.cz/o-chmu/aktuality/2025/teplota-a-srazky-na-uzemi-cr-za-rok-2024']]
});

SVV.mission({
  id: 'chyne',
  ch: 8,
  t: 'Česko: moje město na mapě',
  place: 'Česko · střední Evropa',
  lat: 49.82,
  lon: 15.47,
  lens: 'lide',
  icon: 'pin',
  light: { countries: ['Česko'], r: 5 },
  nora: 'Česko je malé. Svět se nás skoro netýká. Teď to ověříme na jednom městě.',
  steps: [
    { k: 'najdi', l: 'lide', txt: 'Česko leží ve střední Evropě a s celým světem ho spojuje obchod, energie, řeky i pohyb lidí.', more: 'Česko leží na rozvodí tří moří a je silně zapojené do evropského i světového obchodu (ČSÚ).', easy: 'Česko leží uprostřed Evropy.', q: 'Najdi na glóbu Česko.', at: [15.47, 49.82], km: 360, fb: 'Česko leží ve střední Evropě — odsud vedou nitě do všech koutů světa.', h: ['Hledej v Evropě.', 'Uprostřed Evropy mezi Německem a Polskem.', 'Střední Evropa.'], gain: 'chyne-sit' },
    { k: 'mytus', l: 'ekonomika', txt: 'Česko v síti světa: jídlo, energie, odpad.', easy: 'Česko si vypěstuje většinu základních potravin, plyn a ropu ale dováží. Recyklace odpadu smysl má.', cards: [['Česko je zhruba ze čtyř pětin (78 %) soběstačné v základních potravinách.', 'f', 'Fakt (ČSÚ). Potraviny přesto tvoří 5,1 % dovozu a bilance je záporná.'], ['Protože máme přebytek elektřiny, energie není problém.', 'm', 'Mýtus. Elektřinu vyvážíme, ale plyn a ropu dovážíme skoro celé.'], ['Třídění odpadu nemá smysl.', 'm', 'Mýtus. 43 % komunálního odpadu se recykluje; od roku 2030 se nesmí skládkovat odpad, který lze účelně recyklovat.']], h: ['Vzpomeň si na kapitolu 6.', 'Plyn a ropu dovážíme.', 'Recykluje se 43 %.'], gain: 'jidlo-cr' },
    { k: 'order', mode: 'tier', l: 'priroda', txt: 'Emise CO₂ na osobu v roce 2023.', more: 'Zdroje: Our World in Data, Světová banka.', easy: 'Průměrný Čech vypustí víc CO₂ než průměrný Evropan i průměrný člověk na světě.', q: 'Seřaď podle emisí CO₂ na osobu (2023).', top: 'Nejvíc', bottom: 'Nejméně', items: [['Česko', 3, 'asi 7,7–7,9 t'], ['EU', 2, 'asi 5,5 t'], ['Svět', 1, 'asi 4,7 t']], fb: 'Česko je malé, ale jeho emise na osobu jsou nad průměrem EU i světa. Svět se nás týká a my jeho.', h: ['Vzpomeň si na kapitolu 3.', 'Česko je nad průměrem.', 'Svět průměrně nejméně.'], gain: 'emise-cr' }
  ],
  deep: [
    { k: 'obhajoba', l: 'veda', txt: 'Průměrný obyvatel Česka vyprodukoval v roce 2023 536,9 kg komunálního odpadu; 42 % skončilo na skládce.', easy: 'Spočítej 42 % z 536,9: vynásob 536,9 × 0,42.', q: 'Kolik kg na osobu skončilo na skládce?', min: 0, max: 500, step: 5, unit: 'kg', ans: 225, tol: 20, fb: '536,9 × 0,42 ≈ 225 kg na osobu (výpočet).', why: 'Jak jsi počítal{a}? Jedna věta.' }
  ],
  sum: ['Česká města jsou napojená na svět jídlem, energií, vodou i odpadem.', 'Jídlo z velké části vlastní, plyn a ropa z dovozu.', 'Česko má víc emisí na osobu než EU i svět.'],
  src: [['ČSÚ – obyvatelstvo obcí 1. 1. 2025', 'https://csu.gov.cz/docs/107508/14c8ceab-3376-874e-eb28-22b7c5889655/1300722503.pdf'], ['ČSÚ – spotřeba potravin 2023', 'https://csu.gov.cz/produkty/spotreba-potravin-2023'], ['MŽP – odpady v roce 2023', 'https://mzp.gov.cz/cz/pro-media-a-verejnost/aktuality/archiv-tiskovych-zprav/odpady-v-roce-2023-pokles-skladkovani'], ['Our World in Data – CO₂ na osobu', 'https://ourworldindata.org/grapher/co-emissions-per-capita?tab=table&time=2000..2023']]
});

SVV.mission({
  id: 'cesi-svet',
  ch: 8,
  t: 'Češi, kteří změnili svět',
  place: 'Praha · svět',
  lat: 50.09,
  lon: 14.42,
  lens: 'kultura',
  icon: 'spark',
  light: { countries: ['Česko'], r: 6 },
  nora: 'Wichterle vynalezl kontaktní čočky a Karel Čapek slovo robot. To je známé.',
  steps: [
    { k: 'quiz', l: 'kultura', txt: 'Hru R.U.R. napsal Karel Čapek a uvedla se v roce 1920.', more: 'Slovo „robota“ znamenalo nucenou práci poddaných.', easy: 'Slovo robot vymyslel Karlův bratr Josef.', q: 'Kdo vymyslel slovo „robot“?', o: [['Josef Čapek, Karlův bratr.', 1, 'Ano. Karel slovo použil ve hře R.U.R. a sám to potvrdil v Lidových novinách 24. 12. 1933.'], ['Karel Čapek, autor hry.', 0, 'Karel slovo použil, ale vymyslel ho jeho bratr Josef.'], ['Otto Wichterle, chemik.', 0, 'Wichterle vynalezl měkké kontaktní čočky.']], h: ['Byli to dva bratři.', 'Josef byl malíř, Karel spisovatel.', 'Slovo navrhl malíř Josef.'], gain: 'robot' },
    { k: 'mytus', l: 'veda', txt: 'Otto Wichterle a Drahoslav Lím popsali v roce 1960 v časopise Nature gel HEMA.', more: 'Na Štědrý den 1961 vyrobil Wichterle doma první čtyři měkké čočky na přístroji ze stavebnice Merkur.', easy: 'Wichterle vynalezl měkké čočky, ne všechny čočky. Diviš postavil něco jiného než Franklinův bleskosvod.', cards: [['Wichterle vynalezl kontaktní čočky.', 'p', 'Polopravda. Vynalezl měkké hydrogelové čočky. Tvrdé kontaktní čočky existovaly už dřív.'], ['Hanzelka a Zikmund projeli v letech 1947–1950 v Tatře 87 Evropu, Afriku a Latinskou Ameriku: 44 zemí, 111 000 km.', 'f', 'Fakt. Z toho 61 700 km v Tatře, zbytek jinými prostředky.'], ['Prokop Diviš vynalezl bleskosvod dřív než Franklin.', 'p', 'Polopravda. Diviš postavil v roce 1754 uzemněný „povětrnostní stroj“, šlo ale o jiný princip než Franklinova tyč.']], h: ['Pozor na „vynalezl“ bez upřesnění.', 'Wichterle: měkké čočky.', 'Diviš: jiný princip.'], gain: 'wichterle' },
    { k: 'order', mode: 'chain', l: 'historie', txt: 'Další čeští vynálezci: Josef Ressel (lodní šroub), Jakub Kryštof Rad (kostkový cukr) a Jaroslav Heyrovský (Nobelova cena za polarografii).', more: 'Privilegium na lodní šroub 1827, kostkový cukr 1843, Nobelova cena 1959.', easy: 'Ressel 1827, Rad 1843, Čapek 1920, Heyrovský 1959, Wichterle 1961.', q: 'Seřaď od nejstarší.', top: 'Nejdřív', bottom: 'Nejpozději', items: [['Ressel: privilegium na lodní šroub (1827)', 1], ['Rad: kostkový cukr (1843)', 2], ['Čapek: hra R.U.R. (1920)', 3], ['Heyrovský: Nobelova cena (1959)', 4], ['Wichterle: první měkké čočky (1961)', 5]], fb: 'Nápady z Česka se rozšířily do celého světa.', h: ['Ressel je nejstarší.', 'Cukr 1843.', 'Čočky 1961 jsou nejnovější.'], gain: 'hz' }
  ],
  deep: [
    { k: 'zdroje', l: 'veda', txt: 'Dvě tvrzení o tom, co vynalezl Otto Wichterle.', easy: 'Spolehlivější je původní vědecký článek než krátké převyprávění.', a: ['Příspěvek na sociální síti', 'Wichterle vynalezl kontaktní čočky.'], b: ['Článek Wichterleho a Líma v časopise Nature (1960)', 'Popisuje gel HEMA, ze kterého se dají dělat měkké čočky.'], q: 'Který zdroj je důvěryhodnější a proč?', o: [['Článek v Nature, protože je to původní vědecký zdroj autorů.', 1, 'Ano. Wichterle vynalezl měkké hydrogelové čočky; tvrdé kontaktní čočky existovaly už dřív. Původní zdroj je spolehlivější než převyprávění.'], ['Příspěvek, protože ho napsal někdo, kdo čočky sám nosí.', 0, 'Osobní zkušenost neověří, kdo co vynalezl. Tvrdé čočky existovaly už dřív.'], ['Oba stejně, protože oba zmiňují Wichterleho a čočky.', 0, 'Zmiňují stejné jméno, ale jen článek je původní zdroj. Příspěvek to zjednodušil na polopravdu.']] },
    { k: 'obhajoba', l: 'historie', txt: 'Hanzelka a Zikmund ujeli na první cestě 111 000 km, z toho 61 700 km v Tatře 87.', easy: 'Vyděl 61 700 číslem 111 000 a vynásob stem.', q: 'Kolik procent cesty ujeli v Tatře?', min: 0, max: 100, step: 1, unit: '%', ans: 56, tol: 4, fb: '61 700 ÷ 111 000 ≈ 56 %. Zbytek jinými dopravními prostředky.', why: 'Jak jsi počítal{a}? Jedna věta.' }
  ],
  sum: ['Slovo robot vymyslel Josef Čapek, Karel ho použil v R.U.R. (1920).', 'Wichterle vynalezl měkké hydrogelové čočky (1961).', 'Hanzelka a Zikmund: 44 zemí, 111 000 km.'],
  src: [['Český rozhlas – R.U.R. a slovo robot', 'https://cesky.radio.cz/pred-sto-lety-byla-uvedena-capkova-hra-rur-poprve-se-v-ni-objevilo-slovo-robot-8696059'], ['Nature 1960 – Wichterle & Lím', 'https://www.nature.com/articles/185117a0'], ['Radio Prague – čočky 1961', 'https://english.radio.cz/contact-lenses-1961s-christmas-present-world-8736952'], ['Muzeum Tatra – Hanzelka a Zikmund', 'https://www.muzeumtatra.cz/clanky/75-vyroci-prvni-cesty-h-z-afrika-snu-a-skutecnosti'], ['Nobelprize.org – Heyrovský', 'https://www.nobelprize.org/prizes/chemistry/1959/heyrovsky/facts/'], ['Czech Profile – čeští vynálezci', 'https://www.czech-profile.cz/cesti-vynalezci/']]
});

SVV.mission({
  id: 'velka-mapa',
  ch: 8,
  t: 'Velká mapa souvislostí',
  place: 'Celý svět',
  lat: 30,
  lon: 15,
  lens: 'veda',
  icon: 'network',
  final: true,
  light: { countries: [], r: 30 },
  nora: 'Slyšení začíná. Rada chce jednu větu: co je příčinou problémů světa? Neodpovídej větou. Ukaž mapu.',
  zk: 'Požadovaná délka odpovědi: jedna věta.',
  write: 'Nejdůležitější souvislost je … protože …',
  steps: [
    { k: 'order', mode: 'chain', l: 'veda', txt: 'Řetěz A: energie → oceán → útes. Všechna čísla už znáš.', easy: 'Spalování paliv ohřívá svět, oceán pohltí teplo a korály v teplé vodě blednou.', q: 'Poskládej řetěz od příčiny k následku.', top: 'Příčina', bottom: 'Následek', items: [['Spalování fosilních paliv (energetika: 34 % světových emisí, 2019)', 1], ['Rekordní emise CO₂ z energetiky: 37,8 mld. t (2024)', 2], ['Oceán pohltí asi 90 % přebytečného tepla', 3], ['Bělení korálů: 84 % plochy útesů (2023–2025)', 4], ['Méně živých korálů na Velkém bariérovém útesu', 5]], fb: 'Všechno spolu souvisí: co spalujeme u nás, mění moře na druhém konci světa.', h: ['Začni příčinou: co pálíme?', 'Každá šipka znamená „proto“.', 'Korály jsou na konci.'], gain: 'retez-energie' },
    { k: 'order', mode: 'chain', l: 'ekonomika', txt: 'Řetěz B: mobil → kobalt → odpad.', easy: 'Kobalt se těží v Kongu a zpracuje v Číně. Z telefonu je po letech odpad a recyklace šetří těžbu.', q: 'Poskládej řetěz B.', top: 'Začátek', bottom: 'Konec', items: [['Telefon potřebuje baterii', 1], ['Kobalt: DR Kongo těží asi 75 % (2024)', 2], ['Čína ho zpracuje (asi 78 %)', 3], ['Po pár letech elektroodpad (ve světě 62 mil. t za rok 2022)', 4], ['Recyklace (v roce 2022 asi 22 %) snižuje potřebu těžby', 5]], fb: 'Recyklace a delší používání věcí zkracují celý řetěz.', h: ['Začni telefonem.', 'Pak těžba a zpracování.', 'Recyklace je na konci a zároveň řešení.'] },
    { k: 'order', mode: 'tier', l: 'lide', txt: 'Páka: Rada se ptá, kam sáhnout nejdřív. Seřaď kroky podle řádu dopadu, který jsi poznal{a} během výpravy.', easy: 'Největší páky jsou energie a jídlo, nejmenší nabíječka a brčka.', q: 'Seřaď kroky od největšího po nejmenší dopad.', top: 'Největší dopad', bottom: 'Nejmenší dopad', items: [['Změnit energetiku (34 % světových emisí)', 3, 'velký'], ['Jíst méně hovězího a neplýtvat jídlem', 3, 'velký'], ['Používat věci déle a víckrát (vratné obaly, oprava telefonu)', 2, 'střední'], ['Vytahovat nabíječku ze zásuvky', 1, 'malý'], ['Nepoužívat brčka', 1, 'malý']], fb: 'Drobnosti jsou dobré návyky, ale vítěznou odpovědí nejsou. Největší páky jsou energie, jídlo a opakované použití.', h: ['Vzpomeň si na kapitoly 1, 5 a 6.', 'Brčka a nabíječka jsou malé.', 'Energie a jídlo nahoru.'], gain: 'velka-paka' }
  ],
  deep: [

  ],
  sum: ['Řetězy ukazují, že místa na světě spolu souvisejí.', 'Největší páky: energie, jídlo, opakované použití.', 'Místo jedné věty: mapa souvislostí.'],
  src: [['IPCC AR6 WGIII – shrnutí', 'https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SPM.pdf'], ['IEA – CO₂ 2024', 'https://www.iea.org/reports/global-energy-review-2025/co2-emissions'], ['NOAA Coral Reef Watch', 'https://coralreefwatch.noaa.gov/satellite/research/coral_bleaching_report.php'], ['USGS – Cobalt 2026', 'https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-cobalt.pdf'], ['ITU – Global E-waste Monitor 2024', 'https://www.itu.int/en/mediacentre/Pages/PR-2024-03-20-e-waste-recycling.aspx']]
});
