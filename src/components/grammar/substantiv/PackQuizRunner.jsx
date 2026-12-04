import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  RotateCcw,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { normalizeAnswer } from "@/lib/normalizeAnswer";
import { getNounExplanation } from "@/lib/grammarSvea";
import PackQuestion from "./PackQuestion";

const same = (a, b) => normalizeAnswer(a) === normalizeAnswer(b);
const isScored = (item) => Boolean(item.answers || item.options || item.wrong);

export default function PackQuizRunner({ quiz, onExit }) {
  const [index, setIndex] = useState(0);
  const [values, setValues] = useState({});
  const [choice, setChoice] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [aiText, setAiText] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [done, setDone] = useState(false);

  const item = quiz.items[index];
  const scoredTotal = quiz.items.filter(isScored).length;
  const blank = (i) => values[`${item.id}-${i}`] || "";

  const filled = item.answers
    ? item.answers.every((_, i) => blank(i).trim())
    : item.options
    ? choice !== null
    : item.wrong
    ? (values[item.id] || "").trim()
    : true;

  const right = item.answers
    ? item.answers.every((a, i) => same(blank(i), a))
    : item.options
    ? choice === item.correct
    : item.wrong
    ? same(values[item.id], item.answer) ||
      (item.alt || []).some((a) => same(values[item.id], a))
    : false;

  const setGap = (id, i, value) => setValues((v) => ({ ...v, [`${id}-${i}`]: value }));
  const setText = (id, value) => setValues((v) => ({ ...v, [id]: value }));

  const pick = (i) => {
    if (checked) return;
    setChoice(i);
    setChecked(true);
    if (i === item.correct) setScore((s) => s + 1);
  };

  const check = async () => {
    if (checked || !filled) return;
    setChecked(true);
    if (right) {
      setScore((s) => s + 1);
      return;
    }
    if (!item.answers && !item.wrong) return;
    setAiLoading(true);
    const text = await getNounExplanation({
      sentence: item.wrong || item.text.replace(/___/g, "…"),
      hints: item.hints || [item.wrong],
      correct: item.answer || item.answers.join(" / "),
      user: item.wrong
        ? values[item.id]
        : item.answers.map((_, i) => blank(i) || "–").join(" / "),
    });
    setAiText(text);
    setAiLoading(false);
  };

  const next = () => {
    if (index + 1 >= quiz.items.length) {
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setChecked(false);
    setChoice(null);
    setAiText(null);
    setShowModel(false);
  };

  const restart = () => {
    setIndex(0);
    setValues({});
    setChoice(null);
    setChecked(false);
    setScore(0);
    setAiText(null);
    setShowModel(false);
    setDone(false);
  };

  if (done) {
    return (
      <div className="text-center py-10 space-y-4">
        <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto">
          <Trophy className="w-10 h-10 text-amber-500" />
        </div>
        <h2 className="text-xl font-bold">{quiz.title}</h2>
        {scoredTotal > 0 ? (
          <>
            <p className="text-5xl font-bold text-primary">
              {score} / {scoredTotal}
            </p>
            <div className="max-w-xs mx-auto h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                style={{ width: `${(score / scoredTotal) * 100}%` }}
              />
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Skrivuppgifterna rättas av dig själv eller din lärare.
          </p>
        )}
        <div className="flex flex-col gap-2 max-w-xs mx-auto pt-2">
          <Button onClick={restart} className="gap-2">
            <RotateCcw className="w-4 h-4" /> Gör om quizet
          </Button>
          <Button variant="outline" onClick={onExit} className="gap-2">
            <ArrowLeft className="w-4 h-4" /> Alla quiz
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onExit}
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Alla quiz
      </button>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">{quiz.title}</span>
          <span className="text-muted-foreground tabular-nums">
            {index + 1} / {quiz.items.length}
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${(index / quiz.items.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-border/50 bg-card p-5 space-y-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {quiz.instruction}
        </p>

        <PackQuestion
          item={item}
          values={values}
          onValue={setText}
          onGapChange={setGap}
          choice={choice}
          onChoice={pick}
          checked={checked}
          right={right}
          showModel={showModel}
          onToggleModel={() => setShowModel(true)}
        />

        {checked && !right && (item.answers || item.wrong) && (
          <div className="rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 p-4 text-sm">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Svea förklarar
              </span>
            </div>
            {aiLoading ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" /> Svea tittar på din mening…
              </div>
            ) : (
              <p className="leading-relaxed">{aiText || "Läs regeln i delen Regler och försök igen."}</p>
            )}
          </div>
        )}

        {!item.answers && !item.wrong ? (
          <Button onClick={next} className="w-full gap-1.5">
            {index + 1 >= quiz.items.length ? "Se resultat" : "Nästa"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        ) : item.options ? (
          checked && (
            <Button onClick={next} className="w-full gap-1.5">
              {index + 1 >= quiz.items.length ? "Se resultat" : "Nästa"}
              <ArrowRight className="w-4 h-4" />
            </Button>
          )
        ) : !checked ? (
          <Button onClick={check} disabled={!filled} className="w-full">
            Kontrollera
          </Button>
        ) : (
          <Button onClick={next} className="w-full gap-1.5">
            {index + 1 >= quiz.items.length ? "Se resultat" : "Nästa"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}