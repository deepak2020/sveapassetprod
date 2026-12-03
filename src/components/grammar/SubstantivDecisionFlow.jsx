import { useState } from "react";
import { ArrowDown, ChevronDown, GitBranch, Info } from "lucide-react";

function Step({ label, children }) {
  return (
    <div className="rounded-lg border border-border/60 bg-background px-3 py-2">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
      <div className="mt-0.5 space-y-0.5 text-[13px] leading-snug">{children}</div>
    </div>
  );
}

const Arrow = () => <ArrowDown className="w-4 h-4 mx-auto my-1 text-muted-foreground/50" />;

export default function SubstantivDecisionFlow() {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-2xl border border-border/50 bg-card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-2 px-4 py-3 text-left"
      >
        <GitBranch className="w-4 h-4 text-primary shrink-0" />
        <span className="flex-1 text-sm font-semibold">Beslutsflöde – vilken form ska du välja?</span>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-4">
          <p className="text-xs text-muted-foreground">Börja med frågan högst upp och följ pilarna nedåt.</p>

          <div className="rounded-lg border-2 border-primary/30 bg-primary/5 px-3 py-2 text-center">
            <p className="text-[13px] font-semibold">Ska ordet stå i singular eller plural?</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-primary">Singular</p>
              <Step label="1. En eller ett?">
                <p>en bil · ett hus</p>
              </Step>
              <Arrow />
              <Step label="2. Obestämd form (regel 1)">
                <p>en/ett + ordet</p>
              </Step>
              <Arrow />
              <Step label="3. Bestämd form (regel 4–5)">
                <p>en-ord: bilen (-en)</p>
                <p>ett-ord: huset (-et)</p>
              </Step>
            </div>

            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-primary">Plural</p>
              <Step label="1. En eller ett?">
                <p>en bil · ett hus</p>
              </Step>
              <Arrow />
              <Step label="2. Obestämd plural (regel 2–3)">
                <p>en-ord: bilar, blommor, katter (-ar/-or/-er)</p>
                <p>ett-ord: hus, barn (samma) eller äpplen, länder (-n/-er)</p>
              </Step>
              <Arrow />
              <Step label="3. Bestämd plural (regel 6–7)">
                <p>en-ord: bilarna (-na)</p>
                <p>ett-ord: husen, äpplena (-en/-a)</p>
              </Step>
            </div>
          </div>

          <div className="flex gap-2 rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3">
            <Info className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
            <p className="text-[13px] leading-relaxed">
              Står <span className="font-semibold">min, ingen, många, vilken</span> eller{" "}
              <span className="font-semibold">samma</span> före ordet? Välj obestämd form (regel 8). Pekar du tillbaka med{" "}
              <span className="font-semibold">den, det</span> eller <span className="font-semibold">de</span>? Välj bestämd
              form (regel 9).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}