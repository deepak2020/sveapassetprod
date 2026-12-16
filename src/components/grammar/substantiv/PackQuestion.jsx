import { CheckCircle2, Eye, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import SubstantivItem from "@/components/grammar/SubstantivItem";

export default function PackQuestion({
  item,
  values,
  onValue,
  onGapChange,
  choice,
  onChoice,
  checked,
  right,
  showModel,
  onToggleModel,
}) {
  const task = item.task ? (
    <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">{item.task}</p>
  ) : null;

  if (item.options) {
    return (
      <div className="space-y-2">
        {task}
        <p className="text-base font-medium">{item.prompt}</p>
        <div className="space-y-2">
          {item.options.map((option, i) => {
            const picked = choice === i;
            const state = !checked
              ? "idle"
              : i === item.correct
              ? "right"
              : picked
              ? "wrong"
              : "idle";
            const styles = {
              idle: "border-border hover:border-primary/50",
              right: "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30",
              wrong: "border-red-500 bg-red-50 dark:bg-red-950/30",
            }[state];
            return (
              <button
                key={i}
                type="button"
                disabled={checked}
                onClick={() => onChoice(i)}
                className={`flex w-full items-center gap-2 rounded-lg border-2 px-3 py-2 text-left text-sm transition-colors ${styles}`}
              >
                <span className="text-xs font-semibold uppercase text-muted-foreground">
                  {["a", "b", "c", "d"][i]}
                </span>
                <span className="flex-1">{option}</span>
                {checked && i === item.correct && (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                )}
                {checked && picked && i !== item.correct && (
                  <XCircle className="w-4 h-4 shrink-0 text-red-600" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (item.wrong) {
    return (
      <div className="space-y-3">
        {task}
        <p className="text-lg leading-relaxed">
          <span className="rounded bg-red-50 px-1.5 py-0.5 text-red-700 dark:bg-red-950/40 dark:text-red-300">
            {item.wrong}
          </span>
        </p>
        <input
          value={values[item.id] || ""}
          onChange={(e) => onValue(item.id, e.target.value)}
          disabled={checked}
          spellCheck={false}
          autoComplete="off"
          placeholder="Skriv meningen rätt…"
          className={`w-full rounded-lg border-2 bg-transparent px-3 py-2 text-base focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-100 ${
            checked
              ? right
                ? "border-emerald-500"
                : "border-red-500"
              : "border-input"
          }`}
        />
        {checked && (
          <p
            className={`inline-flex items-center gap-1.5 text-sm ${
              right ? "text-emerald-600" : "text-red-600 dark:text-red-400"
            }`}
          >
            {right ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
            {right ? (
              "Rätt!"
            ) : (
              <>
                Rätt mening: <span className="font-semibold">{item.answer}</span>
              </>
            )}
          </p>
        )}
      </div>
    );
  }

  if (item.answers) {
    return (
      <div className="space-y-2">
        {task}
        <SubstantivItem
          item={{ ...item, hints: item.hints || [] }}
          values={values}
          onChange={onGapChange}
          checked={checked}
        />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {task}
      <p className="text-sm font-medium">{item.prompt}</p>
      <Textarea
        value={values[item.id] || ""}
        onChange={(e) => onValue(item.id, e.target.value)}
        rows={item.model ? 3 : 6}
        placeholder="Skriv ditt svar här…"
      />
      {item.model &&
        (showModel ? (
          <p className="rounded-lg bg-muted px-3 py-2 text-sm">
            <span className="font-semibold">Modellsvar: </span>
            {item.model}
          </p>
        ) : (
          <Button variant="outline" size="sm" onClick={onToggleModel} className="gap-1.5">
            <Eye className="w-4 h-4" /> Visa modellsvar
          </Button>
        ))}
    </div>
  );
}