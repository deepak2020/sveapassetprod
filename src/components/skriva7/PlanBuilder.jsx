import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { PLAN_FIELDS, CONNECTORS } from "@/data/skriva7";

const KEY = "skriva7:plan";

// Step 4: five minutes of planning before any writing starts.
export default function PlanBuilder() {
  const [plan, setPlan] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(plan));
  }, [plan]);

  const picked = plan.connectors || [];
  const toggle = (c) =>
    setPlan((p) => {
      const list = p.connectors || [];
      return { ...p, connectors: list.includes(c) ? list.filter((x) => x !== c) : [...list, c] };
    });

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Spend five minutes on a plan. <span className="italic">Planen sparas automatiskt i den här webbläsaren.</span>
      </p>

      <div className="space-y-3">
        {PLAN_FIELDS.map((f) => (
          <div key={f.id} className="space-y-1">
            <label className="text-sm font-medium">{f.label}</label>
            <input
              value={plan[f.id] || ""}
              onChange={(e) => setPlan((p) => ({ ...p, [f.id]: e.target.value }))}
              placeholder={f.hint}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium">
          Vilka 4 sambandsord ska du använda?{" "}
          <span className={`tabular-nums ${picked.length >= 4 ? "text-emerald-600" : "text-muted-foreground"}`}>
            {picked.length}/4
          </span>
        </p>
        <div className="flex flex-wrap gap-1.5">
          {CONNECTORS.map((c) => {
            const on = picked.includes(c);
            return (
              <button
                key={c}
                type="button"
                onClick={() => toggle(c)}
                className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
                  on
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {picked.length >= 4 && (
        <p className="inline-flex items-center gap-1.5 text-xs text-emerald-600">
          <Check className="w-3.5 h-3.5" /> Planen är klar. Skriv texten och använd sambandsorden du valt.
        </p>
      )}
    </div>
  );
}