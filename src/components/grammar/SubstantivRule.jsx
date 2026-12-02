import { BookOpen, Lightbulb } from "lucide-react";

const TABLE = [
  ["Obestämd form", "en bil", "ett hus"],
  ["Bestämd form", "bilen", "huset"],
  ["Obestämd plural", "bilar", "hus"],
  ["Bestämd plural", "bilarna", "husen"],
];

export default function SubstantivRule() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Regeln</h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-muted/60 text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                <th className="px-3 py-2">Form</th>
                <th className="px-3 py-2">en-ord</th>
                <th className="px-3 py-2">ett-ord</th>
              </tr>
            </thead>
            <tbody>
              {TABLE.map(([label, en, ett], i) => (
                <tr key={label} className={`border-t border-border/60 ${i % 2 ? "bg-muted/20" : ""}`}>
                  <td className="px-3 py-2 font-medium">{label}</td>
                  <td className="px-3 py-2 text-muted-foreground">{en}</td>
                  <td className="px-3 py-2 text-muted-foreground">{ett}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="space-y-2 text-sm leading-relaxed">
          <li>
            <span className="font-semibold">Bestämd form</span> använder vi när vi vet vilken sak det gäller. Då sätter
            vi ändelsen på substantivet: <span className="italic">bilen, huset, bilarna, husen</span>. Vi behöver ingen
            artikel framför.
          </li>
          <li>
            <span className="font-semibold">Obestämd form</span> använder vi när något är obestämt, eller första gången
            vi nämner det: <span className="italic">en bil, ett hus</span>.
          </li>
          <li>
            Efter vissa ord står substantivet alltid i <span className="font-semibold">obestämd form</span>:{" "}
            <span className="italic">
              min bil, vilken storlek, samma språk, många kalorier, några platser, inga biljetter
            </span>
            .
          </li>
          <li>
            Efter <span className="font-semibold">den, det, de + adjektiv</span> blir det däremot bestämd form:{" "}
            <span className="italic">den nya bilen, det stora huset</span>.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 p-5 space-y-2">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold">Tänk så här</h3>
        </div>
        <p className="text-sm leading-relaxed">
          Fråga dig: <span className="font-semibold">vet vi vilken?</span> Ja → bestämd form (bilen). Nej → obestämd
          form (en bil). Står det ett bestämt ord framför, som <span className="italic">min</span>,{" "}
          <span className="italic">vilken</span>, <span className="italic">samma</span>,{" "}
          <span className="italic">många</span> eller <span className="italic">inga</span>, ska substantivet vara i
          obestämd form.
        </p>
      </div>
    </div>
  );
}