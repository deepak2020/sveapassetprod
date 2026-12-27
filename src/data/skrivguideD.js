// Kurs D writing guide, built from the teacher's "Hur skriver man en bra text?"
// material: the same message written twice, the structures that carry a text
// (advice, time, connectors), vague sentences rewritten, and the final task.

export const WEAK_TEXT = `Hej min vän!

Jag hoppas du har bra! Jag är glad du flyttar till Sverige. Sverige är mycket fint land, det är kallt! Inte samma som vår land. Jag tycker du köpa jacka, skor, mössa och vantar. Det är viktigt för vintern. Sverige är mycket dyr.

Om du vill hyr lägenhet, du kan titta internet. Det finns många hemsida, men det är dyr. Du måste också har personnummer. Kanske du kan bo med kompis först?

Svenska är svårt, men du kan lära! Jag går på SFI och det hjälper mycket. Lärarna är snälla. Du kan också titta på svensk film eller lyssnar musik. Det är bra träning!

Jag ser fram emot du kommer. Vi ska fika och jag visar dig stan!

Vi ses snart! Jingjing`;

export const STRONG_PARTS = [
  {
    label: "Inledning",
    text: "Hej min vän!\nJag hoppas att allt är bra med dig. Jag hörde att du ska flytta till Sverige, och det låter spännande! Jag vill gärna ge dig några tips som kan hjälpa dig i början.",
  },
  {
    label: "Första förslaget",
    text: "Först och främst är det viktigt att lära sig svenska. Du kan gå på SFI, där du får lära dig språket och träffa andra som också är nya i Sverige. Ett annat bra sätt att träna svenska är att lyssna på svenska nyheter eller prata med svenskar så mycket som möjligt.",
  },
  {
    label: "Andra förslaget",
    text: "När det gäller boende kan det vara svårt att hitta en lägenhet i början. Jag rekommenderar att du tittar på olika bostadssidor på nätet eller kanske hyr ett rum hos någon i början.",
  },
  {
    label: "Avslutning",
    text: "Sist men inte minst – glöm inte att köpa varma kläder! Det är mycket kallt här i Sverige på vintern, så det är nödvändigt att köpa en bra jacka, varma skor och mössa. Det kostar mycket att köpa dem i Sverige, så det är bättre att du köper dem innan du flyttar hit.\n\nHoppas vi ses snart!\nVänliga hälsningar, Jingjing",
  },
];

// The fixes the class goes through together, one per line of the weak text.
export const CORRECTIONS = [
  { wrong: "Jag hoppas du har bra", right: "Jag hoppas att du har det bra", note: "att + det" },
  { wrong: "Jag är glad du flyttar", right: "Jag är glad att du ska flytta", note: "att-sats + ska = framtid" },
  { wrong: "Sverige är mycket fint land", right: "Sverige är ett mycket fint land", note: "ett framför neutrum" },
  { wrong: "samma som vår land", right: "samma som i vårt land", note: "vårt land" },
  { wrong: "Jag tycker du köpa jacka", right: "Jag tycker att du ska köpa en jacka", note: "att + ska efter tycker" },
  { wrong: "Sverige är mycket dyr", right: "Priserna är höga i Sverige", note: "dyr om saker, inte om länder" },
  { wrong: "Om du vill hyr lägenhet", right: "Om du vill hyra en lägenhet", note: "infinitiv efter vill" },
  { wrong: "du kan titta internet", right: "du kan titta på internet", note: "titta på" },
  { wrong: "Det finns många hemsida", right: "Det finns många hemsidor", note: "plural av hemsida" },
  { wrong: "men det är dyr", right: "men de är dyra", note: "de + pluralform" },
  { wrong: "Du måste också har personnummer", right: "Du måste också ha ett personnummer", note: "ha efter måste" },
  { wrong: "du kan lära", right: "du kan lära dig", note: "lära sig" },
  { wrong: "det hjälper mycket", right: "det hjälper mig mycket", note: "objekt behövs" },
  { wrong: "titta på svensk film", right: "titta på svenska filmer", note: "plural + adjektivets a-form" },
  { wrong: "eller lyssnar musik", right: "eller lyssna på musik", note: "lyssna på + infinitiv" },
  { wrong: "Jag ser fram emot du kommer", right: "Jag ser fram emot att du kommer", note: "ser fram emot att" },
];

// Connectors: cause, addition, contrast and time. One gap per sentence.
export const CONNECTOR_ITEMS = [
  {
    prompt: "Du behöver lära dig svenska ___ det hjälper dig att få jobb.",
    options: ["eftersom", "men", "först", "dessutom"],
    correct_index: 0,
    why: "eftersom ger orsak · reason",
  },
  {
    prompt: "Det är bra att gå på språkkafé ___ vi kan träna svenska med andra.",
    options: ["för att", "trots att", "dock", "sedan"],
    correct_index: 0,
    why: "för att ger syfte · purpose",
  },
  {
    prompt: "Du kan hitta en lägenhet här ___ det finns bra kollektivtrafik.",
    options: ["och", "fast", "eftersom", "först"],
    correct_index: 0,
    why: "och lägger till information · addition",
  },
  {
    prompt: "Det är mycket dyrt att bo i Stockholm, ___ finns det många jobb här.",
    options: ["dock", "eftersom", "därför att", "så att"],
    correct_index: 0,
    why: "dock ger kontrast, lite formellt · contrast",
  },
  {
    prompt: "Svenska är inte lätt att lära sig, ___ det finns mycket hjälp att få.",
    options: ["fast", "därför", "också", "när"],
    correct_index: 0,
    why: "fast ger kontrast i talspråk · contrast",
  },
  {
    prompt: "Svenskar är ofta vänliga ___ de är blyga.",
    options: ["trots att", "så att", "eftersom", "dessutom"],
    correct_index: 0,
    why: "trots att = motsats · contrast",
  },
  {
    prompt: "___ bör du hitta ett boende, sedan kan du leta efter jobb.",
    options: ["Först", "Dock", "Eftersom", "Även om"],
    correct_index: 0,
    why: "Först ger ordning · sequence",
  },
  {
    prompt: "___ du har fått ditt personnummer kan du börja titta på lägenheter.",
    options: ["När", "Men", "Dels", "Trots att"],
    correct_index: 0,
    why: "När ger tid · time",
  },
  {
    prompt: "Kom hit i början av hösten ___ du kan vänja dig vid kylan innan vintern börjar.",
    options: ["så att", "trots att", "dock", "varken"],
    correct_index: 0,
    why: "så att ger resultat eller syfte · result",
  },
  {
    prompt: "___ är det bra att bo i en storstad, å andra sidan är det stressigt och dyrt.",
    options: ["Å ena sidan", "Dels", "Både", "Antingen"],
    correct_index: 0,
    why: "å ena sidan … å andra sidan · paired structure",
  },
  {
    prompt: "Dels ska du lära dig språket, ___ behöver du ordna med boende och jobb.",
    options: ["dels", "dock", "först", "fast"],
    correct_index: 0,
    why: "dels … dels räknar upp två saker · addition",
  },
  {
    prompt: "Du kan ___ köpa kläder här i Sverige ___ ta med dem från ditt land.",
    options: ["antingen … eller", "varken … eller", "både … och", "dels … dels"],
    correct_index: 0,
    why: "antingen … eller = ett av två alternativ · either/or",
  },
  {
    prompt: "Lägenheten är liten. ___ är den billig och ligger centralt.",
    options: ["Däremot", "Dessutom", "Eftersom", "Först"],
    correct_index: 0,
    why: "däremot ger kontrast mellan två meningar · contrast (ordföljd: Däremot är den …)",
  },
  {
    prompt: "Jag har ingen bil. ___ tar jag bussen till jobbet.",
    options: ["I stället", "Trots att", "Dels", "När"],
    correct_index: 0,
    why: "i stället = en annan lösning · instead",
  },
  {
    prompt: "Han har bott i Sverige i tio år. Han har ___ inte lärt sig svenska.",
    options: ["ändå", "alltså", "nämligen", "ifall"],
    correct_index: 0,
    why: "ändå = trots det · still, anyway",
  },
  {
    prompt: "Hon arbetar heltid ___ hon studerar svenska.",
    options: ["samtidigt som", "i stället för", "till exempel", "däremot"],
    correct_index: 0,
    why: "samtidigt som = två saker på samma gång · at the same time",
  },
  {
    prompt: "Du behöver personnummer, bankkonto och bostad. ___: mycket att ordna på en gång.",
    options: ["Med andra ord", "Å andra sidan", "Trots att", "Ifall"],
    correct_index: 0,
    why: "med andra ord sammanfattar det du sagt · in other words",
  },
  {
    prompt: "Man kan öva svenska på många sätt, ___ genom språkkafé och poddar.",
    options: ["till exempel", "ändå", "dock", "så att"],
    correct_index: 0,
    why: "till exempel ger ett exempel · for example",
  },
  {
    prompt: "Du får komma på intervjun ___ du har med dig dina papper.",
    options: ["ifall", "trots att", "dels", "alltså"],
    correct_index: 0,
    why: "ifall = om, ett villkor · in case, if",
  },
  {
    prompt: "___ väder kan vi ses på biblioteket klockan fem.",
    options: ["Oavsett", "Eftersom", "Dels", "Nämligen"],
    correct_index: 0,
    why: "oavsett = det spelar ingen roll · regardless of",
  },
  {
    prompt: "Hon är ___ duktig på svenska, men hon vågar inte prata.",
    options: ["visserligen", "nämligen", "alltså", "däremot"],
    correct_index: 0,
    why: "visserligen … men = du håller med lite · admittedly",
  },
  {
    prompt: "Du måste boka tid först. Det finns ___ ingen drop-in.",
    options: ["nämligen", "ändå", "däremot", "ifall"],
    correct_index: 0,
    why: "nämligen förklarar varför · namely",
  },
  {
    prompt: "Jag kan inte komma i morgon, ___ jag jobbar sent.",
    options: ["ty", "dock", "alltså", "ändå"],
    correct_index: 0,
    why: "ty = eftersom, formellt · because (formal)",
  },
  {
    prompt: "Kursen är på distans, ___ kan du studera när du vill.",
    options: ["därmed", "trots att", "dels", "nämligen"],
    correct_index: 0,
    why: "därmed = därför, formellt · thereby",
  },
];

// Structures for advice and for time, from the same material.
export const ADVICE_ITEMS = [
  {
    prompt: "___ lära sig svenska är att prata med svenskar.",
    options: ["Ett sätt att", "Det är vanligt att", "Man behöver", "Glöm inte att"],
    correct_index: 0,
    why: "Ett sätt att … är att … · one way to …",
  },
  {
    prompt: "___ registrera dig på Skatteverket.",
    options: ["Glöm inte att", "Det är vanligt att", "Det kan vara svårt att", "Ett sätt att"],
    correct_index: 0,
    why: "Glöm inte att … · don't forget to …",
  },
  {
    prompt: "___ ha varma kläder på vintern.",
    options: ["Man behöver", "Ett sätt att", "Det är vanligt att", "Å ena sidan"],
    correct_index: 0,
    why: "Man behöver … · you need to …",
  },
  {
    prompt: "___ hitta en bostad i början.",
    options: ["Det kan vara svårt att", "Det är en bra idé att", "Man behöver", "Glöm inte att"],
    correct_index: 0,
    why: "Det kan vara svårt att … · it can be hard to …",
  },
  {
    prompt: "___ söka jobb tidigt.",
    options: ["Det är en bra idé att", "Det kan vara svårt att", "Ett sätt att", "Det är vanligt att"],
    correct_index: 0,
    why: "Det är en bra idé att … · it's a good idea to …",
  },
  {
    prompt: "___ svenskar dricker kaffe på fikarasten.",
    options: ["Det är vanligt att", "Man behöver", "Glöm inte att", "Det kan vara svårt att"],
    correct_index: 0,
    why: "Det är vanligt att … · it's common that …",
  },
  {
    prompt: "Jag ___ att du går på SFI.",
    options: ["rekommenderar", "tycker", "behöver", "glömmer"],
    correct_index: 0,
    why: "Jag rekommenderar att … · I recommend that …",
  },
  {
    prompt: "___ kan det vara svårt att förstå svenska.",
    options: ["I början", "Så småningom", "Om några månader", "Efter ett tag"],
    correct_index: 0,
    why: "I början … · in the beginning …",
  },
  {
    prompt: "Efter ett tag ___ det lättare att förstå svenska.",
    options: ["blir", "är", "var", "hade"],
    correct_index: 0,
    why: "Efter ett tag blir det … · after a while it becomes …",
  },
  {
    prompt: "___ kommer du att känna dig mer hemma.",
    options: ["Så småningom", "I början", "Först och främst", "Trots att"],
    correct_index: 0,
    why: "Så småningom … · eventually …",
  },
  {
    prompt: "___ du har bott här ett tag vänjer du dig vid vädret.",
    options: ["När", "Men", "Dock", "Antingen"],
    correct_index: 0,
    why: "När du har bott … · once you have lived …",
  },
];

// "Vad vill du egentligen säga?" — pick the sentence a reader understands.
export const REWRITE_ITEMS = [
  {
    prompt: "Sverige är mycket dyr.",
    options: [
      "Priserna är höga i Sverige.",
      "Sverige är mycket dyr.",
      "Sverige har mycket pengar.",
    ],
    correct_index: 0,
    why: "Ett land är inte dyrt. Det är dyrt att bo där, eller så är priserna höga.",
  },
  {
    prompt: "Inte samma i Sverige. Människor säger inte mycket och talar inte till en ny person.",
    options: [
      "Det är inte samma i Sverige: här är människor tysta och pratar inte med en obekant person.",
      "Inte samma i Sverige.",
      "I Sverige pratar alla med alla.",
    ],
    correct_index: 0,
    why: "Skriv en hel mening och förklara vad som är annorlunda.",
  },
  {
    prompt:
      "Du kan internet bra, är bra eftersom man använder mycket internet här i många platser, till exempel Skatteverket och Migrationsverket.",
    options: [
      "Det är bra om du kan använda internet eftersom många myndigheter har e-tjänster på sina hemsidor.",
      "Du kan internet bra.",
      "Internet är bra i Sverige.",
    ],
    correct_index: 0,
    why: "Säg vad du menar med internet: e-tjänster hos myndigheterna.",
  },
  {
    prompt: "Jag tycker du köpa jacka för vintern.",
    options: [
      "Jag tycker att du ska köpa en jacka för vintern.",
      "Jag tycker du köpa jacka för vintern.",
      "Jag tycker jacka vintern.",
    ],
    correct_index: 0,
    why: "Efter tycker: att + subjekt + ska + verb.",
  },
];

// Pointers for improving a text, taken from the class's own corrections.
export const POINTERS = [
  {
    area: "Struktur",
    tip: "Dela texten i tre delar: inledning, två förslag, avslutning. Ett ämne per stycke, och börja stycket med en mening som säger vad det handlar om.",
    example: "Först och främst … / När det gäller … / Sist men inte minst …",
  },
  {
    area: "Sambandsord",
    tip: "Knyt ihop meningarna. Utan sambandsord blir texten en lista av lösryckta meningar.",
    wrong: "Sverige är kallt. Du köper jacka.",
    right: "Sverige är kallt, så du behöver köpa en jacka.",
  },
  {
    area: "Hela meningar",
    tip: "Varje mening behöver subjekt och verb. Skriv inte bara nyckelord.",
    wrong: "Inte samma i Sverige.",
    right: "Det är inte samma sak i Sverige.",
  },
  {
    area: "att-sats",
    tip: "Efter tycka, tro och hoppas: att + subjekt + verb.",
    wrong: "Jag tycker du köpa jacka. Jag hoppas du har bra.",
    right: "Jag tycker att du ska köpa en jacka. Jag hoppas att du har det bra.",
  },
  {
    area: "Infinitiv efter hjälpverb",
    tip: "Efter vill, ska, måste och kan står verbet i infinitiv, utan att.",
    wrong: "Om du vill hyr lägenhet. Du måste också har personnummer.",
    right: "Om du vill hyra en lägenhet. Du måste också ha ett personnummer.",
  },
  {
    area: "en / ett och plural",
    tip: "Kontrollera artikel, plural och bestämd form. Om något är dyrt, skriv om saken, inte om landet.",
    wrong: "Sverige är mycket dyr. Det finns många hemsida. Men det är dyr.",
    right: "Priserna är höga i Sverige. Det finns många hemsidor. Men de är dyra.",
  },
  {
    area: "Adjektivets a-form",
    tip: "Efter plural och bestämd form får adjektivet a: svenska filmer, varma kläder.",
    wrong: "titta på svensk film · varm kläder",
    right: "titta på svenska filmer · varma kläder",
  },
  {
    area: "Partikelverb och reflexiva verb",
    tip: "Lär dig verben med sin partikel eller sitt sig. Det är där felen sitter.",
    wrong: "titta internet · lyssnar musik · du kan lära",
    right: "titta på internet · lyssna på musik · du kan lära dig",
  },
  {
    area: "Var konkret",
    tip: "Säg vad du menar i stället för att lämna läsaren att gissa.",
    wrong: "Du kan internet bra.",
    right: "Det är bra om du kan använda internet, eftersom många myndigheter har e-tjänster på sina hemsidor.",
  },
  {
    area: "Tid och utveckling",
    tip: "Visa hur något förändras: i början, efter ett tag, så småningom, när du har bott här ett tag.",
    example: "I början kan det vara svårt att förstå svenska. Efter ett tag blir det lättare.",
  },
  {
    area: "Sista genomläsningen",
    tip: "Läs texten högt innan du lämnar in. Svara på alla punkter i uppgiften, ha minst tre sambandsord och kontrollera att varje mening är en hel mening.",
  },
];

export const WRITING_TASK = {
  title: "Ge förslag till en vän som ska flytta till Sverige",
  type: "informal_email",
  instructions:
    "Skriv ett mejl till en vän som ska flytta till Sverige. Ge konkreta förslag och använd minst tre sambandsord. Text 2 är din modell: inledning, två förslag och en avslutning.",
  points: ["Boende", "Väder och kläder", "Språk och SFI", "Ekonomi", "Arbete"],
  min_words: 120,
  max_words: 200,
};