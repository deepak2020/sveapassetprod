// Referensregler A1–A18 ur studiepaketet "Substantiv – obestämd och bestämd form".
export const PACK_RULES = [
  {
    id: "A1",
    title: "Obestämd form",
    intro:
      "Ungefär 75 % av alla substantiv är en-ord. Lär dig alltid genus tillsammans med ordet.",
    table: {
      head: ["", "Singular", "Plural"],
      rows: [
        ["en-ord", "en bil", "bilar"],
        ["ett-ord", "ett hus", "hus"],
      ],
    },
  },
  {
    id: "A2",
    title: "Bestämd form – artikeln blir en ändelse",
    table: {
      head: ["Typ", "Obestämd", "Bestämd singular", "Obestämd plural", "Bestämd plural"],
      rows: [
        ["en, konsonant", "en bil", "bilen", "bilar", "bilarna"],
        ["en, vokal (-a)", "en flicka", "flickan", "flickor", "flickorna"],
        ["en, -are", "en lärare", "läraren", "lärare", "lärarna"],
        ["en, plural -er", "en vän", "vännen", "vänner", "vännerna"],
        ["ett, konsonant", "ett hus", "huset", "hus", "husen"],
        ["ett, vokal", "ett äpple", "äpplet", "äpplen", "äpplena"],
        ["ett, plural utan ändelse", "ett barn", "barnet", "barn", "barnen"],
      ],
    },
    bullets: [
      "Singular: en-ord tar -en (efter konsonant) eller -n (efter vokal). Ett-ord tar -et eller -t.",
      "Plural: -ar ger -arna, -or ger -orna, -er ger -erna, -n ger -na och ingen pluraländelse ger -en.",
    ],
  },
  {
    id: "A3",
    title: "Dubbel bestämdhet (bestämd form med adjektiv)",
    intro: "den/det/de + adjektiv på -a + substantiv i bestämd form.",
    table: {
      head: ["", "Obestämd", "Bestämd"],
      rows: [
        ["en", "en stor bil", "den stora bilen"],
        ["ett", "ett stort hus", "det stora huset"],
        ["plural", "stora bilar", "de stora bilarna"],
      ],
    },
    bullets: [
      "Vanligt fel: stora bilen är fel. Skriv den stora bilen.",
      "Ordningstal och superlativ fungerar likadant: den första dagen, den största staden.",
      "Liten har särskilda former: en liten flicka, ett litet barn, den lilla flickan, det lilla barnet, små barn, de små barnen.",
      "Bra ändras aldrig: ett bra jobb, det bra jobbet.",
    ],
  },
  {
    id: "A4",
    title: "Obestämd form utan artikel",
    intro: "De här orden ersätter artikeln, så substantivet står kvar i obestämd form:",
    bullets: [
      "Possessiva pronomen (se A18): min bil, ditt hus, min stora bil (inte min stora bilen).",
      "Genitiv: Annas bil.",
      "Vissa demonstrativa: denna bil, detta hus (men: den här bilen, det där huset).",
      "samma, någon, ingen: samma bil, någon bil.",
    ],
  },
  {
    id: "A5",
    title: "När svenskan inte har någon artikel alls",
    table: {
      head: ["Situation", "Exempel"],
      rows: [
        ["Yrken och roller", "Jag är lärare."],
        ["Nationalitet och religion", "Hon är svensk."],
        ["Språk", "Jag talar svenska."],
        ["Allmänna massord", "Jag dricker kaffe."],
        ["Allmän plural", "Jag gillar hundar."],
        ["Fasta fraser", "åka buss, sova i säng, gå på bio"],
        ["Ha något i allmänhet", "Har du bil? Jag har hund."],
      ],
    },
  },
  {
    id: "A6",
    title: "Mängdord",
    bullets: [
      "alla, båda, hela tar bestämd form: alla bilarna, båda barnen, hela dagen.",
      "många, några, flera, mycket tar obestämd form: många bilar, mycket tid.",
    ],
  },
  {
    id: "A7",
    title: "Genusledtrådar",
    bullets: [
      "Oftast en-ord: -are, -ing, -het, -else, -ion, -dom; personer, djur, veckodagar, månader, årstider.",
      "Oftast ett-ord: -um, -eri, -ment, -tek.",
      "Det finns undantag (till exempel ett barn), så lär dig alltid ordet med en eller ett.",
    ],
  },
  {
    id: "A8",
    title: "Siffror som substantiv",
    intro:
      "Siffror som används som substantiv är en-ord som slutar på -a: en trea, trean, treor, treorna (en trea, buss nummer tre, en trerumslägenhet).",
  },
  {
    id: "A9",
    title: "-el, -en, -er: e faller bort",
    intro: "E före den sista konsonanten försvinner när en ändelse läggs till.",
    table: {
      head: ["Ord", "Bestämd", "Plural", "Bestämd plural"],
      rows: [
        ["en cykel", "cykeln", "cyklar", "cyklarna"],
        ["en nyckel", "nyckeln", "nycklar", "nycklarna"],
        ["en teater", "teatern", "teatrar", "teatrarna"],
        ["en sommar", "sommaren", "somrar", "sommarna"],
        ["ett fönster", "fönstret", "fönster", "fönstren"],
        ["ett exempel", "exemplet", "exempel", "exemplen"],
        ["ett vatten", "vattnet", "–", "–"],
      ],
    },
  },
  {
    id: "A10",
    title: "Oregelbunden plural med vokalförändring",
    intro: "De här orden får du lära dig utantill.",
    table: {
      head: ["Ord", "Bestämd", "Plural", "Bestämd plural"],
      rows: [
        ["en man", "mannen", "män", "männen"],
        ["en bok", "boken", "böcker", "böckerna"],
        ["en fot", "foten", "fötter", "fötterna"],
        ["en tand", "tanden", "tänder", "tänderna"],
        ["en hand", "handen", "händer", "händerna"],
        ["en stad", "staden", "städer", "städerna"],
        ["en natt", "natten", "nätter", "nätterna"],
        ["en son", "sonen", "söner", "sönerna"],
        ["en bror", "brodern", "bröder", "bröderna"],
        ["en dotter", "dottern", "döttrar", "döttrarna"],
        ["en mor", "modern", "mödrar", "mödrarna"],
        ["en bonde", "bonden", "bönder", "bönderna"],
        ["ett land", "landet", "länder", "länderna"],
      ],
    },
  },
  {
    id: "A11",
    title: "Andra särskilda ändelser",
    table: {
      head: ["Ord", "Bestämd", "Plural", "Bestämd plural", "Kommentar"],
      rows: [
        ["en sko", "skon", "skor", "skorna", "betonad vokal: bara -n"],
        ["en ko", "kon", "kor", "korna", ""],
        ["en fru", "frun", "fruar", "fruarna", ""],
        ["en bro", "bron", "broar", "broarna", ""],
        ["ett knä", "knät", "knän", "knäna", ""],
        ["ett kafé", "kaféet", "kaféer", "kaféerna", ""],
        ["ett museum", "museet", "museer", "museerna", "-um försvinner"],
        ["ett datum", "datumet", "datum", "datumen", ""],
        ["en pojke", "pojken", "pojkar", "pojkarna", "en-ord på -e tar -ar"],
        ["en film", "filmen", "filmer", "filmerna", "många lånord tar -er"],
      ],
    },
  },
  {
    id: "A12",
    title: "Substantiv utan plural eller bara i plural",
    bullets: [
      "Ingen plural (oräkneliga): musik, tid, mat, kärlek, information, vatten. Bestämd form: musiken, tiden, maten, informationen, vattnet.",
      "Bara plural: byxor (byxorna), kläder (kläderna), pengar (pengarna), glasögon (glasögonen). Använd ett par byxor om ett par.",
    ],
  },
  {
    id: "A13",
    title: "Kroppsdelar och kända platser tar bestämd form",
    bullets: [
      "Kroppsdelar, när ägaren är tydlig (svenskan använder inte possessiv): Jag har ont i huvudet. Hon tvättar händerna. Det gör ont i bröstet.",
      "Kända platser och institutioner: Jag går till jobbet / banken / apoteket / sjukhuset. Barnen är i skolan.",
      "Jämför en allmän typ av arbetsplats (ingen artikel) med en specifik (bestämd): jobba på kontor / jobba på kontoret.",
    ],
  },
  {
    id: "A14",
    title: "Tidsuttryck",
    bullets: [
      "Delar av dagen och årstider tar bestämd form: på morgonen, på kvällen, på sommaren.",
      "En specifik dag: på måndagen. Varje måndag: på måndagar.",
      "Fasta adverb har ingen artikel eller ändelse: i dag, i morgon, i kväll, i går, i natt, i somras, på måndag (kommande måndag).",
      "varje + obestämd singular: varje dag, varje vecka.",
    ],
  },
  {
    id: "A15",
    title: "Andra ord som bestämmer formen",
    bullets: [
      "vilken / vilket / vilka + obestämd form: Vilken storlek har du? Vilket jobb vill du ha?",
      "ingen / inget / inga, någon / något / några, mycket, lite + obestämd form: ingen tid, inga pengar, mycket tid.",
      "en av / ett av + bestämd plural: ett av kärnämnena, en av lärarna. Med possessiv: obestämd plural: en av mina vänner.",
      "Superlativ tar dubbel bestämdhet: den största staden.",
    ],
  },
  {
    id: "A16",
    title: "Sammansatta substantiv",
    intro: "Genus och ändelser kommer från den sista delen av ordet.",
    table: {
      head: ["Sammansättning", "Bestämd", "Plural", "Bestämd plural"],
      rows: [
        ["ett bildäck (bil + däck)", "bildäcket", "bildäck", "bildäcken"],
        ["en husdörr (hus + dörr)", "husdörren", "husdörrar", "husdörrarna"],
        [
          "en arbetsförmedling (arbete + förmedling)",
          "arbetsförmedlingen",
          "arbetsförmedlingar",
          "arbetsförmedlingarna",
        ],
      ],
    },
  },
  {
    id: "A17",
    title: "Genitiv (-s)",
    intro:
      "Lägg till -s utan apostrof: bilens färg, husets tak, barnens leksaker, Annas bil. Efter ett namn som slutar på s lägger du inte till något: Lars bil.",
  },
  {
    id: "A18",
    title: "Possessiva pronomen följer substantivets genus",
    table: {
      head: ["", "en-ord", "ett-ord", "plural"],
      rows: [
        ["min", "min bil", "mitt hus", "mina barn"],
        ["din", "din bil", "ditt hus", "dina barn"],
        ["vår", "vår bil", "vårt hus", "våra barn"],
        ["er", "er bil", "ert hus", "era barn"],
        ["hans / hennes / deras", "hans bil", "hennes hus", "deras barn"],
      ],
    },
    bullets: [
      "När ägaren är subjekt i samma sats (tredje person) används sin / sitt / sina: Hon tvättar sin bil (sin egen bil). Hon tvättar hennes bil (någon annans bil).",
    ],
  },
];