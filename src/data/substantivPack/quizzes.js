// Del D: quizbank för steg 1–5. Typer: gap (lucka), choice (flerval), fix (rätta felet), open (skriv).
export const PACK_QUIZZES = [
  {
    id: "S1-A",
    stage: 1,
    title: "Skriv en eller ett",
    instruction: "Fyll i rätt artikel.",
    items: [
      { id: "s1a-1", text: "___ bord", answers: ["ett"] },
      { id: "s1a-2", text: "___ stol", answers: ["en"] },
      { id: "s1a-3", text: "___ barn", answers: ["ett"] },
      { id: "s1a-4", text: "___ lärare", answers: ["en"] },
      { id: "s1a-5", text: "___ språk", answers: ["ett"] },
      { id: "s1a-6", text: "___ vecka", answers: ["en"] },
      { id: "s1a-7", text: "___ äpple", answers: ["ett"] },
      { id: "s1a-8", text: "___ läkare", answers: ["en"] },
      { id: "s1a-9", text: "___ jobb", answers: ["ett"] },
      { id: "s1a-10", text: "___ lägenhet", answers: ["en"] },
      { id: "s1a-11", text: "___ fönster", answers: ["ett"] },
      { id: "s1a-12", text: "___ morgon", answers: ["en"] },
      { id: "s1a-13", text: "___ kök", answers: ["ett"] },
      { id: "s1a-14", text: "___ station", answers: ["en"] },
      { id: "s1a-15", text: "___ museum", answers: ["ett"] },
      { id: "s1a-16", text: "___ träning", answers: ["en"] },
      { id: "s1a-17", text: "___ bageri", answers: ["ett"] },
      { id: "s1a-18", text: "___ möjlighet", answers: ["en"] },
      { id: "s1a-19", text: "___ år", answers: ["ett"] },
      { id: "s1a-20", text: "___ kvinna", answers: ["en"] },
    ],
  },
  {
    id: "S1-B",
    stage: 1,
    title: "Skriv obestämd plural",
    instruction: "Skriv ordet i obestämd plural.",
    items: [
      { id: "s1b-1", text: "en bil → ___", answers: ["bilar"] },
      { id: "s1b-2", text: "en flicka → ___", answers: ["flickor"] },
      { id: "s1b-3", text: "en vän → ___", answers: ["vänner"] },
      { id: "s1b-4", text: "ett hus → ___", answers: ["hus"] },
      { id: "s1b-5", text: "ett äpple → ___", answers: ["äpplen"] },
      { id: "s1b-6", text: "en lärare → ___", answers: ["lärare"] },
      { id: "s1b-7", text: "en bok → ___", answers: ["böcker"] },
      { id: "s1b-8", text: "en man → ___", answers: ["män"] },
      { id: "s1b-9", text: "en stad → ___", answers: ["städer"] },
      { id: "s1b-10", text: "en sko → ___", answers: ["skor"] },
      { id: "s1b-11", text: "en dag → ___", answers: ["dagar"] },
      { id: "s1b-12", text: "en kvinna → ___", answers: ["kvinnor"] },
      { id: "s1b-13", text: "ett land → ___", answers: ["länder"] },
      { id: "s1b-14", text: "ett barn → ___", answers: ["barn"] },
      { id: "s1b-15", text: "en kurs → ___", answers: ["kurser"] },
      { id: "s1b-16", text: "en tand → ___", answers: ["tänder"] },
      { id: "s1b-17", text: "ett öga → ___", answers: ["ögon"] },
      { id: "s1b-18", text: "en fot → ___", answers: ["fötter"] },
      { id: "s1b-19", text: "en pojke → ___", answers: ["pojkar"] },
      { id: "s1b-20", text: "en lektion → ___", answers: ["lektioner"] },
    ],
  },
  {
    id: "S1-C",
    stage: 1,
    title: "Fyll i obestämd form",
    instruction: "Fyll i luckan med substantivet i obestämd form.",
    items: [
      { id: "s1c-1", text: "Jag bor i ___ .", answers: ["ett hus"], hints: ["ett hus"] },
      { id: "s1c-2", text: "Hon har ___ .", answers: ["en syster"], hints: ["en syster"] },
      { id: "s1c-3", text: "Vi har tre ___ .", answers: ["söner"], hints: ["en son"] },
      { id: "s1c-4", text: "Han äter ___ till frukost.", answers: ["ett ägg"], hints: ["ett ägg"] },
      { id: "s1c-5", text: "De har två ___ .", answers: ["barn"], hints: ["ett barn"] },
      { id: "s1c-6", text: "Jag köpte fem ___ .", answers: ["böcker"], hints: ["en bok"] },
      { id: "s1c-7", text: "Hon har många ___ .", answers: ["vänner"], hints: ["en vän"] },
      {
        id: "s1c-8",
        text: "Vi har två ___ i köket.",
        answers: ["fönster"],
        hints: ["ett fönster"],
      },
      { id: "s1c-9", text: "Han har ___ i handen.", answers: ["ett glas"], hints: ["ett glas"] },
      { id: "s1c-10", text: "Hon har fyra ___ .", answers: ["bröder"], hints: ["en bror"] },
    ],
  },
  {
    id: "S2-A",
    stage: 2,
    title: "Skriv bestämd singular",
    instruction: "Skriv ordet i bestämd singular.",
    items: [
      { id: "s2a-1", text: "en bil → ___", answers: ["bilen"] },
      { id: "s2a-2", text: "en flicka → ___", answers: ["flickan"] },
      { id: "s2a-3", text: "ett hus → ___", answers: ["huset"] },
      { id: "s2a-4", text: "ett äpple → ___", answers: ["äpplet"] },
      { id: "s2a-5", text: "en lärare → ___", answers: ["läraren"] },
      { id: "s2a-6", text: "ett kök → ___", answers: ["köket"] },
      { id: "s2a-7", text: "en cykel → ___", answers: ["cykeln"] },
      { id: "s2a-8", text: "ett fönster → ___", answers: ["fönstret"] },
      { id: "s2a-9", text: "en sko → ___", answers: ["skon"] },
      { id: "s2a-10", text: "ett knä → ___", answers: ["knät"] },
      { id: "s2a-11", text: "ett museum → ___", answers: ["museet"] },
      { id: "s2a-12", text: "en pojke → ___", answers: ["pojken"] },
      { id: "s2a-13", text: "en nyckel → ___", answers: ["nyckeln"] },
      { id: "s2a-14", text: "en sommar → ___", answers: ["sommaren"] },
      { id: "s2a-15", text: "ett vatten → ___", answers: ["vattnet"] },
      { id: "s2a-16", text: "en morgon → ___", answers: ["morgonen"] },
      { id: "s2a-17", text: "ett tåg → ___", answers: ["tåget"] },
      { id: "s2a-18", text: "en kvinna → ___", answers: ["kvinnan"] },
      { id: "s2a-19", text: "en dotter → ___", answers: ["dottern"] },
      { id: "s2a-20", text: "en bror → ___", answers: ["brodern"] },
    ],
  },
  {
    id: "S2-B",
    stage: 2,
    title: "Fyll i bestämd singular",
    instruction: "Fyll i luckan med substantivet i bestämd singular.",
    items: [
      {
        id: "s2b-1",
        text: "Var är ___ ? Jag letar efter den överallt.",
        answers: ["nyckeln"],
        hints: ["en nyckel"],
      },
      {
        id: "s2b-2",
        text: "___ kommer klockan åtta. Vi ska åka till jobbet.",
        answers: ["bussen"],
        hints: ["en buss"],
      },
      { id: "s2b-3", text: "Titta på ___ ! Det är jättestort.", answers: ["huset"], hints: ["ett hus"] },
      { id: "s2b-4", text: "Jag äter ___ nu. Det är gott.", answers: ["äpplet"], hints: ["ett äpple"] },
      { id: "s2b-5", text: "___ i skolan är snäll.", answers: ["läraren"], hints: ["en lärare"] },
      { id: "s2b-6", text: "Vi satt på ___ och pratade.", answers: ["balkongen"], hints: ["en balkong"] },
      { id: "s2b-7", text: "Hon öppnade ___ och gick ut.", answers: ["dörren"], hints: ["en dörr"] },
      {
        id: "s2b-8",
        text: "Jag har inte hittat ___ än. Jag har letat länge.",
        answers: ["kontraktet"],
        hints: ["ett kontrakt"],
      },
      {
        id: "s2b-9",
        text: "Kan du stänga ___ ? Det är kallt.",
        answers: ["fönstret"],
        hints: ["ett fönster"],
      },
      { id: "s2b-10", text: "Jag har ont i ___ .", answers: ["tanden"], hints: ["en tand"] },
    ],
  },
  {
    id: "S3-A",
    stage: 3,
    title: "Skriv alla fyra former",
    instruction:
      "Skriv bestämd singular, plural och bestämd plural, åtskilda med streck. Exempel: en bil → bilen – bilar – bilarna",
    items: [
      { id: "s3a-1", text: "en skola → ___", answers: ["skolan – skolor – skolorna"] },
      { id: "s3a-2", text: "en bok → ___", answers: ["boken – böcker – böckerna"] },
      { id: "s3a-3", text: "ett kök → ___", answers: ["köket – kök – köken"] },
      { id: "s3a-4", text: "en kopp → ___", answers: ["koppen – koppar – kopparna"] },
      { id: "s3a-5", text: "ett ägg → ___", answers: ["ägget – ägg – äggen"] },
      { id: "s3a-6", text: "en cykel → ___", answers: ["cykeln – cyklar – cyklarna"] },
      { id: "s3a-7", text: "ett fönster → ___", answers: ["fönstret – fönster – fönstren"] },
      { id: "s3a-8", text: "en stad → ___", answers: ["staden – städer – städerna"] },
      { id: "s3a-9", text: "ett land → ___", answers: ["landet – länder – länderna"] },
      { id: "s3a-10", text: "en lärare → ___", answers: ["läraren – lärare – lärarna"] },
      { id: "s3a-11", text: "en vän → ___", answers: ["vännen – vänner – vännerna"] },
      { id: "s3a-12", text: "en pojke → ___", answers: ["pojken – pojkar – pojkarna"] },
      { id: "s3a-13", text: "ett museum → ___", answers: ["museet – museer – museerna"] },
      { id: "s3a-14", text: "ett knä → ___", answers: ["knät – knän – knäna"] },
      { id: "s3a-15", text: "en man → ___", answers: ["mannen – män – männen"] },
    ],
  },
  {
    id: "S3-B",
    stage: 3,
    title: "Välj rätt form",
    instruction: "Välj rätt form.",
    items: [
      { id: "s3b-1", prompt: "bok, plural", options: ["bokar", "böcker", "bokor"], correct: 1 },
      { id: "s3b-2", prompt: "hus, bestämd plural", options: ["husen", "huser", "husena"], correct: 0 },
      { id: "s3b-3", prompt: "stol, bestämd plural", options: ["stolarna", "stolerna", "stolorna"], correct: 0 },
      { id: "s3b-4", prompt: "pojke, bestämd plural", options: ["pojkorna", "pojkarna", "pojkerna"], correct: 1 },
      { id: "s3b-5", prompt: "äpple, bestämd plural", options: ["äpplena", "äpplarna", "äpplen"], correct: 0 },
      { id: "s3b-6", prompt: "barn, bestämd plural", options: ["barnarna", "barnen", "barnena"], correct: 1 },
      { id: "s3b-7", prompt: "flicka, bestämd plural", options: ["flickarna", "flickorna", "flickerna"], correct: 1 },
      { id: "s3b-8", prompt: "tand, bestämd plural", options: ["tänderna", "tandarna", "tänder"], correct: 0 },
      { id: "s3b-9", prompt: "land, bestämd plural", options: ["länderna", "landerna", "landen"], correct: 0 },
      { id: "s3b-10", prompt: "man, bestämd plural", options: ["männerna", "männen", "mannarna"], correct: 1 },
    ],
  },
  {
    id: "S3-C",
    stage: 3,
    title: "Fyll i bestämd plural",
    instruction: "Fyll i luckan med substantivet i bestämd plural.",
    items: [
      { id: "s3c-1", text: "___ i skolan är glada.", answers: ["barnen"], hints: ["ett barn"] },
      { id: "s3c-2", text: "___ är dyra.", answers: ["böckerna"], hints: ["en bok"] },
      {
        id: "s3c-3",
        text: "___ är trötta efter jobbet.",
        answers: ["kollegorna"],
        hints: ["en kollega"],
      },
      {
        id: "s3c-4",
        text: "Var är ___ ? De ligger på bordet.",
        answers: ["nycklarna"],
        hints: ["en nyckel"],
      },
      { id: "s3c-5", text: "___ ligger i norr.", answers: ["städerna"], hints: ["en stad"] },
      { id: "s3c-6", text: "Jag tvättar ___ .", answers: ["kopparna"], hints: ["en kopp"] },
      { id: "s3c-7", text: "___ går till skolan.", answers: ["pojkarna"], hints: ["en pojke"] },
      { id: "s3c-8", text: "___ på bordet är nya.", answers: ["äpplena"], hints: ["ett äpple"] },
      { id: "s3c-9", text: "___ är röda.", answers: ["cyklarna"], hints: ["en cykel"] },
      { id: "s3c-10", text: "___ blommar på våren.", answers: ["träden"], hints: ["ett träd"] },
    ],
  },
  {
    id: "S4-A",
    stage: 4,
    title: "Skriv bestämd form med adjektiv",
    instruction: "Skriv om frasen i bestämd form. Exempel: en stor bil → den stora bilen",
    items: [
      { id: "s4a-1", text: "en stor bil → ___", answers: ["den stora bilen"] },
      { id: "s4a-2", text: "ett nytt hus → ___", answers: ["det nya huset"] },
      { id: "s4a-3", text: "en gammal lärare → ___", answers: ["den gamla läraren"] },
      { id: "s4a-4", text: "ett litet barn → ___", answers: ["det lilla barnet"] },
      { id: "s4a-5", text: "en dyr lägenhet → ___", answers: ["den dyra lägenheten"] },
      { id: "s4a-6", text: "en snäll granne → ___", answers: ["den snälla grannen"] },
      { id: "s4a-7", text: "ett svårt prov → ___", answers: ["det svåra provet"] },
      { id: "s4a-8", text: "billiga biljetter → ___", answers: ["de billiga biljetterna"] },
      { id: "s4a-9", text: "en lång väg → ___", answers: ["den långa vägen"] },
      { id: "s4a-10", text: "ett bra jobb → ___", answers: ["det bra jobbet"] },
    ],
  },
  {
    id: "S4-B",
    stage: 4,
    title: "Använd possessiv",
    instruction: "Skriv frasen på svenska med possessivt pronomen.",
    items: [
      { id: "s4b-1", text: "my big car → ___", answers: ["min stora bil"] },
      { id: "s4b-2", text: "her new job → ___", answers: ["hennes nya jobb"] },
      { id: "s4b-3", text: "our old flat → ___", answers: ["vår gamla lägenhet"] },
      { id: "s4b-4", text: "Anna's red bicycle → ___", answers: ["annas röda cykel"] },
      { id: "s4b-5", text: "their small children → ___", answers: ["deras små barn"] },
    ],
  },
  {
    id: "S4-C",
    stage: 4,
    title: "Rätta felen",
    instruction: "Skriv meningen rätt.",
    items: [
      { id: "s4c-1", wrong: "Stora bilen är röd.", answer: "Den stora bilen är röd." },
      { id: "s4c-2", wrong: "Min nya jobbet är bra.", answer: "Mitt nya jobb är bra." },
      {
        id: "s4c-3",
        wrong: "Den stora huset ligger vid sjön.",
        answer: "Det stora huset ligger vid sjön.",
      },
      { id: "s4c-4", wrong: "De stora bilen står på gatan.", answer: "De stora bilarna står på gatan." },
      { id: "s4c-5", wrong: "Jag har en gammal bilen.", answer: "Jag har en gammal bil." },
      {
        id: "s4c-6",
        wrong: "Mina vän bor i Stockholm.",
        answer: "Min vän bor i Stockholm.",
        alt: ["Mina vänner bor i Stockholm."],
      },
      { id: "s4c-7", wrong: "Det nya lägenheten är dyr.", answer: "Den nya lägenheten är dyr." },
      { id: "s4c-8", wrong: "Hennes bilen är ny.", answer: "Hennes bil är ny." },
    ],
  },
  {
    id: "S5-A",
    stage: 5,
    title: "Skriv rätt form av substantivet",
    instruction:
      "Skriv substantivet med eller utan artikel, bestämd eller obestämd form, singular eller plural – som meningen kräver.",
    items: [
      { id: "s5a-1", text: "Emma har inte ___ . Hon åker buss.", answers: ["bil"], hints: ["en bil"] },
      {
        id: "s5a-2",
        text: "___ på vårdcentralen är mycket snälla.",
        answers: ["läkarna"],
        hints: ["en läkare"],
      },
      { id: "s5a-3", text: "Jag har ont i ___ .", answers: ["huvudet"], hints: ["ett huvud"] },
      { id: "s5a-4", text: "Vi bor i ___ i centrum.", answers: ["en lägenhet"], hints: ["en lägenhet"] },
      {
        id: "s5a-5",
        text: "Var är ___ ? Jag hittar den inte.",
        answers: ["nyckeln"],
        hints: ["en nyckel"],
      },
      { id: "s5a-6", text: "Min bror är ___ .", answers: ["lärare"], hints: ["en lärare"] },
      { id: "s5a-7", text: "Jag dricker ___ varje morgon.", answers: ["mjölk"], hints: ["en mjölk"] },
      {
        id: "s5a-8",
        text: "Mötet börjar klockan nio på ___ .",
        answers: ["morgonen"],
        hints: ["en morgon"],
      },
      { id: "s5a-9", text: "Hon har två ___ och en son.", answers: ["döttrar"], hints: ["en dotter"] },
      {
        id: "s5a-10",
        text: "___ är sjuka i dag. De ligger i sängen.",
        answers: ["barnen"],
        hints: ["ett barn"],
      },
      {
        id: "s5a-11",
        text: "Jag köpte ___ och ___ i affären.",
        answers: ["bröd", "ost"],
        hints: ["ett bröd, en ost"],
      },
      { id: "s5a-12", text: "Mia har tre ___ .", answers: ["katter"], hints: ["en katt"] },
      {
        id: "s5a-13",
        text: "___ är öppen till klockan sex. Vi kan handla där.",
        answers: ["butiken"],
        hints: ["en butik"],
      },
      {
        id: "s5a-14",
        text: "Jag måste köpa nya ___ . Mina är trasiga.",
        answers: ["skor"],
        hints: ["en sko"],
      },
      {
        id: "s5a-15",
        text: "Jag ringer ___ för att boka tid.",
        answers: ["vårdcentralen"],
        hints: ["en vårdcentral"],
      },
      { id: "s5a-16", text: "Vi väntar på ___ . Den är sen.", answers: ["bussen"], hints: ["en buss"] },
      { id: "s5a-17", text: "Eleverna skriver ___ i dag.", answers: ["ett prov"], hints: ["ett prov"] },
      { id: "s5a-18", text: "___ på hyllan är mina.", answers: ["böckerna"], hints: ["en bok"] },
      { id: "s5a-19", text: "I Sverige är ___ ofta kalla.", answers: ["vintrarna"], hints: ["en vinter"] },
      {
        id: "s5a-20",
        text: "Hon har ont i ___ efter träningen.",
        answers: ["ryggen"],
        hints: ["en rygg"],
      },
      {
        id: "s5a-21",
        text: "Jag har inte ___ i dag. Jag måste jobba.",
        answers: ["tid"],
        hints: ["en tid"],
      },
      { id: "s5a-22", text: "Vilket ___ vill du ha?", answers: ["jobb"], hints: ["ett jobb"] },
      {
        id: "s5a-23",
        text: "Göteborg är en av ___ i Sverige.",
        answers: ["städerna"],
        hints: ["en stad"],
      },
      { id: "s5a-24", text: "Min syster har två ___ .", answers: ["barn"], hints: ["ett barn"] },
      {
        id: "s5a-25",
        text: "Han tvättar ___ innan han äter.",
        answers: ["händerna"],
        hints: ["en hand, plural"],
      },
      {
        id: "s5a-26",
        text: "___ var jättebra. Alla gillade den.",
        answers: ["filmen"],
        hints: ["en film"],
      },
      { id: "s5a-27", text: "Barnen är i ___ nu.", answers: ["skolan"], hints: ["en skola"] },
      {
        id: "s5a-28",
        text: "Han ligger på ___ efter olyckan.",
        answers: ["sjukhuset"],
        hints: ["ett sjukhus"],
      },
      {
        id: "s5a-29",
        text: "Jag går till ___ varje dag klockan åtta.",
        answers: ["jobbet"],
        hints: ["ett jobb"],
      },
      {
        id: "s5a-30",
        text: "Hon har inte ___ . Hon är allergisk mot pälsdjur.",
        answers: ["hund"],
        hints: ["en hund"],
      },
    ],
  },
  {
    id: "S5-B",
    stage: 5,
    title: "Välj rätt mening",
    instruction: "Välj den mening som är korrekt.",
    items: [
      { id: "s5b-1", prompt: "Yrke", options: ["Hon är en lärare.", "Hon är lärare."], correct: 1 },
      {
        id: "s5b-2",
        prompt: "Allmän vana",
        options: ["Vi åker buss till stan varje dag.", "Vi åker bussen till stan varje dag."],
        correct: 0,
      },
      {
        id: "s5b-3",
        prompt: "Allmän dryck",
        options: ["Jag dricker kaffet varje morgon.", "Jag dricker kaffe varje morgon."],
        correct: 1,
      },
      {
        id: "s5b-4",
        prompt: "Barn i skolan",
        options: ["Mina barn går i skolan.", "Mina barn går i en skola."],
        correct: 0,
      },
      {
        id: "s5b-5",
        prompt: "Hundar i allmänhet",
        options: ["Jag gillar hundarna.", "Jag gillar hundar."],
        correct: 1,
      },
      {
        id: "s5b-6",
        prompt: "Ont i huvudet",
        options: ["Han har ont i sitt huvud.", "Han har ont i huvudet."],
        correct: 1,
      },
      {
        id: "s5b-7",
        prompt: "Språk",
        options: ["Jag talar svenska.", "Jag talar svenskan."],
        correct: 0,
      },
      {
        id: "s5b-8",
        prompt: "Årstid",
        options: ["På sommaren är det varmt.", "På en sommar är det varmt."],
        correct: 0,
      },
    ],
  },
];

export const getQuiz = (id) => PACK_QUIZZES.find((q) => q.id === id);

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const isAutoChecked = (item) => Boolean(item.answers || item.options || item.wrong);

// Blandat quiz: tar en uppgift i taget från så många olika quiz (regler) som möjligt.
export const getRandomQuiz = (count = 12) => {
  const pools = shuffle(
    PACK_QUIZZES.map((quiz) => ({
      task: quiz.title,
      items: shuffle(quiz.items.filter(isAutoChecked)),
    }))
  ).filter((pool) => pool.items.length > 0);

  const items = [];
  for (let round = 0; items.length < count; round++) {
    const available = pools.filter((pool) => pool.items.length > round);
    if (available.length === 0) break;
    for (const pool of available) {
      if (items.length >= count) break;
      items.push({ ...pool.items[round], task: pool.task });
    }
  }

  return {
    id: "SLUMP",
    title: "Slumpquiz",
    instruction: "Varje fråga säger vad du ska göra. Skriv svaret i fältet.",
    items: shuffle(items),
  };
};