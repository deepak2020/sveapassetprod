import { CheckCircle2, AlertCircle } from "lucide-react";
import { POINTERS } from "@/data/skrivguideD";

// The pointers from the lesson, each with the correction the class worked out.
export default function Pointers() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Elva punkter som lyfter en text från Text 1 till Text 2. Läs en punkt i taget och leta efter samma sak i din egen text.{" "}
        <span className="italic">Eleven pointers for improving your writing.</span>
      </p>

      {POINTERS.map((p, i) => (
        <div key={p.area} className="rounded-2xl border border-border/60 bg-card p-4 space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-muted-foreground tabular-nums">{i + 1}</span>
            <h3 className="text-sm font-semibold">{p.area}</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{p.tip}</p>

          {p.wrong && (
            <p className="flex items-start gap-2 text-sm">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span className="text-red-600 dark:text-red-400 line-through decoration-red-400/60">{p.wrong}</span>
            </p>
          )}
          {p.right && (
            <p className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="font-medium text-emerald-700 dark:text-emerald-400">{p.right}</span>
            </p>
          )}
          {p.example && (
            <p className="rounded-xl bg-muted/60 px-3 py-2 text-[13px] text-foreground/80 italic">{p.example}</p>
          )}
        </div>
      ))}
    </div>
  );
}