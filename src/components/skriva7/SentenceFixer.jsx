import { useState } from "react";
import { Check, X, RotateCcw, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SENTENCE_FIXES, CHECKLIST } from "@/data/skriva7";
import SveaCheck from "@/components/skriva7/SveaCheck";
import MorePractice from "@/components/skriva7/MorePractice";
import { moreSentenceFixes } from "@/lib/skriva7More";

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[.,!?;:"'’]/g, "")
    .replace(/\s+/g, " ")
    .trim();

// Step 1: type the corrected sentence, check it against the key, see the rule.
export default function SentenceFixer() {
  const [typed, setTyped] = useState({});
  const [result, setResult] = useState({});
  const [key, setKey] = useState(false);
  const [items, setItems] = useState(SENTENCE_FIXES);

  const right = Object.values(result).filter((v) => v === "right").length;
  const wrong = Object.values(result).filter((v) => v === "wrong").length;
  const left = items.length - right - wrong;

  const check = (item) => {
    if (!(typed[item.n] || "").trim()) return;
    setResult((r) => ({ ...r, [item.n]: norm(typed[item.n]) === norm(item.right) ? "right" : "wrong" }));
  };

  const reset = () => {
    setTyped({});
    setResult({});
    setKey(false);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        The test checks grammar first. Correct each sentence and check it against the key.{" "}
        <span className="italic">Rätta meningen och kontrollera.</span>
      </p>

      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1 text-emerald-600"><Check className="w-3.5 h-3.5" /> {right} rätt</span>
        <span className="inline-flex items-center gap-1 text-red-500"><X className="w-3.5 h-3.5" /> {wrong} fel</span>
        <span>{left} kvar</span>
        <div className="flex-1" />
        <button type="button" onClick={reset} className="inline-flex items-center gap-1 hover:text-foreground">
          <RotateCcw className="w-3.5 h-3.5" /> Börja om
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const state = result[item.n];
          return (
            <div
              key={item.n}
              className={`rounded-2xl border p-3.5 space-y-2 ${
                state === "right"
                  ? "border-emerald-300 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-950/20"
                  : state === "wrong"
                  ? "border-red-300 bg-red-50/50 dark:border-red-900 dark:bg-red-950/20"
                  : "border-border/60 bg-card"
              }`}
            >
              <p className="text-sm">
                <span className="font-semibold tabular-nums mr-2">{item.n}.</span>
                {item.wrong}
              </p>

              <div className="flex gap-2">
                <input
                  value={typed[item.n] || ""}
                  onChange={(e) => setTyped((t) => ({ ...t, [item.n]: e.target.value }))}
                  onKeyDown={(e) => e.key === "Enter" && check(item)}
                  placeholder="Skriv meningen rätt…"
                  className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                />
                <Button size="sm" variant="outline" onClick={() => check(item)}>
                  Kolla
                </Button>
              </div>

              {(state === "wrong" || key) && (
                <div className="space-y-1">
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{item.right}</p>
                  <p className="text-xs text-muted-foreground">{item.rule}</p>
                </div>
              )}

              {state === "right" && (
                <p className="text-xs text-muted-foreground">{item.rule}</p>
              )}

              {state && (
                <SveaCheck
                  label="Svea kollar min mening"
                  showButton={state === "wrong"}
                  prompt={`Du är Svea, svensklärare på SFI kurs D. Eleven rättar en mening.

Fel mening: "${item.wrong}"
Elevens mening: "${(typed[item.n] || "").trim()}"
Facit: "${item.right}"
Regel: "${item.rule}"

Bedöm om elevens mening är korrekt svenska och löser felet. Godkänn andra ordval eller ordföljder som också är korrekt svenska. Skriv feedback på svenska i högst två meningar. Sätt corrected till elevens mening rättad om den inte är korrekt, annars tom sträng.`}
                  onResult={(res) => res.correct && setResult((r) => ({ ...r, [item.n]: "right" }))}
                />
              )}

              {state === "wrong" && (
                <button
                  type="button"
                  onClick={() => setResult((r) => ({ ...r, [item.n]: "right" }))}
                  className="text-[11px] text-muted-foreground underline hover:text-foreground"
                >
                  Min mening var också rätt
                </button>
              )}
            </div>
          );
        })}
      </div>

      <MorePractice
        label="Fler meningar"
        config={() => moreSentenceFixes(items.map((i) => i.wrong).join(" / "))}
        filter={(it) => it.wrong && it.right && norm(it.wrong) !== norm(it.right)}
        onItems={(extra) =>
          setItems((prev) => [...prev, ...extra.map((it, i) => ({ ...it, n: prev.length + i + 1 }))])
        }
      />

      <Button size="sm" variant="ghost" className="gap-2" onClick={() => setKey((k) => !k)}>
        <Eye className="w-4 h-4" /> {key ? "Göm facit" : "Visa facit"}
      </Button>

      <div className="rounded-2xl border border-border/60 bg-muted/40 p-4 space-y-2">
        <h4 className="text-sm font-semibold">Sedan: skriv 10 egna meningar om dkt vecka</h4>
        <p className="text-xs text-muted-foreground">Check each one against the checklist:</p>
        <ul className="space-y-1.5">
          {CHECKLIST.map((c) => (
            <li key={c} className="flex items-start gap-2 text-[13px]">
              <span className="mt-0.5 w-3.5 h-3.5 rounded border border-muted-foreground/50 shrink-0" />
              <span className="text-muted-foreground">{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}