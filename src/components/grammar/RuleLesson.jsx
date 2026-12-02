import { useState } from "react";
import { ArrowRight, Lightbulb, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import SubstantivItem, { blankKey, isBlankRight } from "@/components/grammar/SubstantivItem";
import { getNounExplanation } from "@/lib/grammarSvea";

// En regel i taget: först regeln, sedan några meningar att öva på.
export default function RuleLesson({ rule, items, index, total, doneLabel, onDone }) {
  const [step, setStep] = useState(0); // 0 = regeln, 1.. = övning
  const [values, setValues] = useState({});
  const [checked, setChecked] = useState(false);
  const [aiText, setAiText] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  const item = items[step - 1];
  const rights = item ? item.answers.map((_, i) => isBlankRight(item, i, values[blankKey(item.id, i)])) : [];
  const allRight = rights.length > 0 && rights.every(Boolean);
  const allFilled = item ? item.answers.every((_, i) => (values[blankKey(item.id, i)] || "").trim()) : false;

  const check = async () => {
    if (!allFilled || checked) return;
    setChecked(true);
    if (allRight) return;
    setAiLoading(true);
    const text = await getNounExplanation({
      sentence: item.text.replace(/___/g, "…"),
      hints: item.hints,
      correct: item.answers.join(" / "),
      user: item.answers.map((_, i) => values[blankKey(item.id, i)] || "–").join(" / "),
    });
    setAiText(text);
    setAiLoading(false);
  };

  const next = () => {
    if (step >= items.length) {
      onDone();
      return;
    }
    setStep(step + 1);
    setChecked(false);
    setAiText(null);
  };

  if (step === 0) {
    return (
      <div className="rounded-2xl border border-border/60 bg-card p-6 space-y-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          Regel {index + 1} av {total}
        </p>
        <h2 className="text-xl font-bold leading-tight">{rule.title}</h2>
        <p className="text-sm leading-relaxed">{rule.explanation}</p>

        <div className="flex flex-wrap gap-1.5">
          {rule.examples.map((e) => (
            <span key={e} className="rounded-full bg-muted px-2.5 py-1 text-xs italic">
              {e}
            </span>
          ))}
        </div>

        <div className="flex items-start gap-2 rounded-xl bg-violet-50 dark:bg-violet-950/30 p-3 text-xs leading-relaxed">
          <Lightbulb className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span>Läs regeln först. Sedan får du {items.length} meningar att öva på.</span>
        </div>

        <Button onClick={() => setStep(1)} className="w-full gap-1.5">
          Öva på regeln <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Regel {index + 1} av {total}
        </span>
        <span className="tabular-nums">
          Mening {step} / {items.length}
        </span>
      </div>

      <div className="rounded-2xl border border-border/50 bg-card p-6 space-y-5">
        <SubstantivItem
          item={item}
          values={values}
          onChange={(id, i, value) => setValues((v) => ({ ...v, [blankKey(id, i)]: value }))}
          checked={checked}
        />

        {checked && !allRight && (
          <div className="rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 p-4 text-sm">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Svea förklarar</span>
            </div>
            {aiLoading ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" /> Svea tittar på din mening…
              </div>
            ) : (
              <p className="leading-relaxed">{aiText || rule.explanation}</p>
            )}
          </div>
        )}

        {!checked ? (
          <Button onClick={check} disabled={!allFilled} className="w-full">
            Kontrollera
          </Button>
        ) : (
          <Button onClick={next} className="w-full gap-1.5">
            {step >= items.length ? doneLabel : "Nästa"} <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}