import { useState } from "react";
import { Check, X, RotateCcw, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { normalizeAnswer } from "@/lib/normalizeAnswer";

const same = (a, b) =>
  normalizeAnswer(a.replace(/…/g, " ")) === normalizeAnswer(b.replace(/…/g, " "));

// Production practice: the learner writes the connector instead of picking it.
export default function ConnectorTyping({ items }) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  if (index >= items.length) {
    return (
      <div className="rounded-2xl border border-border/60 bg-card p-6 text-center space-y-3">
        <p className="text-3xl font-bold tabular-nums">
          {score} / {items.length}
        </p>
        <p className="text-sm text-muted-foreground">
          {score === items.length
            ? "Alla rätt. Nu kan du använda dem i din egen text."
            : "Läs förklaringarna och gör om övningen."}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={() => {
            setIndex(0);
            setValue("");
            setChecked(false);
            setScore(0);
          }}
        >
          <RotateCcw className="w-4 h-4" /> Gör om
        </Button>
      </div>
    );
  }

  const item = items[index];
  const answer = item.options[item.correct_index];
  const right = same(value, answer);

  const check = () => {
    if (checked || !value.trim()) return;
    setChecked(true);
    if (right) setScore((s) => s + 1);
  };

  const next = () => {
    setValue("");
    setChecked(false);
    setIndex((i) => i + 1);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Fråga {index + 1} av {items.length}
        </span>
        <span className="tabular-nums">{score} rätt</span>
      </div>

      {index === 0 && (
        <p className="text-xs text-muted-foreground italic">
          Skriv sambandsordet som saknas i luckan. Ett eller två ord.
        </p>
      )}

      <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-4">
        <p className="text-base leading-relaxed">{item.prompt}</p>

        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault();
            checked ? next() : check();
          }}
          disabled={checked}
          spellCheck={false}
          autoComplete="off"
          placeholder="Skriv sambandsordet…"
          className={
            checked
              ? right
                ? "border-emerald-500"
                : "border-red-500"
              : ""
          }
        />

        {checked && (
          <div className="space-y-3">
            <p
              className={`inline-flex items-center gap-1.5 text-sm ${
                right ? "text-emerald-600" : "text-red-600 dark:text-red-400"
              }`}
            >
              {right ? <Check className="w-4 h-4" strokeWidth={3} /> : <X className="w-4 h-4" strokeWidth={3} />}
              {right ? (
                "Rätt!"
              ) : (
                <>
                  Rätt ord: <span className="font-semibold">{answer}</span>
                </>
              )}
            </p>
            <p className="text-xs text-muted-foreground">{item.why}</p>
            <Button size="sm" className="gap-2" onClick={next}>
              Nästa <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}

        {!checked && (
          <Button size="sm" onClick={check} disabled={!value.trim()}>
            Kontrollera
          </Button>
        )}
      </div>
    </div>
  );
}