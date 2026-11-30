import { useState } from "react";
import { CORRECTIONS, STRONG_PARTS, WEAK_TEXT } from "@/data/skrivguideD";

const VIEWS = [
  { id: "weak", label: "Text 1" },
  { id: "strong", label: "Text 2" },
  { id: "fixes", label: "Rättelser" },
];

// The same message twice: the first version with its mistakes, the finished
// version with the parts of a text named, and the fixes one by one.
export default function TextCompare() {
  const [view, setView] = useState("weak");

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Två texter om samma sak. Läs Text 1, sedan Text 2 — vad har hänt med språket och strukturen?{" "}
        <span className="italic">Same message, two versions.</span>
      </p>

      <div className="flex gap-2">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setView(v.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium border transition-colors ${
              view === v.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary/50"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      {view === "weak" && (
        <article className="rounded-2xl border border-border/60 bg-card p-5 space-y-2 lesson-text">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Text 1 — så här skrev eleven först
          </p>
          <p className="text-sm whitespace-pre-line leading-relaxed">{WEAK_TEXT}</p>
        </article>
      )}

      {view === "strong" && (
        <div className="space-y-3">
          {STRONG_PARTS.map((part) => (
            <article key={part.label} className="rounded-2xl border border-border/60 bg-card p-5 space-y-2 lesson-text">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">{part.label}</p>
              <p className="text-sm whitespace-pre-line leading-relaxed">{part.text}</p>
            </article>
          ))}
          <div className="rounded-2xl border border-border/50 bg-muted/30 p-4 space-y-1.5">
            <p className="text-sm font-semibold">Därför fungerar Text 2</p>
            <ul className="space-y-1 text-sm text-muted-foreground list-disc pl-5">
              <li>Inledning, två förslag och en avslutning — läsaren vet hela tiden var den är.</li>
              <li>Varje stycke har en egen uppgift: språk, boende, kläder.</li>
              <li>Råden kommer med struktur: <em>Först och främst, Ett annat bra sätt, När det gäller, Sist men inte minst.</em></li>
              <li>Meningarna hänger ihop: <em>eftersom, så att, men, också.</em></li>
            </ul>
          </div>
        </div>
      )}

      {view === "fixes" && (
        <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {CORRECTIONS.length} rättelser i Text 1
          </p>
          <ul className="divide-y divide-border/60">
            {CORRECTIONS.map((c) => (
              <li key={c.wrong} className="py-2 first:pt-0 last:pb-0 space-y-1">
                <p className="text-sm">
                  <span className="text-red-600 dark:text-red-400 line-through">{c.wrong}</span>
                  <span className="mx-1.5 text-muted-foreground">→</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">{c.right}</span>
                </p>
                <p className="text-[11px] text-muted-foreground">{c.note}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}