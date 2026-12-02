import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCheck, Eye, RotateCcw, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SUBSTANTIV_PARTS } from "@/data/substantivD";
import SubstantivItem, { blankKey, isBlankRight } from "@/components/grammar/SubstantivItem";

export default function GrammatikSubstantivD() {
  const [partId, setPartId] = useState(SUBSTANTIV_PARTS[0].id);
  const [values, setValues] = useState({});
  const [checked, setChecked] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const part = SUBSTANTIV_PARTS.find((p) => p.id === partId);
  const blanks = part.items.reduce((n, it) => n + it.answers.length, 0);
  const right = part.items.reduce(
    (n, it) => n + it.answers.filter((_, i) => isBlankRight(it, i, values[blankKey(it.id, i)])).length,
    0
  );

  const setBlank = (itemId, i, value) => {
    setValues((v) => ({ ...v, [blankKey(itemId, i)]: value }));
    if (checked) setChecked(false);
  };

  const switchPart = (id) => {
    setPartId(id);
    setChecked(false);
    setShowKey(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-24 md:pb-10 space-y-6">
      <Link to="/grammar" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="w-4 h-4" /> Grammatik
      </Link>

      <div>
        <h1 className="text-2xl font-bold">Substantiv – obestämd och bestämd form</h1>
        <p className="text-sm text-muted-foreground italic mt-0.5">SFI Kurs D · 53 luckövningar i två delar</p>
      </div>

      <div className="rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30 p-4 space-y-2">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xs font-semibold uppercase tracking-wide text-blue-800 dark:text-blue-300">Regeln i korthet</h2>
        </div>
        <p className="text-sm leading-relaxed text-blue-900 dark:text-blue-100">
          Bestämd form får du när ordet är känt: <span className="font-semibold">en bil → bilen</span>,{" "}
          <span className="font-semibold">ett hus → huset</span>, <span className="font-semibold">bilar → bilarna</span>,{" "}
          <span className="font-semibold">hus → husen</span>. Men efter vissa ord står substantivet i obestämd form: efter{" "}
          <span className="italic">min, mitt, din, hennes, ert, samma, vilken/vilket/vilka, många, inga, två</span> och efter
          räkneord.
        </p>
      </div>

      <div className="flex gap-2">
        {SUBSTANTIV_PARTS.map((p) => (
          <button
            key={p.id}
            onClick={() => switchPart(p.id)}
            className={`flex-1 rounded-xl border-2 px-3 py-2 text-left transition-all ${
              partId === p.id ? "border-primary bg-primary/5" : "border-border/60 hover:border-primary/40"
            }`}
          >
            <span className="block text-xs font-semibold text-muted-foreground">Del {p.number}</span>
            <span className="block text-[13px] font-medium leading-tight">{p.subtitle}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          {part.instruction} <span className="italic">({part.items.length} meningar)</span>
        </p>
        {checked && (
          <span className="text-sm font-semibold text-primary tabular-nums">
            {right} av {blanks} rätt
          </span>
        )}
      </div>

      <ol className="space-y-2">
        {part.items.map((item, i) => (
          <SubstantivItem
            key={item.id}
            item={item}
            index={i}
            values={values}
            onChange={setBlank}
            checked={checked}
            showKey={showKey}
          />
        ))}
      </ol>

      <div className="flex flex-wrap gap-2">
        <Button onClick={() => setChecked(true)} className="gap-1.5">
          <CheckCheck className="w-4 h-4" /> Rätta
        </Button>
        <Button variant="outline" onClick={() => setShowKey((s) => !s)} className="gap-1.5">
          <Eye className="w-4 h-4" /> {showKey ? "Göm facit" : "Visa facit"}
        </Button>
        <Button
          variant="ghost"
          onClick={() => { setValues({}); setChecked(false); setShowKey(false); }}
          className="gap-1.5"
        >
          <RotateCcw className="w-4 h-4" /> Börja om
        </Button>
      </div>
    </div>
  );
}