import { useState } from "react";
import { Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";

const SCHEMA = {
  type: "object",
  properties: {
    correct: { type: "boolean" },
    feedback: { type: "string" },
    corrected: { type: "string" },
  },
  required: ["correct", "feedback"],
};

// Svea reads one answer and says whether it works and what to fix.
// The button hides after the first answer, but the feedback stays on screen.
export default function SveaCheck({ label = "Svea kollar", prompt, disabled, showButton = true, onResult }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const run = async () => {
    if (!prompt || loading) return;
    setLoading(true);
    setError("");
    try {
      const res = await base44.integrations.Core.InvokeLLM({ prompt, response_json_schema: SCHEMA });
      setResult(res);
      onResult?.(res);
    } catch {
      setError("Svea kunde inte svara just nu. Försök igen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      {showButton && !result && (
        <Button
          size="sm"
          variant="outline"
          className="h-7 gap-1.5 text-xs"
          onClick={run}
          disabled={loading || disabled}
        >
          <Sparkles className="w-3.5 h-3.5" /> {loading ? "Svea läser…" : label}
        </Button>
      )}

      {error && <p className="text-[11px] text-red-500">{error}</p>}

      {result && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-3 space-y-1">
          <p className="text-[11px] font-semibold text-primary inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Svea
          </p>
          <p className="text-xs leading-relaxed">{result.feedback}</p>
          {!result.correct && result.corrected && (
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">{result.corrected}</p>
          )}
          <button
            type="button"
            onClick={() => setResult(null)}
            className="text-[11px] text-muted-foreground underline hover:text-foreground"
          >
            Fråga igen
          </button>
        </div>
      )}
    </div>
  );
}