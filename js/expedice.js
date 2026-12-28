/* Svět v souvislostech: Expedice (v3.0)
   Rozšiřuje mise o:
   1) živé rozhovory s lidmi z místa (volba otázky bez zamčené obrazovky),
   2) čtyři hmatatelné minihry napříč všemi 8 kapitolami:
      - retezec   (Řetězec souvislostí: místní událost → mechanismus → globální dopad)
      - detektiv  (Detektiv informací: titulek → postoj vč. „Zatím nevím“ → nové důkazy → přehodnocení)
      - rovnovaha (Rovnováha území: posuvníky a živé ukazatele Příroda / Lidé / Budoucnost)
      - stopar    (Stopař souvislostí: vícekroková trasa po 3D glóbu se jiskrou a směrem)
   Všechna čísla a tvrzení vycházejí výhradně z ověřených podkladů kapitol (fakta-1-4.md, fakta-5-8.md). */
(function () {
  const C = window.CONTENT;
  if (!C || !C.MISSIONS) return;
  const byId = (id) => C.MISSIONS.find((m) => m.id === id);

  /* ---------- 1) Rozhovory s místními ---------- */
  const DIALOGS = {
    nil: {
      who: 'Tarek', role: 'rybář u soutoku Nilu v Chartúmu', glyph: 'T',
      open: 'Vítej u soutoku. Tady se Bílý Nil potkává s Modrým. Každý podzim se tu lidé ptají, kolik vody letos přijde z hor.',
      opts: [
        { q: 'Proč je kolem přehrady tolik sporů?', a: 'Etiopie potřebuje elektřinu pro miliony lidí a Egypt je ze 95 % závislý na vodě z Nilu. Když se díváš jen z jednoho břehu, druhá strana vypadá jako nepřítel.', trait: 'zvedavost' },
        { q: 'Jak to vidí lidé přímo u řeky?', a: 'Nám nejde o politiku, ale o to, aby řeka byla předvídatelná. Když se státy domluví na datech o průtoku, pomůže to všem po proudu.', trait: 'otevrenost' },
        { q: 'Ukaž mi rovnou mapu a čísla.', a: 'Jasně, pojďme se podívat na povodí z výšky — z glóbu to dává největší smysl.', trait: 'souvislosti' }
      ]
    },
    aral: {
      who: 'Aida', role: 'učitelka zeměpisu v Mojnaku', glyph: 'A',
      open: 'Dřív tady za mým domem šplouchalo moře a kotvily rybářské lodě. Dnes je tam písek a sůl. Lidé se často diví, jak může zmizet celé moře.',
      opts: [
        { q: 'Co za to může nejvíc?', a: 'Dvě velké řeky se v 60. letech odvedly do kanálů na bavlníková pole. Nebyla to náhoda, ale rozhodnutí, které nepočítalo s následky.', trait: 'souvislosti' },
        { q: 'Dá se vůbec něco zachránit?', a: 'Severní část jezera se po stavbě hráze částečně vrátila a s ní i ryby. Ukazuje to, že krajina se umí hojit, když jí dáme šanci.', trait: 'zvedavost' },
        { q: 'Zatím o tom nic nevím — ukaž mi to krok po kroku.', a: 'To je nejlepší výchozí bod. Poskládáme si celý řetěz příčin a následků společně.', trait: 'otevrenost' }
      ]
    },
    'virtualni-voda': {
      who: 'Emil', role: 'průvodce expedice', glyph: 'E',
      open: 'Když si ráno dáš čokoládu a oblékneš tričko, nevidíš ani kapku vody. Přesto ji někdo musel spotřebovat tisíce kilometrů odtud.',
      opts: [
        { q: 'Kolik vody se v jedné věci schová?', a: 'Víc, než si většina lidí tipne. Třeba na jedno bavlněné tričko padnou tisíce litrů.', trait: 'zvedavost' },
        { q: 'Znamená to, že nemáme nic kupovat?', a: 'Vůbec ne. Stačí vědět, kde jsou největší rozdíly — a nedělat si výčitky kvůli maličkostem.', trait: 'otevrenost' }
      ]
    },
    'voda-paka': {
      who: 'Emil', role: 'průvodce expedice', glyph: 'E',
      open: 'Tady zkusíš něco těžšího: rozdělit vodu v území tak, aby přežila řeka, pole i města. Hned uvidíš, proč jednoduché rady nefungují.',
      opts: [
        { q: 'Chci si zkusit najít rovnováhu.', a: 'Výborně. Všímej si, co se stane, když jednu stranu vytáhneš moc vysoko.', trait: 'souvislosti' },
        { q: 'Nejdřív chci vědět, kam teče nejvíc vody.', a: 'Dobrá otázka — většina sladké vody na světě nejde do kohoutků, ale do zemědělství.', trait: 'zvedavost' }
      ]
    },
    kakao: {
      who: 'Amina', role: 'pěstitelka kakaa, Pobřeží slonoviny', glyph: 'A',
      open: 'Kakaovník potřebuje stín, teplo a trpělivost. Z jedné tabulky čokolády v Evropě ale k farmáři dorazí jen malý zlomek ceny.',
      opts: [
        { q: 'Proč farmář dostane tak málo?', a: 'Surové boby mají nízkou cenu; největší část peněz zůstává u dopravy, zpracování a prodeje v bohatších zemích.', trait: 'zvedavost' },
        { q: 'Pomůže, když čokoládu přestaneme kupovat?', a: 'Když přestanete kupovat úplně, přijdeme o obživu. Smysl má férovější cena a ochrana lesa.', trait: 'otevrenost' }
      ]
    },
    'mistni-jidlo': {
      who: 'Pavel', role: 'agronom u Prahy', glyph: 'P',
      open: 'Hodně lidí věří, že hlavní problém jídla je dlouhá cesta lodí nebo kamionem. Jenže čísla občas překvapí i zkušené.',
      opts: [
        { q: 'Není místní vždycky nejšetrnější?', a: 'Záleží na tom, CO jíš, nejen ODKUD to je. Pojďme si to ověřit na důkazech.', trait: 'otevrenost' },
        { q: 'Jak velký podíl má doprava?', a: 'U většiny potravin menší, než se říká — velkou roli hraje samotná výroba a plýtvání.', trait: 'zvedavost' }
      ]
    },
    gronsko: {
      who: 'Nuka', role: 'student z Nuuku v Grónsku', glyph: 'N',
      open: 'U nás led není obrázek z učebnice. Když v létě taje rychleji, mění to náš lov i přístavy — a za pár desetiletí i pobřeží na druhé straně světa.',
      opts: [
        { q: 'Jak může tání v Grónsku ovlivnit tropický ostrov?', a: 'Voda z pevninského ledovce přitéká do světového oceánu. Oceán je jeden spojený celek.', trait: 'souvislosti' },
        { q: 'Proč taje Arktida rychleji než zbytek planety?', a: 'Tmavá voda a půda pohlcují víc tepla než bílý led. Říká se tomu zpětná vazba.', trait: 'zvedavost' }
      ]
    },
    amazonie: {
      who: 'Davi', role: 'průvodce z povodí Amazonky', glyph: 'D',
      open: 'O našem pralese koluje na internetu spousta hesel. Některá znějí krásně, ale nejsou přesná — a pravda je přitom ještě zajímavější.',
      opts: [
        { q: 'Nejsou to opravdu „plíce planety“?', a: 'Amazonie produkuje hodně kyslíku, ale sama ho téměř všechen spotřebuje. Její největší síla je v zadržování uhlíku a vytváření deště.', trait: 'otevrenost' },
        { q: 'Proč mizí kusy pralesa?', a: 'Hlavně kvůli pastvinám pro dobytek a polím. A poptávka přichází z celého světa, včetně Evropy.', trait: 'souvislosti' }
      ]
    },
    skvrna: {
      who: 'Klára', role: 'oceánografka na výzkumné lodi', glyph: 'K',
      open: 'Když lidé slyší „plastový ostrov“, představí si pevnou skládku, po které se dá chodit. Ve skutečnosti je to spíš řídká polévka drobných úlomků.',
      opts: [
        { q: 'Odkud se ty plasty berou?', a: 'Většina ze souše — z řek, pobřeží a také ze ztracených rybářských sítí. Proudy je pak stáhnou do vírů.', trait: 'zvedavost' },
        { q: 'Mám zatím jen hrubou představu — pojďme se podívat na fakta.', a: 'Super přístup. Poskládáme si cestu plastu z ruky až do oceánského víru.', trait: 'otevrenost' }
      ]
    },
    lithium: {
      who: 'Mateo', role: 'geolog v chilské Atacamě', glyph: 'M',
      open: 'V telefonu i elektroautě máš kovy, které projely půl světa. Přechod na čistší energii šetří emise, ale i baterie mají svou stopu v krajině.',
      opts: [
        { q: 'Kde všude se baterie vlastně rodí?', a: 'Lithium se těží hlavně v Austrálii a Jižní Americe, kobalt v DR Kongo a většina zpracování probíhá v Číně.', trait: 'souvislosti' },
        { q: 'Dá se to řešit bez nového dolování?', a: 'Delší životnost telefonů, opravy a recyklace dokážou snížit potřebu nové těžby.', trait: 'zvedavost' }
      ]
    },
    lagos: {
      who: 'Tunde', role: 'student architektury v Lagosu', glyph: 'T',
      open: 'Lagos nespí. Každý den sem přijíždějí noví lidé z venkova za prací a školou. Je tu obrovská energie — a taky obrovský tlak na bydlení a dopravu.',
      opts: [
        { q: 'Proč město roste tak rychle?', a: 'Když na venkově chybí práce a půda, město je naděje. Problém nastane, když domy a vodovod nestíhají tempo lidí.', trait: 'zvedavost' },
        { q: 'Žijí v Africe všichni v megaměstech?', a: 'Vůbec ne — a ani na světě ne: 96 % měst má méně než milion obyvatel. Záleží i na tom, jak město definuješ.', trait: 'otevrenost' }
      ]
    },
    chyne: {
      who: 'Marek', role: 'urbanista v českém městě', glyph: 'M',
      open: 'Města v Česku se za posledních dvacet let hodně proměnila. Na jednom běžném českém městě uvidíš úplně stejné síly jako ve velkém světě.',
      opts: [
        { q: 'Jak české město souvisí se zbytkem planety?', a: 'Od jídla na stole přes energii až po odpad v popelnici. A lidé hledají dostupné bydlení i přírodu — stejně jako v jiných koutech světa.', trait: 'souvislosti' },
        { q: 'Chci si zkusit navrhnout rovnováhu pro město.', a: 'Pojď na to. Uvidíš, jak těžké je vyvážit nové byty, zeleň a dopravu.', trait: 'zvedavost' }
      ]
    }
  };

  /* ---------- 2) Čtyři nové minihry napříč kapitolami ---------- */
  // Helper pro vložení nebo nahrazení kroku při zachování gain
  function setStep(missionId, idx, step) {
    const m = byId(missionId);
    if (!m) return;
    if (idx >= 0 && idx < m.steps.length) {
      const old = m.steps[idx];
      if (!step.gain && old.gain) step.gain = old.gain;
      m.steps[idx] = step;
    } else {
      m.steps.push(step);
    }
  }

  // --- KAPITOLA 1: všechny 4 typy miniher hned v první kapitole! ---
  // 1a) nil: Stopař souvislostí (2-kroková trasa po Nilu: Chartúm → Káhira) + Detektiv informací
  setStep('nil', 0, {
    k: 'stopar', l: 'priroda',
    txt: 'Nil propojuje 11 států Afriky. Vydej se po jeho proudu od soutoku až k deltě.',
    more: 'Nil je dlouhý asi 6 700 km. Asi 95 % Egypťanů žije v jeho údolí a deltě. (FAO, UNESCO)',
    easy: 'Bílý a Modrý Nil se slévají v Chartúmu (Súdán) a řeka ústí u Káhiry do Středozemního moře.',
    q: 'Vystopuj na glóbu dva body na cestě Nilu.',
    stops: [
      { name: 'Súdán (soutok Nilu)', hint: 'Hledej Súdán v severovýchodní Africe, jižně od Egypta.', at: [30.5, 15.5], km: 650 },
      { name: 'Egypt (ústí Nilu)', hint: 'Teď na sever po proudu — Egypt u Středozemního moře.', at: [30.8, 28.5], km: 600 }
    ],
    fb: 'Voda, která spadne v Etiopii a u Viktoriina jezera, živí o tisíce kilometrů dál miliony lidí v Egyptě. Jedna řeka = sdílený osud.',
    h: ['Začni v severovýchodní Africe v Súdánu.', 'Chartúm leží přibližně uprostřed mezi Egyptem a Etiopií.', 'Káhira je na severu Egypta u Středozemního moře.'],
    gain: 'sdilena-reka'
  });

  setStep('nil', 2, {
    k: 'detektiv', l: 'lide',
    txt: 'Na sociální síti se šíří ostrý titulek o sporu kolem přehrady GERD.',
    more: 'GERD v Etiopii má instalovaný výkon 5 150 MW a byla slavnostně otevřena v září 2025. K roku 2024 má jen 43 ze 153 zemí funkční dohody pro většinu sdílených vod (OSN).',
    easy: 'Každý stát má svůj důvod: Etiopie potřebuje elektřinu, Egypt vodu. Jednostranný titulek vynechává druhou stranu.',
    headline: '„Etiopie staví přehradu jen proto, aby připravila Egypt o vodu!“',
    sourceLabel: 'Virální příspěvek bez odkazu na data',
    q: 'Jak na tohle tvrzení reaguješ po prozkoumání důkazů?',
    clues: [
      ['Fakt 1 · Energetika', 'Etiopie potřebuje elektřinu pro desítky milionů obyvatel; GERD má instalovaný výkon 5 150 MW (slavnostně otevřena 9. 9. 2025).'],
      ['Fakt 2 · Závislost po proudu', 'Asi 95 % obyvatel Egypta žije u Nilu a země je na řece životně závislá.'],
      ['Fakt 3 · Řešení ve světě', 'Podle OSN (2024) jen 43 ze 153 zemí má funkční dohody o sdílených vodách — právě dohoda o napouštění je klíčem.']
    ],
    truth: 'zkreslene',
    o: [
      ['Titulek vynechává potřebu elektřiny v Etiopii a dělá ze střetu zájmů úmyslný útok.', 1, 'Přesně. Geograf hledá zájmy obou stran a data, ne viníka v jedné větě.'],
      ['Titulek je úplně přesný, protože přehrada žádnou elektřinu nevyrábí.', 0, 'Podle důkazů má GERD výkon 5 150 MW — elektřina je hlavní důvod stavby.'],
      ['Žádný spor neexistuje, protože Egypt má dost vlastních dešťů.', 0, 'Egypt leží v suché oblasti a 95 % obyvatel žije v údolí a deltě Nilu.']
    ],
    h: ['Podívej se na Fakt 1 a Fakt 2 společně.', 'Má každá strana legitimní potřebu?', 'Titulek zamlčuje potřebu elektřiny v Etiopii.'],
    gain: 'dohoda-voda'
  });

  // 1b) aral: Řetězec souvislostí (Propoj svět)
  setStep('aral', 1, {
    k: 'retezec', l: 'ekonomika',
    txt: 'Aral nezmizel přes noc. Poskládej řetězec od rozhodnutí na souši až po dopad na lidi a přírodu.',
    more: 'Odvod řek Amudarja a Syrdarja na zavlažování bavlny způsobil asi 90 % poklesu přítoku. V roce 2022 zbývalo asi 12 % původní plochy (68 000 km²).',
    easy: 'Bavlna potřebovala vodu → řeky se odvedly do kanálů → jezero vyschlo → z dna létá slaný prach.',
    q: 'Propoj čtyři články příběhu Aralu od příčiny k následku.',
    nodes: [
      { tag: 'Rozhodnutí', text: 'Rozšíření bavlníkových polí ve Střední Asii' },
      { tag: 'Mechanismus', text: 'Odvod řek Amudarja a Syrdarja do zavlažovacích kanálů' },
      { tag: 'Změna krajiny', text: 'Přítok klesl asi o 90 % a jezero přišlo o většinu vody' },
      { tag: 'Dopad na lidi', text: 'Konec rybolovu a písečné bouře se solí z vyschlého dna' }
    ],
    fb: 'Jedno rozhodnutí o tom, co pěstovat v suché krajině, přepsalo mapu na tisíce kilometrů daleko.',
    h: ['Co bylo úplně na začátku? Poptávka po bavlně.', 'Pak přišly kanály a odvod řek.', 'Nakonec klesla hladina a přišly solné bouře.'],
    gain: 'zavlazovani'
  });

  // 1c) voda-paka: Rovnováha území
  setStep('voda-paka', 1, {
    k: 'rovnovaha', l: 'ekonomika',
    txt: 'Představ si povodí velké řeky v suché oblasti. Máš tři páky, jak s vodou naložit.',
    more: 'Zemědělství spotřebuje asi 70 % odběrů sladké vody (FAO). Účinnější zavlažování a omezení ztrát v potrubí šetří násobně víc než krátká sprcha.',
    easy: 'Nastav posuvníky tak, aby měly příroda, místní lidé i budoucnost alespoň 60 %.',
    q: 'Najdi rovnováhu pro povodí, kde potřebuje vodu řeka, pole i města.',
    sliders: [
      { id: 'pole', label: 'Odběr vody pro pole', val: 80, min: 10, max: 100 },
      { id: 'kapka', label: 'Úsporné kapkové zavlažování', val: 25, min: 0, max: 100 },
      { id: 'reka', label: 'Ochrana průtoku v řece', val: 25, min: 0, max: 100 }
    ],
    calc: function (v) {
      const nature = Math.round(Math.max(5, Math.min(100, v.reka * 0.65 + v.kapka * 0.45 - Math.max(0, v.pole - 60) * 0.85)));
      const people = Math.round(Math.max(5, Math.min(100, v.pole * 0.55 + v.kapka * 0.55 - Math.max(0, v.reka - 80) * 0.35)));
      const future = Math.round(Math.max(5, Math.min(100, v.kapka * 0.6 + v.reka * 0.5 - Math.max(0, v.pole - 70) * 0.6)));
      let note = 'Uprav posuvníky a sleduj, jak se mění stav povodí.';
      if (v.pole > 75 && v.kapka < 45) note = 'Pole berou moc vody starým způsobem — řeka vysychá.';
      else if (v.pole < 30 && v.kapka < 50) note = 'Řeka má dost vody, ale farmáři nemají úrodu.';
      else if (nature >= 60 && people >= 60 && future >= 60) note = 'Rovnováha nalezena: úsporné zavlažování uživí pole i řeku.';
      return { nature, people, future, note };
    },
    goal: 60,
    fb: 'Největší pákou u vody není zakázat zemědělství, ale snížit ztráty a zavlažovat chytře — protože zemědělství tvoří asi 70 % odběrů sladké vody.',
    h: ['Zvyš kapkové zavlažování — pomáhá polím i řece zároveň.', 'Sniž hrubý odběr pro pole pod 65.', 'Přidej ochranu průtoku v řece alespoň nad 60.'],
    gain: 'paka-vody'
  });

  // --- KAPITOLA 2 (Jídlo) ---
  setStep('mistni-jidlo', 0, {
    k: 'detektiv', l: 'ekonomika',
    txt: 'Na školní nástěnce visí heslo o potravinách a klimatu. Zkus ho prověřit jako detektiv.',
    more: 'Doprava tvoří u většiny potravin menší část emisí než samotná výroba (např. u hovězího masa rozhoduje chov, ne vzdálenost). V EU se ročně vyhodí asi 131 kg jídla na osobu (Eurostat).',
    easy: 'U klimatu rozhoduje hlavně CO jíme a kolik vyhodíme, ne jen odkud jídlo přijelo.',
    headline: '„Když budeš jíst jen místní potraviny, máš automaticky nejnižší uhlíkovou stopu.“',
    sourceLabel: 'Zjednodušený leták na internetu',
    q: 'Co v tomhle tvrzení chybí?',
    clues: [
      ['Fakt 1 · Co vs. odkud', 'U většiny potravin vzniká větší část emisí při samotné výrobě (chov, hnojiva, využití půdy) než při dopravě lodí.'],
      ['Fakt 2 · Plýtvání', 'Velká část potravin se vůbec nesní — v EU připadá přes 100 kg potravinového odpadu na člověka za rok (Eurostat).'],
      ['Fakt 3 · Sezóna', 'Místní rajče z vytápěného skleníku v zimě může mít vyšší emise než rajče z teplé země dovezené lodí.']
    ],
    truth: 'zkreslene',
    o: [
      ['Chybí to, jaká potravina to je a jak se vypěstovala — doprava je jen část příběhu.', 1, 'Přesně. Místní a sezónní jídlo má smysl, ale samotná vzdálenost není celé vysvětlení.'],
      ['Tvrzení je vždy pravda bez jakýchkoli výjimek.', 0, 'Podívej se na Fakt 1 a Fakt 3: samotná výroba a vytápěné skleníky často převáží dopravu.'],
      ['Doprava potravin nemá na klima vůbec žádný vliv.', 0, 'Má vliv (hlavně letecká), jen u většiny potravin není hlavní složkou.']
    ],
    h: ['Porovnej emise z dopravy a ze samotné výroby.', 'Co se stane v zimě ve vytápěném skleníku?', 'Doprava je jen část příběhu.']
  });

  setStep('banan', 1, {
    k: 'retezec', l: 'ekonomika',
    txt: 'Banán na svačinu procestoval půl planety, než dozrál v obchodě. Poskládej jeho cestu.',
    more: 'Ekvádor je největší vývozce banánů na světě (FAO). V chladírenských kontejnerech plují banány do Evropy přibližně 15–19 dní.',
    easy: 'Sklizeň zelených banánů → chladírenská loď přes oceán → dozrání ve skladu → obchod.',
    q: 'Propoj cestu banánu z rovníku na tvůj stůl.',
    nodes: [
      { tag: 'Plantáž', text: 'Sklizeň zelených banánů v Ekvádoru' },
      { tag: 'Oceán', text: 'Plavba v chladírenském kontejneru (15–19 dní)' },
      { tag: 'Přístav', text: 'Vykládka v evropském přístavu a dozrávárna' },
      { tag: 'Domov', text: 'Prodej v českém obchodě po celý rok' }
    ],
    fb: 'Chladírenské kontejnery umožnily, aby tropické ovoce bylo v Evropě běžné i v zimě.',
    h: ['Banány se sklízejí ještě zelené.', 'Pak plují lodí přes oceán.', 'Dozrávají až blízko obchodu.']
  });

  setStep('snidane', 0, {
    k: 'stopar', l: 'ekonomika',
    txt: 'Kakao do ranního kakaa spojuje západní Afriku s evropskými přístavy a Českem.',
    more: 'Pobřeží slonoviny a Ghana produkují většinu světového kakaa (ICCO). Přes evropské přístavy (např. Rotterdam) míří boby do zpracoven a obchodů.',
    easy: 'Najdi nejdřív Pobřeží slonoviny v západní Africe, pak evropský přístav u Severního moře (Nizozemsko).',
    q: 'Vystopuj na glóbu cestu kakaa z Afriky do Evropy.',
    stops: [
      { name: 'Pobřeží slonoviny (pěstování)', hint: 'Hledej na pobřeží západní Afriky u Guinejského zálivu.', at: [-5.5, 7.5], km: 650 },
      { name: 'Západní Evropa (Severní moře)', hint: 'Teď na sever k evropským přístavům u Severního moře (Nizozemsko / Německo).', at: [5.5, 52.3], km: 550 }
    ],
    fb: 'Jediná snídaně propojuje farmáře u rovníku, námořní trasy i obchody v našem městě.',
    h: ['Pobřeží slonoviny je v západní Africe na pobřeží.', 'Rotterdam leží v Nizozemsku u Severního moře.']
  });

  // --- KAPITOLA 3 (Klima) ---
  setStep('gronsko', 1, {
    k: 'retezec', l: 'priroda',
    txt: 'To, co se spálí v elektrárnách a autech po světě, mění led v Grónsku a pak pobřeží tisíce kilometrů daleko.',
    more: 'Grónský ledovec obsahuje tolik ledu, že jeho úplné roztání (během staletí) by zvedlo hladinu oceánů asi o 7,4 m (IPCC).',
    easy: 'Spalování paliv → víc skleníkových plynů → oteplení a tání ledu → stoupá hladina oceánů.',
    q: 'Poskládej řetězec od elektrárny k pobřeží oceánu.',
    nodes: [
      { tag: 'Zdroj', text: 'Spalování uhlí, ropy a plynu uvolňuje CO₂' },
      { tag: 'Atmosféra', text: 'Skleníkové plyny zadržují víc tepla' },
      { tag: 'Arktida', text: 'Pevninský ledovec v Grónsku taje rychleji' },
      { tag: 'Oceán', text: 'Hladina moří postupně stoupá po celém světě' }
    ],
    fb: 'Atmosféra a oceán neznají státní hranice — změna na jednom konci planety se projeví na druhém.',
    h: ['Začni u spalování fosilních paliv.', 'Skleníkové plyny ohřívají planetu.', 'Tání pevninského ledu zvedá hladinu moří.']
  });

  setStep('emise', 1, {
    k: 'rovnovaha', l: 'ekonomika',
    txt: 'Město a kraj hledají cestu, jak snížit emise CO₂ a přitom udržet dostupnou energii pro lidi.',
    more: 'Energetika tvoří zhruba třetinu světových emisí (34 %, IPCC). Úspory v budovách snižují potřebu energie, aniž by snižovaly pohodlí.',
    easy: 'Nastav posuvníky tak, aby Příroda, Lidé i Budoucnost byly aspoň na 60 %.',
    q: 'Vyvaž energetický plán regionu.',
    sliders: [
      { id: 'uhli', label: 'Podíl uhlí v elektrárnách', val: 70, min: 0, max: 100 },
      { id: 'oze', label: 'Obnovitelné a nízkoemisní zdroje', val: 25, min: 0, max: 100 },
      { id: 'uspory', label: 'Zateplení a úspory energie', val: 20, min: 0, max: 100 }
    ],
    calc: function (v) {
      const nature = Math.round(Math.max(5, Math.min(100, 95 - v.uhli * 0.75 + v.uspory * 0.25)));
      const people = Math.round(Math.max(5, Math.min(100, 35 + (v.uhli + v.oze) * 0.3 + v.uspory * 0.4 - Math.max(0, 70 - v.uhli - v.oze) * 0.6)));
      const future = Math.round(Math.max(5, Math.min(100, v.oze * 0.55 + v.uspory * 0.55 - v.uhli * 0.25)));
      let note = 'Sleduj, jak úspory uleví přírodě i peněženkám lidí.';
      if (v.uhli > 60) note = 'Vysoký podíl uhlí zvedá emise — příroda i budoucnost trpí.';
      else if (v.uhli + v.oze < 65) note = 'Málo elektřiny v síti — lidé mají výpadky a drahé účty.';
      else if (nature >= 60 && people >= 60 && future >= 60) note = 'Vyvážený mix: čistší zdroje a úspory drží světla zapnutá i klima v lepší kondici.';
      return { nature, people, future, note };
    },
    goal: 60,
    fb: 'Nejlacinější a nejčistší energie je ta, kterou vůbec nemusíme vyrobit. Zateplení a čistší zdroje se doplňují.',
    h: ['Stáhni uhlí pod 35 %.', 'Zvyš nízkoemisní zdroje i úspory nad 65 %.']
  });

  // --- KAPITOLA 4 (Prales) ---
  setStep('amazonie', 1, {
    k: 'detektiv', l: 'priroda',
    txt: 'Slavný slogan o Amazonii zná skoro každý. Ale sedí podle vědců?',
    more: 'Vědci odhadují podíl Amazonie na fotosyntéze kyslíku na asi 6–9 %, přičemž téměř všechen spotřebuje samotný ekosystém pralesa. Její klíčová role je v ukládání uhlíku a koloběhu dešťů.',
    easy: 'Amazonie je nenahraditelná kvůli uhlíku, dešťům a druhům — ne proto, že by vyráběla 20 % našeho kyslíku.',
    headline: '„Amazonie vyrábí 20 % kyslíku na Zemi — bez ní se udusíme!“',
    sourceLabel: 'Často sdílený příspěvek na sociálních sítích',
    q: 'Jak hodnotíš tento výrok po přečtení vědeckých důkazů?',
    clues: [
      ['Fakt 1 · Podíl kyslíku', 'Amazonie tvoří zhruba 6–9 % fotosyntézy kyslíku a většinu sama spotřebuje dýcháním a rozkladem.'],
      ['Fakt 2 · Skutečný poklad', 'Prales ukládá obrovské množství uhlíku a vytváří tzv. létající řeky — deště pro velkou část Jižní Ameriky.'],
      ['Fakt 3 · Proč na přesnosti záleží', 'Chránit Amazonii je zásadní — ale přesné argumenty vydrží i kritickou kontrolu.']
    ],
    truth: 'zkreslene',
    o: [
      ['Číslo 20 % je přehnané; prales je klíčový hlavně pro uhlík, deště a druhy.', 1, 'Skvělá práce. Dobrá věc nepotřebuje přehnaná hesla — pravda je dost silná sama o sobě.'],
      ['Je to přesné číslo, bez Amazonie by na Zemi zmizel kyslík během týdne.', 0, 'Atmosféra obsahuje obrovskou zásobu kyslíku a podíl Amazonie je jiný (6–9 %, navíc spotřebovaný v místě).'],
      ['Znamená to, že na Amazonii vlastně vůbec nezáleží.', 0, 'Naopak — kvůli klimatu, dešťům a rozmanitosti života je nenahraditelná.']
    ],
    h: ['Porovnej číslo 20 % s Faktem 1.', 'V čem je podle Faktu 2 skutečná síla pralesa?']
  });

  setStep('soja', 1, {
    k: 'retezec', l: 'ekonomika',
    txt: 'Většinu sóji ze světa nesní lidé jako tofu. Poskládej skrytou cestu sóji.',
    more: 'Většina světové sóji slouží jako krmivo pro hospodářská zvířata (Our World in Data, FAO).',
    easy: 'Poptávka po mase → dovoz sójového krmiva → rozšiřování polí v Jižní Americe → tlak na lesy.',
    q: 'Propoj talíř v Evropě s krajinou v Jižní Americe.',
    nodes: [
      { tag: 'Talíř', text: 'Vysoká spotřeba masa a živočišných výrobků' },
      { tag: 'Krmivo', text: 'Potřeba levné sóji na krmení hospodářských zvířat' },
      { tag: 'Obchod', text: 'Dovoz sóji z Jižní Ameriky do Evropy a Asie' },
      { tag: 'Krajina', text: 'Tlak na rozšiřování polí a pastvin na úkor lesů' }
    ],
    fb: 'Souvislosti bývají neviditelné: v řízku na talíři je schované i krmivo z druhé polokoule.',
    h: ['Začni u poptávky po mase.', 'Zvířata potřebují krmivo ze sóji.', 'Na konci je tlak na krajinu v Jižní Americe.']
  });

  // --- KAPITOLA 5 (Oceány a plasty) ---
  setStep('brcko', 0, {
    k: 'detektiv', l: 'priroda',
    txt: 'Zákaz plastových brček byl všude ve zprávách. Jak velká páka to ale ve skutečnosti je?',
    more: 'Plastová brčka tvoří podle odhadů jen asi 0,025 % plastového odpadu v oceánech. Vratné obaly a omezení jednorázových plastů + sběr mají mnohem větší dopad.',
    easy: 'Brčka jsou jen malý zlomek plastů v moři (asi 0,025 %). Největší páka jsou vratné obaly a sběr odpadu.',
    headline: '„Zrušili jsme plastová brčka, tím je problém plastů v oceánech vyřešený!“',
    sourceLabel: 'Komentář pod zprávou o zákazu brček',
    q: 'Co říkají čísla o tomhle tvrzení?',
    clues: [
      ['Fakt 1 · Podíl brček', 'Odhaduje se, že plastová brčka tvoří jen kolem 0,025 % plastového odpadu v oceánech.'],
      ['Fakt 2 · Velké zdroje', 'Mnohem víc plastu pochází z obalů na jedno použití, špatného sběru odpadu a rybářských sítí.'],
      ['Fakt 3 · Funkční páka', 'Vratné obaly, delší používání věcí a kvalitní sběr řeší řádově větší objem odpadu.']
    ],
    truth: 'zkreslene',
    o: [
      ['Brčka jsou jen drobnost (asi 0,025 %); skutečná páka jsou vratné obaly a sběr.', 1, 'Přesně. Drobné kroky nejsou špatné, ale nesmí nám zakrýt ty velké.'],
      ['Brčka tvoří víc než polovinu všech plastů v oceánech.', 0, 'Podle Faktu 1 jde zhruba o 0,025 %.'],
      ['Znamená to, že nemá smysl plasty třídit ani omezovat.', 0, 'Naopak — smysl má zaměřit se na velké zdroje, hlavně jednorázové obaly a sběr.']
    ],
    h: ['Jaké procento tvoří brčka podle Faktu 1?', 'Co patří mezi velké páky?']
  });

  setStep('vltava', 0, {
    k: 'stopar', l: 'priroda',
    txt: 'Odpad hozený do Vltavy nezmizí. Řeka ho může odnést až do moře na severu Evropy.',
    more: 'Vltava se vlévá do Labe a Labe ústí u Hamburku do Severního moře.',
    easy: 'Najdi nejdřív Prahu v Česku, pak ústí Labe do Severního moře na severu Německa.',
    q: 'Vystopuj cestu vody z Vltavy až k moři.',
    stops: [
      { name: 'Česko (střední Evropa)', hint: 'Hledej Česko uprostřed Evropy.', at: [15.47, 49.82], km: 380 },
      { name: 'Severní moře (sever Německa)', hint: 'Sleduj Labe na severozápad k pobřeží Severního moře.', at: [8.5, 54.2], km: 520 }
    ],
    fb: 'I vnitrozemská země jako Česko je přes řeky přímo napojená na světový oceán.',
    h: ['Praha leží ve střední Evropě.', 'Labe ústí do Severního moře na severu Německa.']
  });

  // --- KAPITOLA 6 (Energie a kovy) ---
  setStep('kobalt', 1, {
    k: 'retezec', l: 'ekonomika',
    txt: 'Baterie v telefonu projede několik kontinentů a často skončí v šuplíku. Poskládej její řetěz.',
    more: 'DR Kongo těží asi 75 % světového kobaltu (USGS 2024), Čína ho z větší části zpracuje (asi 78 %). Ze 62 mil. t elektroodpadu (2022) se zrecyklovalo asi 22 %.',
    easy: 'Těžba v Kongu → zpracování v Číně → krátké používání telefonu → elektroodpad (většina se nerecykluje).',
    q: 'Propoj životní cyklus kobaltu z dolu až po odpad.',
    nodes: [
      { tag: 'Těžba', text: 'Těžba kobaltu (asi 75 % v DR Kongo)' },
      { tag: 'Zpracování', text: 'Rafinace a výroba baterií (hlavně v Číně)' },
      { tag: 'Používání', text: 'Telefon v kapse — často jen 2 až 3 roky' },
      { tag: 'Konec?', text: 'Elektroodpad: jen asi 22 % se recykluje' }
    ],
    fb: 'Když telefon vydrží déle a starý vrátíš do sběru, zkrátíš tlak na doly na druhém konci světa.',
    h: ['Začni u těžby v DR Kongo.', 'Pak následuje zpracování v Číně.', 'Na konci je elektroodpad a recyklace.']
  });

  setStep('energie-paka', 1, {
    k: 'rovnovaha', l: 'ekonomika',
    txt: 'Navrhni energetický plán pro město na příštích deset let.',
    more: 'V Česku vyrábějí největší díl elektřiny uhlí a jádro; plyn a ropu téměř celé dovážíme.',
    easy: 'Nastav posuvníky tak, aby Příroda, Lidé i Budoucnost byly alespoň na 60 %.',
    q: 'Vyvaž čistou energii, zateplení a stabilitu sítě.',
    sliders: [
      { id: 'zatepl', label: 'Zateplení budov a škol', val: 25, min: 0, max: 100 },
      { id: 'slunce', label: 'Solární panely a vítr', val: 30, min: 0, max: 100 },
      { id: 'zaloha', label: 'Ukládání energie a záloha sítě', val: 25, min: 0, max: 100 }
    ],
    calc: function (v) {
      const nature = Math.round(Math.max(5, Math.min(100, v.zatepl * 0.5 + v.slunce * 0.55)));
      const people = Math.round(Math.max(5, Math.min(100, v.zatepl * 0.45 + v.zaloha * 0.5 + v.slunce * 0.15)));
      const future = Math.round(Math.max(5, Math.min(100, v.slunce * 0.45 + v.zaloha * 0.35 + v.zatepl * 0.3)));
      let note = 'Kombinuj úspory, čistou výrobu a spolehlivou zálohu.';
      if (v.slunce > 70 && v.zaloha < 45) note = 'Když nefouká a nesvítí, síť bez ukládání a zálohy kolísá.';
      else if (nature >= 60 && people >= 60 && future >= 60) note = 'Silná kombinace: menší spotřeba, čistá výroba a stabilní síť.';
      return { nature, people, future, note };
    },
    goal: 60,
    fb: 'Stabilní energetika nestojí na jediné kouzelné technologii, ale na spojení úspor, čistých zdrojů a chytré sítě.',
    h: ['Zvyš zateplení i solární/větrné zdroje.', 'Nezapomeň na ukládání energie a zálohu sítě.']
  });

  // --- KAPITOLA 7 (Lidé a města) ---
  setStep('uprchlici', 0, {
    k: 'detektiv', l: 'lide',
    txt: 'O migraci a uprchlících koluje na sítích nejvíc emocí. Zkus oddělit dojem od dat.',
    more: 'Podle UNHCR (konec 2025) bylo asi 117,8 mil. nuceně vysídlených lidí; 65 % uprchlíků žije v sousedních zemích a 68 % v zemích s nízkým a středním příjmem.',
    easy: 'Většina uprchlíků (65 %) zůstává v sousední zemi blízko domova, ne v Evropě.',
    headline: '„Skoro všichni uprchlíci na světě míří do bohatých zemí Evropy.“',
    sourceLabel: 'Rozšířený dojem ze sociálních sítí',
    q: 'Jak obstojí tahle věta proti datům OSN?',
    clues: [
      ['Fakt 1 · Kde lidé zůstávají', '65 % uprchlíků zůstává v sousedních zemích — blízko domova, kam se často chtějí vrátit (UNHCR).'],
      ['Fakt 2 · Příjmy hostitelských zemí', '68 % uprchlíků hostí země s nízkým a středním příjmem.'],
      ['Fakt 3 · Vnitřně vysídlení', 'Z 117,8 mil. nuceně vysídlených (konec 2025) tvoří 68,7 mil. lidé, kteří vůbec nepřekročili hranici svého státu.']
    ],
    truth: 'zkreslene',
    o: [
      ['Většina zůstává ve vlastní nebo sousední zemi, často s nižšími příjmy.', 1, 'Přesně. Kdo zkontroluje data, nenechá se snadno vylekat zjednodušeným titulkem.'],
      ['Data to potvrzují: přes 90 % uprchlíků žije v Evropě.', 0, 'Podle UNHCR je 65 % v sousedních zemích a 68 % v zemích s nízkým a středním příjmem.'],
      ['Na světě už skoro žádní nuceně vysídlení lidé nejsou.', 0, 'Na konci roku 2025 jich bylo asi 117,8 mil. (asi 1 ze 70 lidí).']
    ],
    h: ['Podívej se na procenta v Faktu 1 a 2.', 'Kde žije většina uprchlíků?']
  });

  // --- KAPITOLA 8 (Domov a svět) ---
  setStep('chyne', 1, {
    k: 'rovnovaha', l: 'lide',
    txt: 'Mnoho českých měst a obcí v okolí velkých center rychle roste. Jako člen místní rady navrhni, jak město rozvíjet dál.',
    more: 'Rychlý růst okolí velkých měst (suburbanizace) v Česku přináší tlak na školy, dopravu i zadržování vody v krajině (ČSÚ).',
    easy: 'Vyvaž nové byty, zeleň pro zadržování vody a veřejnou dopravu aspoň na 60 %.',
    q: 'Nastav rozvoj českého města pro příštích 10 let.',
    sliders: [
      { id: 'byty', label: 'Nové domy a byty', val: 80, min: 10, max: 100 },
      { id: 'zelen', label: 'Parky, stromy a zadržování vody', val: 25, min: 0, max: 100 },
      { id: 'mhd', label: 'Vlaky, autobusy a cyklostezky', val: 25, min: 0, max: 100 }
    ],
    calc: function (v) {
      const nature = Math.round(Math.max(5, Math.min(100, v.zelen * 0.75 + v.mhd * 0.25 - Math.max(0, v.byty - 65) * 0.6)));
      const people = Math.round(Math.max(5, Math.min(100, v.byty * 0.4 + v.mhd * 0.4 + v.zelen * 0.25)));
      const future = Math.round(Math.max(5, Math.min(100, v.zelen * 0.45 + v.mhd * 0.45 + Math.min(v.byty, 65) * 0.25)));
      let note = 'Zkus najít město, kde se dobře bydlí, nedusí ho auta a při dešti neodteče voda jen do kanálu.';
      if (v.byty > 75 && v.mhd < 45) note = 'Hodně nových domů bez veřejné dopravy znamená kolony aut každé ráno.';
      else if (nature >= 60 && people >= 60 && future >= 60) note = 'Skvělá rovnováha: dostupné bydlení, zelená krajina a dobrá doprava.';
      return { nature, people, future, note };
    },
    goal: 60,
    fb: 'Stejná pravidla jako v Lagosu nebo u Nilu platí i za naším oknem: území funguje, když vyvážíš potřeby lidí, přírody a budoucnosti.',
    h: ['Přidej parky a zadržování vody nad 60.', 'Zvyš veřejnou dopravu a stáhni zástavbu kolem 55–65.']
  });

  // Připoj dialogy k misím
  Object.keys(DIALOGS).forEach((id) => {
    const m = byId(id);
    if (m) m.dialog = DIALOGS[id];
  });

  /* ---------- v3.1: Hlubší zážitek v kapitolách 3–8: další hlasy, minihry a Dva pohledy ---------- */
  const MORE_DIALOGS = {
    maledivy: {
      who: 'Mariyam', role: 'studentka z Malé, Maledivy', glyph: 'M',
      open: 'Většina našich ostrovů leží jen kolem jednoho metru nad hladinou moře. Když v televizi mluví o centimetrech, u nás to znamená, jestli slaná voda zaplaví studnu.',
      opts: [
        { q: 'Co pro vás znamená stoupání hladiny?', a: 'Nejde o to, že ostrovy zmizí zítra. Problém přichází postupně: silnější přílivy, eroze pobřeží a zasolení sladké vody.', trait: 'zvedavost' },
        { q: 'Proč se to řeší i daleko v Evropě?', a: 'Naše země vypouští zlomek světových emisí, ale dopady cítíme mezi prvními. Atmosféra je jen jedna.', trait: 'souvislosti' }
      ]
    },
    yanomami: {
      who: 'Davi', role: 'průvodce z povodí Amazonky', glyph: 'D',
      open: 'Prales není prázdná plocha na mapě. Žijí tu komunity, které les znají po generace — a právě tam, kde mají svá práva, mizí les nejméně.',
      opts: [
        { q: 'Co je pro místní lidi největší hrozba?', a: 'Nelegální těžba zlata, znečištění řek a kácení, které ničí jejich obživu i zdraví.', trait: 'zvedavost' },
        { q: 'Má s tím něco společného Evropa?', a: 'Hodně: dovážíme suroviny a potraviny. Právě proto vznikají pravidla, aby zboží nepocházelo z čerstvě vykáceného lesa.', trait: 'souvislosti' }
      ]
    },
    bariera: {
      who: 'Liam', role: 'mořský biolog u Velkého bariérového útesu', glyph: 'L',
      open: 'Když voda v oceánu zůstane moc dlouho teplá, koráli zbělají — přijdou o drobné řasy, se kterými žijí. A s útesem ztrácí úkryt tisíce druhů ryb.',
      opts: [
        { q: 'Dokáže se korál zotavit?', a: 'Ano, pokud se voda včas ochladí a útes není oslabený dalším znečištěním. Když vlny veder přicházejí moc často, nestíhá to.', trait: 'zvedavost' },
        { q: 'Proč oceán hřeje víc než dřív?', a: 'Světový oceán pohlcuje zhruba 90 % přebytečného tepla ze změny klimatu. Chrání souš, ale sám platí cenu.', trait: 'souvislosti' }
      ]
    },
    'energie-cz': {
      who: 'Martin', role: 'dispečer elektrické sítě v Česku', glyph: 'M',
      open: 'V každé vteřině musí do sítě natéct přesně tolik elektřiny, kolik lidé a továrny zrovna spotřebují. Jinak zhasnou světla.',
      opts: [
        { q: 'Odkud se bere naše elektřina?', a: 'V Česku hlavně z jádra a uhlí, postupně přibývá slunce a vítr. Ale plyn a ropu skoro celé dovážíme.', trait: 'zvedavost' },
        { q: 'Proč nestačí postavit jen solární panely?', a: 'Slunce nesvítí v noci a v zimě méně. Potřebujeme kombinaci zdrojů, ukládání energie a úspory.', trait: 'otevrenost' }
      ]
    },
    jeruzalem: {
      who: 'Leila', role: 'průvodkyně Starým Městem, Jeruzalém', glyph: 'L',
      open: 'Na ploše menší než jeden kilometr čtvereční tady sousedí svatá místa judaismu, křesťanství i islámu. V jediné uličce slyšíš zvony i volání k modlitbě.',
      opts: [
        { q: 'Jak tu lidé různých vyznání žijí vedle sebe?', a: 'Každý den se potkávají na trzích a v úzkých uličkách. Sdílet tak malý a citlivý prostor vyžaduje obrovský respekt.', trait: 'otevrenost' },
        { q: 'Jak to vypadá s vírou ve světě celkově?', a: 'Křesťané, muslimové, lidé bez vyznání i hinduisté tvoří každý velký kus lidstva — svět je pestřejší, než si myslíme.', trait: 'zvedavost' }
      ]
    },
    praha: {
      who: 'Jan', role: 'hydrolog u Vltavy v Praze', glyph: 'J',
      open: 'Řeka si pamatuje staletí. Karlův most přežil obrovské povodně v roce 1890 i 2002 — a my se dodnes učíme, jak dát vodě v krajině dost prostoru.',
      opts: [
        { q: 'Může za každou povodeň změna klimatu?', a: 'Velké povodně byly i v minulosti. Teplejší vzduch ale unese víc vody, takže riziko extrémních dešťů roste.', trait: 'otevrenost' },
        { q: 'Co nejvíc snižuje škody?', a: 'Včasné předpovědi, protipovodňová opatření a hlavně živá krajina, která dokáže déšť zadržet jako houba.', trait: 'souvislosti' }
      ]
    }
  };
  Object.keys(MORE_DIALOGS).forEach((id) => { const m = byId(id); if (m) m.dialog = MORE_DIALOGS[id]; });

  // „Dva pohledy na stejné místo“ (Hlas druhé strany — empatie bez moralizování)
  const PERSPECTIVES = {
    nil: [
      { who: 'Etiopie (horní tok)', say: 'Potřebujeme spolehlivou elektřinu pro desítky milionů lidí a rozvoj země.' },
      { who: 'Egypt (dolní tok)', say: '95 % našich obyvatel žije u Nilu — bez předvídatelného průtoku ohrozí sucho naši úrodu.' }
    ],
    kakao: [
      { who: 'Farmářka v západní Africe', say: 'Když cena bobů klesne, rodina sotva uživí děti a nemá na šetrnější hospodaření.' },
      { who: 'Zákazník v Evropě', say: 'V obchodě vidím jen cenu tabulky — bez jasných informací nepoznám, kolik dostal pěstitel.' }
    ],
    maledivy: [
      { who: 'Obyvatel nízkého ostrova', say: 'Každý centimetr hladiny znamená větší riziko pro pitnou vodu a domy.' },
      { who: 'Průmyslová země', say: 'Přechod z fosilních paliv stojí peníze a mění pracovní místa, ale bez něj dopady dál porostou.' }
    ],
    eudr: [
      { who: 'Evropský spotřebitel', say: 'Nechceme, aby naše jídlo a káva vedly ke kácení tropických pralesů.' },
      { who: 'Drobný farmář v tropech', say: 'Potřebujeme férovou podporu a čas, abychom dokázali doložit původ úrody a ne přišli o obživu.' }
    ],
    'energie-cz': [
      { who: 'Dispečer sítě', say: 'Potřebujeme zdroje, které dodají elektřinu i v bezvětrné zimní noci.' },
      { who: 'Mladá generace', say: 'Chceme čistší vzduch a méně emisí CO₂, aby planeta zůstala obyvatelná.' }
    ],
    chyne: [
      { who: 'Nová mladá rodina', say: 'Hledáme dostupné bydlení kousek od Prahy s místem ve škole.' },
      { who: 'Starousedlík a příroda', say: 'Potřebujeme parky, stromy, veřejnou dopravu a krajinu, která zadrží déšť.' }
    ]
  };
  Object.keys(PERSPECTIVES).forEach((id) => { const m = byId(id); if (m) m.perspectives = PERSPECTIVES[id]; });

  // Další minihry v kapitolách 3–8
  // Kap. 3 maledivy: Detektiv informací
  setStep('maledivy', 1, {
    k: 'detektiv', l: 'priroda',
    txt: 'Na sociální síti koluje poplašný titulek o Maledivách. Zkus ho prověřit jako detektiv.',
    more: 'Většina plochy Malediv leží jen kolem 1 m nad hladinou moře. Hladina oceánů stoupá postupně (řádově milimetry ročně, v průběhu desetiletí desítky centimetrů podle IPCC).',
    easy: 'Maledivy jsou silně ohrožené postupným stoupáním moře a zasolováním vody, ale nezmizí za 5 let.',
    headline: '„Maledivy se kompletně potopí pod hladinu už do 5 let!“',
    sourceLabel: 'Senzacechtivý titulek na síti',
    q: 'Co je na tomhle titulku zkreslené?',
    clues: [
      ['Fakt 1 · Tempo změny', 'Hladina světového oceánu stoupá postupně po desetiletí, ne o metr za pět let (IPCC).'],
      ['Fakt 2 · Skutečné riziko', 'Pro nízko položené ostrovy jsou vážným problémem už dnešní silné přílivy, eroze a pronikání slané vody do podzemních zásob.'],
      ['Fakt 3 · Proč nepřehánět', 'Přehnané termíny vedou k tomu, že lidé pak přestanou věřit i skutečným a vážným varováním vědců.']
    ],
    truth: 'zkreslene',
    o: [
      ['Přehání časový horizont; ohrožení je skutečné, ale postupné po desetiletí.', 1, 'Přesně. Rozlišovat mezi skutečným problémem a přehnaným termínem je základ mediální gramotnosti.'],
      ['Titulek je doslova pravdivý, za 5 let už Maledivy nebudou existovat.', 0, 'Hladina oceánů roste řádově v milimetrech za rok — změna probíhá po desetiletí.'],
      ['Stoupání hladiny moří Maledivy vůbec neohrožuje.', 0, 'Ohrožuje je velmi silně, právě proto, že leží velmi nízko nad mořem.']
    ],
    h: ['Jak rychle stoupá hladina oceánů?', 'Co ohrožuje ostrovy už dnes?']
  });

  // Kap. 4 eudr: Rovnováha území
  setStep('eudr', 1, {
    k: 'rovnovaha', l: 'ekonomika',
    txt: 'Region na okraji tropického pralesa hledá plán, jak uživit místní obyvatele a přitom ochránit les.',
    more: 'Pravidla proti odlesňování fungují nejlépe, když zároveň pomáhají místním farmářům s výnosy na stávající půdě a chrání práva původních obyvatel.',
    easy: 'Vyvaž ochranu lesa, podporu farmářů a těžbu tak, aby všechny 3 ukazatele měly alespoň 60 %.',
    q: 'Nastav udržitelný plán pro okraj pralesa.',
    sliders: [
      { id: 'kaceni', label: 'Rozšiřování pastvin na úkor lesa', val: 75, min: 0, max: 100 },
      { id: 'ochrana', label: 'Ochrana lesa a původních komunit', val: 25, min: 0, max: 100 },
      { id: 'podpora', label: 'Férové ceny a podpora stávajících farem', val: 25, min: 0, max: 100 }
    ],
    calc: function (v) {
      const nature = Math.round(Math.max(5, Math.min(100, 95 - v.kaceni * 0.75 + v.ochrana * 0.35)));
      const people = Math.round(Math.max(5, Math.min(100, v.podpora * 0.6 + v.ochrana * 0.3 + v.kaceni * 0.25)));
      const future = Math.round(Math.max(5, Math.min(100, v.ochrana * 0.5 + v.podpora * 0.5 - v.kaceni * 0.35)));
      let note = 'Sleduj, jak férová podpora farmářů snižuje tlak na kácení nového lesa.';
      if (v.kaceni > 55) note = 'Rychlé kácení ničí prales i déšť pro budoucí úrodu.';
      else if (v.podpora < 45) note = 'Bez férové podpory místní rodiny nemají jinou možnost obživy.';
      else if (nature >= 60 && people >= 60 && future >= 60) note = 'Fungující rovnováha: les stojí a místní lidé mají stabilní obživu.';
      return { nature, people, future, note };
    },
    goal: 60,
    fb: 'Ochrana přírody funguje dlouhodobě jen tehdy, když myslí i na obživu lidí, kteří v krajině žijí.',
    h: ['Stáhni rozšiřování pastvin pod 30 %.', 'Zvyš ochranu lesa i férovou podporu farmářů nad 65 %.']
  });

  // Kap. 5 skvrna: Řetězec souvislostí
  setStep('skvrna', 1, {
    k: 'retezec', l: 'priroda',
    txt: 'Plast v oceánu nevznikl uprostřed moře. Poskládej jeho skutečnou cestu.',
    more: 'Většina plastů v moři pochází ze souše a ztraceného rybářského vybavení; mořské proudy je stahují do vírů a slunce s vlnami je drolí na mikroplasty (< 5 mm).',
    easy: 'Odpad na souši → řeky a pobřeží → oceánské proudy a víry → rozpad na mikroplasty.',
    q: 'Propoj čtyři články cesty plastu do oceánu.',
    nodes: [
      { tag: 'Souš', text: 'Jednorázový plast mimo sběr a recyklaci' },
      { tag: 'Řeky', text: 'Vítr a řeky odnesou odpad až k pobřeží moře' },
      { tag: 'Proudy', text: 'Oceánské proudy ho stáhnou do velkých vírů' },
      { tag: 'Rozpad', text: 'Slunce a vlny ho rozmělní na drobné mikroplasty' }
    ],
    fb: 'Proto je nejúčinnější zastavit plast ještě na souši — dřív, než se rozpadne na mikroplasty v moři.',
    h: ['Začni u jednorázového plastu na souši.', 'Řeky ho dopraví k moři.', 'Na konci se rozpadá na mikroplasty.']
  });

  // Kap. 6 lithium: Stopař na glóbu (Austrálie → Čína)
  setStep('lithium', 1, {
    k: 'stopar', l: 'ekonomika',
    txt: 'Lithium pro baterii v telefonu necestuje přímo z dolu do tvé kapsy. Vystopuj jeho cestu.',
    more: 'Austrálie je největší těžař lithia na světě (USGS), zatímco většina zpracování a výroby bateriových článků probíhá v Číně.',
    easy: 'Najdi nejdřív Austrálii na jižní polokouli, pak Čínu ve východní Asii.',
    q: 'Vystopuj na glóbu dva klíčové uzly lithiové baterie.',
    stops: [
      { name: 'Austrálie (největší těžba)', hint: 'Hledej velký kontinent na jižní polokouli v Indickém a Tichém oceánu.', at: [134.0, -25.0], km: 1400 },
      { name: 'Čína (zpracování a baterie)', hint: 'Teď na sever přes rovník do východní Asie.', at: [104.0, 35.0], km: 1400 }
    ],
    fb: 'Jediná baterie v kapse spojuje doly v Austrálii a Jižní Americe, továrny v Asii i uživatele v Evropě.',
    h: ['Austrálie je na jižní polokouli pod Asií.', 'Čína leží ve východní Asii.']
  });

  // Kap. 7 lagos: Řetězec souvislostí
  setStep('lagos', 2, {
    k: 'retezec', l: 'lide',
    txt: 'Proč kolem rychle rostoucích megaměst vznikají neformální čtvrti (slumy)? Poskládej řetězec.',
    more: 'Lagos má podle OSN (2025) asi 12,8 mil. obyvatel a městské obyvatelstvo subsaharské Afriky se má do roku 2050 víc než zdvojnásobit.',
    easy: 'Málo práce na venkově → stěhování do města → město nestíhá stavět byty a vodu → vznikají slumy.',
    q: 'Propoj příčiny a následky rychlého růstu megaměsta.',
    nodes: [
      { tag: 'Venkov', text: 'Málo práce, škol a půdy na venkově' },
      { tag: 'Stěhování', text: 'Statisíce lidí míří za příležitostí do velkého města' },
      { tag: 'Tlak', text: 'Město nestíhá stavět dostupné byty, vodovod a dopravu' },
      { tag: 'Výsledek', text: 'Na okraji vznikají přeplněné neformální čtvrti (slumy)' }
    ],
    fb: 'Slumy nevznikají proto, že by lidé nechtěli pracovat — ale proto, že město roste rychleji než jeho infrastruktura.',
    h: ['Co lidi tlačí z venkova?', 'Pak přichází rychlé stěhování.', 'Nakonec město nestíhá a vznikají slumy.']
  });

  // Kap. 8 cesi-svet: Detektiv informací
  setStep('cesi-svet', 1, {
    k: 'detektiv', l: 'veda',
    txt: 'O slavném českém vynálezu koluje na internetu zjednodušený příspěvek. Prověř ho!',
    more: 'Otto Wichterle a Drahoslav Lím popsali v roce 1960 v časopise Nature gel HEMA. Na Štědrý den 1961 vyrobil Wichterle první měkké hydrogelové čočky. Tvrdé čočky ale existovaly už dřív.',
    easy: 'Wichterle vynalezl měkké hydrogelové čočky, ne úplně první kontaktní čočky na světě.',
    headline: '„Otto Wichterle vynalezl úplně první kontaktní čočky v dějinách!“',
    sourceLabel: 'Populární příspěvek o českých vynálezech',
    q: 'Jaký je přesný závěr po přečtení důkazů?',
    clues: [
      ['Fakt 1 · Původní článek', 'Wichterle a Lím popsali v roce 1960 v časopise Nature nový měkký gel HEMA.'],
      ['Fakt 2 · Starší čočky', 'Tvrdé kontaktní čočky (skleněné a plastové) existovaly už před Wichterlem, ale byly nepohodlné.'],
      ['Fakt 3 · Skutečný průlom', 'Wichterleho měkké hydrogelové čočky umožnily pohodlné nošení milionům lidí po celém světě.']
    ],
    truth: 'zkreslene',
    o: [
      ['Je to polopravda: vynalezl měkké hydrogelové čočky, tvrdé existovaly už dřív.', 1, 'Skvělé. Přesnost úspěchu neubírá — měkké čočky změnily život milionům lidí.'],
      ['Je to stoprocentní pravda, před rokem 1961 žádné kontaktní čočky neexistovaly.', 0, 'Tvrdé kontaktní čočky existovaly už dřív; Wichterle vynalezl měkké hydrogelové.'],
      ['Wichterle s kontaktními čočkami vůbec neměl nic společného.', 0, 'Naopak — s Drahoslavem Límem vytvořili gel HEMA a v roce 1961 první měkké čočky.']
    ],
    h: ['Existovaly před rokem 1961 tvrdé čočky?', 'Co přesně byl Wichterleho průlom?']
  });

  /* ---------- v3.2: Interaktivní Lupa na volném 3D glóbu ---------- */
  const LUPA_PLACES = {
    'Česko': { fact: 'Česko leží na hlavním evropském rozvodí — voda od nás odtéká do Severního, Baltského i Černého moře.', mission: 'chyne' },
    'Egypt': { fact: 'Přes 95 % obyvatel Egypta žije v úzkém pásu kolem Nilu, takže změna průtoku řeky ovlivní téměř celou zemi.', mission: 'nil' },
    'Etiopie': { fact: 'V Etiopii pramení Modrý Nil, který přináší hlavní část letní vody Nilu — každá přehrada tu mění debatu po celém povodí.', mission: 'nil' },
    'Súdán': { fact: 'V Chartúmu se slévá Bílý a Modrý Nil do jediné řeky, která pak teče přes poušť až ke Středozemnímu moři.', mission: 'nil' },
    'Kazachstán': { fact: 'Severní část Aralského jezera se díky malé přehradě zčásti vrátila zpět — ukazuje, že i poškozená krajina může ožít.', mission: 'aral' },
    'Uzbekistán': { fact: 'Zavlažování bavlníkových polí ze dvou velkých řek v minulém století připravilo Aralské jezero o většinu jeho vody.', mission: 'aral' },
    'Pobřeží slonoviny': { fact: 'Pobřeží slonoviny a Ghana společně vypěstují víc než polovinu světového kakaa — většina na malých rodinných farmách.', mission: 'kakao' },
    'Ghana': { fact: 'Kakaovník roste jen v úzkém pásu kolem rovníku, ale čokoláda z něj se vyrábí hlavně daleko v Evropě a Severní Americe.', mission: 'kakao' },
    'Grónsko': { fact: 'Grónský ledovec drží tolik ledu, že jeho tání pomalu zvedá hladinu všech oceánů — i tisíce kilometrů daleko u rovníku.', mission: 'led' },
    'Brazílie': { fact: 'Amazonský prales si sám vytváří část vlastního deště — říká se tomu „létající řeky“ páry nad korunami stromů.', mission: 'amazonie' },
    'Srí Lanka': { fact: 'Ostrov Srí Lanka leží na křižovatce námořních tras Indického oceánu — jeho počasí dvakrát ročně řídí střídání monzunů.', mission: 'maledivy' },
    'Chile': { fact: 'Poušť Atacama patří k nejsušším místům na Zemi a pod jejími solnými pláněmi leží obří zásoby lithia pro baterie.', mission: 'lithium' },
    'Bolívie': { fact: 'Salar de Uyuni v Bolívii tvoří spolu s Chile a Argentinou takzvaný lithiový trojúhelník důležitý pro moderní energetiku.', mission: 'lithium' },
    'Nigérie': { fact: 'Lagos v Nigérii patří k nejrychleji rostoucím velkoměstům světa — každý rok do něj přibydou statisíce nových obyvatel.', mission: 'lagos' },
    'Indie': { fact: 'Letní monzun rozhoduje v Indii o úrodě i pitné vodě pro stovky milionů lidí — jeho zpoždění má okamžitý dopad.', mission: null },
    'Čína': { fact: 'Velká část elektroniky, solárních panelů i baterií na světě se vyrábí v čínských továrnách napojených na globální lodní trasy.', mission: null },
    'Spojené státy': { fact: 'Z přístavů na pobřeží USA vyplouvají tisíce kontejnerových lodí, které denně propojují výrobu v Asii a Evropě.', mission: null },
    'Austrálie': { fact: 'Austrálie je nejplošší a nejsušší obydlený světadíl — většina lidí žije v pásu u pobřeží, kde prší nejvíc.', mission: null },
    'Norsko': { fact: 'Většina elektřiny v Norsku vzniká ve vodních elektrárnách díky strmým horám, dešti a tajícímu sněhu.', mission: null },
    'Japonsko': { fact: 'Japonsko leží na okraji tichomořského ohnivého kruhu — častá zemětřesení tu vedla k jedněm z nejodolnějších staveb světa.', mission: null },
    'Atlantský oceán': { fact: 'Přes Atlantský oceán proudí Golfský proud, který přináší teplou vodu k Evropě a dělá naše zimy mírnější než v Kanadě.', mission: 'led' },
    'Tichý oceán': { fact: 'Tichý oceán zabírá téměř třetinu povrchu celé Země — vešly by se do něj všechny světadíly najednou.', mission: 'skvrna' },
    'Indický oceán': { fact: 'Indický oceán je nejteplejší ze světových oceánů a jeho proudy s monzuny řídí počasí od Afriky až po Asii.', mission: 'maledivy' },
    'Severní ledový oceán': { fact: 'Bílý mořský led v Arktidě odráží sluneční paprsky zpět do vesmíru; tmavá voda bez ledu naopak teplo pohlcuje.', mission: 'led' },
    'Středozemní moře': { fact: 'Středozemní moře spojuje tři světadíly — Evropu, Afriku a Asii — a od pradávna tudy vedou hlavní obchodní trasy.', mission: 'nil' },
    'Island': { fact: 'Island leží přímo na Středoatlantském hřbetu, kde se od sebe pomalu vzdalují dvě litosférické desky — proto tu jsou sopky a gejzíry.', mission: null },
    'Peru': { fact: 'V peruánských Andách pramení přítoky Amazonky, takže voda z hor u Tichého oceánu nakonec doteče až do Atlantiku.', mission: 'amazonie' },
    'Kanada': { fact: 'Kanada má nejdelší pobřeží ze všech států světa — omývají ji tři oceány: Atlantský, Tichý i Severní ledový.', mission: null },
    'Indonésie': { fact: 'Indonésie je největší ostrovní stát světa: tvoří ji tisíce ostrovů na rovníku mezi Indickým a Tichým oceánem.', mission: null },
    'Rusko': { fact: 'Rusko je největší stát světa a táhne se přes jedenáct časových pásem — od Baltu až k Tichému oceánu.', mission: null },
    'Keňa': { fact: 'Keňou prochází rovník i Východoafrický příkopový systém, kde se africká deska pomalu trhá na dvě části.', mission: null },
    'Mexiko': { fact: 'Mexiko spojuje Severní a Střední Ameriku a jeho pobřeží omývá Tichý oceán i Mexický záliv.', mission: null },
    'Nový Zéland': { fact: 'Nový Zéland leží na hranici dvou litosférických desek — proto má sopky, zemětřesení i vysoké Jižní Alpy.', mission: null },
    'Baltské moře': { fact: 'Baltské moře je brakické: mísí se v něm sladká voda z mnoha řek se slanou vodou z oceánu, takže je méně slané.', mission: null },
    'Rudé moře': { fact: 'Rudé moře vzniklo rozestupováním Afriky a Arabského poloostrova — a pomalu se dál rozšiřuje.', mission: null },
    'Severní moře': { fact: 'Do Severního moře ústí Labe, takže kapka vody z Česka může za pár týdnů doputovat až sem do oceánu.', mission: 'skvrna' }
  };
  const LUPA_CONT = {
    EU: 'Evropa má členité pobřeží a hustou síť řek i přístavů, díky kterým je silně propojená obchodem se zbytkem světa.',
    AF: 'Afrika je nejmladší světadíl podle průměrného věku obyvatel a roste tu řada nových měst i technologických center.',
    AS: 'V Asii žije víc než polovina všech lidí na Zemi — od nejvyšších hor Himálaje až po obří pobřežní přístavy.',
    NA: 'Severní Amerika se táhne od arktické tundry až k tropům a propojuje Atlantský i Tichý oceán.',
    SA: 'Jižní Ameriku formují Andy na západě a povodí Amazonky na východě — jedna z nejbohatších oblastí přírody na Zemi.',
    OC: 'Oceánie tvoří tisíce ostrovů v Tichém oceánu, pro které je stav oceánu a mořských proudů otázkou každodenního života.',
    AN: 'Antarktida nemá stálé obyvatele, jen vědecké stanice — její ledový příkrov je klíčový pro klima celé planety.'
  };
  window.Expedice = {
    lupa(f, sea) {
      if (f && f.properties && f.properties.n) {
        const n = f.properties.n;
        const hit = LUPA_PLACES[n];
        const k = window.CONTENT && window.CONTENT.CONTINENTS && window.CONTENT.CONTINENTS[f.properties.k];
        if (hit) return { key: 'c:' + n, title: n, sub: k ? k.n : 'Země', fact: hit.fact, mission: hit.mission };
        if (LUPA_CONT[f.properties.k]) return { key: 'c:' + n, title: n, sub: k ? k.n : 'Světadíl', fact: LUPA_CONT[f.properties.k], mission: null };
      }
      if (sea && sea.n) {
        const hit = LUPA_PLACES[sea.n];
        return { key: 's:' + sea.n, title: sea.n, sub: sea.t === 'ocean' ? 'Oceán' : 'Moře', fact: hit ? hit.fact : 'Oceány a moře pokrývají zhruba 71 % povrchu Země a propojují počasí i obchod na všech světadílech.', mission: hit ? hit.mission : null };
      }
      return null;
    },
    lupaList() {
      const seas = new Set((window.SEAS || []).map((q) => q.n));
      return Object.keys(LUPA_PLACES).map((n) => ({
        key: (seas.has(n) ? 's:' : 'c:') + n,
        title: n,
        kind: seas.has(n) ? 'Moře a oceány' : 'Země',
        fact: LUPA_PLACES[n].fact,
        mission: LUPA_PLACES[n].mission
      }));
    },
    worldLinks() {
      return [
        { id: 'cz-sea', a: 'Česko', b: 'Severní moře', ch: 1, places: ['c:Česko', 's:Severní moře'], text: 'Voda z českých řek putuje po Labi až do Severního moře — i vnitrozemská země je spojená s oceánem.' },
        { id: 'nil-eth', a: 'Etiopie', b: 'Egypt', ch: 1, places: ['c:Etiopie', 'c:Egypt'], text: 'Modrý Nil pramení v Etiopii a napájí pole i města v Egyptě — jedna řeka propojuje miliony lidí v různých státech.' },
        { id: 'eu-wa', a: 'Evropa', b: 'Západní Afrika', ch: 2, places: ['c:Pobřeží slonoviny', 'c:Ghana'], text: 'Víc než polovina světového kakaa roste v Pobřeží slonoviny a Ghaně, ale čokoláda se nejčastěji vyrábí a jí v Evropě.' },
        { id: 'arc-eu', a: 'Arktida', b: 'Střední Evropa', ch: 3, places: ['c:Grónsko', 's:Severní ledový oceán', 's:Atlantský oceán'], text: 'Tání ledu v Grónsku a Arktidě ovlivňuje hladinu oceánů i mořské proudy, které spoluutvářejí počasí v Evropě.' },
        { id: 'am-eu', a: 'Amazonie', b: 'Světový obchod', ch: 4, places: ['c:Brazílie', 'c:Peru'], text: 'Amazonský prales vytváří dešťové proudy nad Jižní Amerikou, ale jeho kácení souvisí i s poptávkou po surovinách po celém světě.' },
        { id: 'pac-pl', a: 'Pobřeží a řeky', b: 'Tichý oceán', ch: 5, places: ['s:Tichý oceán', 'c:Indonésie', 'c:Japonsko'], text: 'Mořské proudy přenášejí teplo, živiny i plovoucí odpad tisíce kilometrů daleko od místa, kde se do vody dostal.' },
        { id: 'and-bat', a: 'Andy a Atacama', b: 'Baterie v Evropě', ch: 6, places: ['c:Chile', 'c:Bolívie', 'c:Norsko'], text: 'Lithium ze solných plání Jižní Ameriky pohání telefony a elektromobily v Evropě — přechod k čisté energii má celosvětový řetězec.' },
        { id: 'lag-wld', a: 'Lagos', b: 'Globální města', ch: 7, places: ['c:Nigérie', 'c:Indie', 'c:Čína'], text: 'Rychle rostoucí pobřežní velkoměsta propojují mladou populaci, přístavy a světovou ekonomiku na všech kontinentech.' }
      ];
    },
    /* ---------- v3.4: 8 expedičních rozcestí (Zpráva z trasy) ---------- */
    dilemmas() {
      return [
        {
          id: 'nil-dilema', ch: 1, who: 'Tarek', place: 'Povodí Nilu', accent: 'var(--sv-tide)',
          text: 'Místní obce u dolního toku Nilu řeší, jak rozdělit letní vodu mezi zavlažování polí a vodní elektrárnu. Jaký krok bys navrhl{a} jako první?',
          choices: [
            { id: 'a', label: 'Společný plán průtoku napříč státy', trait: 'souvislosti',
              res: 'Pro: Sdílená data o průtoku a srážkách dávají zemědělcům čas se připravit. Proti: Vyjednávání mezi státy bývá pomalé a vyžaduje důvěru obou stran.' },
            { id: 'b', label: 'Investovat do kapkové závlahy na polích', trait: 'argumentace',
              res: 'Pro: Kapková závlaha šetří vodu přímo u kořenů a snižuje odpar. Proti: Pro malé farmáře je drahá, takže bez půjček nebo podpory ji všichni nezavedou.' },
            { id: 'c', label: 'Zeptat se na další pohled — zatím se nerozhodnu', trait: 'otevrenost',
              res: 'Dobrý badatelský krok: vyslechnout jak energetiky proti proudu, tak rybáře a zemědělce v deltě pomáhá najít řešení, které nebude jednostranné.' }
          ]
        },
        {
          id: 'kakao-dilema', ch: 2, who: 'Amina', place: 'Pobřeží slonoviny', accent: 'var(--sv-sand)',
          text: 'Družstvo pěstitelů kakaa dostalo dvě nabídky: rychlý výkup bez podmínek, nebo přechod na certifikované pěstování ve stínu stromů. Co zvážit?',
          choices: [
            { id: 'a', label: 'Vstoupit do družstva se stinnými stromy', trait: 'souvislosti',
              res: 'Pro: Lepší výkupní cena a půda tolik nevysychá. Proti: První roky přinášejí víc papírování i práce a rodina potřebuje příjem hned.' },
            { id: 'b', label: 'Prodat část úrody hned a část otestovat v družstvu', trait: 'argumentace',
              res: 'Pro: Rodina si zajistí jistý příjem a zároveň si v praxi ověří, jestli se nový způsob vyplatí. Proti: Zisk z vyšší ceny přichází pomaleji.' },
            { id: 'c', label: 'Chci slyšet i pohled kupujících v Evropě', trait: 'otevrenost',
              res: 'Užitečná otázka: konečnou cenu tabulky čokolády tvoří i doprava, zpracování a marže obchodů — rozhodnutí se neděje jen na farmě.' }
          ]
        },
        {
          id: 'arktida-dilema', ch: 3, who: 'Nuka', place: 'Grónsko a Arktida', accent: '#7bbce0',
          text: 'Kratší severní mořská cesta šetří lodím tisíce kilometrů, ale přináší hluk a riziko znečištění do citlivé arktické přírody. Co navrhnout?',
          choices: [
            { id: 'a', label: 'Povolit plavbu jen s přísnými ekologickými limity', trait: 'argumentace',
              res: 'Pro: Kratší trasa může ušetřit palivo a pravidla omezí nejhorší znečištění. Proti: V odlehlých vodách se dodržování pravidel i záchrana při havárii těžko hlídají.' },
            { id: 'b', label: 'Vyhlásit chráněné mořské koridory mimo loviště', trait: 'souvislosti',
              res: 'Pro: Chrání migrační trasy mořských savců i obživu místních. Proti: Lodě musí oblasti objíždět a část výhody kratší cesty se ztrácí.' },
            { id: 'c', label: 'Zatím se nerozhodnu — potřebuji víc dat o ledu', trait: 'otevrenost',
              res: 'Poctivý postoj: podmínky mořského ledu se rok od roku mění a vědci i místní komunity sledují dlouhodobé dopady společně.' }
          ]
        },
        {
          id: 'prales-dilema', ch: 4, who: 'Davi', place: 'Amazonie', accent: 'var(--sv-sage)',
          text: 'Vesnice na okraji pralesa chce zpevněnou silnici, aby se děti dostaly do školy a úroda na trh. Silnice ale často přitáhne i nelegální kácení.',
          choices: [
            { id: 'a', label: 'Zlepšit říční dopravu místo nové silnice pralesem', trait: 'souvislosti',
              res: 'Pro: Prales zůstane v celku a „létající řeky“ deště se nenaruší. Proti: V období sucha bývají některé řeky hůř splavné a cesta je pomalejší.' },
            { id: 'b', label: 'Postavit cestu jen s jasnou ochranou a hlídáním okraje', trait: 'argumentace',
              res: 'Pro: Místní získají rychlý přístup k lékaři a škole. Proti: Ochrana vyžaduje stálé financování a silnou místní správu, jinak kácení přibývá.' },
            { id: 'c', label: 'Zeptat se nejdřív samotných obyvatel vesnice', trait: 'otevrenost',
              res: 'Klíčový krok: ochrana přírody funguje dlouhodobě jen tehdy, když počítá s každodenním životem lidí, kteří v krajině žijí.' }
          ]
        },
        {
          id: 'pobrezi-dilema', ch: 5, who: 'Klára', place: 'Severní moře', accent: 'var(--sv-tide)',
          text: 'Pobřežní město chce omezit plastový odpad, který vítr a řeky odnášejí do moře. Který krok má největší smysl spustit jako první?',
          choices: [
            { id: 'a', label: 'Zavést zálohované obaly a sběrné koše u řek', trait: 'souvislosti',
              res: 'Pro: Odpad zachytíš dřív, než dopluje do moře, a obaly se vrací do oběhu. Proti: Vyžaduje to úpravu obchodů i změnu zvyků zákazníků.' },
            { id: 'b', label: 'Soustředit se hlavně na čištění pláží a přístavů', trait: 'argumentace',
              res: 'Pro: Výsledek je hned vidět a zapojí místní školy i dobrovolníky. Proti: Pokud se neomezí přítok nového odpadu, pláže se brzy zaplní znovu.' },
            { id: 'c', label: 'Zjistit, odkud přesně místní odpad připlouvá', trait: 'otevrenost',
              res: 'Chytrý začátek: data z analýzy odpadu ukážou, jestli jde hlavně o obaly z měst, nebo o ztracené rybářské sítě.' }
          ]
        },
        {
          id: 'energie-dilema', ch: 6, who: 'Mateo', place: 'Poušť Atacama', accent: 'var(--sv-ember)',
          text: 'Poptávka po lithiu pro baterie rychle roste. Nový projekt přinese práci, ale v nejsušší poušti planety jde každá kapka podzemní vody na váhu zlata.',
          choices: [
            { id: 'a', label: 'Podmínit těžbu uzavřeným okruhem a recyklací baterií', trait: 'souvislosti',
              res: 'Pro: Šetří místní vodu a do budoucna sníží tlak na nová ložiska. Proti: Technologie je zpočátku dražší a recyklace zatím nepokryje celou poptávku.' },
            { id: 'b', label: 'Nezávazně sledovat jen objem vytěženého lithia', trait: 'argumentace',
              res: 'Pro: Rychlejší dodávky pro výrobu baterií a elektromobilů. Proti: Bez hlídání hladiny spodní vody hrozí vysychání mokřadů a ztráta vody pro obce.' },
            { id: 'c', label: 'Požádat o nezávislou studii vody v celé pánvi', trait: 'otevrenost',
              res: 'Rozumné: v citlivé pouštní krajině je nezávislé měření vody základ pro jakoukoli férovou dohodu mezi firmou a obcemi.' }
          ]
        },
        {
          id: 'mesto-dilema', ch: 7, who: 'Tunde', place: 'Lagos', accent: 'var(--sv-sand)',
          text: 'Velkoměsto roste o statisíce lidí ročně a silnice jsou ucpané. Radnice má rozpočet jen na jeden velký projekt — co vybrat?',
          choices: [
            { id: 'a', label: 'Vyhrazené pruhy pro rychlé autobusy a stinné zastávky', trait: 'souvislosti',
              res: 'Pro: Přepraví mnohem víc lidí na stejném prostoru a sníží smog. Proti: Řidiči aut mohou zpočátku protestovat proti zúžení pruhů.' },
            { id: 'b', label: 'Rozšířit hlavní příjezdovou dálnici o další pruhy', trait: 'argumentace',
              res: 'Pro: Krátkodobě uleví dopravě na okraji města. Proti: Nové pruhy často přilákají další auta a zácpy se po pár letech vrátí.' },
            { id: 'c', label: 'Zmapovat, kudy a kdy lidé nejčastěji dojíždějí', trait: 'otevrenost',
              res: 'Silný geografický postup: dobrý dopravní plán vychází ze skutečných tras lidí mezi bydlením, trhy a prací.' }
          ]
        },
        {
          id: 'domov-dilema', ch: 8, who: 'Jan', place: 'Česko', accent: 'var(--sv-sage)',
          text: 'Ve městě se přestavuje náměstí. Letní vlny veder jsou silnější a občas přijde prudký liják. Jak upravit povrch náměstí?',
          choices: [
            { id: 'a', label: 'Přidat stromy, propustnou dlažbu a vsakovací záhony', trait: 'souvislosti',
              res: 'Pro: Stín ochladí vzduch a půda zadrží dešťovou vodu při lijáku. Proti: Zabere část místa pro parkování a stromy potřebují péči.' },
            { id: 'b', label: 'Nechat hladký kámen a odvést déšť rychle do kanalizace', trait: 'argumentace',
              res: 'Pro: Snadná údržba a hodně místa pro trhy i akce. Proti: V létě se povrch rozpálí a při bouřce může kanalizace přetékat.' },
            { id: 'c', label: 'Otestovat nejdřív dočasné stromy a lavičky na jedno léto', trait: 'otevrenost',
              res: 'Praktický experiment: obyvatelé si sami vyzkouší, kde stín nejvíc pomáhá, než město udělá trvalou přestavbu.' }
          ]
        }
      ];
    },
    /* ---------- v3.4: 14 ověřených prostorových otázek (Výzva malého geografa) ---------- */
    challenges() {
      return [
        { id: 'q-kakao', target: 'Pobřeží slonoviny', prompt: 'Najdi na glóbu zemi v západní Africe, odkud pochází velká část kakaa pro evropskou čokoládu.' },
        { id: 'q-stred', target: 'Středozemní moře', prompt: 'Které moře propojuje Evropu, Afriku a Asii a končí v něm řeka Nil?' },
        { id: 'q-island', target: 'Island', prompt: 'Najdi ostrovní zemi na severu Atlantiku, kde sopky a gejzíry souvisejí s rozestupováním litosférických desek.' },
        { id: 'q-egypt', target: 'Egypt', prompt: 'Najdi zemi v severovýchodní Africe, kde přes 95 % obyvatel žije v úzkém pásu kolem Nilu.' },
        { id: 'q-brazilie', target: 'Brazílie', prompt: 'Najdi největší zemi Jižní Ameriky, ve které leží většina Amazonského pralesa.' },
        { id: 'q-gronsko', target: 'Grónsko', prompt: 'Najdi největší ostrov světa na severu, jehož ledovec ovlivňuje hladinu všech oceánů.' },
        { id: 'q-chile', target: 'Chile', prompt: 'Najdi dlouhou zemi u Tichého oceánu v Jižní Americe, kde leží nejsušší poušť Atacama a zásoby lithia.' },
        { id: 'q-nigerie', target: 'Nigérie', prompt: 'Najdi nejlidnatější zemi Afriky, na jejímž pobřeží rychle roste velkoměsto Lagos.' },
        { id: 'q-japonsko', target: 'Japonsko', prompt: 'Najdi ostrovní zemi ve východní Asii na okraji tichomořského ohnivého kruhu.' },
        { id: 'q-kanada', target: 'Kanada', prompt: 'Najdi zemi s nejdelším pobřežím na světě, kterou omývají Atlantský, Tichý i Severní ledový oceán.' },
        { id: 'q-tichy', target: 'Tichý oceán', prompt: 'Klepni na největší oceán Země, který zabírá téměř třetinu povrchu celé planety.' },
        { id: 'q-severni', target: 'Severní moře', prompt: 'Které moře v severozápadní Evropě přijímá vodu z řeky Labe tekoucí z Česka?' },
        { id: 'q-norsko', target: 'Norsko', prompt: 'Najdi severskou zemi v Evropě, která většinu elektřiny vyrábí ve vodních elektrárnách v horách.' },
        { id: 'q-indie', target: 'Indie', prompt: 'Najdi velkou zemi v jižní Asii, kde letní monzun rozhoduje o úrodě pro stovky milionů lidí.' }
      ];
    },
    /* ---------- v3.5: Tepny světa (7 globálních tras pro 3D vrstvu glóbu) ---------- */
    arteries() {
      return [
        { id: 'suez', name: 'Suezská trasa', from: [121.5, 31.2], via: [32.3, 30.5], to: [10.0, 53.5], focus: [32.3, 30.5], color: '#3da8a2',
          fact: 'Suezskou trasou plují kontejnerové lodě z východní Asie do evropských přístavů — když se průplav zablokuje, zpozdí se i díly a zboží v českých obchodech.' },
        { id: 'panama', name: 'Panamský průplav', from: [-118.2, 34.0], via: [-79.9, 9.1], to: [-4.0, 50.0], focus: [-79.9, 9.1], color: '#e8c37a',
          fact: 'Panamský průplav zkracuje lodím cestu mezi Tichým a Atlantským oceánem o tisíce kilometrů; při velkém suchu v Panamě se musí omezovat počet lodí.' },
        { id: 'kakao-tr', name: 'Západní Afrika → Evropa', from: [-4.0, 5.3], to: [10.0, 53.5], focus: [-4.0, 22.0], color: '#e86b3c',
          fact: 'Tudy putují kakaové boby z Pobřeží slonoviny a Ghany do přístavů v Hamburku a Rotterdamu a odtud po železnici či silnici do evropských čokoládoven.' },
        { id: 'labe-tr', name: 'Česko → Severní moře', from: [15.47, 49.82], to: [8.7, 53.9], focus: [12.0, 52.0], color: '#7bbce0',
          fact: 'Po Labi odtéká česká voda do Severního moře a přes přístav v Hamburku se Česko napojuje na námořní kontejnerové trasy celého světa.' },
        { id: 'jizni-am', name: 'Jižní Amerika → Evropa', from: [-46.6, -23.5], to: [4.5, 51.9], focus: [-25.0, 14.0], color: '#8ab87a',
          fact: 'Přes Atlantik proudí z Jižní Ameriky do Evropy káva, sója i rudy — evropská spotřeba tak přímo ovlivňuje krajinu na druhé straně oceánu.' },
        { id: 'andy-li', name: 'Andy → Evropa (lithium)', from: [-68.2, -23.0], to: [13.4, 52.5], focus: [-35.0, 12.0], color: '#e89b60',
          fact: 'Suroviny pro baterie, jako je lithium z And, propojují pouštní solné pláně Jižní Ameriky s moderní energetikou a dopravou v Evropě.' },
        { id: 'atlantik', name: 'Severní Atlantik', from: [-74.0, 40.7], to: [-0.1, 51.5], focus: [-37.0, 46.0], color: '#9cc4e4',
          fact: 'Severní Atlantik je jednou z nejrušnějších obchodních i datových tepen světa — po jeho dně vedou i podmořské optické kabely internetu.' }
      ];
    },
    /* ---------- v3.5: Mediální laboratoř — Zpráva pod lupou (8 případů) ---------- */
    mediaLab() {
      return [
        {
          id: 'ml-titulek', title: 'Senzační titulek bez měřítka',
          snippet: '„KATASTROFA: Mořské vlny v celé Evropě se zdvojnásobily!“ (V textu pod titulkem se píše jen o jediné tříhodinové bouři u jednoho přístavu.)',
          opts: [
            { id: 'ok', label: 'Titulek nafukuje jednu místní událost na celý kontinent', right: true },
            { id: 'b', label: 'Zpráva je úplně v pořádku, protože obsahuje slovo bouře', right: false },
            { id: 'c', label: 'Je to vědecký důkaz změny všech oceánů za jeden den', right: false }
          ],
          explain: 'Klasický klikbajt: titulek zaměňuje jednu lokální bouři za dlouhodobý trend v celé Evropě. Vždy se vyplatí přečíst, čeho přesně se údaj týká.'
        },
        {
          id: 'ml-reklama', title: 'Skrytý střet zájmů',
          snippet: 'Blogový článek „Proč jsou jednorázové plastové kelímky nejlepší pro přírodu“ — dole drobným písmem stojí, že text zaplatila asociace výrobců jednorázových plastů.',
          opts: [
            { id: 'ok', label: 'Autor má finanční zájem na výsledku — je třeba ověřit nezávislé zdroje', right: true },
            { id: 'b', label: 'Placený text je vždy pravdivější než vědecká studie', right: false },
            { id: 'c', label: 'Drobný text na konci stránky nemá na důvěryhodnost vliv', right: false }
          ],
          explain: 'Když text platí někdo, kdo na daném výrobku vydělává, může vybrat jen argumenty, které se mu hodí. Dobrý badatel si porovná i nezávislý výzkum.'
        },
        {
          id: 'ml-graf', title: 'Výřez grafu (cherry-picking)',
          snippet: 'Příspěvek na síti ukazuje graf teploty za 3 studené dny v březnu s popiskem: „Tady máte důkaz, že se Země ochlazuje!“',
          opts: [
            { id: 'ok', label: 'Vybírá příliš krátký úsek počasí a vydává ho za dlouhodobé klima', right: true },
            { id: 'b', label: 'Tři dny v jednom městě stačí k měření klimatu celé planety', right: false },
            { id: 'c', label: 'Graf s čísly nikdy nemůže klamat', right: false }
          ],
          explain: 'Počasí se mění ze dne na den, ale klima se sleduje za desítky let na celé planetě. Vybrat si jen pár dnů, které se hodí do tvrzení, je takzvané vyzobávání (cherry-picking).'
        },
        {
          id: 'ml-korelace', title: 'Korelace není příčina',
          snippet: '„Země, kde lidé snědí nejvíc čokolády, mají nejdelší průměrný věk. Jezte víc čokolády a budete žít déle!“',
          opts: [
            { id: 'ok', label: 'Obě věci souvisejí s třetím faktorem (bohatstvím a kvalitou zdravotnictví)', right: true },
            { id: 'b', label: 'Když dva grafy rostou spolu, jeden vždy způsobuje druhý', right: false },
            { id: 'c', label: 'Čokoláda nahrazuje lékařskou péči', right: false }
          ],
          explain: 'To, že dva jevy jdou spolu (korelace), ještě neznamená, že jeden způsobuje druhý. V bohatších zemích si lidé kupují víc čokolády a zároveň mají lepší zdravotnictví.'
        },
        {
          id: 'ml-retezovka', title: 'Anonymní virální zpráva',
          snippet: '„Přepošli všem!! Známý mého bratrance z vodárny říkal, že v pátek vypnou vodu v celém kraji, ale tají to!“ (Bez data, bez jména, bez odkazu.)',
          opts: [
            { id: 'ok', label: 'Chybí ověřitelný zdroj, datum i konkrétní instituce — tip na poplašnou zprávu', right: true },
            { id: 'b', label: 'Výzva „Přepošli všem“ znamená, že jde o oficiální varování', right: false },
            { id: 'c', label: 'Anonymní zdroj je spolehlivější než oficiální web vodáren', right: false }
          ],
          explain: 'Řetězové zprávy často hrají na strach a spěch. Než něco přepošleš, ověř si informaci na oficiálním webu města, vodáren nebo důvěryhodných médií.'
        },
        {
          id: 'ml-poctiva', title: 'Poctivá zpráva s nejistotou',
          snippet: '„Podle mezinárodní studie (odkaz na PDF) se plocha arktického ledu za poslední dekády zmenšila. Odhad pro rok 2050 se liší podle budoucích emisí v rozmezí několika milionů km².“',
          opts: [
            { id: 'ok', label: 'Znak poctivé zprávy: uvádí primární zdroj i otevřeně přiznává rozmezí nejistoty', right: true },
            { id: 'b', label: 'Když zpráva přizná rozmezí nejistoty, znamená to, že si všechno vymyslela', right: false },
            { id: 'c', label: 'Důvěryhodná zpráva musí vždy slibovat jedno přesné číslo na sto let dopředu', right: false }
          ],
          explain: 'Skvělý postřeh! Ne každá zpráva je past. Odkaz na původní studii a přiznání, co ještě nevíme přesně, jsou naopak silné znaky poctivé novinařiny a vědy.'
        },
        {
          id: 'ml-procenta', title: 'Procenta bez základu',
          snippet: '„Počet elektromobilů v naší vesnici vystřelil za rok o 300 %!“ (Ve skutečnosti přibyly 3 auta: z 1 kusu na 4 kusy.)',
          opts: [
            { id: 'ok', label: 'Vysoké procento z velmi malého základu působí dramatičtěji než skutečné číslo', right: true },
            { id: 'b', label: '300 % vždy znamená tisíce nových aut', right: false },
            { id: 'c', label: 'Procenta se nikdy nemusí dávat do souvislosti s počtem kusů', right: false }
          ],
          explain: 'Matematicky je nárůst z 1 na 4 opravdu +300 %, ale bez znalosti výchozího čísla si čtenář snadno představí obrovskou vlnu. Vždy se ptej: „Z kolika?“'
        },
        {
          id: 'ml-fotka', title: 'Stará fotka v novém kabátě',
          snippet: 'Virální příspěvek ukazuje fotku zcela vyschlého dna s popiskem „Takhle dnes vypadá největší česká přehrada!“, přitom jde o snímek z jiného státu starý 15 let.',
          opts: [
            { id: 'ok', label: 'Fotografie může být pravá, ale vytržená z času a místa — vyplatí se ověřit původ', right: true },
            { id: 'b', label: 'Fotka na internetu vždy dokazuje, že se věc stala dnes a tady', right: false },
            { id: 'c', label: 'Datum a místo pořízení snímku nejsou důležité', right: false }
          ],
          explain: 'Manipulace často nepoužívá falešnou fotku, ale skutečný starý snímek z jiného místa. Pomáhá zpětné vyhledávání obrázku a kontrola v seriózních zprávách.'
        }
      ];
    },
    /* ---------- v3.6: Stavitel geografického argumentu (4 témata) ---------- */
    argTopics() {
      return [
        {
          id: 'voda', short: 'Voda', title: 'Voda a řeky',
          claims: [
            'Velké přehrady dávají elektřinu, ale bez dohody po celém povodí mohou ohrozit lidi po proudu.',
            'Největší úspory vody jsou v zemědělství a průmyslu, nejen u kohoutku v koupelně.',
            'Města a krajina musí umět zadržet dešťovou vodu přímo tam, kde spadne.'
          ],
          evidence: [
            'Přes 95 % obyvatel Egypta žije v úzkém pásu kolem Nilu.',
            'Severní část Aralského jezera se díky malé přehradě zčásti vrátila.',
            'Většina vodní stopy potravin vzniká při pěstování na poli.',
            'Česko leží na evropském rozvodí — voda od nás teče do tří moří.'
          ],
          counters: [
            'Druhá strana namítá, že rozvojové státy nutně potřebují elektřinu z přehrad.',
            'Druhá strana namítá, že kapková závlaha je pro malé farmáře drahá.',
            'Ještě bych potřeboval/a ověřit, kolik vody se v daném kraji ztratí výparem.'
          ]
        },
        {
          id: 'obchod', short: 'Obchod', title: 'Světový obchod a kakao',
          claims: [
            'Cena výrobku v Evropě často nezajišťuje férový příjem rodinám, které surovinu vypěstovaly.',
            'Námořní trasy propojují celý svět, ale jejich výpadek rychle dopadá i na Česko.',
            'Certifikované pěstování pomáhá přírodě i farmářům, ale spotřebitelé musí být ochotni připlatit.'
          ],
          evidence: [
            'Pobřeží slonoviny a Ghana společně vypěstují víc než polovinu světového kakaa.',
            'Suezskou trasou proudí velká část zboží z východní Asie do evropských přístavů.',
            'Kakaovník roste u rovníku, ale většina čokolády se vyrábí a jí v Evropě a Severní Americe.',
            'Česko se přes Labe a přístav v Hamburku napojuje na světový oceán.'
          ],
          counters: [
            'Druhá strana namítá, že vyšší výkupní ceny mohou zdražit potraviny i v běžných obchodech.',
            'Druhá strana namítá, že pro malé farmy bývá certifikace zpočátku administrativně složitá.',
            'Ještě bych potřeboval/a ověřit, jakou část ceny tabulky čokolády tvoří doprava a marže.'
          ]
        },
        {
          id: 'klima', short: 'Klima', title: 'Klima a energie',
          claims: [
            'Změny v Arktidě a u rovníku spolu souvisejí, i když je dělí tisíce kilometrů.',
            'Přechod na čistší energii vyžaduje i zodpovědnou těžbu a recyklaci surovin pro baterie.',
            'Jedno opatření nestačí — je potřeba kombinovat úspory, různé zdroje energie a ochranu přírody.'
          ],
          evidence: [
            'Bílý mořský led v Arktidě odráží sluneční paprsky; tmavá voda teplo pohlcuje.',
            'Pod solnými pláněmi pouště Atacama leží obří zásoby lithia pro baterie.',
            'Většina elektřiny v Norsku vzniká ve vodních elektrárnách díky horám a srážkám.',
            'Amazonský prales vytváří část vlastního deště nad Jižní Amerikou.'
          ],
          counters: [
            'Druhá strana namítá, že recyklace baterií zatím nepokryje celou světovou poptávku.',
            'Druhá strana namítá, že přestavba energetiky stojí velké investice i čas.',
            'Ještě bych potřeboval/a ověřit, jak přesně se mění podzemní voda v okolí těžby lithia.'
          ]
        },
        {
          id: 'mesta', short: 'Města', title: 'Města budoucnosti',
          claims: [
            'Rychlá hromadná doprava a stinné ulice pomáhají rostoucím městům víc než rozšiřování dálnic.',
            'Zeleň, stromy a propustné povrchy chrání města před letním přehříváním i přívalovými dešti.',
            'Dobré plánování města musí vycházet z každodenních tras lidí, kteří v něm žijí.'
          ],
          evidence: [
            'Lagos v Nigérii patří k nejrychleji rostoucím velkoměstům světa.',
            'Nové pruhy pro auta často časem přilákají další dopravu a zácpy se vrátí.',
            'Stromy a vsakovací záhony ochlazují ulice a zachytávají dešťovou vodu při bouřce.',
            'Většina velkých měst světa vznikla u řek nebo pobřeží kvůli vodě a obchodu.'
          ],
          counters: [
            'Druhá strana namítá, že přestavba ulic ubírá parkovací místa lidem dojíždějícím autem.',
            'Druhá strana namítá, že údržba městské zeleně a hromadné dopravy vyžaduje stálý rozpočet.',
            'Ještě bych potřeboval/a ověřit, které linky v mém okolí lidé využívají nejčastěji.'
          ]
        }
      ];
    }
  };

})();
