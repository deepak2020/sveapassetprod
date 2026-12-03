import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, Loader2, RotateCcw, Sparkles, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SUBSTANTIV_PARTS, SUBSTANTIV_RULES } from "@/data/substantivD";
import { RULE_ITEMS } from "@/data/substantivRuleItems";
import SubstantivItem, { blankKey, isBlankRight } from "@/components/grammar/SubstantivItem";
import RuleLesson from "@/components/grammar/RuleLesson";
import SubstantivDecisionFlow from "@/components/grammar/SubstantivDecisionFlow";
import { getNounExplanation } from "@/lib/grammarSvea";

export default function GrammatikSubstantivD() {
  const [partId, setPartId] = useState(SUBSTANTIV_PARTS[0].id);
  const [view, setView] = useState("lesson"); // lesson | quiz | result
  const [ruleIndex, setRuleIndex] = useState(0);
  const [current, setCurrent] = useState(0);
  const [values, setValues] = useState({});
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [aiText, setAiText] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  const part = SUBSTANTIV_PARTS.find((p) => p.id === partId);
  const rule = SUBSTANTIV_RULES[ruleIndex];
  const ruleItems = RULE_ITEMS[rule.id] || [];
  const total = part.items.length;
  const item = part.items[current];
  const rights = item.answers.map((_, i) => isBlankRight(item, i, values[blankKey(item.id, i)]));
  const allRight = rights.every(Boolean);
  const allFilled = item.answers.every((_, i) => (values[blankKey(item.id, i)] || "").trim());

  const reset = (nextPartId = partId) => {
    setPartId(nextPartId);
    setView("quiz");
    setCurrent(0);
    setValues({});
    setChecked(false);
    setScore(0);
    setAiText(null);
  };

  const handleCheck = async () => {
    if (!allFilled || checked) return;
    setChecked(true);
    if (allRight) {
      setScore((s) => s + 1);
      return;
    }
    setAiLoading(true);
    const userAnswer = item.answers
      .map((_, i) => values[blankKey(item.id, i)] || "–")
      .join(" / ");
    const text = await getNounExplanation({
      sentence: item.text.replace(/___/g, "…"),
      hints: item.hints,
      correct: item.answers.join(" / "),
      user: userAnswer,
    });
    setAiText(text);
    setAiLoading(false);
  };

  const handleNext = () => {
    if (current + 1 >= total) {
      setView("result");
      return;
    }
    setCurrent((c) => c + 1);
    setChecked(false);
    setAiText(null);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-24 md:pb-10 space-y-6">
      <Link to="/grammar" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-4 h-4" /> Grammatik
      </Link>

      <div>
        <h1 className="text-2xl font-bold">Substantiv – obestämd och bestämd form</h1>
        <p className="text-sm text-muted-foreground italic mt-0.5">SFI Kurs D · regel för regel, med Sveas förklaringar</p>
      </div>

      {view === "lesson" && (
        <div className="space-y-3">
          <SubstantivDecisionFlow />
          <RuleLesson
            key={rule.id}
            rule={rule}
            items={ruleItems}
            index={ruleIndex}
            total={SUBSTANTIV_RULES.length}
            doneLabel={ruleIndex + 1 < SUBSTANTIV_RULES.length ? "Nästa regel" : "Till quizet"}
            onDone={() => {
              if (ruleIndex + 1 < SUBSTANTIV_RULES.length) setRuleIndex((i) => i + 1);
              else setView("quiz");
            }}
          />
          <button
            type="button"
            onClick={() => setView("quiz")}
            className="w-full text-xs text-muted-foreground hover:text-foreground"
          >
            Hoppa till quizet
          </button>
        </div>
      )}

      {view === "quiz" && (
        <>
          <button
            type="button"
            onClick={() => {
              setRuleIndex(0);
              setView("lesson");
            }}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" /> Läs reglerna igen
          </button>
          <div className="flex gap-2">
            {SUBSTANTIV_PARTS.map((p) => (
              <button
                key={p.id}
                onClick={() => reset(p.id)}
                className={`flex-1 rounded-xl border-2 px-3 py-2 text-left transition-all ${
                  partId === p.id ? "border-primary bg-primary/5" : "border-border/60 hover:border-primary/40"
                }`}
              >
                <span className="block text-xs font-semibold text-muted-foreground">Del {p.number}</span>
                <span className="block text-[13px] font-medium leading-tight">{p.subtitle}</span>
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span className="tabular-nums">{current + 1} / {total}</span>
              <span className="font-semibold text-emerald-600">{score} rätt</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${(current / total) * 100}%` }} />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="rounded-2xl border border-border/50 bg-card p-6 space-y-5"
            >
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{part.instruction}</p>

              <SubstantivItem
                item={item}
                values={values}
                onChange={(id, i, value) => setValues((v) => ({ ...v, [blankKey(id, i)]: value }))}
                checked={checked}
              />

              {checked && !allRight && (
                <div className="rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 p-4 text-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Svea förklarar</span>
                  </div>
                  {aiLoading ? (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="w-4 h-4 animate-spin" /> Svea tittar på din mening…
                    </div>
                  ) : (
                    <p className="leading-relaxed">
                      {aiText || "Efter bestämda ord (min, samma, vilken, många, inga) står substantivet i obestämd form. Annars får det bestämd form: -en eller -et."}
                    </p>
                  )}
                </div>
              )}

              {!checked ? (
                <Button onClick={handleCheck} disabled={!allFilled} className="w-full">
                  Kontrollera
                </Button>
              ) : (
                <Button onClick={handleNext} className="w-full gap-1.5">
                  {current + 1 >= total ? "Se resultat" : "Nästa"} <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </motion.div>
          </AnimatePresence>
        </>
      )}

      {view === "result" && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10 space-y-4">
          <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10 text-amber-500" />
          </div>
          <h2 className="text-2xl font-bold">
            {score === total ? "Alla rätt! 🎉" : score / total >= 0.7 ? "Bra jobbat! 👍" : "Fortsätt öva! 💪"}
          </h2>
          <p className="text-5xl font-bold text-primary">{score} / {total}</p>
          <p className="text-muted-foreground">Del {part.number} · {part.subtitle}</p>

          <div className="max-w-xs mx-auto">
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full transition-all duration-700" style={{ width: `${(score / total) * 100}%` }} />
            </div>
          </div>

          <div className="flex flex-col gap-2 max-w-xs mx-auto pt-2">
            <Button onClick={() => reset()} className="gap-2">
              <RotateCcw className="w-4 h-4" /> Gör om del {part.number}
            </Button>
            <Button
              variant="outline"
              onClick={() => reset(SUBSTANTIV_PARTS.find((p) => p.id !== partId).id)}
              className="gap-2"
            >
              <BookOpen className="w-4 h-4" /> Byt till del {SUBSTANTIV_PARTS.find((p) => p.id !== partId).number}
            </Button>
            <Link to="/grammar" className="text-sm text-muted-foreground hover:text-foreground pt-1">← Alla grammatikämnen</Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}