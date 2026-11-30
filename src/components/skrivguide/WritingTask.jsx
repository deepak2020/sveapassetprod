import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import WritingFeedbackView from "@/components/writing/WritingFeedbackView";
import { WRITING_TASK } from "@/data/skrivguideD";

// The task from the end of the lesson, graded by Svea on Kurs D level.
export default function WritingTask() {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [error, setError] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await base44.functions.invoke("writingFeedback", {
        course: "D",
        text,
        prompt: WRITING_TASK,
      });
      setFeedback(res.data || {});
    } catch (e) {
      setError("Svea kunde inte rätta just nu. Försök igen om en stund.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-3">
        <div>
          <h3 className="font-semibold">{WRITING_TASK.title}</h3>
          <p className="text-xs italic text-muted-foreground">
            {WRITING_TASK.min_words}–{WRITING_TASK.max_words} ord · informellt mejl
          </p>
        </div>
        <p className="text-sm text-muted-foreground">{WRITING_TASK.instructions}</p>
        <div className="flex flex-wrap gap-1.5">
          {WRITING_TASK.points.map((p) => (
            <span key={p} className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium">{p}</span>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
          placeholder="Hej min vän! …"
          className="w-full rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="tabular-nums">{words} ord</span>
          <span>{words < WRITING_TASK.min_words ? `Minst ${WRITING_TASK.min_words} ord` : "Klar att rättas"}</span>
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button className="w-full gap-2" disabled={busy || words < 30} onClick={submit}>
        {busy ? "Svea rättar…" : "Få feedback från Svea"}
      </Button>

      {feedback && <WritingFeedbackView feedback={feedback} originalText={text} onRewrite={() => setFeedback(null)} />}
    </div>
  );
}