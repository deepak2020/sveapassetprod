// Content for the SFI 3D writing course: seven steps, kept verbatim from the
// class material so the learner practises exactly what the teacher gave.

export const STEPS = [
  { n: 1, title: "Skriv korrekta meningar", en: "Write correct sentences", time: "ca 2 veckor" },
  { n: 2, title: "Bygg ett stycke", en: "Build one paragraph", time: "ca 2 veckor" },
  { n: 3, title: "Inledningar och avslutningar", en: "Openings and endings", time: "ca 2 veckor" },
  { n: 4, title: "Planera innan du skriver", en: "Plan before you write", time: "1 vecka" },
  { n: 5, title: "Skriv en hel text", en: "Write a full text", time: "1 vecka" },
  { n: 6, title: "Hitta och logga dina fel", en: "Find and log your mistakes", time: "1 vecka" },
  { n: 7, title: "Skriv om med tidspress", en: "Rewrite and add time pressure", time: "varje vecka" },
];

export const SENTENCE_FIXES = [
  {
    n: 1,
    wrong: "Jag hoppas du har bra.",
    right: "Jag hoppas att du har det bra.",
    rule: "hoppas att + subjekt + verb. Och det heter har det bra, inte har bra.",
  },
  {
    n: 2,
    wrong: "Jag tycker du köpa jacka.",
    right: "Jag tycker att du ska köpa en jacka.",
    rule: "tycka att + subjekt + ska + verb. Jacka behöver en.",
  },
  {
    n: 3,
    wrong: "Om du vill hyr lägenhet, du kan titta internet.",
    right: "Om du vill hyra en lägenhet kan du titta på internet.",
    rule: "vill + infinitiv (hyra). Efter en bisats kommer verbet först: kan du. Och titta på internet.",
  },
  {
    n: 4,
    wrong: "Du måste också har personnummer.",
    right: "Du måste också ha ett personnummer.",
    rule: "måste + infinitiv (ha), inte har. Personnummer är ett-ord: ett personnummer.",
  },
  {
    n: 5,
    wrong: "Svenska är svårt, du kan lära.",
    right: "Svenska är svårt, men du kan lära dig.",
    rule: "men binder ihop motsatsen. Lära är reflexivt: lära dig.",
  },
  {
    n: 6,
    wrong: "Jag ser fram emot du kommer.",
    right: "Jag ser fram emot att du kommer.",
    rule: "ser fram emot att + subjekt + verb.",
  },
  {
    n: 7,
    wrong: "Jag går SFI och det hjälper mycket.",
    right: "Jag går på SFI och det hjälper mig mycket.",
    rule: "gå på SFI. Hjälpa behöver ett objekt: hjälper mig.",
  },
  {
    n: 8,
    wrong: "Igår jag gick till affären.",
    right: "Igår gick jag till affären.",
    rule: "Verbet står på plats 2 i huvudsatsen. Igår = plats 1, gick = plats 2.",
  },
  {
    n: 9,
    wrong: "Jag tycker om att lär mig svenska.",
    right: "Jag tycker om att lära mig svenska.",
    rule: "att + infinitiv: att lära mig.",
  },
  {
    n: 10,
    wrong: "Vi har bodde i Stockholm förra året.",
    right: "Vi bodde i Stockholm förra året.",
    rule: "förra året är avslutad tid: preteritum, inte har + supinum.",
  },
  {
    n: 11,
    wrong: "Det finns mycket människor här.",
    right: "Det finns många människor här.",
    rule: "många med räknebara ord i plural, mycket med oböjliga.",
  },
  {
    n: 12,
    wrong: "Min syster är mer gammal än jag.",
    right: "Min syster är äldre än jag.",
    rule: "Komparativ: äldre, inte mer + gammal.",
  },
  {
    n: 13,
    wrong: "Han frågade mig vad heter jag.",
    right: "Han frågade mig vad jag heter.",
    rule: "I en bisats kommer subjektet före verbet: vad jag heter.",
  },
  {
    n: 14,
    wrong: "När jag kom hem, jag lagade mat.",
    right: "När jag kom hem lagade jag mat.",
    rule: "Bisatsen först, sedan verbet, sedan subjektet: lagade jag.",
  },
  {
    n: 15,
    wrong: "Jag är intresserad i musik.",
    right: "Jag är intresserad av musik.",
    rule: "intresserad av, inte intresserad i.",
  },
  {
    n: 16,
    wrong: "På helgen jag träffar mina vänner.",
    right: "På helgen träffar jag mina vänner.",
    rule: "Verbet på plats 2: På helgen träffar jag.",
  },
  {
    n: 17,
    wrong: "Hon har en bra jobb.",
    right: "Hon har ett bra jobb.",
    rule: "jobb är ett-ord: ett jobb.",
  },
  {
    n: 18,
    wrong: "Jag tycker att svenska grammatik är svårt.",
    right: "Jag tycker att svensk grammatik är svår.",
    rule: "grammatik är en-ord: svensk grammatik, den är svår.",
  },
  {
    n: 19,
    wrong: "Han är sjuk, därför han kommer inte idag.",
    right: "Han är sjuk, därför kommer han inte idag.",
    rule: "Efter därför kommer verbet först: därför kommer han.",
  },
  {
    n: 20,
    wrong: "Jag har aldrig varit i Göteborg, men jag vill åka där.",
    right: "Jag har aldrig varit i Göteborg, men jag vill åka dit.",
    rule: "dit när man rör sig mot en plats, där när man redan är på platsen.",
  },
  {
    n: 21,
    wrong: "Kan du förklara mig regeln?",
    right: "Kan du förklara regeln för mig?",
    rule: "förklara något för någon.",
  },
  {
    n: 22,
    wrong: "Igår har jag skrivit ett mejl till min chef.",
    right: "Igår skrev jag ett mejl till min chef.",
    rule: "igår kräver preteritum: skrev.",
  },
  {
    n: 23,
    wrong: "Jag väntar på bussen i tjugo minuter.",
    right: "Jag har väntat på bussen i tjugo minuter.",
    rule: "En tid som pågår fram till nu: har + supinum + i tjugo minuter.",
  },
  {
    n: 24,
    wrong: "Vi måste anmäla oss innan fredag, annars vi kan inte delta.",
    right: "Vi måste anmäla oss innan fredag, annars kan vi inte delta.",
    rule: "annars räknas som plats 1: annars kan vi inte.",
  },
];

// Step 1 quick quiz: pick the sentence that is correct.
export const SENTENCE_CHOICES = [
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Jag tycker du ska söker jobbet.", "Jag tycker att du ska söka jobbet.", "Jag tycker att du ska söker jobbet."],
    correct_index: 1,
    why: "tycker att + subjekt + ska + infinitiv (söka).",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Igår jag gick till vårdcentralen.", "Igår gick jag till vårdcentralen igår.", "Igår gick jag till vårdcentralen."],
    correct_index: 2,
    why: "Tidsuttrycket först, sedan verbet, sedan subjektet.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Han har bott i Sverige i tre år.", "Han har bott i Sverige sedan tre år.", "Han bor i Sverige sedan tre år."],
    correct_index: 0,
    why: "En period: i tre år. sedan används om en tidpunkt: sedan 2023.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Det finns mycket lediga jobb i staden.", "Det finns många lediga jobb i staden.", "Det finns många ledig jobb i staden."],
    correct_index: 1,
    why: "många + plural, och adjektivet får a-form: lediga jobb.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Jag är intresserad i att arbeta med kunder.", "Jag är intresserad för att arbeta med kunder.", "Jag är intresserad av att arbeta med kunder."],
    correct_index: 2,
    why: "intresserad av + att + infinitiv.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["När jag kom till Sverige började jag på SFI.", "När jag kom till Sverige jag började på SFI.", "När jag kom till Sverige började på SFI jag."],
    correct_index: 0,
    why: "Efter en inledande bisats: verbet, sedan subjektet.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Jag måste lär mig svenska snabbare.", "Jag måste lära mig svenska snabbare.", "Jag måste lära svenska snabbare mig."],
    correct_index: 1,
    why: "måste + infinitiv (lära) och reflexivt lära mig.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Vi ses på måndag om det passar du.", "Vi ses på måndag om passar det dig.", "Vi ses på måndag om det passar dig."],
    correct_index: 2,
    why: "om det passar dig: subjekt, verb, objekt i bisatsen.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Kan du förklara regeln för mig?", "Kan du förklara mig regeln?", "Kan du förklara för regeln mig?"],
    correct_index: 0,
    why: "förklara något för någon.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Det är svårt att hitta lägenhet i Stockholm.", "Det är svårt hitta en lägenhet i Stockholm.", "Det är svårt att hitta en lägenhet i Stockholm."],
    correct_index: 2,
    why: "att + infinitiv, och en lägenhet behöver artikeln.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Trots att jag var trött, jag gick till skolan.", "Trots att jag var trött gick jag till skolan.", "Trots att jag var trött gick till skolan jag."],
    correct_index: 1,
    why: "Bisatsen först, sedan verbet och subjektet: gick jag.",
  },
  {
    prompt: "Vilken mening är korrekt?",
    options: ["Jag skulle vilja bokar ett möte nästa vecka.", "Jag skulle vilja att boka ett möte nästa vecka.", "Jag skulle vilja boka ett möte nästa vecka."],
    correct_index: 2,
    why: "skulle vilja + infinitiv utan att: boka.",
  },
];

export const CHECKLIST = [
  "Verb after kan, ska, måste, vill has no ending (kan titta, not kan tittar)",
  "att written where needed (Jag tycker att du…)",
  "ett/en before nouns (en lägenhet, ett personnummer)",
  "dig/mig with reflexive verbs (lära mig)",
  "Verb in position 2 in main clauses (Igår gick jag…)",
];

export const PARAGRAPH_SETS = [
  {
    notes: "Bo i Stockholm: dyrt, men många jobb",
    connector: "trots att / men",
    keywords: ["trots att", "men"],
    model:
      "Det är dyrt att bo i Stockholm, men det finns många jobb där. Trots att hyran är hög kan man spara pengar om man bor lite utanför stan. Till exempel kan man pendla till jobbet med tåg.",
  },
  {
    notes: "Hemmajobb: spara tid, ensam",
    connector: "dessutom / men",
    keywords: ["dessutom", "men"],
    model:
      "Att jobba hemma sparar tid, eftersom du inte behöver resa till kontoret. Dessutom kan du arbeta när du är som mest effektiv. Men det kan också vara ensamt, till exempel om du inte träffar kollegor på hela dagen.",
  },
  {
    notes: "Lära sig svenska: prata, lyssna, läsa",
    connector: "ett sätt att… är att…",
    keywords: ["ett sätt att", "är att"],
    model:
      "Ett sätt att lära sig svenska är att prata varje dag, även om det känns svårt. Det är också bra att lyssna på radio och läsa enkla texter, eftersom du då lär dig nya ord. Till exempel kan du lyssna på nyheter på väg till jobbet.",
  },
];

export const OPENINGS = [
  { type: "Vän (informell)", opening: "Hej Maria! Jag hoppas att allt är bra med dig. Jag skriver för att…", ending: "Hoppas vi ses snart! / Hör av dig! / Många hälsningar," },
  { type: "Chef eller företag (formell)", opening: "Hej [namn], Jag heter… och jag skriver till dig angående…", ending: "Tack på förhand. / Med vänliga hälsningar," },
  { type: "Granne", opening: "Hej! Jag bor i lägenhet 3 och jag vill gärna prata om…", ending: "Tack för att du förstår! / Vänliga hälsningar," },
];

// Step 3 as a pick-the-right-one drill (shape used by ChoiceDrill).
export const OPENING_CHOICES = [
  {
    prompt: "Du skriver till din vän Maria för att ge tips om svenska. Vilken inledning passar?",
    options: [
      "Hej Maria! Jag hoppas att allt är bra med dig. Jag skriver för att…",
      "Hej, Jag heter Ali och jag skriver till dig angående…",
      "Hej! Jag bor i lägenhet 3 och jag vill gärna prata om…",
    ],
    correct_index: 0,
    why: "Till en vän: hälsning med namn, en vänlig rad och sedan varför du skriver.",
  },
  {
    prompt: "Samma mejl till Maria. Vilket avslut passar?",
    options: [
      "Tack på förhand. Med vänliga hälsningar, Ali",
      "Hoppas vi ses snart! Många hälsningar, Ali",
      "Tack för att du förstår! Vänliga hälsningar, Ali",
    ],
    correct_index: 1,
    why: "Till en vän är avslutet personligt. Tack på förhand hör till formella mejl.",
  },
  {
    prompt: "Du skriver till din chef för att be om ledigt på fredag. Vilken inledning passar?",
    options: [
      "Tjena! Jag måste vara ledig på fredag alltså.",
      "Hej Anna, Jag heter Ali och jag skriver till dig angående ledighet på fredag.",
      "Hej! Jag bor i lägenhet 3 och jag vill gärna prata om fredag.",
    ],
    correct_index: 1,
    why: "Formellt: namn, vem du är och ärendet i en tydlig mening.",
  },
  {
    prompt: "Samma mejl till chefen. Vilket avslut passar?",
    options: [
      "Hör av dig! Många hälsningar, Ali",
      "Tack på förhand. Med vänliga hälsningar, Ali",
      "Tack för att du förstår! Vänliga hälsningar, Ali",
    ],
    correct_index: 0,
    why: "Till chef eller företag: tack på förhand och med vänliga hälsningar.",
  },
  {
    prompt: "Du skriver till din granne om ljud på kvällarna. Vilken inledning passar?",
    options: [
      "Hej! Jag bor i lägenhet 3 och jag vill gärna prata om ljudet på kvällarna.",
      "Hej Anna, Jag heter Ali och jag skriver till dig angående…",
      "Hej Maria! Jag hoppas att allt är bra med dig. Jag skriver för att…",
    ],
    correct_index: 0,
    why: "Till en granne: presentera dig och var du bor, sedan vad saken gäller.",
  },
  {
    prompt: "Du skriver till grannen om högt ljud. Vilket avslut passar?",
    options: [
      "Hoppas vi ses snart! Många hälsningar, Ali",
      "Tack för att du förstår! Vänliga hälsningar, Ali",
      "Med vänliga hälsningar, Ali",
    ],
    correct_index: 1,
    why: "Till grannen: tacka för förståelsen och avsluta vänligt men sakligt.",
  },
  {
    prompt: "Du skriver till din lärare för att fråga om en uppgift. Vilken inledning passar?",
    options: [
      "Tjena! Jag fattar inte uppgiften alltså.",
      "Hej Anna, Jag heter Ali och jag går i din kurs. Jag skriver för att fråga om uppgiften.",
      "Hej! Jag bor i lägenhet 3 och jag vill gärna prata om uppgiften.",
    ],
    correct_index: 1,
    why: "Till en lärare: namn, vem du är, vilken kurs och ärendet.",
  },
  {
    prompt: "Samma mejl till läraren. Vilket avslut passar?",
    options: [
      "Tack på förhand! Med vänliga hälsningar, Ali",
      "Hör av dig! Många hälsningar, Ali",
      "Tack för att du förstår! Kram, Ali",
    ],
    correct_index: 0,
    why: "Till en lärare håller du en vänlig men formell ton: tack på förhand.",
  },
  {
    prompt: "Du skriver till Försäkringskassan om ett bidrag. Vilken inledning passar?",
    options: [
      "Hej! Jag vill ha pengar nu.",
      "Hej kompisar på Försäkringskassan!",
      "Hej, Jag heter Ali och jag skriver till er angående min ansökan om bidrag.",
    ],
    correct_index: 2,
    why: "Till en myndighet: vem du är och exakt vad ärendet gäller.",
  },
  {
    prompt: "Du skriver till ett företag och vill ha ett svar. Vilket avslut passar?",
    options: [
      "Hoppas vi ses snart! Många hälsningar, Ali",
      "Tack på förhand. Med vänliga hälsningar, Ali",
      "Tack för att du förstår! Vänliga hälsningar, Ali",
    ],
    correct_index: 1,
    why: "Till ett företag: tack på förhand och med vänliga hälsningar.",
  },
  {
    prompt: "Du bjuder hem en vän på middag. Vilken inledning passar?",
    options: [
      "Hej Sara! Jag hoppas att allt är bra med dig. Jag skriver för att bjuda hem dig på middag på lördag.",
      "Hej, Jag heter Ali och jag skriver till dig angående middag.",
      "Hej! Jag bor i lägenhet 3 och jag vill gärna prata om middag.",
    ],
    correct_index: 0,
    why: "Till en vän: personlig hälsning och sedan ärendet i samma ton.",
  },
  {
    prompt: "Du skriver till din hyresvärd om en trasig kran. Vilken inledning passar?",
    options: [
      "Tjena! Kranen är trasig, fixa den.",
      "Hej, Jag bor i lägenhet 12 och jag vill rapportera ett problem med kranen i badrummet.",
      "Hej! Jag hoppas att allt är bra med dig. Jag skriver för att…",
    ],
    correct_index: 1,
    why: "Till hyresvärden: var du bor och vad som är fel, sakligt och tydligt.",
  },
  {
    prompt: "Samma mejl till hyresvärden. Vilket avslut passar?",
    options: [
      "Hoppas vi ses snart! Många hälsningar, Ali",
      "Tack på förhand! Vänliga hälsningar, Ali",
      "Hör av dig! Kram, Ali",
    ],
    correct_index: 1,
    why: "Artigt och tydligt: tack på förhand och vänliga hälsningar.",
  },
];

export const PLAN_FIELDS = [
  { id: "who", label: "Vem skriver jag till, och varför?", hint: "Bestämmer formell eller informell text" },
  { id: "p1", label: "Punkt 1: tre ord + ett skäl", hint: "t.ex. boende · svårt att hitta lägenhet" },
  { id: "p2", label: "Punkt 2: tre ord + ett skäl", hint: "t.ex. språk · SFI hjälper" },
  { id: "p3", label: "Punkt 3 (frivillig): tre ord + ett skäl", hint: "t.ex. jobb · kontakter" },
];

export const CONNECTORS = [
  "eftersom", "därför att", "så att", "men", "trots att", "även om",
  "dessutom", "också", "först och främst", "sist men inte minst",
  "till exempel", "å ena sidan", "å andra sidan", "när", "då", "medan",
];

export const STEP5_TASK =
  "Skriv till en vän som vill lära sig svenska snabbare. Ge tre råd.";

export const MODEL_TEXT = [
  "Hej Maria!",
  "Jag hoppas att allt är bra med dig. Jag skriver för att du frågade hur man kan lära sig svenska snabbare, och jag vill gärna ge dig några tips.",
  "Först och främst är det viktigt att prata svenska varje dag. Ett sätt att öva är att prata med grannar eller kollegor, även om det känns jobbigt i början. Dessutom kan du lyssna på svenska nyheter, eftersom du då hör hur språket låter på riktigt.",
  "Ett annat sätt att lära sig är att skriva korta texter och be en lärare titta på dem. Då kan du se vilka fel du gör och bli bättre. Det kan vara svårt att skriva på ett nytt språk, men det blir lättare efter ett tag.",
  "Sist men inte minst rekommenderar jag att du läser lite varje dag, till exempel enkla artiklar på nätet.",
  "Hoppas vi ses snart!",
  "Många hälsningar, [ditt namn]",
];

export const MODEL_WHY = [
  "It has an inledning (greeting and reason), three clear points and an avslutning.",
  "It uses advice phrases: Det är viktigt att…, Ett sätt att… är att…, Jag rekommenderar att…",
  "It uses connectors from every group: eftersom, men, dessutom, först och främst, sist men inte minst.",
  "Each point has a reason or an example, so it feels complete.",
];

export const TIMELINE = [
  ["1–2", "Step 1 (10 correct sentences a day)"],
  ["3–4", "Steps 2–3 (3 paragraphs and your openings and endings)"],
  ["5–6", "Steps 4–5 (one full text per week, no time limit)"],
  ["7–8", "Step 6 (error log; same mistake no more than once per text)"],
  ["9 →", "Step 7 (timed text every week; aim for 150–200 words in 30 minutes)"],
];

export const PROMPTS = [
  "Skriv ett brev till en vän som ska flytta till Sverige. Ge tips om boende, väder, språk och ekonomi.",
  "Skriv ett mejl till din chef. Du behöver vara ledig på fredag. Förklara varför och föreslå hur arbetet kan lösas.",
  "Skriv om för- och nackdelar med att jobba hemifrån. Använd \"å ena sidan… å andra sidan…\".",
  "Skriv ett mejl till en arbetsgivare. Du söker ett jobb som QA-testare. Berätta om din erfarenhet och varför du passar.",
  "Skriv om hur man lär sig svenska snabbare. Ge minst tre råd med \"Ett sätt att… är att…\".",
  "Skriv till en granne. Det är för högt ljud på kvällarna. Var artig men tydlig.",
  "Skriv om en tradition från ditt hemland och jämför med en svensk tradition.",
  "Skriv om hur teknik (till exempel AI) förändrar arbetslivet. Ge din åsikt och två argument.",
];