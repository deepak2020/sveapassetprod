import { useState } from "react";
import { Eye, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STEP5_TASK, MODEL_TEXT, MODEL_WHY } from "@/data/skriva7";

const words = (text) => text.trim().split(/\s+/).filter(Boolean).length;

// Step 5: a full text with no help, then the model to compare structure.
export default function ModelCompare() {
  const [draft, setDraft] = useState("");
  const [showModel, setShowModel] = useState(false);
  const count = words(draft);
  const inRange = count >= 150 && count <= 200;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">Uppgift</p>
        <p className="text-sm font-medium">{STEP5_TASK}</p>
        <p className="text-xs text-muted-foreground mt-1">150–200 ord · utan hjälp</p>
      </div>

      <div className="space-y-2">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={12}
          placeholder="Hej Maria! …"
          className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-ring"
        />
        <p className={`text-xs tabular-nums ${inRange ? "text-emerald-600" : "text-muted-foreground"}`}>
          {count} ord {inRange ? "· i intervallet" : "· mål 150–200"}
        </p>
      </div>

      <Button size="sm" variant="outline" className="gap-2" onClick={() => setShowModel((s) => !s)}>
        <Eye className="w-4 h-4" /> {showModel ? "Göm modelltexten" : "Jämför med modelltexten"}
      </Button>

      {showModel && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-border/60 bg-card p-4 space-y-3 text-sm leading-relaxed">
            {MODEL_TEXT.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 dark:border-amber-900/40 dark:bg-amber-950/20 p-4 space-y-2">
            <h4 className="flex items-center gap-1.5 text-sm font-semibold">
              <Lightbulb className="w-4 h-4 text-amber-600" /> What makes the model good
            </h4>
            <ul className="space-y-1.5">
              {MODEL_WHY.map((w) => (
                <li key={w} className="text-[13px] text-muted-foreground flex gap-2">
                  <span className="text-amber-600">·</span> {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}