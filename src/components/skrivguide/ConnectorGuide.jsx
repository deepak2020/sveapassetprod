import { Lightbulb, Link2 } from "lucide-react";

const GROUPS = [
  {
    sv: "Orsak",
    en: "cause",
    words: ["eftersom", "därför att", "då"],
    example: "Jag läser svenska varje dag eftersom jag vill få jobb.",
  },
  {
    sv: "Syfte och resultat",
    en: "purpose, result",
    words: ["för att", "så att", "därför"],
    example: "Jag går på språkkafé för att träna svenska med andra.",
  },
  {
    sv: "Tillägg",
    en: "addition",
    words: ["och", "dessutom", "också", "dels … dels"],
    example: "Dels ska du lära dig språket, dels behöver du ordna boende.",
  },
  {
    sv: "Kontrast",
    en: "contrast",
    words: ["men", "fast", "dock", "trots att", "även om"],
    example: "Det är dyrt att bo i Stockholm, men det finns många jobb.",
  },
  {
    sv: "Tid och ordning",
    en: "time, sequence",
    words: ["när", "sedan", "innan", "medan", "först", "till slut"],
    example: "När du har fått personnummer kan du titta på lägenheter.",
  },
  {
    sv: "Alternativ",
    en: "alternatives",
    words: ["antingen … eller", "varken … eller", "både … och"],
    example: "Du kan antingen köpa kläder här eller ta med dem hemifrån.",
  },
  {
    sv: "Åsikt och exempel",
    en: "opinion, example",
    words: ["jag tycker att", "till exempel", "alltså"],
    example: "Jag tycker att det är bra att bo nära kollektivtrafiken.",
  },
  {
    sv: "Balans i argument",
    en: "weighing two sides",
    words: ["å ena sidan … å andra sidan"],
    example: "Å ena sidan är det lugnt här, å andra sidan är det långt till stan.",
  },
  {
    sv: "Nyans",
    en: "nuance, precision",
    words: ["däremot", "ändå", "i stället", "visserligen", "nämligen"],
    example: "Visserligen är det dyrt, men å andra sidan ligger det nära jobbet.",
  },
  {
    sv: "Förklara och exemplifiera",
    en: "clarify, give examples",
    words: ["med andra ord", "alltså", "till exempel", "därmed"],
    example: "Med andra ord: du behöver både språk och kontakter.",
  },
  {
    sv: "Villkor och formellt",
    en: "condition, formal",
    words: ["ifall", "oavsett", "samtidigt som", "emellertid", "ty"],
    example: "Ifall du inte har personnummer kan du ändå boka tid.",
  },
];

const RULES = [
  "Sambandsord binder ihop två meningar till en text. Utan dem blir det bara korta meningar efter varandra.",
  "Välj ord efter betydelsen: orsak (eftersom), tillägg (dessutom), kontrast (men), tid (när).",
  "Efter eftersom, trots att, när och om kommer en bisats: satsadverbialet står före verbet – ”eftersom jag inte har tid”.",
  "Efter men och och kommer en huvudsats med vanlig ordföljd – ”men jag har inte tid”.",
  "Dock, dessutom och därför först i meningen ger omvänd ordföljd: ”Dock finns det många jobb här.”",
  "Några kommer i par och måste användas två gånger: dels … dels, antingen … eller, å ena sidan … å andra sidan.",
];

export default function ConnectorGuide() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Link2 className="w-4 h-4 text-primary" /> Vad är sambandsord?
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Sambandsord (konnektorer) är små ord som visar hur två saker hänger ihop: varför något
          händer, vad som läggs till, vad som står i motsats till något annat. De är det som gör en
          text till en text i stället för en rad lösryckta meningar.{" "}
          <span className="italic">Linking words – the glue of a text.</span>
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {GROUPS.map((g) => (
          <div key={g.sv} className="rounded-2xl border border-border/60 bg-card p-4 space-y-2">
            <div className="flex items-baseline gap-1.5">
              <h3 className="text-sm font-semibold">{g.sv}</h3>
              <span className="text-[11px] italic text-muted-foreground">{g.en}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.words.map((w) => (
                <span
                  key={w}
                  className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium"
                >
                  {w}
                </span>
              ))}
            </div>
            <p className="text-xs italic text-muted-foreground leading-relaxed">{g.example}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Lightbulb className="w-4 h-4 text-amber-500" /> Hur du använder dem
        </h2>
        <ul className="space-y-1.5">
          {RULES.map((r) => (
            <li key={r} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}