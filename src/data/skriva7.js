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