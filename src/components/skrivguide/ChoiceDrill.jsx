import { useState } from "react";
import { Check, X, RotateCcw, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// One question at a time with instant feedback, so the learner sees the rule
// right after answering instead of at the end of the set.
export default function ChoiceDrill({ items, intro }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  if (index >= items.length) {
    return (
      <div className="rounded-2xl border border-border/60 bg-card p-6 text-center space-y-3">
        <p className="text-3xl font-bold tabular-nums">{score} / {items.length}</p>
        <p className="text-sm text-muted-foreground">
          {score === items.length ? "Alla rätt. Nu kan du använda dem i din egen text." : "Läs förklaringarna och gör om övningen."}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={() => { setIndex(0); setPicked(null); setScore(0); }}
        >
          <RotateCcw className="w-4 h-4" /> Gör om
        </Button>
      </div>
    );
  }

  const item = items[index];
  const correct = item.correct_index;

  const choose = (i) => {
    if (picked != null) return;
    setPicked(i);
    if (i === correct) setScore((s) => s + 1);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Fråga {index + 1} av {items.length}</span>
        <span className="tabular-nums">{score} rätt</span>
      </div>

      {index === 0 && intro && (
        <p className="text-xs text-muted-foreground italic">{intro}</p>
      )}

      <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-4">
        <p className="text-base leading-relaxed">{item.prompt}</p>

        <div className="space-y-2">
          {item.options.map((option, i) => {
            const isPicked = picked === i;
            const isRight = i === correct;
            const show = picked != null;
            return (
              <button
                key={i}
                type="button"
                onClick={() => choose(i)}
                className={`w-full flex items-center gap-3 rounded-xl border-2 px-4 py-2.5 text-left text-sm transition-colors ${
                  show && isRight
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                    : isPicked
                    ? "border-red-400 bg-red-50 dark:bg-red-950/30"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <span className="flex-1">{option}</span>
                {show && isRight && <Check className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={3} />}
                {show && isPicked && !isRight && <X className="w-4 h-4 text-red-500 shrink-0" strokeWidth={3} />}
              </button>
            );
          })}
        </div>

        {picked != null && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">{item.why}</p>
            <Button size="sm" className="gap-2" onClick={() => { setPicked(null); setIndex((n) => n + 1); }}>
              Nästa <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}