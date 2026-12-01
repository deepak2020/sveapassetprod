import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROMPTS } from "@/data/skriva7";
import SveaCheck from "@/components/skriva7/SveaCheck";
import MorePractice from "@/components/skriva7/MorePractice";
import { morePrompts } from "@/lib/skriva7More";

const TOTAL = 30 * 60;

const phaseOf = (left) => {
  const used = TOTAL - left;
  if (used < 5 * 60) return "Planera (5 min)";
  if (used < 25 * 60) return "Skriv (20 min)";
  return "Kontrollera (5 min)";
};

const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

// Step 7: the same task under exam conditions, 5 + 20 + 5 minutes.
export default function TimedWriter() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [left, setLeft] = useState(TOTAL);
  const [running, setRunning] = useState(false);
  const [text, setText] = useState("");
  const [prompts, setPrompts] = useState(PROMPTS);

  useEffect(() => {
    if (!running || left <= 0) return;
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [running, left]);

  useEffect(() => {
    if (left === 0) setRunning(false);
  }, [left]);

  const words = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Three days after Step 5, rewrite that text from your corrected version without looking. Then write a new text on a different prompt in{" "}
        <span className="font-semibold">30 minutes</span>: 5 for the plan, 20 for writing, 5 for checking.
      </p>

      <div className="space-y-2">
        <p className="text-sm font-medium">Välj uppgift</p>
        <div className="space-y-1.5">
          {prompts.map((p, i) => (
            <button
              key={p}
              type="button"
              onClick={() => setPromptIndex(i)}
              className={`w-full text-left rounded-xl border px-3 py-2 text-[13px] transition-colors ${
                promptIndex === i ? "border-primary bg-primary/5 text-foreground" : "border-border/60 text-muted-foreground hover:border-primary/40"
              }`}
            >
              <span className="font-semibold tabular-nums mr-1.5">{i + 1}.</span>
              {p}
            </button>
          ))}
        </div>
        <MorePractice
          label="Fler uppgifter"
          config={() => morePrompts(prompts.join(" / "))}
          onItems={(extra) => setPrompts((prev) => [...prev, ...extra.map((e) => e.text)])}
        />
      </div>

      <div className="rounded-2xl border border-border/60 bg-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" /> {phaseOf(left)}
          </span>
          <span className={`text-2xl font-bold tabular-nums ${left === 0 ? "text-red-500" : ""}`}>{mmss(left)}</span>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder="Skriv din text här…"
          className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-ring"
        />

        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs tabular-nums ${words >= 150 && words <= 200 ? "text-emerald-600" : "text-muted-foreground"}`}>
            {words} ord · mål 150–200
          </span>
          <div className="flex gap-2">
            <Button size="sm" className="gap-1.5" onClick={() => setRunning((r) => !r)} disabled={left === 0}>
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {running ? "Pausa" : left === TOTAL ? "Starta klockan" : "Fortsätt"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="gap-1.5"
              onClick={() => { setRunning(false); setLeft(TOTAL); }}
            >
              <RotateCcw className="w-3.5 h-3.5" /> Nollställ
            </Button>
          </div>
        </div>

        <SveaCheck
          label="Svea bedömer texten"
          disabled={!text.trim()}
          prompt={`Du är Svea, svensklärare på SFI kurs D. Eleven har skrivit en text på tid (30 minuter) till uppgiften: "${prompts[promptIndex]}".

Texten: "${text}"

Bedöm texten på svenska: innehåll och struktur (inledning, stycken, avslutning), sambandsord, variation i meningsbyggnad och grammatik. Ge feedback i högst fyra meningar med de viktigaste sakerna att förbättra. Sätt correct till true om texten håller för kurs D. Sätt corrected till de två meningar som behöver rättas mest, med rättelsen, annars tom sträng.`}
        />
      </div>
    </div>
  );
}