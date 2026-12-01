import { useState } from "react";
import { Wand2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";

// Asks Svea for another batch of exercises and hands them to the step.
export default function MorePractice({ config, onItems, label = "Fler övningar", filter }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const run = async () => {
    setLoading(true);
    setError("");
    try {
      const { prompt, schema } = config();
      const res = await base44.integrations.Core.InvokeLLM({ prompt, response_json_schema: schema });
      const items = res?.items || [];
      const usable = filter ? items.filter(filter) : items;
      if (!usable.length) setError("Inga nya övningar kom fram. Försök igen.");
      else onItems(usable);
    } catch {
      setError("Det gick inte att skapa fler övningar just nu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" variant="secondary" className="gap-1.5" onClick={run} disabled={loading}>
        <Wand2 className="w-3.5 h-3.5" /> {loading ? "Skapar nya övningar…" : label}
      </Button>
      {error && <span className="text-[11px] text-red-500">{error}</span>}
    </div>
  );
}