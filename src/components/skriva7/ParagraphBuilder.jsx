import { useState } from "react";
import { Check, X, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PARAGRAPH_SETS } from "@/data/skriva7";
import SveaCheck from "@/components/skriva7/SveaCheck";
import MorePractice from "@/components/skriva7/MorePractice";
import { moreParagraphs } from "@/lib/skriva7More";

const countSentences = (text) => text.split(/[.!?]+/).filter((s) => s.trim().length > 2).length;

// Step 2: point → reason → example, checked against three simple criteria.
export default function ParagraphBuilder() {
  const [drafts, setDrafts] = useState({});
  const [checks, setChecks] = useState({});
  const [models, setModels] = useState({});
  const [sets, setSets] = useState(PARAGRAPH_SETS);

  const run = (set) => {
    const text = (drafts[set.notes] || "").toLowerCase();
    const sentences = countSentences(text);
    setChecks((c) => ({
      ...c,
      [set.notes]: [
        { ok: sentences >= 3, label: `${sentences} meningar (minst 3)` },
        { ok: set.keywords.some((k) => text.includes(k)), label: `sambandsord: ${set.connector}` },
        { ok: /till exempel|eftersom|därför/.test(text), label: "ett skäl eller ett exempel" },
      ],
    }));
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/60 bg-muted/40 p-4 space-y-1.5">
        <p className="text-sm">
          A good paragraph has a point, a reason, and an example, in that order:{" "}
          <span className="font-semibold">Point</span> → <span className="italic">eftersom / därför att</span> +{" "}
          <span className="font-semibold">reason</span> → <span className="italic">till exempel</span> +{" "}
          <span className="font-semibold">example</span>.
        </p>
        <p className="text-[13px] italic text-muted-foreground leading-relaxed">
          Det är viktigt att prata svenska varje dag. Man lär sig snabbare eftersom man använder språket på riktigt. Till exempel kan man prata med grannar eller kollegor.
        </p>
      </div>

      <p className="text-sm text-muted-foreground">Write one paragraph (3–4 sentences) from each set of notes.</p>

      {sets.map((set) => {
        const result = checks[set.notes];
        return (
          <div key={set.notes} className="rounded-2xl border border-border/60 bg-card p-4 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold">{set.notes}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">{set.connector}</span>
            </div>

            <textarea
              value={drafts[set.notes] || ""}
              onChange={(e) => setDrafts((d) => ({ ...d, [set.notes]: e.target.value }))}
              rows={3}
              placeholder="Skriv ditt stycke här…"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            />

            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => run(set)}>
                Kontrollera
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="gap-1"
                onClick={() => setModels((m) => ({ ...m, [set.notes]: !m[set.notes] }))}
              >
                <Eye className="w-3.5 h-3.5" /> {models[set.notes] ? "Göm modell" : "Visa modell"}
              </Button>
            </div>

            <SveaCheck
              label="Svea läser stycket"
              disabled={!(drafts[set.notes] || "").trim()}
              prompt={`Du är Svea, svensklärare på SFI kurs D. Eleven har skrivit ett stycke utifrån dessa stolpar: "${set.notes}". Stycket ska ha en poäng, ett skäl (eftersom eller därför att) och ett exempel (till exempel), och använda sambandsordet "${set.connector}".

Elevens stycke: "${drafts[set.notes]}"

Ge feedback på svenska i högst tre meningar: vad som fungerar och vad eleven ska ändra, med fokus på struktur, sambandsord och grammatik. Sätt correct till true om stycket uppfyller kraven. Sätt corrected till en rättad version av stycket om det behövs, annars tom sträng.`}
            />

            {result && (
              <ul className="space-y-1">
                {result.map((r) => (
                  <li key={r.label} className="flex items-center gap-1.5 text-xs">
                    {r.ok ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-red-500" />}
                    <span className={r.ok ? "text-muted-foreground" : "text-red-600 dark:text-red-400"}>{r.label}</span>
                  </li>
                ))}
              </ul>
            )}

            {models[set.notes] && (
              <p className="rounded-xl bg-muted/60 px-3 py-2 text-[13px] italic leading-relaxed">{set.model}</p>
            )}
          </div>
        );
      })}

      <MorePractice
        label="Fler stycken"
        config={() => moreParagraphs(sets.map((s) => s.notes).join(" / "))}
        onItems={(extra) => setSets((prev) => [...prev, ...extra])}
      />
    </div>
  );
}