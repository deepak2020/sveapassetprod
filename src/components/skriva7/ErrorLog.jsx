import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const KEY = "skriva7:errors";
const EMPTY = () => ({ date: new Date().toISOString().slice(0, 10), mistake: "", correct: "", rule: "" });

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

// Step 6: log every mistake and read the log before writing something new.
export default function ErrorLog() {
  const [rows, setRows] = useState(load);
  const [form, setForm] = useState(EMPTY);

  const persist = (next) => {
    setRows(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const add = () => {
    if (!form.mistake.trim() || !form.correct.trim()) return;
    persist([form, ...rows]);
    setForm(EMPTY());
  };

  const cell = "border border-border px-2 py-1.5 text-[13px] align-top";

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Correct your own text with the checklist from Step 1, then write each mistake in the log. Review the log before every new text.
      </p>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-muted/60 text-left text-[11px] uppercase tracking-wide text-muted-foreground">
              <th className={cell}>Datum</th>
              <th className={cell}>Mitt fel</th>
              <th className={cell}>Rätt form</th>
              <th className={cell}>Regel</th>
              <th className={cell} />
            </tr>
          </thead>
          <tbody>
            <tr className="italic text-muted-foreground/80">
              <td className={cell}>2026-12-01</td>
              <td className={cell}>Jag tycker du köpa</td>
              <td className={cell}>Jag tycker att du ska köpa</td>
              <td className={cell}>att + subject + verb</td>
              <td className={cell}>(exempel)</td>
            </tr>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className={cell}>{r.date}</td>
                <td className={cell}>{r.mistake}</td>
                <td className={cell}>{r.correct}</td>
                <td className={cell}>{r.rule}</td>
                <td className={cell}>
                  <button
                    type="button"
                    onClick={() => persist(rows.filter((_, idx) => idx !== i))}
                    className="text-muted-foreground hover:text-destructive"
                    aria-label="Ta bort rad"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className={`${cell} text-muted-foreground`} colSpan={5}>
                  Inga egna fel loggade än. Fyll i raden nedan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          className="rounded-lg border border-input bg-background px-2 py-1.5 text-[13px]"
        />
        <input
          value={form.mistake}
          onChange={(e) => setForm((f) => ({ ...f, mistake: e.target.value }))}
          placeholder="Mitt fel"
          className="rounded-lg border border-input bg-background px-2 py-1.5 text-[13px]"
        />
        <input
          value={form.correct}
          onChange={(e) => setForm((f) => ({ ...f, correct: e.target.value }))}
          placeholder="Rätt form"
          className="rounded-lg border border-input bg-background px-2 py-1.5 text-[13px]"
        />
        <input
          value={form.rule}
          onChange={(e) => setForm((f) => ({ ...f, rule: e.target.value }))}
          placeholder="Regel"
          onKeyDown={(e) => e.key === "Enter" && add()}
          className="rounded-lg border border-input bg-background px-2 py-1.5 text-[13px]"
        />
      </div>

      <Button size="sm" className="gap-1.5" onClick={add}>
        <Plus className="w-4 h-4" /> Lägg till fel
      </Button>
    </div>
  );
}