// Prompts for AI-generated extra practice in Skriva i sju steg.
const item = (props) => ({ type: "object", properties: props, required: Object.keys(props) });

const wrap = (props) => ({
  type: "object",
  properties: { items: { type: "array", items: item(props) } },
  required: ["items"],
});

export const moreSentenceFixes = (used) => ({
  prompt: `Du är lärare i svenska som andraspråk på SFI kurs D. Skapa 6 nya rättningsövningar.

Varje övning: en fel mening (wrong) med ett tydligt, typiskt fel för SFI 3D-elever, den rätta meningen (right) och en kort regel på svenska (rule) som förklarar felet. Blanda feltyper: ordföljd, verb, preposition, en/ett, adjektiv, bisats. En mening ska bara ha ett fel.

Använd inte dessa meningar: ${used}

Kontrollera varje övning noga: wrong-meningen måste innehålla exakt ett tydligt fel, och right-meningen måste vara korrekt svenska. Om en mening redan är korrekt, skriv om den så att den innehåller ett fel. wrong och right får aldrig vara identiska.

Skriv bara på svenska.`,
  schema: wrap({ wrong: { type: "string" }, right: { type: "string" }, rule: { type: "string" } }),
});

export const moreParagraphs = (used) => ({
  prompt: `Du är lärare på SFI kurs D. Skapa 2 nya stolpuppgifter för att skriva ett stycke.

Varje set: notes (korta stolpar på svenska, till exempel "Träning · viktigt · orkar mer"), connector (ett sambandsord som ska användas), keywords (2–3 varianter av sambandsordet), model (ett modellstycke på 3–4 meningar med poäng, skäl och exempel).

Undvik: ${used}

Skriv på svenska.`,
  schema: wrap({
    notes: { type: "string" },
    connector: { type: "string" },
    keywords: { type: "array", items: { type: "string" } },
    model: { type: "string" },
  }),
});

export const moreOpeningChoices = () => ({
  prompt: `Du är lärare på SFI kurs D. Skapa 4 nya flervalsfrågor om inledning och avslutning i mejl och texter.

Varje fråga: prompt (en situation på svenska, till exempel "Du skriver till din chef för att be om ledigt. Vilken inledning passar?"), options (exakt 3 alternativ där ett är korrekt och passar mottagaren), correct_index (0, 1 eller 2), why (kort regel på svenska).

Blanda informellt och formellt. Skriv på svenska.`,
  schema: wrap({
    prompt: { type: "string" },
    options: { type: "array", items: { type: "string" } },
    correct_index: { type: "number" },
    why: { type: "string" },
  }),
});

export const morePrompts = (used) => ({
  prompt: `Du är lärare på SFI kurs D. Skapa 3 nya skrivuppgifter för ett prov på 30 minuter med 150–200 ord.

Varje uppgift: en mening på svenska som beskriver situationen och vad eleven ska skriva, till exempel "Skriv ett mejl till din chef och förklara varför du vill byta arbetstider." Blanda informellt mejl, formellt mejl och åsiktstext.

Undvik dessa: ${used}`,
  schema: wrap({ text: { type: "string" } }),
});