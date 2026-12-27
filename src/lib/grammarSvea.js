import { base44 } from "@/api/base44Client";

const cache = new Map();

// Svea explains one wrong noun form in the context of the exact sentence.
export async function getNounExplanation({ sentence, hints, correct, user }) {
  const key = `${sentence}||${correct}||${user}`;
  if (cache.has(key)) return cache.get(key);
  try {
    const res = await base44.integrations.Core.InvokeLLM({
      prompt: `Du är Svea, svensklärare på SFI kurs D. Eleven har fyllt i luckor i en mening och svarat fel.

Meningen: ${sentence}
Substantiven i uppgiften (grundform): ${hints.join(", ")}
Rätt svar: ${correct}
Elevens svar: ${user}

Förklara på enkel engelska i 2–3 meningar varför "${correct}" är rätt form just här, och vad eleven ska tänka på: om substantivet ska stå i obestämd eller bestämd form, och om det ska ha artikel (en/ett) eller inte. Behåll de svenska orden och meningsexemplen på svenska, men förklara regeln på engelska. Utgå bara från den här meningen och hitta inte på andra exempel. Ingen punktlista.`,
      response_json_schema: {
        type: "object",
        properties: { explanation: { type: "string" } },
        required: ["explanation"],
      },
    });
    const text = res?.explanation || "";
    cache.set(key, text);
    return text;
  } catch {
    return null;
  }
}