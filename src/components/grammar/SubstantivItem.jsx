import { CheckCircle2, XCircle } from "lucide-react";
import { normalizeAnswer } from "@/lib/normalizeAnswer";

export const blankKey = (itemId, i) => `${itemId}-${i}`;

export const isBlankRight = (item, i, value) =>
  normalizeAnswer(value) === normalizeAnswer(item.answers[i]);

export default function SubstantivItem({ item, values, onChange, checked }) {
  const parts = item.text.split("___");
  const rights = item.answers.map((_, i) => isBlankRight(item, i, values[blankKey(item.id, i)]));
  const allRight = rights.every(Boolean);

  return (
    <div className="space-y-4">
      <div className="text-lg leading-loose">
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < item.answers.length && (
              <input
                value={values[blankKey(item.id, i)] || ""}
                onChange={(e) => onChange(item.id, i, e.target.value)}
                disabled={checked}
                spellCheck={false}
                autoComplete="off"
                className={`inline-block w-32 sm:w-44 mx-1 px-2 py-0.5 rounded-md border-b-2 bg-transparent text-lg focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-100 ${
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

      {item.hints && item.hints.length > 0 && (
        <p className="text-xs italic text-muted-foreground">({item.hints.join(", ")})</p>
      )}

      {checked && allRight && (
        <p className="inline-flex items-center gap-1.5 text-sm text-emerald-600">
          <CheckCircle2 className="w-4 h-4" /> Rätt!
        </p>
      )}

      {checked && !allRight && (
        <div className="space-y-1">
          {item.answers.map((answer, i) =>
            rights[i] ? null : (
              <p key={i} className="inline-flex items-center gap-1.5 text-sm text-red-600 dark:text-red-400">
                <XCircle className="w-4 h-4 shrink-0" /> Rätt svar: <span className="font-semibold">{answer}</span>
              </p>
            )
          )}
        </div>
      )}
    </div>
  );
}