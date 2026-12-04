import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import RuleCard from "./RuleCard";

export default function RuleStepper({ rules }) {
  const [index, setIndex] = useState(0);
  const rule = rules[index];

  return (
    <div className="space-y-3">
      <div className="flex gap-1 overflow-x-auto pb-1">
        {rules.map((r, i) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setIndex(i)}
            className={`shrink-0 rounded-lg px-2 py-1 text-xs font-semibold transition-colors ${
              i === index
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {r.id}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border/50 bg-card p-5 space-y-4">
        <RuleCard rule={rule} />

        <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-3">
          <Button
            variant="outline"
            size="sm"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
            className="gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> Föregående
          </Button>
          <span className="text-xs text-muted-foreground tabular-nums">
            {index + 1} / {rules.length}
          </span>
          <Button
            size="sm"
            disabled={index === rules.length - 1}
            onClick={() => setIndex(index + 1)}
            className="gap-1.5"
          >
            Nästa <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}