import { CheckCircle2, XCircle } from "lucide-react";
import { normalizeAnswer } from "@/lib/normalizeAnswer";

export const blankKey = (itemId, i) => `${itemId}-${i}`;

export const isBlankRight = (item, i, value) =>
  normalizeAnswer(value) === normalizeAnswer(item.answers[i]);

export default function SubstantivItem({ item, index, values, onChange, checked, showKey }) {
  const parts = item.text.split("___");
  const rights = item.answers.map((_, i) => isBlankRight(item, i, values[blankKey(item.id, i)]));
  const anyWrong = rights.some((r) => !r);

  return (
    <li className="rounded-xl border border-border/60 bg-card px-3 py-3">
      <div className="text-sm leading-loose">
        <span className="font-semibold text-muted-foreground tabular-nums mr-1">{index + 1}.</span>
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < item.answers.length && (
              <input
                value={values[blankKey(item.id, i)] || ""}
                onChange={(e) => onChange(item.id, i, e.target.value)}
                spellCheck={false}
                autoComplete="off"
                className={`inline-block w-32 sm:w-40 mx-1 px-2 py-0.5 rounded-md border-b-2 bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-ring ${
                  checked
                    ? rights[i]
                      ? "border-emerald-500 text-emerald-700 dark:text-emerald-300"
                      : "border-red-500 text-red-700 dark:text-red-300"
                    : "border-input"
                }`}
              />
            )}
          </span>
        ))}
      </div>

      <p className="text-[11px] italic text-muted-foreground mt-1">({item.hints.join(", ")})</p>

      {checked && (
        <div className="flex flex-wrap items-center gap-2 mt-1 text-xs">
          {anyWrong ? (
            <>
              <XCircle className="w-3.5 h-3.5 text-red-500" />
              <span className="text-red-600 dark:text-red-400">Rätt svar: {item.answers.join(" · ")}</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-600">Rätt</span>
            </>
          )}
        </div>
      )}

      {showKey && !checked && (
        <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-300">Facit: {item.answers.join(" · ")}</p>
      )}
    </li>
  );
}