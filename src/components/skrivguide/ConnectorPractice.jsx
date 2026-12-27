import { useMemo, useState } from "react";
import ChoiceDrill from "./ChoiceDrill";
import ConnectorTyping from "./ConnectorTyping";

const shuffle = (list) => [...list].sort(() => Math.random() - 0.5);

// Two ways to practise the connectors: pick the right one, or produce it yourself.
export default function ConnectorPractice({ items, intro }) {
  const [mode, setMode] = useState("val");

  // Same questions, but the right answer is no longer always the first option.
  const shuffled = useMemo(
    () =>
      items.map((item) => {
        const correct = item.options[item.correct_index];
        const options = shuffle(item.options);
        return { ...item, options, correct_index: options.indexOf(correct) };
      }),
    [items]
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-1 rounded-xl bg-muted p-1">
        {[
          { id: "val", label: "Välj rätt ord" },
          { id: "skriv", label: "Skriv själv" },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === m.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === "val" ? (
        <ChoiceDrill items={shuffled} intro={intro} />
      ) : (
        <ConnectorTyping items={items} />
      )}
    </div>
  );
}