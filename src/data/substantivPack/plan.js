// Del C: femstegsplan, daglig rutin, repetition och vanliga fel + skrivuppgifter.
export const PACK_STAGES = [
  {
    number: 1,
    focus: "en/ett samt obestämd singular och plural",
    rules: "A1, A7, A8",
    vocab: "B1, B2",
    quizzes: ["S1-A", "S1-B", "S1-C"],
  },
  {
    number: 2,
    focus: "Bestämd singular (-en, -n, -et, -t)",
    rules: "A2 (singular)",
    vocab: "B3, B4",
    quizzes: ["S2-A", "S2-B"],
  },
  {
    number: 3,
    focus:
      "Pluralmönster och bestämd plural, plus -el/-en/-er-ord, oregelbunden plural och särskilda ändelser",
    rules: "A2, A9–A12",
    vocab: "B5, B6",
    quizzes: ["S3-A", "S3-B", "S3-C"],
  },
  {
    number: 4,
    focus: "Dubbel bestämdhet, possessiva pronomen och adjektiv",
    rules: "A3, A4, A17, A18",
    vocab: "B7, B8",
    quizzes: ["S4-A", "S4-B", "S4-C"],
  },
  {
    number: 5,
    focus:
      "Artikel eller ingen artikel, kroppsdelar och kända platser, tidsuttryck, ord som bestämmer formen, sammansättningar",
    rules: "A5, A6, A13–A16",
    vocab: "B9 och repetition",
    quizzes: ["S5-A", "S5-B", "Provtest"],
  },
];

export const PACK_ROUTINE = [
  "5 minuter: flashcards, 10 substantiv inlärda som fyrformer (till exempel \"en bil – bilen – bilar – bilarna\").",
  "5 minuter: skriv 5 meningar med orden, några i bestämd och några i obestämd form.",
  "5 minuter: läs meningarna högt eller spela in dig själv.",
];

export const PACK_SRS =
  "Repetera varje omgång på 10 substantiv dag 1, dag 3, dag 7, dag 14 och dag 30. Flytta varje ord du fick fel på tillbaka till början av schemat.";

export const PACK_MISTAKES = [
  "Artikel saknas med adjektiv: stora bilen → den stora bilen",
  "Dubbel markering efter possessiv: min bilen → min bil",
  "Fel possessiv form: mitt bil → min bil",
  "Fel pluraländelse: bilor → bilar",
  "Bestämd form för allmänna saker: Jag gillar hundarna (alla hundar) → Jag gillar hundar",
  "Bestämd form saknas för kroppsdelar: Jag har ont i mitt huvud → Jag har ont i huvudet",
];

export const WRITING_PROMPTS = [
  "Min morgon: vad gör du från klockan sex till åtta?",
  "På vårdcentralen: du ringer och bokar en tid.",
  "Min arbetsplats (eller mitt drömjobb).",
  "I affären: du handlar mat till middag.",
  "Min familj och mina vänner.",
  "Resan till skolan eller jobbet.",
  "Mitt kök: vad finns där?",
  "En dag med dåligt väder.",
  "Jag söker jobb: skriv om vad du letar efter.",
  "Min helg.",
  "Det här gillar jag i Sverige.",
  "Skolan där jag läser svenska.",
  "Min stad eller by.",
  "En resa jag har gjort.",
  "Ett problem i huset (till exempel ett fönster som är trasigt) och hur du löser det.",
  "Jag handlar kläder: skriv vad du köper.",
  "Vädret och årstiderna i Sverige.",
  "Mina grannar.",
  "En ny kollega börjar: beskriv arbetsplatsen.",
  "Min plan för nästa år.",
];

export const MOCK_SCORING = [
  ["34–37", "Mycket bra: redo för kurs D-provet"],
  ["30–33", "Bra: gå igenom felen och gör om provet om en vecka"],
  ["25–29", "Mer träning behövs: repetera steg 3–5"],
  ["Under 25", "Börja om på det steg där felen börjar"],
];